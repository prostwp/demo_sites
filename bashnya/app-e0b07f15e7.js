var j0=0,Ju=1,q0=2;var vs=1,Y0=2,$n=3,Br=0,Mi=1,ft=2,Ur=0,Qn=1,Qu=2,ed=3,td=4,Ih=5;var ea=100,Z0=101,$0=102,K0=103,J0=104,Q0=200,Dh=201,ev=202,tv=203,dp=204,Ds=205,iv=206,rv=207,av=208,nv=209,ov=210,sv=211,lv=212,cv=213,hv=214,Hc=0,kc=1,Gc=2,ro=3,Vc=4,Wc=5,Xc=6,jc=7,pp=0,uv=1,dv=2,yr=0,fp=1,mp=2,gp=3,Fs=4,vp=5,xp=6,yp=7;var _p=300,ba=301,dn=302,eo=303,rc=304,Os=306,ki=1e3,Bi=1001,ao=1002,di=1003,pv=1004;var ko=1005;var At=1006,ac=1007;var $t=1008;var tr=1009,Sp=1010,Mp=1011,no=1012,Fh=1013,_r=1014,Hi=1015,Gt=1016,Oh=1017,Nh=1018,oo=1020,bp=35902,Ns=35899,wp=1021,Us=1022,ri=1023,Hr=1026,Sa=1027,Sr=1028,Uh=1029,Gi=1030,zh=1031;var Bh=1033,xs=33776,ys=33777,_s=33778,Ss=33779,qc=35840,Yc=35841,Zc=35842,$c=35843,Kc=36196,Jc=37492,Qc=37496,eh=37488,th=37489,Ts=37490,ih=37491,rh=37808,ah=37809,nh=37810,oh=37811,sh=37812,lh=37813,ch=37814,hh=37815,uh=37816,dh=37817,ph=37818,fh=37819,mh=37820,gh=37821,vh=36492,xh=36494,yh=36495,_h=36283,Sh=36284,Rs=36285,Mh=36286;var As=2300,bh=2301,nc=2302,id=2303,rd=2400,ad=2401,nd=2402;var fv=3200;var wh=0,mv=1,ci="",Zt="srgb",pn="srgb-linear",Cs="linear",Rt="srgb";var oc=7680;var gv=519,vv=512,xv=513,yv=514,Hh=515,_v=516,Sv=517,kh=518,Mv=519,bv=35044,Ep=35048;var od="300 es",lr=2e3,Ps=2001;function wv(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ev(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function so(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Tv(){let t=so("canvas");return t.style.display="block",t}var sd={},fn=null;function ld(...t){let e="THREE."+t.shift();fn&&fn("log",e,...t)}function Tp(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let i=t[1];i&&i.isStackTrace?t[0]+=" "+i.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function at(...t){t=Tp(t);let e="THREE."+t.shift();if(fn)fn("warn",e,...t);else{let i=t[0];i&&i.isStackTrace}}function nt(...t){t=Tp(t);let e="THREE."+t.shift();if(fn)fn("error",e,...t);else{let i=t[0];i&&i.isStackTrace}}function hn(...t){let e=t.join(" ");e in sd||(sd[e]=!0,at(...t))}function Rv(t,e,i){return new Promise(function(r,a){function n(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var Av={[Hc]:kc,[Gc]:Xc,[Vc]:jc,[ro]:Wc,[kc]:Hc,[Xc]:Gc,[jc]:Vc,[Wc]:ro},Ea=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,t);t.target=null}}},_i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ms=Math.PI/180,Eh=180/Math.PI;function vn(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(_i[t&255]+_i[t>>8&255]+_i[t>>16&255]+_i[t>>24&255]+"-"+_i[e&255]+_i[e>>8&255]+"-"+_i[e>>16&15|64]+_i[e>>24&255]+"-"+_i[i&63|128]+_i[i>>8&255]+"-"+_i[i>>16&255]+_i[i>>24&255]+_i[r&255]+_i[r>>8&255]+_i[r>>16&255]+_i[r>>24&255]).toLowerCase()}function xt(t,e,i){return Math.max(e,Math.min(i,t))}function Cv(t,e){return(t%e+e)%e}function sc(t,e,i){return(1-i)*t+i*e}function kn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:case Uint8ClampedArray:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function zi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Rp=class{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let i=this.x,r=this.y,a=e.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=xt(this.x,e.x,i.x),this.y=xt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=xt(this.x,e,i),this.y=xt(this.y,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(xt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(e)/i;return Math.acos(xt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-e.x,o=this.y-e.y;return this.x=n*r-o*a+e.x,this.y=n*a+o*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rp.prototype.isVector2=!0;var Te=Rp,ei=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,n,o){let s=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],d=a[n+0],u=a[n+1],p=a[n+2],f=a[n+3];if(h!==f||s!==d||l!==u||c!==p){let g=s*d+l*u+c*p+h*f;g<0&&(d=-d,u=-u,p=-p,f=-f,g=-g);let m=1-o;if(g<.9995){let v=Math.acos(g),x=Math.sin(v);m=Math.sin(m*v)/x,o=Math.sin(o*v)/x,s=s*m+d*o,l=l*m+u*o,c=c*m+p*o,h=h*m+f*o}else{s=s*m+d*o,l=l*m+u*o,c=c*m+p*o,h=h*m+f*o;let v=1/Math.sqrt(s*s+l*l+c*c+h*h);s*=v,l*=v,c*=v,h*=v}}t[e]=s,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,a,n){let o=i[r],s=i[r+1],l=i[r+2],c=i[r+3],h=a[n],d=a[n+1],u=a[n+2],p=a[n+3];return t[e]=o*p+c*h+s*u-l*d,t[e+1]=s*p+c*d+l*h-o*u,t[e+2]=l*p+c*u+o*d-s*h,t[e+3]=c*p-o*h-s*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,a=t._z,n=t._order,o=Math.cos,s=Math.sin,l=o(i/2),c=o(r/2),h=o(a/2),d=s(i/2),u=s(r/2),p=s(a/2);switch(n){case"XYZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"YXZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"ZXY":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"ZYX":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"YZX":this._x=d*c*h+l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h-d*u*p;break;case"XZY":this._x=d*c*h-l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h+d*u*p;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],a=e[8],n=e[1],o=e[5],s=e[9],l=e[2],c=e[6],h=e[10],d=i+o+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-s)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>o&&i>h){let u=2*Math.sqrt(1+i-o-h);this._w=(c-s)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-i-h);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(s+c)/u}else{let u=2*Math.sqrt(1+h-i-o);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(s+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,a=t._z,n=t._w,o=e._x,s=e._y,l=e._z,c=e._w;return this._x=i*c+n*o+r*l-a*s,this._y=r*c+n*s+a*o-i*l,this._z=a*c+n*l+i*s-r*o,this._w=n*c-i*o-r*s-a*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,a=t._z,n=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,a=-a,n=-n,o=-o);let s=1-e;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);s=Math.sin(s*l)/c,e=Math.sin(e*l)/c,this._x=this._x*s+i*e,this._y=this._y*s+r*e,this._z=this._z*s+a*e,this._w=this._w*s+n*e,this._onChangeCallback()}else this._x=this._x*s+i*e,this._y=this._y*s+r*e,this._z=this._z*s+a*e,this._w=this._w*s+n*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ap=class{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(cd.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(cd.setFromAxisAngle(e,i))}applyMatrix3(e){let i=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let i=this.x,r=this.y,a=this.z,n=e.elements,o=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*o,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*o,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*o,this}applyQuaternion(e){let i=this.x,r=this.y,a=this.z,n=e.x,o=e.y,s=e.z,l=e.w,c=2*(o*a-s*r),h=2*(s*i-n*a),d=2*(n*r-o*i);return this.x=i+l*c+o*d-s*h,this.y=r+l*h+s*c-n*d,this.z=a+l*d+n*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let i=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=xt(this.x,e.x,i.x),this.y=xt(this.y,e.y,i.y),this.z=xt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=xt(this.x,e,i),this.y=xt(this.y,e,i),this.z=xt(this.z,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(xt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){let r=e.x,a=e.y,n=e.z,o=i.x,s=i.y,l=i.z;return this.x=a*l-n*s,this.y=n*o-r*l,this.z=r*s-a*o,this}projectOnVector(e){let i=e.lengthSq();if(i===0)return this.set(0,0,0);let r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return lc.copy(this).projectOnVector(e),this.sub(lc)}reflect(e){return this.sub(lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(e)/i;return Math.acos(xt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return i*i+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){let a=Math.sin(i)*e;return this.x=a*Math.sin(r),this.y=Math.cos(i)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){let i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ap.prototype.isVector3=!0;var F=Ap,lc=new F,cd=new ei,Cp=class{constructor(e,i,r,a,n,o,s,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,a,n,o,s,l,c)}set(e,i,r,a,n,o,s,l,c){let h=this.elements;return h[0]=e,h[1]=a,h[2]=s,h[3]=i,h[4]=n,h[5]=l,h[6]=r,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let r=e.elements,a=i.elements,n=this.elements,o=r[0],s=r[3],l=r[6],c=r[1],h=r[4],d=r[7],u=r[2],p=r[5],f=r[8],g=a[0],m=a[3],v=a[6],x=a[1],S=a[4],_=a[7],b=a[2],w=a[5],E=a[8];return n[0]=o*g+s*x+l*b,n[3]=o*m+s*S+l*w,n[6]=o*v+s*_+l*E,n[1]=c*g+h*x+d*b,n[4]=c*m+h*S+d*w,n[7]=c*v+h*_+d*E,n[2]=u*g+p*x+f*b,n[5]=u*m+p*S+f*w,n[8]=u*v+p*_+f*E,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],o=e[4],s=e[5],l=e[6],c=e[7],h=e[8];return i*o*h-i*s*c-r*n*h+r*s*l+a*n*c-a*o*l}invert(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],o=e[4],s=e[5],l=e[6],c=e[7],h=e[8],d=h*o-s*c,u=s*l-h*n,p=c*n-o*l,f=i*d+r*u+a*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=d*g,e[1]=(a*c-h*r)*g,e[2]=(s*r-a*o)*g,e[3]=u*g,e[4]=(h*i-a*l)*g,e[5]=(a*n-s*i)*g,e[6]=p*g,e[7]=(r*l-c*i)*g,e[8]=(o*i-r*n)*g,this}transpose(){let e,i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,a,n,o,s){let l=Math.cos(n),c=Math.sin(n);return this.set(r*l,r*c,-r*(l*o+c*s)+o+e,-a*c,a*l,-a*(-c*o+l*s)+s+i,0,0,1),this}scale(e,i){return hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cc.makeScale(e,i)),this}rotate(e){return hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cc.makeRotation(-e)),this}translate(e,i){return hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cc.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){let i=this.elements,r=e.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){let r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cp.prototype.isMatrix3=!0;var gt=Cp,cc=new gt,hd=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pv(){let t={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(a,n,o){return this.enabled===!1||n===o||!n||!o||(this.spaces[n].transfer===Rt&&(a.r=zr(a.r),a.g=zr(a.g),a.b=zr(a.b)),this.spaces[n].primaries!==this.spaces[o].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(a.r=un(a.r),a.g=un(a.g),a.b=un(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ci?Cs:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,o){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return hn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return hn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(a,n)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return t.define({[pn]:{primaries:e,whitePoint:r,transfer:Cs,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:r,transfer:Rt,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),t}var St=Pv();function zr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function un(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Va,Lv=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Va===void 0&&(Va=so("canvas")),Va.width=t.width,Va.height=t.height;let r=Va.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Va}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=so("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=zr(a[n]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zr(e[i]/255)*255):e[i]=zr(e[i]);return{data:e,width:t.width,height:t.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Iv=0,Gh=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,o=r.length;n<o;n++)r[n].isDataTexture?a.push(hc(r[n].image)):a.push(hc(r[n]))}else a=hc(r);i.url=a}return e||(t.images[this.uuid]=i),i}};function hc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Lv.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var Dv=0,uc=new F,bi=class bs extends Ea{constructor(e=bs.DEFAULT_IMAGE,i=bs.DEFAULT_MAPPING,r=Bi,a=Bi,n=At,o=$t,s=ri,l=tr,c=bs.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=vn(),this.name="",this.source=new Gh(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=o,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(uc).x}get height(){return this.source.getSize(uc).y}get depth(){return this.source.getSize(uc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let i in e){let r=e[i];if(r===void 0){at(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){at(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(e){let i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_p)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ki:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ki:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=_p;bi.DEFAULT_ANISOTROPY=1;var Pp=class{constructor(e=0,i=0,r=0,a=1){this.x=e,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,a){return this.x=e,this.y=i,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let i=this.x,r=this.y,a=this.z,n=this.w,o=e.elements;return this.x=o[0]*i+o[4]*r+o[8]*a+o[12]*n,this.y=o[1]*i+o[5]*r+o[9]*a+o[13]*n,this.z=o[2]*i+o[6]*r+o[10]*a+o[14]*n,this.w=o[3]*i+o[7]*r+o[11]*a+o[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,a,n,o=e.elements,s=o[0],l=o[4],c=o[8],h=o[1],d=o[5],u=o[9],p=o[2],f=o[6],g=o[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(u-f)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(u+f)<.1&&Math.abs(s+d+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let v=(s+1)/2,x=(d+1)/2,S=(g+1)/2,_=(l+h)/4,b=(c+p)/4,w=(u+f)/4;return v>x&&v>S?v<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(v),a=_/r,n=b/r):x>S?x<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(x),r=_/a,n=w/a):S<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(S),r=b/n,a=w/n),this.set(r,a,n,i),this}let m=Math.sqrt((f-u)*(f-u)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(f-u)/m,this.y=(c-p)/m,this.z=(h-l)/m,this.w=Math.acos((s+d+g-1)/2),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=xt(this.x,e.x,i.x),this.y=xt(this.y,e.y,i.y),this.z=xt(this.z,e.z,i.z),this.w=xt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=xt(this.x,e,i),this.y=xt(this.y,e,i),this.z=xt(this.z,e,i),this.w=xt(this.w,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(xt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pp.prototype.isVector4=!0;var yt=Pp,Fv=class extends Ea{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new yt(0,0,t,e),this.scissorTest=!1,this.viewport=new yt(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:i.depth},a=new bi(r),n=i.count;for(let o=0;o<n;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Gh(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ct=class extends Fv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Lp=class extends bi{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=di,this.minFilter=di,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var po=class extends bi{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=di,this.minFilter=di,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ip=class Dp{constructor(e,i,r,a,n,o,s,l,c,h,d,u,p,f,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,a,n,o,s,l,c,h,d,u,p,f,g,m)}set(e,i,r,a,n,o,s,l,c,h,d,u,p,f,g,m){let v=this.elements;return v[0]=e,v[4]=i,v[8]=r,v[12]=a,v[1]=n,v[5]=o,v[9]=s,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=u,v[3]=p,v[7]=f,v[11]=g,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dp().fromArray(this.elements)}copy(e){let i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){let i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){let i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let i=this.elements,r=e.elements,a=1/Wa.setFromMatrixColumn(e,0).length(),n=1/Wa.setFromMatrixColumn(e,1).length(),o=1/Wa.setFromMatrixColumn(e,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*o,i[9]=r[9]*o,i[10]=r[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){let i=this.elements,r=e.x,a=e.y,n=e.z,o=Math.cos(r),s=Math.sin(r),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){let u=o*h,p=o*d,f=s*h,g=s*d;i[0]=l*h,i[4]=-l*d,i[8]=c,i[1]=p+f*c,i[5]=u-g*c,i[9]=-s*l,i[2]=g-u*c,i[6]=f+p*c,i[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,g=c*d;i[0]=u+g*s,i[4]=f*s-p,i[8]=o*c,i[1]=o*d,i[5]=o*h,i[9]=-s,i[2]=p*s-f,i[6]=g+u*s,i[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,g=c*d;i[0]=u-g*s,i[4]=-o*d,i[8]=f+p*s,i[1]=p+f*s,i[5]=o*h,i[9]=g-u*s,i[2]=-o*c,i[6]=s,i[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*d,f=s*h,g=s*d;i[0]=l*h,i[4]=f*c-p,i[8]=u*c+g,i[1]=l*d,i[5]=g*c+u,i[9]=p*c-f,i[2]=-c,i[6]=s*l,i[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,f=s*l,g=s*c;i[0]=l*h,i[4]=g-u*d,i[8]=f*d+p,i[1]=d,i[5]=o*h,i[9]=-s*h,i[2]=-c*h,i[6]=p*d+f,i[10]=u-g*d}else if(e.order==="XZY"){let u=o*l,p=o*c,f=s*l,g=s*c;i[0]=l*h,i[4]=-d,i[8]=c*h,i[1]=u*d+g,i[5]=o*h,i[9]=p*d-f,i[2]=f*d-p,i[6]=s*h,i[10]=g*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ov,e,Nv)}lookAt(e,i,r){let a=this.elements;return Xi.subVectors(e,i),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),Zr.crossVectors(r,Xi),Zr.lengthSq()===0&&(Math.abs(r.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),Zr.crossVectors(r,Xi)),Zr.normalize(),Go.crossVectors(Xi,Zr),a[0]=Zr.x,a[4]=Go.x,a[8]=Xi.x,a[1]=Zr.y,a[5]=Go.y,a[9]=Xi.y,a[2]=Zr.z,a[6]=Go.z,a[10]=Xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let r=e.elements,a=i.elements,n=this.elements,o=r[0],s=r[4],l=r[8],c=r[12],h=r[1],d=r[5],u=r[9],p=r[13],f=r[2],g=r[6],m=r[10],v=r[14],x=r[3],S=r[7],_=r[11],b=r[15],w=a[0],E=a[4],y=a[8],M=a[12],A=a[1],T=a[5],P=a[9],z=a[13],N=a[2],U=a[6],H=a[10],B=a[14],W=a[3],G=a[7],k=a[11],V=a[15];return n[0]=o*w+s*A+l*N+c*W,n[4]=o*E+s*T+l*U+c*G,n[8]=o*y+s*P+l*H+c*k,n[12]=o*M+s*z+l*B+c*V,n[1]=h*w+d*A+u*N+p*W,n[5]=h*E+d*T+u*U+p*G,n[9]=h*y+d*P+u*H+p*k,n[13]=h*M+d*z+u*B+p*V,n[2]=f*w+g*A+m*N+v*W,n[6]=f*E+g*T+m*U+v*G,n[10]=f*y+g*P+m*H+v*k,n[14]=f*M+g*z+m*B+v*V,n[3]=x*w+S*A+_*N+b*W,n[7]=x*E+S*T+_*U+b*G,n[11]=x*y+S*P+_*H+b*k,n[15]=x*M+S*z+_*B+b*V,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){let e=this.elements,i=e[0],r=e[4],a=e[8],n=e[12],o=e[1],s=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],f=e[3],g=e[7],m=e[11],v=e[15],x=l*p-c*u,S=s*p-c*d,_=s*u-l*d,b=o*p-c*h,w=o*u-l*h,E=o*d-s*h;return i*(g*x-m*S+v*_)-r*(f*x-m*b+v*w)+a*(f*S-g*b+v*E)-n*(f*_-g*w+m*E)}determinantAffine(){let e=this.elements,i=e[0],r=e[4],a=e[8],n=e[1],o=e[5],s=e[9],l=e[2],c=e[6],h=e[10];return i*(o*h-s*c)-r*(n*h-s*l)+a*(n*c-o*l)}transpose(){let e=this.elements,i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=i,a[14]=r),this}invert(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],o=e[4],s=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],g=e[13],m=e[14],v=e[15],x=i*s-r*o,S=i*l-a*o,_=i*c-n*o,b=r*l-a*s,w=r*c-n*s,E=a*c-n*l,y=h*g-d*f,M=h*m-u*f,A=h*v-p*f,T=d*m-u*g,P=d*v-p*g,z=u*v-p*m,N=x*z-S*P+_*T+b*A-w*M+E*y;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return e[0]=(s*z-l*P+c*T)*U,e[1]=(a*P-r*z-n*T)*U,e[2]=(g*E-m*w+v*b)*U,e[3]=(u*w-d*E-p*b)*U,e[4]=(l*A-o*z-c*M)*U,e[5]=(i*z-a*A+n*M)*U,e[6]=(m*_-f*E-v*S)*U,e[7]=(h*E-u*_+p*S)*U,e[8]=(o*P-s*A+c*y)*U,e[9]=(r*A-i*P-n*y)*U,e[10]=(f*w-g*_+v*x)*U,e[11]=(d*_-h*w-p*x)*U,e[12]=(s*M-o*T-l*y)*U,e[13]=(i*T-r*M+a*y)*U,e[14]=(g*S-f*b-m*x)*U,e[15]=(h*b-d*S+u*x)*U,this}scale(e){let i=this.elements,r=e.x,a=e.y,n=e.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){let i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,o=e.x,s=e.y,l=e.z,c=n*o,h=n*s;return this.set(c*o+r,c*s-a*l,c*l+a*s,0,c*s+a*l,h*s+r,h*l-a*o,0,c*l-a*s,h*l+a*o,n*l*l+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,a,n,o){return this.set(1,r,n,0,e,1,o,0,i,a,1,0,0,0,0,1),this}compose(e,i,r){let a=this.elements,n=i._x,o=i._y,s=i._z,l=i._w,c=n+n,h=o+o,d=s+s,u=n*c,p=n*h,f=n*d,g=o*h,m=o*d,v=s*d,x=l*c,S=l*h,_=l*d,b=r.x,w=r.y,E=r.z;return a[0]=(1-(g+v))*b,a[1]=(p+_)*b,a[2]=(f-S)*b,a[3]=0,a[4]=(p-_)*w,a[5]=(1-(u+v))*w,a[6]=(m+x)*w,a[7]=0,a[8]=(f+S)*E,a[9]=(m-x)*E,a[10]=(1-(u+g))*E,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,i,r){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let o=Wa.set(a[0],a[1],a[2]).length(),s=Wa.set(a[4],a[5],a[6]).length(),l=Wa.set(a[8],a[9],a[10]).length();n<0&&(o=-o),nr.copy(this);let c=1/o,h=1/s,d=1/l;return nr.elements[0]*=c,nr.elements[1]*=c,nr.elements[2]*=c,nr.elements[4]*=h,nr.elements[5]*=h,nr.elements[6]*=h,nr.elements[8]*=d,nr.elements[9]*=d,nr.elements[10]*=d,i.setFromRotationMatrix(nr),r.x=o,r.y=s,r.z=l,this}makePerspective(e,i,r,a,n,o,s=lr,l=!1){let c=this.elements,h=2*n/(i-e),d=2*n/(r-a),u=(i+e)/(i-e),p=(r+a)/(r-a),f,g;if(l)f=n/(o-n),g=o*n/(o-n);else if(s===lr)f=-(o+n)/(o-n),g=-2*o*n/(o-n);else if(s===Ps)f=-o/(o-n),g=-o*n/(o-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,i,r,a,n,o,s=lr,l=!1){let c=this.elements,h=2/(i-e),d=2/(r-a),u=-(i+e)/(i-e),p=-(r+a)/(r-a),f,g;if(l)f=1/(o-n),g=o/(o-n);else if(s===lr)f=-2/(o-n),g=-(o+n)/(o-n);else if(s===Ps)f=-1/(o-n),g=-n/(o-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let i=this.elements,r=e.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){let r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};Ip.prototype.isMatrix4=!0;var Ze=Ip,Wa=new F,nr=new Ze,Ov=new F(0,0,0),Nv=new F(1,1,1),Zr=new F,Go=new F,Xi=new F,dd=new Ze,pd=new ei,Ii=class Fp{constructor(e=0,i=0,r=0,a=Fp.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,a=this._order){return this._x=e,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){let a=e.elements,n=a[0],o=a[4],s=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(xt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(s,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(s,p));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(s,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dd,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return pd.setFromEuler(this),this.setFromQuaternion(pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Vh=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uv=0,fd=new F,Xa=new ei,Lr=new Ze,Vo=new F,Gn=new F,zv=new F,Bv=new ei,md=new F(1,0,0),gd=new F(0,1,0),vd=new F(0,0,1),xd={type:"added"},Hv={type:"removed"},ja={type:"childadded",child:null},dc={type:"childremoved",child:null},Fi=class ws extends Ea{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ws.DEFAULT_UP.clone();let e=new F,i=new Ii,r=new ei,a=new F(1,1,1);function n(){r.setFromEuler(i,!1)}function o(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ze},normalMatrix:{value:new gt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=ws.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ws.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Xa.setFromAxisAngle(e,i),this.quaternion.multiply(Xa),this}rotateOnWorldAxis(e,i){return Xa.setFromAxisAngle(e,i),this.quaternion.premultiply(Xa),this}rotateX(e){return this.rotateOnAxis(md,e)}rotateY(e){return this.rotateOnAxis(gd,e)}rotateZ(e){return this.rotateOnAxis(vd,e)}translateOnAxis(e,i){return fd.copy(e).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(md,e)}translateY(e){return this.translateOnAxis(gd,e)}translateZ(e){return this.translateOnAxis(vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Lr.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Vo.copy(e):Vo.set(e,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Gn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Lr.lookAt(Gn,Vo,this.up):Lr.lookAt(Vo,Gn,this.up),this.quaternion.setFromRotationMatrix(Lr),a&&(Lr.extractRotation(a.matrixWorld),Xa.setFromRotationMatrix(Lr),this.quaternion.premultiply(Xa.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xd),ja.child=e,this.dispatchEvent(ja),ja.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Hv),dc.child=e,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xd),ja.child=e,this.dispatchEvent(ja),ja.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(e,i);if(n!==void 0)return n}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);let a=this.children;for(let n=0,o=a.length;n<o;n++)a[n].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gn,e,zv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gn,Bv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(e)}traverseAncestors(e){let i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let i=e.x,r=e.y,a=e.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let o=0,s=n.length;o<s;o++)n[o].updateWorldMatrix(!1,!0,r)}}toJSON(e){let i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(s=>({...s})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];n(e.shapes,d)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(n(e.materials,this.material[l]));a.material=s}else a.material=n(e.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];a.animations.push(n(e.animations,l))}}if(i){let s=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),f=o(e.nodes);s.length>0&&(r.geometries=s),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),p.length>0&&(r.animations=p),f.length>0&&(r.nodes=f)}return r.object=a,r;function o(s){let l=[];for(let c in s){let h=s[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){let a=e.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fi.DEFAULT_UP=new F(0,1,0);Fi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends Fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},kv={type:"move"},pc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,n=null,o=this._targetRay,s=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){n=!0;for(let f of t.hand.values()){let g=e.getJointPose(f,i),m=this._getHandJoint(l,f);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else s!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kv)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$r={h:0,s:0,l:0},Wo={h:0,s:0,l:0};function fc(t,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?t+(e-t)*6*i:i<1/2?e:i<2/3?t+(e-t)*6*(2/3-i):t}var it=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Zt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,St.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=St.workingColorSpace){return this.r=t,this.g=e,this.b=i,St.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=St.workingColorSpace){if(t=Cv(t,1),e=xt(e,0,1),i=xt(i,0,1),e===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+e):i+e-i*e,n=2*i-a;this.r=fc(n,a,t+1/3),this.g=fc(n,a,t),this.b=fc(n,a,t-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(t,e=Zt){function i(a){a!==void 0&&parseFloat(a)<1&&at("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,n=r[1],o=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:at("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(n===6)return this.setHex(parseInt(a,16),e);at("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Zt){let i=Op[t.toLowerCase()];return i!==void 0?this.setHex(i,e):at("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}copyLinearToSRGB(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zt){return St.workingToColorSpace(Si.copy(this),t),Math.round(xt(Si.r*255,0,255))*65536+Math.round(xt(Si.g*255,0,255))*256+Math.round(xt(Si.b*255,0,255))}getHexString(t=Zt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=St.workingColorSpace){St.workingToColorSpace(Si.copy(this),e);let i=Si.r,r=Si.g,a=Si.b,n=Math.max(i,r,a),o=Math.min(i,r,a),s,l,c=(o+n)/2;if(o===n)s=0,l=0;else{let h=n-o;switch(l=c<=.5?h/(n+o):h/(2-n-o),n){case i:s=(r-a)/h+(r<a?6:0);break;case r:s=(a-i)/h+2;break;case a:s=(i-r)/h+4;break}s/=6}return t.h=s,t.s=l,t.l=c,t}getRGB(t,e=St.workingColorSpace){return St.workingToColorSpace(Si.copy(this),e),t.r=Si.r,t.g=Si.g,t.b=Si.b,t}getStyle(t=Zt){St.workingToColorSpace(Si.copy(this),t);let e=Si.r,i=Si.g,r=Si.b;return t!==Zt?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL($r),this.setHSL($r.h+t,$r.s+e,$r.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($r),t.getHSL(Wo);let i=sc($r.h,Wo.h,e),r=sc($r.s,Wo.s,e),a=sc($r.l,Wo.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new it;it.NAMES=Op;var ta=class extends Fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},or=new F,Ir=new F,mc=new F,Dr=new F,qa=new F,Ya=new F,yd=new F,gc=new F,vc=new F,xc=new F,yc=new yt,_c=new yt,Sc=new yt,on=class sn{constructor(e=new F,i=new F,r=new F){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,a){a.subVectors(r,i),or.subVectors(e,i),a.cross(or);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(e,i,r,a,n){or.subVectors(a,i),Ir.subVectors(r,i),mc.subVectors(e,i);let o=or.dot(or),s=or.dot(Ir),l=or.dot(mc),c=Ir.dot(Ir),h=Ir.dot(mc),d=o*c-s*s;if(d===0)return n.set(0,0,0),null;let u=1/d,p=(c*l-s*h)*u,f=(o*h-s*l)*u;return n.set(1-p-f,f,p)}static containsPoint(e,i,r,a){return this.getBarycoord(e,i,r,a,Dr)===null?!1:Dr.x>=0&&Dr.y>=0&&Dr.x+Dr.y<=1}static getInterpolation(e,i,r,a,n,o,s,l){return this.getBarycoord(e,i,r,a,Dr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Dr.x),l.addScaledVector(o,Dr.y),l.addScaledVector(s,Dr.z),l)}static getInterpolatedAttribute(e,i,r,a,n,o){return yc.setScalar(0),_c.setScalar(0),Sc.setScalar(0),yc.fromBufferAttribute(e,i),_c.fromBufferAttribute(e,r),Sc.fromBufferAttribute(e,a),o.setScalar(0),o.addScaledVector(yc,n.x),o.addScaledVector(_c,n.y),o.addScaledVector(Sc,n.z),o}static isFrontFacing(e,i,r,a){return or.subVectors(r,i),Ir.subVectors(e,i),or.cross(Ir).dot(a)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,a){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,i,r,a){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return or.subVectors(this.c,this.b),Ir.subVectors(this.a,this.b),or.cross(Ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return sn.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,a,n){return sn.getInterpolation(e,this.a,this.b,this.c,i,r,a,n)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){let r=this.a,a=this.b,n=this.c,o,s;qa.subVectors(a,r),Ya.subVectors(n,r),gc.subVectors(e,r);let l=qa.dot(gc),c=Ya.dot(gc);if(l<=0&&c<=0)return i.copy(r);vc.subVectors(e,a);let h=qa.dot(vc),d=Ya.dot(vc);if(h>=0&&d<=h)return i.copy(a);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),i.copy(r).addScaledVector(qa,o);xc.subVectors(e,n);let p=qa.dot(xc),f=Ya.dot(xc);if(f>=0&&p<=f)return i.copy(n);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return s=c/(c-f),i.copy(r).addScaledVector(Ya,s);let m=h*f-p*d;if(m<=0&&d-h>=0&&p-f>=0)return yd.subVectors(n,a),s=(d-h)/(d-h+(p-f)),i.copy(a).addScaledVector(yd,s);let v=1/(m+g+u);return o=g*v,s=u*v,i.copy(r).addScaledVector(qa,o).addScaledVector(Ya,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(sr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(sr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=sr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let n=0,o=a.count;n<o;n++)t.isMesh===!0?t.getVertexPosition(n,sr):sr.fromBufferAttribute(a,n),sr.applyMatrix4(t.matrixWorld),this.expandByPoint(sr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xo.copy(i.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}let r=t.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sr),sr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vn),jo.subVectors(this.max,Vn),Za.subVectors(t.a,Vn),$a.subVectors(t.b,Vn),Ka.subVectors(t.c,Vn),Kr.subVectors($a,Za),Jr.subVectors(Ka,$a),ga.subVectors(Za,Ka);let e=[0,-Kr.z,Kr.y,0,-Jr.z,Jr.y,0,-ga.z,ga.y,Kr.z,0,-Kr.x,Jr.z,0,-Jr.x,ga.z,0,-ga.x,-Kr.y,Kr.x,0,-Jr.y,Jr.x,0,-ga.y,ga.x,0];return!Mc(e,Za,$a,Ka,jo)||(e=[1,0,0,0,1,0,0,0,1],!Mc(e,Za,$a,Ka,jo))?!1:(qo.crossVectors(Kr,Jr),e=[qo.x,qo.y,qo.z],Mc(e,Za,$a,Ka,jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fr=[new F,new F,new F,new F,new F,new F,new F,new F],sr=new F,Xo=new ti,Za=new F,$a=new F,Ka=new F,Kr=new F,Jr=new F,ga=new F,Vn=new F,jo=new F,qo=new F,va=new F;function Mc(t,e,i,r,a){for(let n=0,o=t.length-3;n<=o;n+=3){va.fromArray(t,n);let s=a.x*Math.abs(va.x)+a.y*Math.abs(va.y)+a.z*Math.abs(va.z),l=e.dot(va),c=i.dot(va),h=r.dot(va);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>s)return!1}return!0}var Nr=Gv();function Gv(){let t=new ArrayBuffer(4),e=new Float32Array(t),i=new Uint32Array(t),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(r[l]=1024>>-c-14,r[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(r[l]=c+15<<10,r[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,n[l]=c|h}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(s[l]=1024);return{floatView:e,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:o,offsetTable:s}}function Vv(t){Math.abs(t)>65504&&at("DataUtils.toHalfFloat(): Value out of range."),t=xt(t,-65504,65504),Nr.floatView[0]=t;let e=Nr.uint32View[0],i=e>>23&511;return Nr.baseTable[i]+((e&8388607)>>Nr.shiftTable[i])}function Wv(t){let e=t>>10;return Nr.uint32View[0]=Nr.mantissaTable[Nr.offsetTable[e]+(t&1023)]+Nr.exponentTable[e],Nr.floatView[0]}var Np=class{static toHalfFloat(t){return Vv(t)}static fromHalfFloat(t){return Wv(t)}},Qt=new F,Yo=new Te,Xv=0,mt=class extends Ea{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bv,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yo.fromBufferAttribute(this,e),Yo.applyMatrix3(t),this.setXY(e,Yo.x,Yo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qt.fromBufferAttribute(this,e),Qt.applyMatrix3(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qt.fromBufferAttribute(this,e),Qt.applyMatrix4(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qt.fromBufferAttribute(this,e),Qt.applyNormalMatrix(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qt.fromBufferAttribute(this,e),Qt.transformDirection(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=zi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=zi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=zi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=zi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=zi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=zi(e,this.array),i=zi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=zi(e,this.array),i=zi(i,this.array),r=zi(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=zi(e,this.array),i=zi(i,this.array),r=zi(r,this.array),a=zi(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var zs=class extends mt{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var Up=class extends mt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zp=class extends mt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ue=class extends mt{constructor(t,e,i){super(new Float32Array(t),e,i)}},jv=new ti,Wn=new F,bc=new F,Wi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jv.setFromPoints(t).getCenter(i);let r=0;for(let a=0,n=t.length;a<n;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wn.subVectors(t,this.center);let e=Wn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Wn,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wn.copy(t.center).add(bc)),this.expandByPoint(Wn.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qv=0,er=new Ze,wc=new Fi,Ja=new F,ji=new ti,Xn=new ti,li=new F,ht=class Bp extends Ea{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wv(e)?zp:Up)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new gt().getNormalMatrix(e);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return er.makeRotationFromQuaternion(e),this.applyMatrix4(er),this}rotateX(e){return er.makeRotationX(e),this.applyMatrix4(er),this}rotateY(e){return er.makeRotationY(e),this.applyMatrix4(er),this}rotateZ(e){return er.makeRotationZ(e),this.applyMatrix4(er),this}translate(e,i,r){return er.makeTranslation(e,i,r),this.applyMatrix4(er),this}scale(e,i,r){return er.makeScale(e,i,r),this.applyMatrix4(er),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ja).negate(),this.translate(Ja.x,Ja.y,Ja.z),this}setFromPoints(e){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=e.length;a<n;a++){let o=e[a];r.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(r,3))}else{let r=Math.min(e.length,i.count);for(let a=0;a<r;a++){let n=e[a];i.setXYZ(a,n.x,n.y,n.z||0)}e.length>i.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];ji.setFromBufferAttribute(n),this.morphTargetsRelative?(li.addVectors(this.boundingBox.min,ji.min),this.boundingBox.expandByPoint(li),li.addVectors(this.boundingBox.max,ji.max),this.boundingBox.expandByPoint(li)):(this.boundingBox.expandByPoint(ji.min),this.boundingBox.expandByPoint(ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let r=this.boundingSphere.center;if(ji.setFromBufferAttribute(e),i)for(let n=0,o=i.length;n<o;n++){let s=i[n];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(li.addVectors(ji.min,Xn.min),ji.expandByPoint(li),li.addVectors(ji.max,Xn.max),ji.expandByPoint(li)):(ji.expandByPoint(Xn.min),ji.expandByPoint(Xn.max))}ji.getCenter(r);let a=0;for(let n=0,o=e.count;n<o;n++)li.fromBufferAttribute(e,n),a=Math.max(a,r.distanceToSquared(li));if(i)for(let n=0,o=i.length;n<o;n++){let s=i[n],l=this.morphTargetsRelative;for(let c=0,h=s.count;c<h;c++)li.fromBufferAttribute(s,c),l&&(Ja.fromBufferAttribute(e,c),li.add(Ja)),a=Math.max(a,r.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==r.count)&&(o=new mt(new Float32Array(4*r.count),4),this.setAttribute("tangent",o));let s=[],l=[];for(let y=0;y<r.count;y++)s[y]=new F,l[y]=new F;let c=new F,h=new F,d=new F,u=new Te,p=new Te,f=new Te,g=new F,m=new F;function v(y,M,A){c.fromBufferAttribute(r,y),h.fromBufferAttribute(r,M),d.fromBufferAttribute(r,A),u.fromBufferAttribute(n,y),p.fromBufferAttribute(n,M),f.fromBufferAttribute(n,A),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let T=1/(p.x*f.y-f.x*p.y);isFinite(T)&&(g.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(T),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(T),s[y].add(g),s[M].add(g),s[A].add(g),l[y].add(m),l[M].add(m),l[A].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let y=0,M=x.length;y<M;++y){let A=x[y],T=A.start,P=A.count;for(let z=T,N=T+P;z<N;z+=3)v(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let S=new F,_=new F,b=new F,w=new F;function E(y){b.fromBufferAttribute(a,y),w.copy(b);let M=s[y];S.copy(M),S.sub(b.multiplyScalar(b.dot(M))).normalize(),_.crossVectors(w,M);let A=_.dot(l[y])<0?-1:1;o.setXYZW(y,S.x,S.y,S.z,A)}for(let y=0,M=x.length;y<M;++y){let A=x[y],T=A.start,P=A.count;for(let z=T,N=T+P;z<N;z+=3)E(e.getX(z+0)),E(e.getX(z+1)),E(e.getX(z+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new mt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,p=r.count;u<p;u++)r.setXYZ(u,0,0,0);let a=new F,n=new F,o=new F,s=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),g=e.getX(u+1),m=e.getX(u+2);a.fromBufferAttribute(i,f),n.fromBufferAttribute(i,g),o.fromBufferAttribute(i,m),h.subVectors(o,n),d.subVectors(a,n),h.cross(d),s.fromBufferAttribute(r,f),l.fromBufferAttribute(r,g),c.fromBufferAttribute(r,m),s.add(h),l.add(h),c.add(h),r.setXYZ(f,s.x,s.y,s.z),r.setXYZ(g,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=i.count;u<p;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),o.fromBufferAttribute(i,u+2),h.subVectors(o,n),d.subVectors(a,n),h.cross(d),r.setXYZ(u+0,h.x,h.y,h.z),r.setXYZ(u+1,h.x,h.y,h.z),r.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)li.fromBufferAttribute(e,i),li.normalize(),e.setXYZ(i,li.x,li.y,li.z)}toNonIndexed(){function e(s,l){let c=s.array,h=s.itemSize,d=s.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){s.isInterleavedBufferAttribute?p=l[g]*s.data.stride+s.offset:p=l[g]*h;for(let v=0;v<h;v++)u[f++]=c[p++]}return new mt(u,h,d)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Bp,r=this.index.array,a=this.attributes;for(let s in a){let l=a[s],c=e(l,r);i.setAttribute(s,c)}let n=this.morphAttributes;for(let s in n){let l=[],c=n[s];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,r);l.push(p)}i.morphAttributes[s]=l}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,l=o.length;s<l;s++){let c=o[s];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(a[l]=h,n=!0)}n&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let a=e.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(i))}let n=e.morphAttributes;for(let c in n){let h=[],d=n[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var iT=new F;var Ec=new F,Yv=new F,Zv=new gt,qi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Ec.subVectors(i,e).cross(Yv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Ec),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let n=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:e.copy(t.start).addScaledVector(r,n)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Zv.getNormalMatrix(t),r=this.coplanarPoint(Ec).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},$v=0,ia=class extends Ea{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=Qn,this.side=Br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dp,this.blendDst=Ds,this.blendEquation=ea,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){at(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){at(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let o in a){let s=a[o];delete s.metadata,n.push(s)}return n}if(e){let a=r(t.textures),n=r(t.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new it().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Te().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var rT=new F,aT=new F,nT=new F,oT=new Te,sT=new Te,lT=new Ze,cT=new F,hT=new F,uT=new F,dT=new Te,pT=new Te,fT=new Te;var mT=new F,gT=new F;var Or=new F,Tc=new F,Zo=new F,$o=new F,ir=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Or)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Or.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Or.copy(this.origin).addScaledVector(this.direction,e),Or.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Tc.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),$o.copy(this.origin).sub(Tc);let a=t.distanceTo(e)*.5,n=-this.direction.dot(Zo),o=$o.dot(this.direction),s=-$o.dot(Zo),l=$o.lengthSq(),c=Math.abs(1-n*n),h,d,u,p;if(c>0)if(h=n*s-o,d=n*o-s,p=a*c,h>=0)if(d>=-p)if(d<=p){let f=1/c;h*=f,d*=f,u=h*(h+n*d+2*o)+d*(n*h+d+2*s)+l}else d=a,h=Math.max(0,-(n*d+o)),u=-h*h+d*(d+2*s)+l;else d=-a,h=Math.max(0,-(n*d+o)),u=-h*h+d*(d+2*s)+l;else d<=-p?(h=Math.max(0,-(-n*a+o)),d=h>0?-a:Math.min(Math.max(-a,-s),a),u=-h*h+d*(d+2*s)+l):d<=p?(h=0,d=Math.min(Math.max(-a,-s),a),u=d*(d+2*s)+l):(h=Math.max(0,-(n*a+o)),d=h>0?a:Math.min(Math.max(-a,-s),a),u=-h*h+d*(d+2*s)+l);else d=n>0?-a:a,h=Math.max(0,-(n*d+o)),u=-h*h+d*(d+2*s)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Tc).addScaledVector(Zo,d),u}intersectSphere(t,e){if(t.radius<0)return null;Or.subVectors(t.center,this.origin);let i=Or.dot(this.direction),r=Or.dot(Or)-i*i,a=t.radius*t.radius;if(r>a)return null;let n=Math.sqrt(a-r),o=i-n,s=i+n;return s<0?null:o<0?this.at(s,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,n,o,s,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),c>=0?(a=(t.min.y-d.y)*c,n=(t.max.y-d.y)*c):(a=(t.max.y-d.y)*c,n=(t.min.y-d.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(o=(t.min.z-d.z)*h,s=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,s=(t.min.z-d.z)*h),i>s||o>r)||((o>i||i!==i)&&(i=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Or)!==null}intersectTriangle(t,e,i,r,a){let n=this.origin,o=this.direction,s=o.x,l=o.y,c=o.z,h=t.x-n.x,d=t.y-n.y,u=t.z-n.z,p=e.x-n.x,f=e.y-n.y,g=e.z-n.z,m=i.x-n.x,v=i.y-n.y,x=i.z-n.z,S=Math.abs(s),_=Math.abs(l),b=Math.abs(c),w,E,y,M,A,T,P,z,N,U,H,B;if(S>=_&&S>=b?(y=s,T=h,N=p,B=m,s>=0?(w=l,E=c,M=d,A=u,P=f,z=g,U=v,H=x):(w=c,E=l,M=u,A=d,P=g,z=f,U=x,H=v)):_>=b?(y=l,T=d,N=f,B=v,l>=0?(w=c,E=s,M=u,A=h,P=g,z=p,U=x,H=m):(w=s,E=c,M=h,A=u,P=p,z=g,U=m,H=x)):(y=c,T=u,N=g,B=x,c>=0?(w=s,E=l,M=h,A=d,P=p,z=f,U=m,H=v):(w=l,E=s,M=d,A=h,P=f,z=p,U=v,H=m)),y===0)return null;let W=w/y,G=E/y,k=1/y,V=M-W*T,j=A-G*T,q=P-W*N,se=z-G*N,oe=U-W*B,Z=H-G*B,re=oe*se-Z*q,ue=V*Z-j*oe,we=q*j-se*V;if(r){if(re<0||ue<0||we<0)return null}else if((re<0||ue<0||we<0)&&(re>0||ue>0||we>0))return null;let Ie=re+ue+we;if(Ie===0)return null;let $=k*(re*T+ue*N+we*B);return(Ie>0?$<0:$>0)?null:this.at($/Ie,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends ia{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=pp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_d=new Ze,xa=new ir,Ko=new Wi,Sd=new F,Jo=new F,Qo=new F,es=new F,Rc=new F,ts=new F,Md=new F,is=new F,$e=class extends Fi{constructor(t=new ht,e=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){ts.set(0,0,0);for(let s=0,l=a.length;s<l;s++){let c=o[s],h=a[s];c!==0&&(Rc.fromBufferAttribute(h,t),n?ts.addScaledVector(Rc,c):ts.addScaledVector(Rc.sub(e),c))}e.add(ts)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ko.copy(i.boundingSphere),Ko.applyMatrix4(a),xa.copy(t.ray).recast(t.near),!(Ko.containsPoint(xa.origin)===!1&&(xa.intersectSphere(Ko,Sd)===null||xa.origin.distanceToSquared(Sd)>(t.far-t.near)**2))&&(_d.copy(a).invert(),xa.copy(t.ray).applyMatrix4(_d),!(i.boundingBox!==null&&xa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xa)))}_computeIntersections(t,e,i){let r,a=this.geometry,n=this.material,o=a.index,s=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,d=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(n))for(let p=0,f=d.length;p<f;p++){let g=d[p],m=n[g.materialIndex],v=Math.max(g.start,u.start),x=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,_=x;S<_;S+=3){let b=o.getX(S),w=o.getX(S+1),E=o.getX(S+2);r=rs(this,m,t,i,l,c,h,b,w,E),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),f=Math.min(o.count,u.start+u.count);for(let g=p,m=f;g<m;g+=3){let v=o.getX(g),x=o.getX(g+1),S=o.getX(g+2);r=rs(this,n,t,i,l,c,h,v,x,S),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}else if(s!==void 0)if(Array.isArray(n))for(let p=0,f=d.length;p<f;p++){let g=d[p],m=n[g.materialIndex],v=Math.max(g.start,u.start),x=Math.min(s.count,Math.min(g.start+g.count,u.start+u.count));for(let S=v,_=x;S<_;S+=3){let b=S,w=S+1,E=S+2;r=rs(this,m,t,i,l,c,h,b,w,E),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),f=Math.min(s.count,u.start+u.count);for(let g=p,m=f;g<m;g+=3){let v=g,x=g+1,S=g+2;r=rs(this,n,t,i,l,c,h,v,x,S),r&&(r.faceIndex=Math.floor(g/3),e.push(r))}}}};function Kv(t,e,i,r,a,n,o,s){let l;if(e.side===Mi?l=r.intersectTriangle(o,n,a,!0,s):l=r.intersectTriangle(a,n,o,e.side===Br,s),l===null)return null;is.copy(s),is.applyMatrix4(t.matrixWorld);let c=i.ray.origin.distanceTo(is);return c<i.near||c>i.far?null:{distance:c,point:is.clone(),object:t}}function rs(t,e,i,r,a,n,o,s,l,c){t.getVertexPosition(s,Jo),t.getVertexPosition(l,Qo),t.getVertexPosition(c,es);let h=Kv(t,e,i,r,Jo,Qo,es,Md);if(h){let d=new F;on.getBarycoord(Md,Jo,Qo,es,d),a&&(h.uv=on.getInterpolatedAttribute(a,s,l,c,d,new Te)),n&&(h.uv1=on.getInterpolatedAttribute(n,s,l,c,d,new Te)),o&&(h.normal=on.getInterpolatedAttribute(o,s,l,c,d,new F),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let u={a:s,b:l,c,normal:new F,materialIndex:0};on.getNormal(Jo,Qo,es,u.normal),h.face=u,h.barycoord=d}return h}var vT=new yt,xT=new yt,yT=new yt,_T=new yt,ST=new Ze,MT=new F,bT=new Wi,wT=new Ze,ET=new ir;var Kt=class extends bi{constructor(t=null,e=1,i=1,r,a,n,o,s,l=di,c=di,h,d){super(null,n,o,s,l,c,r,a,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},TT=new Ze,RT=new Ze;var Vi=class extends mt{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qa=new Ze,bd=new Ze,as=[],wd=new ti,Jv=new Ze,jn=new $e,qn=new Wi,fo=class extends $e{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Jv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qa),wd.copy(t.boundingBox).applyMatrix4(Qa),this.boundingBox.union(wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qa),qn.copy(t.boundingSphere).applyMatrix4(Qa),this.boundingSphere.union(qn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=t*a+1;for(let o=0;o<i.length;o++)i[o]=r[n+o]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(jn.geometry=this.geometry,jn.material=this.material,jn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qn.copy(this.boundingSphere),qn.applyMatrix4(i),t.ray.intersectsSphere(qn)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Qa),bd.multiplyMatrices(i,Qa),jn.matrixWorld=bd,jn.raycast(t,as);for(let n=0,o=as.length;n<o;n++){let s=as[n];s.instanceId=a,s.object=this,e.push(s)}as.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kt(new Float32Array(r*this.count),r,this.count,Sr,Hi));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let o=this.geometry.morphTargetsRelative?1:1-n,s=r*t;return a[s]=o,a.set(i,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ya=new Wi,Qv=new Te(.5,.5),ns=new F,Di=class{constructor(t=new qi,e=new qi,i=new qi,r=new qi,a=new qi,n=new qi){this.planes=[t,e,i,r,a,n]}set(t,e,i,r,a,n){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(n),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=lr,i=!1){let r=this.planes,a=t.elements,n=a[0],o=a[1],s=a[2],l=a[3],c=a[4],h=a[5],d=a[6],u=a[7],p=a[8],f=a[9],g=a[10],m=a[11],v=a[12],x=a[13],S=a[14],_=a[15];if(r[0].setComponents(l-n,u-c,m-p,_-v).normalize(),r[1].setComponents(l+n,u+c,m+p,_+v).normalize(),r[2].setComponents(l+o,u+h,m+f,_+x).normalize(),r[3].setComponents(l-o,u-h,m-f,_-x).normalize(),i)r[4].setComponents(s,d,g,S).normalize(),r[5].setComponents(l-s,u-d,m-g,_-S).normalize();else if(r[4].setComponents(l-s,u-d,m-g,_-S).normalize(),e===lr)r[5].setComponents(l+s,u+d,m+g,_+S).normalize();else if(e===Ps)r[5].setComponents(s,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ya.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ya.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ya)}intersectsSprite(t){ya.center.set(0,0,0);let e=Qv.distanceTo(t.center);return ya.radius=.7071067811865476+e,ya.applyMatrix4(t.matrixWorld),this.intersectsSphere(ya)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(ns.x=r.normal.x>0?t.max.x:t.min.x,ns.y=r.normal.y>0?t.max.y:t.min.y,ns.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ns)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ed=new Ze,e1=class Hp{constructor(){this.coordinateSystem=lr,this._frustums=[],this._count=0}setFromArrayCamera(e){let i=e.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];Ed.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Di),r[a].setFromProjectionMatrix(Ed,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}intersectsObject(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let i=this._frustums,r=e._frustums;for(let a=0;a<e._count;a++)i[a]===void 0&&(i[a]=new Di),i[a].copy(r[a]);return this._count=e._count,this}clone(){return new Hp().copy(this)}};var t1=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];n.push(o),this.index++,o.start=t,o.count=e,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},AT=new Ze,CT=new it(1,1,1),PT=new Di,LT=new e1,IT=new ti,DT=new Wi,FT=new F,OT=new F,NT=new F,UT=new t1,zT=new $e;var BT=new F,HT=new F,kT=new Ze,GT=new ir,VT=new Wi,WT=new F,XT=new F;var jT=new F,qT=new F;var i1=class extends ia{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Td=new Ze,Th=new ir,os=new Wi,ss=new F,kp=class extends Fi{constructor(t=new ht,e=new i1){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,a=t.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),os.copy(i.boundingSphere),os.applyMatrix4(r),os.radius+=a,t.ray.intersectsSphere(os)===!1)return;Td.copy(r).invert(),Th.copy(t.ray).applyMatrix4(Td);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,l=i.index,c=i.attributes.position;if(l!==null){let h=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=h,p=d;u<p;u++){let f=l.getX(u);ss.fromBufferAttribute(c,f),Rd(ss,f,s,r,t,e,this)}}else{let h=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let u=h,p=d;u<p;u++)ss.fromBufferAttribute(c,u),Rd(ss,u,s,r,t,e,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Rd(t,e,i,r,a,n,o){let s=Th.distanceSqToPoint(t);if(s<i){let l=new F;Th.closestPointToPoint(t,l),l.applyMatrix4(r);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;n.push({distance:c,distanceToRay:Math.sqrt(s),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xn=class extends bi{constructor(t=[],e=ba,i,r,a,n,o,s,l,c){super(t,e,i,r,a,n,o,s,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var lo=class extends bi{constructor(t,e,i=_r,r,a,n,o=di,s=di,l,c=Hr,h=1){if(c!==Hr&&c!==Sa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,r,a,n,o,s,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},r1=class extends lo{constructor(t,e=_r,i=ba,r,a,n=di,o=di,s,l=Hr){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,r,a,n,o,s,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gp=class extends bi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ei=class Vp extends ht{constructor(e=1,i=1,r=1,a=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:o};let s=this;a=Math.floor(a),n=Math.floor(n),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;f("z","y","x",-1,-1,r,i,e,o,n,0),f("z","y","x",1,-1,r,i,-e,o,n,1),f("x","z","y",1,1,e,r,i,a,o,2),f("x","z","y",1,-1,e,r,-i,a,o,3),f("x","y","z",1,-1,e,i,r,a,n,4),f("x","y","z",-1,-1,e,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(d,2));function f(g,m,v,x,S,_,b,w,E,y,M){let A=_/E,T=b/y,P=_/2,z=b/2,N=w/2,U=E+1,H=y+1,B=0,W=0,G=new F;for(let k=0;k<H;k++){let V=k*T-z;for(let j=0;j<U;j++){let q=j*A-P;G[g]=q*x,G[m]=V*S,G[v]=N,c.push(G.x,G.y,G.z),G[g]=0,G[m]=0,G[v]=w>0?1:-1,h.push(G.x,G.y,G.z),d.push(j/E),d.push(1-k/y),B+=1}}for(let k=0;k<y;k++)for(let V=0;V<E;V++){let j=u+V+U*k,q=u+V+U*(k+1),se=u+(V+1)+U*(k+1),oe=u+(V+1)+U*k;l.push(j,q,oe),l.push(q,se,oe),W+=6}s.addGroup(p,W,M),p+=W,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vp(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},a1=class Wp extends ht{constructor(e=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let o=[],s=[],l=[],c=[],h=i/2,d=Math.PI/2*e,u=i,p=2*d+u,f=r*2+n,g=a+1,m=new F,v=new F;for(let x=0;x<=f;x++){let S=0,_=0,b=0,w=0;if(x<=r){let M=x/r,A=M*Math.PI/2;_=-h-e*Math.cos(A),b=e*Math.sin(A),w=-e*Math.cos(A),S=M*d}else if(x<=r+n){let M=(x-r)/n;_=-h+M*i,b=e,w=0,S=d+M*u}else{let M=(x-r-n)/r,A=M*Math.PI/2;_=h+e*Math.sin(A),b=e*Math.cos(A),w=e*Math.sin(A),S=d+u+M*d}let E=Math.max(0,Math.min(1,S/p)),y=0;x===0?y=.5/a:x===f&&(y=-.5/a);for(let M=0;M<=a;M++){let A=M/a,T=A*Math.PI*2,P=Math.sin(T),z=Math.cos(T);v.x=-b*z,v.y=_,v.z=b*P,s.push(v.x,v.y,v.z),m.set(-b*z,w,b*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+y,E)}if(x>0){let M=(x-1)*g;for(let A=0;A<a;A++){let T=M+A,P=M+A+1,z=x*g+A,N=x*g+A+1;o.push(T,P,z),o.push(P,N,z)}}}this.setIndex(o),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wp(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},n1=class Xp extends ht{constructor(e=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],o=[],s=[],l=[],c=new F,h=new Te;o.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=i;d++,u+=3){let p=r+d/i*a;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),s.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(s,3)),this.setAttribute("uv",new Ue(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xp(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bs=class jp extends ht{constructor(e=1,i=1,r=1,a=32,n=1,o=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:o,thetaStart:s,thetaLength:l};let c=this;a=Math.floor(a),n=Math.floor(n);let h=[],d=[],u=[],p=[],f=0,g=[],m=r/2,v=0;x(),o===!1&&(e>0&&S(!0),i>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(p,2));function x(){let _=new F,b=new F,w=0,E=(i-e)/r;for(let y=0;y<=n;y++){let M=[],A=y/n,T=A*(i-e)+e;for(let P=0;P<=a;P++){let z=P/a,N=z*l+s,U=Math.sin(N),H=Math.cos(N);b.x=T*U,b.y=-A*r+m,b.z=T*H,d.push(b.x,b.y,b.z),_.set(U,E,H).normalize(),u.push(_.x,_.y,_.z),p.push(z,1-A),M.push(f++)}g.push(M)}for(let y=0;y<a;y++)for(let M=0;M<n;M++){let A=g[M][y],T=g[M+1][y],P=g[M+1][y+1],z=g[M][y+1];(e>0||M!==0)&&(h.push(A,T,z),w+=3),(i>0||M!==n-1)&&(h.push(T,P,z),w+=3)}c.addGroup(v,w,0),v+=w}function S(_){let b=f,w=new Te,E=new F,y=0,M=_===!0?e:i,A=_===!0?1:-1;for(let P=1;P<=a;P++)d.push(0,m*A,0),u.push(0,A,0),p.push(.5,.5),f++;let T=f;for(let P=0;P<=a;P++){let z=P/a*l+s,N=Math.cos(z),U=Math.sin(z);E.x=M*U,E.y=m*A,E.z=M*N,d.push(E.x,E.y,E.z),u.push(0,A,0),w.x=N*.5+.5,w.y=U*.5*A+.5,p.push(w.x,w.y),f++}for(let P=0;P<a;P++){let z=b+P,N=T+P;_===!0?h.push(N,N+1,z):h.push(N+1,N,z),y+=3}c.addGroup(v,y,_===!0?1:2),v+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},o1=class qp extends Bs{constructor(e=1,i=1,r=32,a=1,n=!1,o=0,s=Math.PI*2){super(0,e,i,r,a,n,o,s),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:o,thetaLength:s}}static fromJSON(e){return new qp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mo=class Yp extends ht{constructor(e=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:r,detail:a};let n=[],o=[];s(a),c(r),h(),this.setAttribute("position",new Ue(n,3)),this.setAttribute("normal",new Ue(n.slice(),3)),this.setAttribute("uv",new Ue(o,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function s(x){let S=new F,_=new F,b=new F;for(let w=0;w<i.length;w+=3)p(i[w+0],S),p(i[w+1],_),p(i[w+2],b),l(S,_,b,x)}function l(x,S,_,b){let w=b+1,E=[];for(let y=0;y<=w;y++){E[y]=[];let M=x.clone().lerp(_,y/w),A=S.clone().lerp(_,y/w),T=w-y;for(let P=0;P<=T;P++)P===0&&y===w?E[y][P]=M:E[y][P]=M.clone().lerp(A,P/T)}for(let y=0;y<w;y++)for(let M=0;M<2*(w-y)-1;M++){let A=Math.floor(M/2);M%2===0?(u(E[y][A+1]),u(E[y+1][A]),u(E[y][A])):(u(E[y][A+1]),u(E[y+1][A+1]),u(E[y+1][A]))}}function c(x){let S=new F;for(let _=0;_<n.length;_+=3)S.x=n[_+0],S.y=n[_+1],S.z=n[_+2],S.normalize().multiplyScalar(x),n[_+0]=S.x,n[_+1]=S.y,n[_+2]=S.z}function h(){let x=new F;for(let S=0;S<n.length;S+=3){x.x=n[S+0],x.y=n[S+1],x.z=n[S+2];let _=m(x)/2/Math.PI+.5,b=v(x)/Math.PI+.5;o.push(_,1-b)}f(),d()}function d(){for(let x=0;x<o.length;x+=6){let S=o[x+0],_=o[x+2],b=o[x+4],w=Math.max(S,_,b),E=Math.min(S,_,b);w>.9&&E<.1&&(S<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function u(x){n.push(x.x,x.y,x.z)}function p(x,S){let _=x*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function f(){let x=new F,S=new F,_=new F,b=new F,w=new Te,E=new Te,y=new Te;for(let M=0,A=0;M<n.length;M+=9,A+=6){x.set(n[M+0],n[M+1],n[M+2]),S.set(n[M+3],n[M+4],n[M+5]),_.set(n[M+6],n[M+7],n[M+8]),w.set(o[A+0],o[A+1]),E.set(o[A+2],o[A+3]),y.set(o[A+4],o[A+5]),b.copy(x).add(S).add(_).divideScalar(3);let T=m(b);g(w,A+0,x,T),g(E,A+2,S,T),g(y,A+4,_,T)}}function g(x,S,_,b){b<0&&x.x===1&&(o[S]=x.x-1),_.x===0&&_.z===0&&(o[S]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function v(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yp(e.vertices,e.indices,e.radius,e.detail)}},s1=class Zp extends mo{constructor(e=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,o,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Zp(e.radius,e.detail)}},ls=new F,cs=new F,Ac=new F,hs=new on,l1=class extends ht{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(Ms*e),a=t.getIndex(),n=t.getAttribute("position"),o=a?a.count:n.count,s=[0,0,0],l=["a","b","c"],c=new Array(3),h={},d=[];for(let u=0;u<o;u+=3){a?(s[0]=a.getX(u),s[1]=a.getX(u+1),s[2]=a.getX(u+2)):(s[0]=u,s[1]=u+1,s[2]=u+2);let{a:p,b:f,c:g}=hs;if(p.fromBufferAttribute(n,s[0]),f.fromBufferAttribute(n,s[1]),g.fromBufferAttribute(n,s[2]),hs.getNormal(Ac),c[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,c[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,c[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let m=0;m<3;m++){let v=(m+1)%3,x=c[m],S=c[v],_=hs[l[m]],b=hs[l[v]],w=`${x}_${S}`,E=`${S}_${x}`;E in h&&h[E]?(Ac.dot(h[E].normal)<=r&&(d.push(_.x,_.y,_.z),d.push(b.x,b.y,b.z)),h[E]=null):w in h||(h[w]={index0:s[m],index1:s[v],normal:Ac.clone()})}}for(let u in h)if(h[u]){let{index0:p,index1:f}=h[u];ls.fromBufferAttribute(n,p),cs.fromBufferAttribute(n,f),d.push(ls.x,ls.y,ls.z),d.push(cs.x,cs.y,cs.z)}this.setAttribute("position",new Ue(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Mr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),a=0;e.push(0);for(let n=1;n<=t;n++)i=this.getPoint(n/t),a+=i.distanceTo(r),e.push(a),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,a=i.length,n;e?n=e:n=t*i[a-1];let o=0,s=a-1,l;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),l=i[r]-n,l<0)o=r+1;else if(l>0)s=r-1;else{s=r;break}if(r=s,i[r]===n)return r/(a-1);let c=i[r],h=i[r+1]-c,d=(n-c)/h;return(r+d)/(a-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),o=e||(a.isVector2?new Te:new F);return o.copy(n).sub(a).normalize(),o}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,r=[],a=[],n=[],o=new F,s=new Ze;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new F)}a[0]=new F,n[0]=new F;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),n[0].crossVectors(r[0],a[0]);for(let u=1;u<=t;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(xt(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(s.makeRotationAxis(o,p))}n[u].crossVectors(r[u],a[u])}if(e===!0){let u=Math.acos(xt(a[0].dot(a[t]),-1,1));u/=t,r[0].dot(o.crossVectors(a[0],a[t]))>0&&(u=-u);for(let p=1;p<=t;p++)a[p].applyMatrix4(s.makeRotationAxis(r[p],u*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Wh=class extends Mr{constructor(t=0,e=0,i=1,r=1,a=0,n=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=o,this.aRotation=s}getPoint(t,e=new Te){let i=e,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+t*a,s=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=s-this.aX,u=l-this.aY;s=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return i.set(s,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},c1=class extends Wh{constructor(t,e,i,r,a,n){super(t,e,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Xh(){let t=0,e=0,i=0,r=0;function a(n,o,s,l){t=n,e=s,i=-3*n+3*o-2*s-l,r=2*n-2*o+s+l}return{initCatmullRom:function(n,o,s,l,c){a(o,s,c*(s-n),c*(l-o))},initNonuniformCatmullRom:function(n,o,s,l,c,h,d){let u=(o-n)/c-(s-n)/(c+h)+(s-o)/h,p=(s-o)/h-(l-o)/(h+d)+(l-s)/d;u*=h,p*=h,a(o,s,u,p)},calc:function(n){let o=n*n,s=o*n;return t+e*n+i*o+r*s}}}var Ad=new F,Cd=new F,Cc=new Xh,Pc=new Xh,Lc=new Xh,h1=class extends Mr{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new F){let i=e,r=this.points,a=r.length,n=(a-(this.closed?0:1))*t,o=Math.floor(n),s=n-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:s===0&&o===a-1&&(o=a-2,s=1);let l,c;this.closed||o>0?l=r[(o-1)%a]:(Cd.subVectors(r[0],r[1]).add(r[0]),l=Cd);let h=r[o%a],d=r[(o+1)%a];if(this.closed||o+2<a?c=r[(o+2)%a]:(Ad.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=Ad),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),u),f=Math.pow(h.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(c),u);f<1e-4&&(f=1),p<1e-4&&(p=f),g<1e-4&&(g=f),Cc.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,p,f,g),Pc.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,p,f,g),Lc.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,p,f,g)}else this.curveType==="catmullrom"&&(Cc.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),Pc.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),Lc.initCatmullRom(l.z,h.z,d.z,c.z,this.tension));return i.set(Cc.calc(s),Pc.calc(s),Lc.calc(s)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new F().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pd(t,e,i,r,a){let n=(r-e)*.5,o=(a-i)*.5,s=t*t,l=t*s;return(2*i-2*r+n+o)*l+(-3*i+3*r-2*n-o)*s+n*t+i}function u1(t,e){let i=1-t;return i*i*e}function d1(t,e){return 2*(1-t)*t*e}function p1(t,e){return t*t*e}function to(t,e,i,r){return u1(t,e)+d1(t,i)+p1(t,r)}function f1(t,e){let i=1-t;return i*i*i*e}function m1(t,e){let i=1-t;return 3*i*i*t*e}function g1(t,e){return 3*(1-t)*t*t*e}function v1(t,e){return t*t*t*e}function io(t,e,i,r,a){return f1(t,e)+m1(t,i)+g1(t,r)+v1(t,a)}var $p=class extends Mr{constructor(t=new Te,e=new Te,i=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Te){let i=e,r=this.v0,a=this.v1,n=this.v2,o=this.v3;return i.set(io(t,r.x,a.x,n.x,o.x),io(t,r.y,a.y,n.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},x1=class extends Mr{constructor(t=new F,e=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new F){let i=e,r=this.v0,a=this.v1,n=this.v2,o=this.v3;return i.set(io(t,r.x,a.x,n.x,o.x),io(t,r.y,a.y,n.y,o.y),io(t,r.z,a.z,n.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kp=class extends Mr{constructor(t=new Te,e=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Te){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Te){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},y1=class extends Mr{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jp=class extends Mr{constructor(t=new Te,e=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Te){let i=e,r=this.v0,a=this.v1,n=this.v2;return i.set(to(t,r.x,a.x,n.x),to(t,r.y,a.y,n.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qp=class extends Mr{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,r=this.v0,a=this.v1,n=this.v2;return i.set(to(t,r.x,a.x,n.x),to(t,r.y,a.y,n.y),to(t,r.z,a.z,n.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ef=class extends Mr{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Te){let i=e,r=this.points,a=(r.length-1)*t,n=Math.floor(a),o=a-n,s=r[n===0?n:n-1],l=r[n],c=r[n>r.length-2?r.length-1:n+1],h=r[n>r.length-3?r.length-1:n+2];return i.set(Pd(o,s.x,l.x,c.x,h.x),Pd(o,s.y,l.y,c.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Te().fromArray(r))}return this}},Ls=Object.freeze({__proto__:null,ArcCurve:c1,CatmullRomCurve3:h1,CubicBezierCurve:$p,CubicBezierCurve3:x1,EllipseCurve:Wh,LineCurve:Kp,LineCurve3:y1,QuadraticBezierCurve:Jp,QuadraticBezierCurve3:Qp,SplineCurve:ef}),_1=class extends Mr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ls[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,o=this.curves[a],s=o.getLength(),l=s===0?0:1-n/s;return o.getPointAt(l,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],o=n.isEllipseCurve?t*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?t*n.points.length:t,s=n.getPoints(o);for(let l=0;l<s.length;l++){let c=s[l];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Ls[r.type]().fromJSON(r))}return this}},Ld=class extends _1{constructor(t){super(),this.type="Path",this.currentPoint=new Te,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Kp(this.currentPoint.clone(),new Te(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let a=new Jp(this.currentPoint.clone(),new Te(t,e),new Te(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,a,n){let o=new $p(this.currentPoint.clone(),new Te(t,e),new Te(i,r),new Te(a,n));return this.curves.push(o),this.currentPoint.set(a,n),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ef(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,a,n){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(t+o,e+s,i,r,a,n),this}absarc(t,e,i,r,a,n){return this.absellipse(t,e,i,i,r,a,n),this}ellipse(t,e,i,r,a,n,o,s){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,i,r,a,n,o,s),this}absellipse(t,e,i,r,a,n,o,s){let l=new Wh(t,e,i,r,a,n,o,s);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},tf=class extends Ld{constructor(t){super(t),this.uuid=vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Ld().fromJSON(r))}return this}};function S1(t,e,i=2){let r=e&&e.length,a=r?e[0]*i:t.length,n=rf(t,0,a,i,!0),o=[];if(!n||n.next===n.prev)return o;let s,l,c;if(r&&(n=T1(t,e,n,i)),t.length>80*i){s=t[0],l=t[1];let h=s,d=l;for(let u=i;u<a;u+=i){let p=t[u],f=t[u+1];p<s&&(s=p),f<l&&(l=f),p>h&&(h=p),f>d&&(d=f)}c=Math.max(h-s,d-l),c=c!==0?32767/c:0}return co(n,o,i,s,l,c,0),o}function rf(t,e,i,r,a){let n;if(a===U1(t,e,i,r)>0)for(let o=e;o<i;o+=r)n=Id(o/r|0,t[o],t[o+1],n);else for(let o=i-r;o>=e;o-=r)n=Id(o/r|0,t[o],t[o+1],n);return n&&mn(n,n.next)&&(uo(n),n=n.next),n}function wa(t,e){if(!t)return t;e||(e=t);let i=t,r;do if(r=!1,!i.steiner&&(mn(i,i.next)||kt(i.prev,i,i.next)===0)){if(uo(i),i=e=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==e);return e}function co(t,e,i,r,a,n,o){if(!t)return;!o&&n&&L1(t,r,a,n);let s=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(n?b1(t,r,a,n):M1(t)){e.push(l.i,t.i,c.i),uo(t),t=c.next,s=c.next;continue}if(t=c,t===s){o?o===1?(t=w1(wa(t),e),co(t,e,i,r,a,n,2)):o===2&&E1(t,e,i,r,a,n):co(wa(t),e,i,r,a,n,1);break}}}function M1(t){let e=t.prev,i=t,r=t.next;if(kt(e,i,r)>=0)return!1;let a=e.x,n=i.x,o=r.x,s=e.y,l=i.y,c=r.y,h=Math.min(a,n,o),d=Math.min(s,l,c),u=Math.max(a,n,o),p=Math.max(s,l,c),f=r.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&Kn(a,s,n,l,o,c,f.x,f.y)&&kt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function b1(t,e,i,r){let a=t.prev,n=t,o=t.next;if(kt(a,n,o)>=0)return!1;let s=a.x,l=n.x,c=o.x,h=a.y,d=n.y,u=o.y,p=Math.min(s,l,c),f=Math.min(h,d,u),g=Math.max(s,l,c),m=Math.max(h,d,u),v=Rh(p,f,e,i,r),x=Rh(g,m,e,i,r),S=t.prevZ,_=t.nextZ;for(;S&&S.z>=v&&_&&_.z<=x;){if(S.x>=p&&S.x<=g&&S.y>=f&&S.y<=m&&S!==a&&S!==o&&Kn(s,h,l,d,c,u,S.x,S.y)&&kt(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==a&&_!==o&&Kn(s,h,l,d,c,u,_.x,_.y)&&kt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=v;){if(S.x>=p&&S.x<=g&&S.y>=f&&S.y<=m&&S!==a&&S!==o&&Kn(s,h,l,d,c,u,S.x,S.y)&&kt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=g&&_.y>=f&&_.y<=m&&_!==a&&_!==o&&Kn(s,h,l,d,c,u,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function w1(t,e){let i=t;do{let r=i.prev,a=i.next.next;!mn(r,a)&&nf(r,i,i.next,a)&&ho(r,a)&&ho(a,r)&&(e.push(r.i,i.i,a.i),uo(i),uo(i.next),i=t=a),i=i.next}while(i!==t);return wa(i)}function E1(t,e,i,r,a,n){let o=t;do{let s=o.next.next;for(;s!==o.prev;){if(o.i!==s.i&&F1(o,s)){let l=of(o,s);o=wa(o,o.next),l=wa(l,l.next),co(o,e,i,r,a,n,0),co(l,e,i,r,a,n,0);return}s=s.next}o=o.next}while(o!==t)}function T1(t,e,i,r){let a=[];for(let n=0,o=e.length;n<o;n++){let s=e[n]*r,l=n<o-1?e[n+1]*r:t.length,c=rf(t,s,l,r,!1);c===c.next&&(c.steiner=!0),a.push(D1(c))}a.sort(R1);for(let n=0;n<a.length;n++)i=A1(a[n],i);return i}function R1(t,e){let i=t.x-e.x;if(i===0&&(i=t.y-e.y,i===0)){let r=(t.next.y-t.y)/(t.next.x-t.x),a=(e.next.y-e.y)/(e.next.x-e.x);i=r-a}return i}function A1(t,e){let i=C1(t,e);if(!i)return e;let r=of(i,t);return wa(r,r.next),wa(i,i.next)}function C1(t,e){let i=e,r=t.x,a=t.y,n=-1/0,o;if(mn(t,i))return i;do{if(mn(t,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,o=i.x<i.next.x?i:i.next,d===r))return o}i=i.next}while(i!==e);if(!o)return null;let s=o,l=o.x,c=o.y,h=1/0;i=o;do{if(r>=i.x&&i.x>=l&&r!==i.x&&af(a<c?r:n,a,l,c,a<c?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);ho(i,t)&&(d<h||d===h&&(i.x>o.x||i.x===o.x&&P1(o,i)))&&(o=i,h=d)}i=i.next}while(i!==s);return o}function P1(t,e){return kt(t.prev,t,e.prev)<0&&kt(e.next,t,t.next)<0}function L1(t,e,i,r){let a=t;do a.z===0&&(a.z=Rh(a.x,a.y,e,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,I1(a)}function I1(t){let e,i=1;do{let r=t,a;t=null;let n=null;for(e=0;r;){e++;let o=r,s=0;for(let c=0;c<i&&(s++,o=o.nextZ,!!o);c++);let l=i;for(;s>0||l>0&&o;)s!==0&&(l===0||!o||r.z<=o.z)?(a=r,r=r.nextZ,s--):(a=o,o=o.nextZ,l--),n?n.nextZ=a:t=a,a.prevZ=n,n=a;r=o}n.nextZ=null,i*=2}while(e>1);return t}function Rh(t,e,i,r,a){return t=(t-i)*a|0,e=(e-r)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function D1(t){let e=t,i=t;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==t);return i}function af(t,e,i,r,a,n,o,s){return(a-o)*(e-s)>=(t-o)*(n-s)&&(t-o)*(r-s)>=(i-o)*(e-s)&&(i-o)*(n-s)>=(a-o)*(r-s)}function Kn(t,e,i,r,a,n,o,s){return!(t===o&&e===s)&&af(t,e,i,r,a,n,o,s)}function F1(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!O1(t,e)&&(ho(t,e)&&ho(e,t)&&N1(t,e)&&(kt(t.prev,t,e.prev)||kt(t,e.prev,e))||mn(t,e)&&kt(t.prev,t,t.next)>0&&kt(e.prev,e,e.next)>0)}function kt(t,e,i){return(e.y-t.y)*(i.x-e.x)-(e.x-t.x)*(i.y-e.y)}function mn(t,e){return t.x===e.x&&t.y===e.y}function nf(t,e,i,r){let a=ds(kt(t,e,i)),n=ds(kt(t,e,r)),o=ds(kt(i,r,t)),s=ds(kt(i,r,e));return!!(a!==n&&o!==s||a===0&&us(t,i,e)||n===0&&us(t,r,e)||o===0&&us(i,t,r)||s===0&&us(i,e,r))}function us(t,e,i){return e.x<=Math.max(t.x,i.x)&&e.x>=Math.min(t.x,i.x)&&e.y<=Math.max(t.y,i.y)&&e.y>=Math.min(t.y,i.y)}function ds(t){return t>0?1:t<0?-1:0}function O1(t,e){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==e.i&&i.next.i!==e.i&&nf(i,i.next,t,e))return!0;i=i.next}while(i!==t);return!1}function ho(t,e){return kt(t.prev,t,t.next)<0?kt(t,e,t.next)>=0&&kt(t,t.prev,e)>=0:kt(t,e,t.prev)<0||kt(t,t.next,e)<0}function N1(t,e){let i=t,r=!1,a=(t.x+e.x)/2,n=(t.y+e.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r}function of(t,e){let i=Ah(t.i,t.x,t.y),r=Ah(e.i,e.x,e.y),a=t.next,n=e.prev;return t.next=e,e.prev=t,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Id(t,e,i,r){let a=Ah(t,e,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function uo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Ah(t,e,i){return{i:t,x:e,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function U1(t,e,i,r){let a=0;for(let n=e,o=i-r;n<i;n+=r)a+=(t[o]-t[n])*(t[n+1]+t[o+1]),o=n;return a}var z1=class{static triangulate(t,e,i=2){return S1(t,e,i)}},Ma=class sf{static area(e){let i=e.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=e[a].x*e[n].y-e[n].x*e[a].y;return r*.5}static isClockWise(e){return sf.area(e)<0}static triangulateShape(e,i){let r=[],a=[],n=[];Dd(e),Fd(r,e);let o=e.length;i.forEach(Dd);for(let l=0;l<i.length;l++)a.push(o),o+=i[l].length,Fd(r,i[l]);let s=z1.triangulate(r,a);for(let l=0;l<s.length;l+=3)n.push(s.slice(l,l+3));return n}};function Dd(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Fd(t,e){for(let i=0;i<e.length;i++)t.push(e[i].x),t.push(e[i].y)}var B1=class lf extends ht{constructor(e=new tf([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:i},e=Array.isArray(e)?e:[e];let r=this,a=[],n=[];for(let s=0,l=e.length;s<l;s++){let c=e[s];o(c)}this.setAttribute("position",new Ue(a,3)),this.setAttribute("uv",new Ue(n,2)),this.computeVertexNormals();function o(s){let l=[],c=i.curveSegments!==void 0?i.curveSegments:12,h=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,u=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,f=i.bevelSize!==void 0?i.bevelSize:p-.1,g=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,v=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:H1,S,_=!1,b,w,E,y;if(v){S=v.getSpacedPoints(h),_=!0,u=!1;let ae=v.isCatmullRomCurve3?v.closed:!1;b=v.computeFrenetFrames(h,ae),w=new F,E=new F,y=new F}u||(m=0,p=0,f=0,g=0);let M=s.extractPoints(c),A=M.shape,T=M.holes;if(!Ma.isClockWise(A)){A=A.reverse();for(let ae=0,ie=T.length;ae<ie;ae++){let pe=T[ae];Ma.isClockWise(pe)&&(T[ae]=pe.reverse())}}function P(ae){let ie=10000000000000001e-36,pe=ae[0];for(let me=1;me<=ae.length;me++){let Re=me%ae.length,Ce=ae[Re],Ae=Ce.x-pe.x,L=Ce.y-pe.y,O=Ae*Ae+L*L,I=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(pe.x),Math.abs(pe.y)),K=ie*I*I;if(O<=K){ae.splice(Re,1),me--;continue}pe=Ce}}P(A),T.forEach(P);let z=T.length,N=A;for(let ae=0;ae<z;ae++){let ie=T[ae];A=A.concat(ie)}function U(ae,ie,pe){return ie||nt("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ie,pe)}let H=A.length;function B(ae,ie,pe){let me,Re,Ce,Ae=ae.x-ie.x,L=ae.y-ie.y,O=pe.x-ae.x,I=pe.y-ae.y,K=Ae*Ae+L*L,he=Ae*I-L*O;if(Math.abs(he)>Number.EPSILON){let ve=Math.sqrt(K),C=Math.sqrt(O*O+I*I),R=ie.x-L/ve,X=ie.y+Ae/ve,te=pe.x-I/C,ce=pe.y+O/C,ge=((te-R)*I-(ce-X)*O)/(Ae*I-L*O);me=R+Ae*ge-ae.x,Re=X+L*ge-ae.y;let Me=me*me+Re*Re;if(Me<=2)return new Te(me,Re);Ce=Math.sqrt(Me/2)}else{let ve=!1;Ae>Number.EPSILON?O>Number.EPSILON&&(ve=!0):Ae<-Number.EPSILON?O<-Number.EPSILON&&(ve=!0):Math.sign(L)===Math.sign(I)&&(ve=!0),ve?(me=-L,Re=Ae,Ce=Math.sqrt(K)):(me=Ae,Re=L,Ce=Math.sqrt(K/2))}return new Te(me/Ce,Re/Ce)}let W=[];for(let ae=0,ie=N.length,pe=ie-1,me=ae+1;ae<ie;ae++,pe++,me++)pe===ie&&(pe=0),me===ie&&(me=0),W[ae]=B(N[ae],N[pe],N[me]);let G=[],k,V=W.concat();for(let ae=0,ie=z;ae<ie;ae++){let pe=T[ae];k=[];for(let me=0,Re=pe.length,Ce=Re-1,Ae=me+1;me<Re;me++,Ce++,Ae++)Ce===Re&&(Ce=0),Ae===Re&&(Ae=0),k[me]=B(pe[me],pe[Ce],pe[Ae]);G.push(k),V=V.concat(k)}let j;if(m===0)j=Ma.triangulateShape(N,T);else{let ae=[],ie=[];for(let pe=0;pe<m;pe++){let me=pe/m,Re=p*Math.cos(me*Math.PI/2),Ce=f*Math.sin(me*Math.PI/2)+g;for(let Ae=0,L=N.length;Ae<L;Ae++){let O=U(N[Ae],W[Ae],Ce);ue(O.x,O.y,-Re),me===0&&ae.push(O)}for(let Ae=0,L=z;Ae<L;Ae++){let O=T[Ae];k=G[Ae];let I=[];for(let K=0,he=O.length;K<he;K++){let ve=U(O[K],k[K],Ce);ue(ve.x,ve.y,-Re),me===0&&I.push(ve)}me===0&&ie.push(I)}}j=Ma.triangulateShape(ae,ie)}let q=j.length,se=f+g;for(let ae=0;ae<H;ae++){let ie=u?U(A[ae],V[ae],se):A[ae];_?(E.copy(b.normals[0]).multiplyScalar(ie.x),w.copy(b.binormals[0]).multiplyScalar(ie.y),y.copy(S[0]).add(E).add(w),ue(y.x,y.y,y.z)):ue(ie.x,ie.y,0)}for(let ae=1;ae<=h;ae++)for(let ie=0;ie<H;ie++){let pe=u?U(A[ie],V[ie],se):A[ie];_?(E.copy(b.normals[ae]).multiplyScalar(pe.x),w.copy(b.binormals[ae]).multiplyScalar(pe.y),y.copy(S[ae]).add(E).add(w),ue(y.x,y.y,y.z)):ue(pe.x,pe.y,d/h*ae)}for(let ae=m-1;ae>=0;ae--){let ie=ae/m,pe=p*Math.cos(ie*Math.PI/2),me=f*Math.sin(ie*Math.PI/2)+g;for(let Re=0,Ce=N.length;Re<Ce;Re++){let Ae=U(N[Re],W[Re],me);ue(Ae.x,Ae.y,d+pe)}for(let Re=0,Ce=T.length;Re<Ce;Re++){let Ae=T[Re];k=G[Re];for(let L=0,O=Ae.length;L<O;L++){let I=U(Ae[L],k[L],me);_?ue(I.x,I.y+S[h-1].y,S[h-1].x+pe):ue(I.x,I.y,d+pe)}}}oe(),Z();function oe(){let ae=a.length/3;if(u){let ie=0,pe=H*ie;for(let me=0;me<q;me++){let Re=j[me];we(Re[2]+pe,Re[1]+pe,Re[0]+pe)}ie=h+m*2,pe=H*ie;for(let me=0;me<q;me++){let Re=j[me];we(Re[0]+pe,Re[1]+pe,Re[2]+pe)}}else{for(let ie=0;ie<q;ie++){let pe=j[ie];we(pe[2],pe[1],pe[0])}for(let ie=0;ie<q;ie++){let pe=j[ie];we(pe[0]+H*h,pe[1]+H*h,pe[2]+H*h)}}r.addGroup(ae,a.length/3-ae,0)}function Z(){let ae=a.length/3,ie=0;re(N,ie),ie+=N.length;for(let pe=0,me=T.length;pe<me;pe++){let Re=T[pe];re(Re,ie),ie+=Re.length}r.addGroup(ae,a.length/3-ae,1)}function re(ae,ie){let pe=ae.length;for(;--pe>=0;){let me=pe,Re=pe-1;Re<0&&(Re=ae.length-1);for(let Ce=0,Ae=h+m*2;Ce<Ae;Ce++){let L=H*Ce,O=H*(Ce+1),I=ie+me+L,K=ie+Re+L,he=ie+Re+O,ve=ie+me+O;Ie(I,K,he,ve)}}}function ue(ae,ie,pe){l.push(ae),l.push(ie),l.push(pe)}function we(ae,ie,pe){$(ae),$(ie),$(pe);let me=a.length/3,Re=x.generateTopUV(r,a,me-3,me-2,me-1);fe(Re[0]),fe(Re[1]),fe(Re[2])}function Ie(ae,ie,pe,me){$(ae),$(ie),$(me),$(ie),$(pe),$(me);let Re=a.length/3,Ce=x.generateSideWallUV(r,a,Re-6,Re-3,Re-2,Re-1);fe(Ce[0]),fe(Ce[1]),fe(Ce[3]),fe(Ce[1]),fe(Ce[2]),fe(Ce[3])}function $(ae){a.push(l[ae*3+0]),a.push(l[ae*3+1]),a.push(l[ae*3+2])}function fe(ae){n.push(ae.x),n.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return k1(i,r,e)}static fromJSON(e,i){let r=[];for(let n=0,o=e.shapes.length;n<o;n++){let s=i[e.shapes[n]];r.push(s)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Ls[a.type]().fromJSON(a)),new lf(r,e.options)}},H1={generateTopUV:function(t,e,i,r,a){let n=e[i*3],o=e[i*3+1],s=e[r*3],l=e[r*3+1],c=e[a*3],h=e[a*3+1];return[new Te(n,o),new Te(s,l),new Te(c,h)]},generateSideWallUV:function(t,e,i,r,a,n){let o=e[i*3],s=e[i*3+1],l=e[i*3+2],c=e[r*3],h=e[r*3+1],d=e[r*3+2],u=e[a*3],p=e[a*3+1],f=e[a*3+2],g=e[n*3],m=e[n*3+1],v=e[n*3+2];return Math.abs(s-h)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-d),new Te(u,1-f),new Te(g,1-v)]:[new Te(s,1-l),new Te(h,1-d),new Te(p,1-f),new Te(m,1-v)]}};function k1(t,e,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let n=t[r];i.shapes.push(n.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},e),e.extrudePath!==void 0&&(i.options.extrudePath=e.extrudePath.toJSON()),i}var jh=class cf extends mo{constructor(e=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new cf(e.radius,e.detail)}},G1=class hf extends ht{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=xt(a,0,Math.PI*2);let n=[],o=[],s=[],l=[],c=[],h=1/i,d=new F,u=new Te,p=new F,f=new F,g=new F,m=0,v=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=v*1,p.y=-m,p.z=v*0,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,v=e[x+1].y-e[x].y,p.x=v*1,p.y=-m,p.z=v*0,f.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(f)}for(let x=0;x<=i;x++){let S=r+x*h*a,_=Math.sin(S),b=Math.cos(S);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*_,d.y=e[w].y,d.z=e[w].x*b,o.push(d.x,d.y,d.z),u.x=x/i,u.y=w/(e.length-1),s.push(u.x,u.y);let E=l[3*w+0]*_,y=l[3*w+1],M=l[3*w+0]*b;c.push(E,y,M)}}for(let x=0;x<i;x++)for(let S=0;S<e.length-1;S++){let _=S+x*e.length,b=_,w=_+e.length,E=_+e.length+1,y=_+1;n.push(b,w,y),n.push(E,y,w)}this.setIndex(n),this.setAttribute("position",new Ue(o,3)),this.setAttribute("uv",new Ue(s,2)),this.setAttribute("normal",new Ue(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hf(e.points,e.segments,e.phiStart,e.phiLength)}},V1=class uf extends mo{constructor(e=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new uf(e.radius,e.detail)}},Yi=class df extends ht{constructor(e=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:a};let n=e/2,o=i/2,s=Math.floor(r),l=Math.floor(a),c=s+1,h=l+1,d=e/s,u=i/l,p=[],f=[],g=[],m=[];for(let v=0;v<h;v++){let x=v*u-o;for(let S=0;S<c;S++){let _=S*d-n;f.push(_,-x,0),g.push(0,0,1),m.push(S/s),m.push(1-v/l)}}for(let v=0;v<l;v++)for(let x=0;x<s;x++){let S=x+c*v,_=x+c*(v+1),b=x+1+c*(v+1),w=x+1+c*v;p.push(S,_,w),p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(g,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new df(e.width,e.height,e.widthSegments,e.heightSegments)}},qh=class pf extends ht{constructor(e=.5,i=1,r=32,a=1,n=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:o},r=Math.max(3,r),a=Math.max(1,a);let s=[],l=[],c=[],h=[],d=e,u=(i-e)/a,p=new F,f=new Te;for(let g=0;g<=a;g++){for(let m=0;m<=r;m++){let v=n+m/r*o;p.x=d*Math.cos(v),p.y=d*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/i+1)/2,f.y=(p.y/i+1)/2,h.push(f.x,f.y)}d+=u}for(let g=0;g<a;g++){let m=g*(r+1);for(let v=0;v<r;v++){let x=v+m,S=x,_=x+r+1,b=x+r+2,w=x+1;s.push(S,_,w),s.push(_,b,w)}}this.setIndex(s),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},W1=class ff extends ht{constructor(e=new tf([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:i};let r=[],a=[],n=[],o=[],s=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(s,l,h),s+=l,l=0;this.setIndex(r),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(n,3)),this.setAttribute("uv",new Ue(o,2));function c(h){let d=a.length/3,u=h.extractPoints(i),p=u.shape,f=u.holes;Ma.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,v=f.length;m<v;m++){let x=f[m];Ma.isClockWise(x)===!0&&(f[m]=x.reverse())}let g=Ma.triangulateShape(p,f);for(let m=0,v=f.length;m<v;m++){let x=f[m];p=p.concat(x)}for(let m=0,v=p.length;m<v;m++){let x=p[m];a.push(x.x,x.y,0),n.push(0,0,1),o.push(x.x,x.y)}for(let m=0,v=g.length;m<v;m++){let x=g[m],S=x[0]+d,_=x[1]+d,b=x[2]+d;r.push(S,_,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes;return X1(i,e)}static fromJSON(e,i){let r=[];for(let a=0,n=e.shapes.length;a<n;a++){let o=i[e.shapes[a]];r.push(o)}return new ff(r,e.curveSegments)}};function X1(t,e){if(e.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];e.shapes.push(a.uuid)}else e.shapes.push(t.uuid);return e}var Yh=class mf extends ht{constructor(e=1,i=32,r=16,a=0,n=Math.PI*2,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:o,thetaLength:s},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(o+s,Math.PI),c=0,h=[],d=new F,u=new F,p=[],f=[],g=[],m=[];for(let v=0;v<=r;v++){let x=[],S=v/r,_=o+S*s,b=e*Math.cos(_),w=Math.sqrt(e*e-b*b),E=0;v===0&&o===0?E=.5/i:v===r&&l===Math.PI&&(E=-.5/i);for(let y=0;y<=i;y++){let M=y/i,A=a+M*n;d.x=-w*Math.cos(A),d.y=b,d.z=w*Math.sin(A),f.push(d.x,d.y,d.z),u.copy(d).normalize(),g.push(u.x,u.y,u.z),m.push(M+E,1-S),x.push(c++)}h.push(x)}for(let v=0;v<r;v++)for(let x=0;x<i;x++){let S=h[v][x+1],_=h[v][x],b=h[v+1][x],w=h[v+1][x+1];(v!==0||o>0)&&p.push(S,_,w),(v!==r-1||l<Math.PI)&&p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new Ue(f,3)),this.setAttribute("normal",new Ue(g,3)),this.setAttribute("uv",new Ue(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},j1=class gf extends mo{constructor(e=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,e,i),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new gf(e.radius,e.detail)}},q1=class vf extends ht{constructor(e=1,i=.4,r=12,a=48,n=Math.PI*2,o=0,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:o,thetaLength:s},r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=new F,p=new F,f=new F;for(let g=0;g<=r;g++){let m=o+g/r*s;for(let v=0;v<=a;v++){let x=v/a*n;p.x=(e+i*Math.cos(m))*Math.cos(x),p.y=(e+i*Math.cos(m))*Math.sin(x),p.z=i*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(p,u).normalize(),h.push(f.x,f.y,f.z),d.push(v/a),d.push(g/r)}}for(let g=1;g<=r;g++)for(let m=1;m<=a;m++){let v=(a+1)*g+m-1,x=(a+1)*(g-1)+m-1,S=(a+1)*(g-1)+m,_=(a+1)*g+m;l.push(v,x,_),l.push(x,S,_)}this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(h,3)),this.setAttribute("uv",new Ue(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vf(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Y1=class xf extends ht{constructor(e=1,i=.4,r=64,a=8,n=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:i,tubularSegments:r,radialSegments:a,p:n,q:o},r=Math.floor(r),a=Math.floor(a);let s=[],l=[],c=[],h=[],d=new F,u=new F,p=new F,f=new F,g=new F,m=new F,v=new F;for(let S=0;S<=r;++S){let _=S/r*n*Math.PI*2;x(_,n,o,e,p),x(_+.01,n,o,e,f),m.subVectors(f,p),v.addVectors(f,p),g.crossVectors(m,v),v.crossVectors(g,m),g.normalize(),v.normalize();for(let b=0;b<=a;++b){let w=b/a*Math.PI*2,E=-i*Math.cos(w),y=i*Math.sin(w);d.x=p.x+(E*v.x+y*g.x),d.y=p.y+(E*v.y+y*g.y),d.z=p.z+(E*v.z+y*g.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(S/r),h.push(b/a)}}for(let S=1;S<=r;S++)for(let _=1;_<=a;_++){let b=(a+1)*(S-1)+(_-1),w=(a+1)*S+(_-1),E=(a+1)*S+_,y=(a+1)*(S-1)+_;s.push(b,w,y),s.push(w,E,y)}this.setIndex(s),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(h,2));function x(S,_,b,w,E){let y=Math.cos(S),M=Math.sin(S),A=b/_*S,T=Math.cos(A);E.x=w*(2+T)*.5*y,E.y=w*(2+T)*M*.5,E.z=w*Math.sin(A)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xf(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Z1=class yf extends ht{constructor(e=new Qp(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:r,radialSegments:a,closed:n};let o=e.computeFrenetFrames(i,n);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let s=new F,l=new F,c=new Te,h=new F,d=[],u=[],p=[],f=[];g(),this.setIndex(f),this.setAttribute("position",new Ue(d,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(p,2));function g(){for(let S=0;S<i;S++)m(S);m(n===!1?i:0),x(),v()}function m(S){h=e.getPointAt(S/i,h);let _=o.normals[S],b=o.binormals[S];for(let w=0;w<=a;w++){let E=w/a*Math.PI*2,y=Math.sin(E),M=-Math.cos(E);l.x=M*_.x+y*b.x,l.y=M*_.y+y*b.y,l.z=M*_.z+y*b.z,l.normalize(),u.push(l.x,l.y,l.z),s.x=h.x+r*l.x,s.y=h.y+r*l.y,s.z=h.z+r*l.z,d.push(s.x,s.y,s.z)}}function v(){for(let S=1;S<=i;S++)for(let _=1;_<=a;_++){let b=(a+1)*(S-1)+(_-1),w=(a+1)*S+(_-1),E=(a+1)*S+_,y=(a+1)*(S-1)+_;f.push(b,w,y),f.push(w,E,y)}}function x(){for(let S=0;S<=i;S++)for(let _=0;_<=a;_++)c.x=S/i,c.y=_/a,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new yf(new Ls[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},$1=class extends ht{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,r=new F,a=new F;if(t.index!==null){let n=t.attributes.position,o=t.index,s=t.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=s.length;l<c;++l){let h=s[l],d=h.start,u=h.count;for(let p=d,f=d+u;p<f;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),v=o.getX(p+(g+1)%3);r.fromBufferAttribute(n,m),a.fromBufferAttribute(n,v),Od(r,a,i)===!0&&(e.push(r.x,r.y,r.z),e.push(a.x,a.y,a.z))}}}else{let n=t.attributes.position;for(let o=0,s=n.count/3;o<s;o++)for(let l=0;l<3;l++){let c=3*o+l,h=3*o+(l+1)%3;r.fromBufferAttribute(n,c),a.fromBufferAttribute(n,h),Od(r,a,i)===!0&&(e.push(r.x,r.y,r.z),e.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ue(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Od(t,e,i){let r=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,a=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var YT=Object.freeze({__proto__:null,BoxGeometry:Ei,CapsuleGeometry:a1,CircleGeometry:n1,ConeGeometry:o1,CylinderGeometry:Bs,DodecahedronGeometry:s1,EdgesGeometry:l1,ExtrudeGeometry:B1,IcosahedronGeometry:jh,LatheGeometry:G1,OctahedronGeometry:V1,PlaneGeometry:Yi,PolyhedronGeometry:mo,RingGeometry:qh,ShapeGeometry:W1,SphereGeometry:Yh,TetrahedronGeometry:j1,TorusGeometry:q1,TorusKnotGeometry:Y1,TubeGeometry:Z1,WireframeGeometry:$1});function gn(t){let e={};for(let i in t){e[i]={};for(let r in t[i]){let a=t[i][r];if(Nd(a))a.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=a.clone();else if(Array.isArray(a))if(Nd(a[0])){let n=[];for(let o=0,s=a.length;o<s;o++)n[o]=a[o].clone();e[i][r]=n}else e[i][r]=a.slice();else e[i][r]=a}}return e}function Li(t){let e={};for(let i=0;i<t.length;i++){let r=gn(t[i]);for(let a in r)e[a]=r[a]}return e}function Nd(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function K1(t){let e=[];for(let i=0;i<t.length;i++)e.push(t[i].clone());return e}function _f(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var J1={clone:gn,merge:Li},Q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tt=class extends ia{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q1,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gn(t.uniforms),this.uniformsGroups=K1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new it().setHex(r.value);break;case"v2":this.uniforms[i].value=new Te().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new gt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tx=class extends tt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},br=class extends ia{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ix=class extends ia{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rx=class extends ia{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function en(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Ic(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var go=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],a=e[i-1];i:{e:{let n;t:{r:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<a)break r;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=e[++i],t<r)break e}n=e.length;break t}if(!(t>=a)){let o=e[1];t<o&&(i=2,a=o);for(let s=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===s)break;if(r=a,a=e[--i-1],t>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let o=i+n>>>1;t<e[o]?n=o:i=o+1}if(r=e[i],a=e[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=t*r;for(let n=0;n!==r;++n)e[n]=i[a+n];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ax=class extends go{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rd,endingEnd:rd}}intervalChanged_(t,e,i){let r=this.parameterPositions,a=t-2,n=t+1,o=r[a],s=r[n];if(o===void 0)switch(this.getSettings_().endingStart){case ad:a=t,o=2*e-i;break;case nd:a=r.length-2,o=e+r[a]-r[a+1];break;default:a=t,o=i}if(s===void 0)switch(this.getSettings_().endingEnd){case ad:n=t,s=2*i-e;break;case nd:n=1,s=i+r[1]-r[0];break;default:n=t-1,s=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(s-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=t*o,l=s-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(r-e),f=p*p,g=f*p,m=-d*g+2*d*f-d*p,v=(1+d)*g+(-1.5-2*d)*f+(-.5+d)*p+1,x=(-1-u)*g+(1.5+u)*f+.5*p,S=u*g-u*f;for(let _=0;_!==o;++_)a[_]=m*n[c+_]+v*n[l+_]+x*n[s+_]+S*n[h+_];return a}},nx=class extends go{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=t*o,l=s-o,c=(i-e)/(r-e),h=1-c;for(let d=0;d!==o;++d)a[d]=n[l+d]*h+n[s+d]*c;return a}},ox=class extends go{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},sx=class extends go{interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=t*o,l=s-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(i-e)/(r-e),f=1-p;for(let g=0;g!==o;++g)a[g]=n[l+g]*f+n[s+g]*p;return a}let d=o*2,u=t-1;for(let p=0;p!==o;++p){let f=n[l+p],g=n[s+p],m=u*d+p*2,v=h[m],x=h[m+1],S=t*d+p*2,_=c[S],b=c[S+1],w=cx(i,e,v,_,r);a[p]=Sf(w,f,x,b,g)}return a}};function Sf(t,e,i,r,a){let n=1-t;return n*n*n*e+3*n*n*t*i+3*n*t*t*r+t*t*t*a}function lx(t,e,i,r,a){let n=1-t;return 3*n*n*(i-e)+6*n*t*(r-i)+3*t*t*(a-r)}function cx(t,e,i,r,a){let n=(t-e)/(a-e);for(let o=0;o<8;o++){let s=Sf(n,e,i,r,a)-t;if(Math.abs(s)<1e-10)break;let l=lx(n,e,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-s/l))}return n}var wr=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=en(e,this.TimeBufferType),this.values=en(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:en(t.times,Array),values:en(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),Ic(t.settings)&&(i.settings={inTangents:en(t.settings.inTangents,Array),outTangents:en(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ox(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ax(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sx(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case As:e=this.InterpolantFactoryMethodDiscrete;break;case bh:e=this.InterpolantFactoryMethodLinear;break;case nc:e=this.InterpolantFactoryMethodSmooth;break;case id:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return at("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return bh;case this.InterpolantFactoryMethodSmooth:return nc;case this.InterpolantFactoryMethodBezier:return id}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;Ic(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<t;)++a;for(;n!==-1&&i[n]>e;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let o=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*o,n*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,a=i.length;a===0&&(nt("KeyframeTrack: Track is empty.",this),t=!1);let n=null;for(let o=0;o!==a;o++){let s=i[o];if(typeof s=="number"&&isNaN(s)){nt("KeyframeTrack: Time is not a valid number.",this,o,s),t=!1;break}if(n!==null&&n>s){nt("KeyframeTrack: Out of order keys.",this,o,s,n),t=!1;break}n=s}if(r!==void 0&&Ev(r))for(let o=0,s=r.length;o!==s;++o){let l=r[o];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===nc,a=t.length-1,n=1;for(let o=1;o<a;++o){let s=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(r)s=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=e[h+p];if(f!==e[d+p]||f!==e[u+p]){s=!0;break}}}if(s){if(o!==n){t[n]=t[o];let h=o*i,d=n*i;for(let u=0;u!==i;++u)e[d+u]=e[h+u]}++n}}if(a>0){t[n]=t[a];for(let o=a*i,s=n*i,l=0;l!==i;++l)e[s+l]=e[o+l];++n}return n!==t.length?(this.times=t.slice(0,n),this.values=e.slice(0,n*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,Ic(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ud(t,e){for(let i=0,r=t.length;i!==r;i+=2)t[i]*=e}wr.prototype.ValueTypeName="";wr.prototype.TimeBufferType=Float32Array;wr.prototype.ValueBufferType=Float32Array;wr.prototype.DefaultInterpolation=bh;var vo=class extends wr{constructor(t,e,i){super(t,e,i)}};vo.prototype.ValueTypeName="bool";vo.prototype.ValueBufferType=Array;vo.prototype.DefaultInterpolation=As;vo.prototype.InterpolantFactoryMethodLinear=void 0;vo.prototype.InterpolantFactoryMethodSmooth=void 0;var hx=class extends wr{constructor(t,e,i,r){super(t,e,i,r)}};hx.prototype.ValueTypeName="color";var ux=class extends wr{constructor(t,e,i,r){super(t,e,i,r)}};ux.prototype.ValueTypeName="number";var dx=class extends go{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=(i-e)/(r-e),l=t*o;for(let c=l+o;l!==c;l+=4)ei.slerpFlat(a,0,n,l-o,n,l,s);return a}},Mf=class extends wr{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new dx(this.times,this.values,this.getValueSize(),t)}};Mf.prototype.ValueTypeName="quaternion";Mf.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends wr{constructor(t,e,i){super(t,e,i)}};xo.prototype.ValueTypeName="string";xo.prototype.ValueBufferType=Array;xo.prototype.DefaultInterpolation=As;xo.prototype.InterpolantFactoryMethodLinear=void 0;xo.prototype.InterpolantFactoryMethodSmooth=void 0;var px=class extends wr{constructor(t,e,i,r){super(t,e,i,r)}};px.prototype.ValueTypeName="vector";var Dc={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(zd(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!zd(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function zd(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fx=class{constructor(t,e,i){let r=this,a=!1,n=0,o=0,s,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,o),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,o),n===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),s?s(c):c},this.setURLModifier=function(c){return s=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],p=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mx=new fx,Zh=class{constructor(t){this.manager=t!==void 0?t:mx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,a){i.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Zh.DEFAULT_MATERIAL_NAME="__DEFAULT";var tn=new WeakMap,gx=class extends Zh{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=this,n=Dc.get(`image:${t}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(t),setTimeout(function(){e&&e(n),a.manager.itemEnd(t)},0);else{let h=tn.get(n);h===void 0&&(h=[],tn.set(n,h)),h.push({onLoad:e,onError:r})}return n}let o=so("img");function s(){c(),e&&e(this);let h=tn.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];u.onLoad&&u.onLoad(this)}tn.delete(this),a.manager.itemEnd(t)}function l(h){c(),r&&r(h),Dc.remove(`image:${t}`);let d=tn.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onError&&p.onError(h)}tn.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function c(){o.removeEventListener("load",s,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",s,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Dc.add(`image:${t}`,o),a.manager.itemStart(t),o.src=t,o}};var bf=class extends Zh{constructor(t){super(t)}load(t,e,i,r){let a=new bi,n=new gx(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},i,r),a}};var ZT=new Ze,$T=new F,KT=new F;var ps=new F,fs=new ei,gr=new F,Ta=class extends Fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=lr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ps,fs,gr),gr.x===1&&gr.y===1&&gr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ps,fs,gr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ps,fs,gr),gr.x===1&&gr.y===1&&gr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ps,fs,gr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qr=new F,Bd=new Te,Hd=new Te,ii=class extends Ta{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Eh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eh*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qr.x,Qr.y).multiplyScalar(-t/Qr.z),Qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qr.x,Qr.y).multiplyScalar(-t/Qr.z)}getViewSize(t,e){return this.getViewBounds(t,Bd,Hd),e.subVectors(Hd,Bd)}setViewOffset(t,e,i,r,a,n){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ms*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let s=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/s,e-=n.offsetY*i/l,r*=n.width/s,i*=n.height/l}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var wf=class extends Ta{constructor(t=-1,e=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-t,n=i+t,o=r+e,s=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,o-=c*this.view.offsetY,s=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ra=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var JT=new Ze,QT=new Ze,e2=new Ze;var rn=-90,an=1,$h=class extends Fi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ii(rn,an,t,e);r.layers=this.layers,this.add(r);let a=new ii(rn,an,t,e);a.layers=this.layers,this.add(a);let n=new ii(rn,an,t,e);n.layers=this.layers,this.add(n);let o=new ii(rn,an,t,e);o.layers=this.layers,this.add(o);let s=new ii(rn,an,t,e);s.layers=this.layers,this.add(s);let l=new ii(rn,an,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,a,n,o,s]=e;for(let l of e)this.remove(l);if(t===lr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(t===Ps)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,n,o,s,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let f=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,n),t.setRenderTarget(i,2,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,4,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=f,t.setRenderTarget(i,5,r),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},vx=class extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var t2=new F,i2=new ei,r2=new F,a2=new F,n2=new F;var o2=new F,s2=new ei,l2=new F,c2=new F;var Kh="\\[\\]\\.:\\/",xx=new RegExp("["+Kh+"]","g"),Jh="[^"+Kh+"]",yx="[^"+Kh.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",Jh),Sx=/(WCOD+)?/.source.replace("WCOD",yx),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jh),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jh),wx=new RegExp("^"+_x+Sx+Mx+bx+"$"),Ex=["material","materials","bones","map"],Tx=class{constructor(t,e,i){let r=i||Xt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xt=class ln{constructor(e,i,r){this.path=i,this.parsedPath=r||ln.parseTrackName(i),this.node=ln.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,i,r){return e&&e.isAnimationObjectGroup?new ln.Composite(e,i,r):new ln(e,i,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(e){let i=wx.exec(e);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Ex.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,i){if(i===void 0||i===""||i==="."||i===-1||i===e.name||i===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(i);if(r!==void 0)return r}if(e.children){let r=function(n){for(let o=0;o<n.length;o++){let s=n[o];if(s.name===i||s.uuid===i)return s;let l=r(s.children);if(l)return l}return null},a=r(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,i){e[i]=this.targetObject[this.propertyName]}_getValue_array(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)e[i++]=r[a]}_getValue_arrayElement(e,i){e[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,i){this.resolvedProperty.toArray(e,i)}_setValue_direct(e,i){this.targetObject[this.propertyName]=e[i]}_setValue_direct_setNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++]}_setValue_array_setNeedsUpdate(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,i){this.resolvedProperty[this.propertyIndex]=e[i]}_setValue_arrayElement_setNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,i){this.resolvedProperty.fromArray(e,i)}_setValue_fromArray_setNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,i){this.bind(),this.getValue(e,i)}_setValue_unbound(e,i){this.bind(),this.setValue(e,i)}bind(){let e=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(e||(e=ln.findNode(this.rootNode,i.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[a];if(o===void 0){let c=i.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=n}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=Tx;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h2=new Float32Array(1);var kd=new Ze,Ef=class{constructor(t,e,i=0,r=1/0){this.ray=new ir(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Vh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):nt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(t,e=!0,i=[]){return Ch(t,this,i,e),i.sort(Gd),i}intersectObjects(t,e=!0,i=[]){for(let r=0,a=t.length;r<a;r++)Ch(t[r],this,i,e);return i.sort(Gd),i}};function Gd(t,e){return t.distance-e.distance}function Ch(t,e,i,r){let a=!0;if(t.layers.test(e.layers)&&t.raycast(e,i)===!1&&(a=!1),a===!0&&r===!0){let n=t.children;for(let o=0,s=n.length;o<s;o++)Ch(n[o],e,i,!0)}}var Rx=class{constructor(e,i,r,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let r=0;r<4;r++)this.elements[r]=e[r+i];return this}set(e,i,r,a){let n=this.elements;return n[0]=e,n[2]=i,n[1]=r,n[3]=a,this}};Rx.prototype.isMatrix2=!0;var Vd=new Te,Tf=class{constructor(t=new Te(1/0,1/0),e=new Te(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vd.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vd).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},d2=new F,p2=new F,f2=new F,m2=new F,g2=new F,v2=new F,x2=new F;var y2=new F;var _2=new F,S2=new Ze,M2=new Ze;var b2=new F,w2=new it,E2=new it;var T2=new F,R2=new F,A2=new F;var C2=new F,P2=new Ta;var L2=new ti;var I2=new F;function Wd(t,e,i,r){let a=Ax(r);switch(i){case wp:return t*e;case Sr:return t*e/a.components*a.byteLength;case Uh:return t*e/a.components*a.byteLength;case Gi:return t*e*2/a.components*a.byteLength;case zh:return t*e*2/a.components*a.byteLength;case Us:return t*e*3/a.components*a.byteLength;case ri:return t*e*4/a.components*a.byteLength;case Bh:return t*e*4/a.components*a.byteLength;case xs:case ys:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case _s:case Ss:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Yc:case $c:return Math.max(t,16)*Math.max(e,8)/4;case qc:case Zc:return Math.max(t,8)*Math.max(e,8)/2;case Kc:case Jc:case eh:case th:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Qc:case Ts:case ih:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case nh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case oh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case sh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case lh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case ch:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case hh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case uh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case dh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case ph:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case fh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case mh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case gh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case vh:case xh:case yh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case _h:case Sh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Rs:case Mh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Ax(t){switch(t){case tr:case Sp:return{byteLength:1,components:1};case no:case Mp:case Gt:return{byteLength:2,components:1};case Oh:case Nh:return{byteLength:2,components:4};case _r:case Fh:case Hi:return{byteLength:4,components:1};case bp:case Ns:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Rf(){let t=null,e=!1,i=null,r=null;function a(n,o){r=t.requestAnimationFrame(a),i(n,o)}return{start:function(){e!==!0&&i!==null&&t!==null&&(r=t.requestAnimationFrame(a),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(n){i=n},setContext:function(n){t=n}}}function Cx(t){let e=new WeakMap;function i(s,l){let c=s.array,h=s.usage,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,h),s.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:d}}function r(s,l,c){let h=l.array,d=l.updateRanges;if(t.bindBuffer(c,s),d.length===0)t.bufferSubData(c,0,h);else{d.sort((p,f)=>p.start-f.start);let u=0;for(let p=1;p<d.length;p++){let f=d[u],g=d[p];g.start<=f.start+f.count+1?f.count=Math.max(f.count,g.start+g.count-f.start):(++u,d[u]=g)}d.length=u+1;for(let p=0,f=d.length;p<f;p++){let g=d[p];t.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function n(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=e.get(s);l&&(t.deleteBuffer(l.buffer),e.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let h=e.get(s);(!h||h.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=e.get(s);if(c===void 0)e.set(s,i(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,s,l),c.version=s.version}}return{get:a,remove:n,update:o}}var Px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lx=`#ifdef USE_ALPHAHASH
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
#endif`,Ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nx=`#ifdef USE_AOMAP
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
#endif`,Ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zx=`#ifdef USE_BATCHING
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
#endif`,Bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vx=`#ifdef USE_IRIDESCENCE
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
#endif`,Wx=`#ifdef USE_BUMPMAP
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$x=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qx=`#define PI 3.141592653589793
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
} // validated`,ey=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ty=`vec3 transformedNormal = objectNormal;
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
#endif`,iy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oy="gl_FragColor = linearToOutputTexel( gl_FragColor );",sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,my=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vy=`#ifdef USE_GRADIENTMAP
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
}`,xy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,My=`#ifdef USE_ENVMAP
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
#endif`,by=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ry=`PhysicalMaterial material;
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
#endif`,Ay=`uniform sampler2D dfgLUT;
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
}`,Cy=`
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
#endif`,Py=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iy=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,By=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hy=`#if defined( USE_POINTS_UV )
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
#endif`,ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jy=`#ifdef USE_MORPHTARGETS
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
#endif`,qy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qy=`#ifdef USE_NORMALMAP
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
#endif`,e_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,t_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,l_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,c_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,u_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,m_=`float getShadowMask() {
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
}`,g_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,x_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y_=`#ifdef USE_SKINNING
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
#endif`,__=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,E_=`#ifdef USE_TRANSMISSION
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
#endif`,T_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L_=`uniform sampler2D t2D;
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N_=`#include <common>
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
}`,U_=`#if DEPTH_PACKING == 3200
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
}`,z_=`#define DISTANCE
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
}`,B_=`#define DISTANCE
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`uniform float scale;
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
}`,V_=`uniform vec3 diffuse;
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
}`,W_=`#include <common>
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
}`,X_=`uniform vec3 diffuse;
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
}`,j_=`#define LAMBERT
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
}`,q_=`#define LAMBERT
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
}`,Y_=`#define MATCAP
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
}`,Z_=`#define MATCAP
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
}`,$_=`#define NORMAL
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
}`,K_=`#define NORMAL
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
}`,J_=`#define PHONG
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
}`,Q_=`#define PHONG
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
}`,eS=`#define STANDARD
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
}`,tS=`#define STANDARD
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
}`,iS=`#define TOON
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
}`,rS=`#define TOON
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
}`,aS=`uniform float size;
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
}`,nS=`uniform vec3 diffuse;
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
}`,oS=`#include <common>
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
}`,sS=`uniform vec3 color;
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
}`,lS=`uniform float rotation;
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
}`,cS=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Px,alphahash_pars_fragment:Lx,alphamap_fragment:Ix,alphamap_pars_fragment:Dx,alphatest_fragment:Fx,alphatest_pars_fragment:Ox,aomap_fragment:Nx,aomap_pars_fragment:Ux,batching_pars_vertex:zx,batching_vertex:Bx,begin_vertex:Hx,beginnormal_vertex:kx,bsdfs:Gx,iridescence_fragment:Vx,bumpmap_pars_fragment:Wx,clipping_planes_fragment:Xx,clipping_planes_pars_fragment:jx,clipping_planes_pars_vertex:qx,clipping_planes_vertex:Yx,color_fragment:Zx,color_pars_fragment:$x,color_pars_vertex:Kx,color_vertex:Jx,common:Qx,cube_uv_reflection_fragment:ey,defaultnormal_vertex:ty,displacementmap_pars_vertex:iy,displacementmap_vertex:ry,emissivemap_fragment:ay,emissivemap_pars_fragment:ny,colorspace_fragment:oy,colorspace_pars_fragment:sy,envmap_fragment:ly,envmap_common_pars_fragment:cy,envmap_pars_fragment:hy,envmap_pars_vertex:uy,envmap_physical_pars_fragment:My,envmap_vertex:dy,fog_vertex:py,fog_pars_vertex:fy,fog_fragment:my,fog_pars_fragment:gy,gradientmap_pars_fragment:vy,lightmap_pars_fragment:xy,lights_lambert_fragment:yy,lights_lambert_pars_fragment:_y,lights_pars_begin:Sy,lights_toon_fragment:by,lights_toon_pars_fragment:wy,lights_phong_fragment:Ey,lights_phong_pars_fragment:Ty,lights_physical_fragment:Ry,lights_physical_pars_fragment:Ay,lights_fragment_begin:Cy,lights_fragment_maps:Py,lights_fragment_end:Ly,lightprobes_pars_fragment:Iy,logdepthbuf_fragment:Dy,logdepthbuf_pars_fragment:Fy,logdepthbuf_pars_vertex:Oy,logdepthbuf_vertex:Ny,map_fragment:Uy,map_pars_fragment:zy,map_particle_fragment:By,map_particle_pars_fragment:Hy,metalnessmap_fragment:ky,metalnessmap_pars_fragment:Gy,morphinstance_vertex:Vy,morphcolor_vertex:Wy,morphnormal_vertex:Xy,morphtarget_pars_vertex:jy,morphtarget_vertex:qy,normal_fragment_begin:Yy,normal_fragment_maps:Zy,normal_pars_fragment:$y,normal_pars_vertex:Ky,normal_vertex:Jy,normalmap_pars_fragment:Qy,clearcoat_normal_fragment_begin:e_,clearcoat_normal_fragment_maps:t_,clearcoat_pars_fragment:i_,iridescence_pars_fragment:r_,opaque_fragment:a_,packing:n_,premultiplied_alpha_fragment:o_,project_vertex:s_,dithering_fragment:l_,dithering_pars_fragment:c_,roughnessmap_fragment:h_,roughnessmap_pars_fragment:u_,shadowmap_pars_fragment:d_,shadowmap_pars_vertex:p_,shadowmap_vertex:f_,shadowmask_pars_fragment:m_,skinbase_vertex:g_,skinning_pars_vertex:v_,skinning_vertex:x_,skinnormal_vertex:y_,specularmap_fragment:__,specularmap_pars_fragment:S_,tonemapping_fragment:M_,tonemapping_pars_fragment:b_,transmission_fragment:w_,transmission_pars_fragment:E_,uv_pars_fragment:T_,uv_pars_vertex:R_,uv_vertex:A_,worldpos_vertex:C_,background_vert:P_,background_frag:L_,backgroundCube_vert:I_,backgroundCube_frag:D_,cube_vert:F_,cube_frag:O_,depth_vert:N_,depth_frag:U_,distance_vert:z_,distance_frag:B_,equirect_vert:H_,equirect_frag:k_,linedashed_vert:G_,linedashed_frag:V_,meshbasic_vert:W_,meshbasic_frag:X_,meshlambert_vert:j_,meshlambert_frag:q_,meshmatcap_vert:Y_,meshmatcap_frag:Z_,meshnormal_vert:$_,meshnormal_frag:K_,meshphong_vert:J_,meshphong_frag:Q_,meshphysical_vert:eS,meshphysical_frag:tS,meshtoon_vert:iS,meshtoon_frag:rS,points_vert:aS,points_frag:nS,shadow_vert:oS,shadow_frag:sS,sprite_vert:lS,sprite_frag:cS},ze={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},xr={basic:{uniforms:Li([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Li([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Li([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Li([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Li([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new it(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Li([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Li([ze.points,ze.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Li([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Li([ze.common,ze.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Li([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Li([ze.sprite,ze.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Li([ze.common,ze.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Li([ze.lights,ze.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};xr.physical={uniforms:Li([xr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var ms={r:0,b:0,g:0},hS=new Ze,Af=new gt;Af.set(-1,0,0,0,1,0,0,0,1);function uS(t,e,i,r,a,n){let o=new it(0),s=a===!0?0:1,l,c,h=null,d=0,u=null;function p(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let _=x.backgroundBlurriness>0;S=e.get(S,_)}return S}function f(x){let S=!1,_=p(x);_===null?m(o,s):_&&_.isColor&&(m(_,1),S=!0);let b=t.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,n):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(t.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(x,S){let _=p(S);_&&(_.isCubeTexture||_.mapping===Os)?(c===void 0&&(c=new $e(new Ei(1,1,1),new tt({name:"BackgroundCubeMaterial",uniforms:gn(xr.backgroundCube.uniforms),vertexShader:xr.backgroundCube.vertexShader,fragmentShader:xr.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hS.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Af),c.material.toneMapped=St.getTransfer(_.colorSpace)!==Rt,(h!==_||d!==_.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=t.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new $e(new Yi(2,2),new tt({name:"BackgroundMaterial",uniforms:gn(xr.background.uniforms),vertexShader:xr.background.vertexShader,fragmentShader:xr.background.fragmentShader,side:Br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=St.getTransfer(_.colorSpace)!==Rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=t.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,S){x.getRGB(ms,_f(t)),i.buffers.color.setClear(ms.r,ms.g,ms.b,S,n)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),s=S,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(x){s=x,m(o,s)},render:f,addToRenderList:g,dispose:v}}function dS(t,e){let i=t.getParameter(t.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,o=!1;function s(T,P,z,N,U){let H=!1,B=d(T,N,z,P);n!==B&&(n=B,c(n.object)),H=p(T,N,z,U),H&&f(T,N,z,U),U!==null&&e.update(U,t.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(T,P,z,N),U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return t.createVertexArray()}function c(T){return t.bindVertexArray(T)}function h(T){return t.deleteVertexArray(T)}function d(T,P,z,N){let U=N.wireframe===!0,H=r[P.id];H===void 0&&(H={},r[P.id]=H);let B=T.isInstancedMesh===!0?T.id:0,W=H[B];W===void 0&&(W={},H[B]=W);let G=W[z.id];G===void 0&&(G={},W[z.id]=G);let k=G[U];return k===void 0&&(k=u(l()),G[U]=k),k}function u(T){let P=[],z=[],N=[];for(let U=0;U<i;U++)P[U]=0,z[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:N,object:T,attributes:{},index:null}}function p(T,P,z,N){let U=n.attributes,H=P.attributes,B=0,W=z.getAttributes();for(let G in W)if(W[G].location>=0){let k=U[G],V=H[G];if(V===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(V=T.instanceColor)),k===void 0||k.attribute!==V||V&&k.data!==V.data)return!0;B++}return n.attributesNum!==B||n.index!==N}function f(T,P,z,N){let U={},H=P.attributes,B=0,W=z.getAttributes();for(let G in W)if(W[G].location>=0){let k=H[G];k===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(k=T.instanceColor));let V={};V.attribute=k,k&&k.data&&(V.data=k.data),U[G]=V,B++}n.attributes=U,n.attributesNum=B,n.index=N}function g(){let T=n.newAttributes;for(let P=0,z=T.length;P<z;P++)T[P]=0}function m(T){v(T,0)}function v(T,P){let z=n.newAttributes,N=n.enabledAttributes,U=n.attributeDivisors;z[T]=1,N[T]===0&&(t.enableVertexAttribArray(T),N[T]=1),U[T]!==P&&(t.vertexAttribDivisor(T,P),U[T]=P)}function x(){let T=n.newAttributes,P=n.enabledAttributes;for(let z=0,N=P.length;z<N;z++)P[z]!==T[z]&&(t.disableVertexAttribArray(z),P[z]=0)}function S(T,P,z,N,U,H,B){B===!0?t.vertexAttribIPointer(T,P,z,U,H):t.vertexAttribPointer(T,P,z,N,U,H)}function _(T,P,z,N){g();let U=N.attributes,H=z.getAttributes(),B=P.defaultAttributeValues;for(let W in H){let G=H[W];if(G.location>=0){let k=U[W];if(k===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(k=T.instanceColor)),k!==void 0){let V=k.normalized,j=k.itemSize,q=e.get(k);if(q===void 0)continue;let se=q.buffer,oe=q.type,Z=q.bytesPerElement,re=oe===t.INT||oe===t.UNSIGNED_INT||k.gpuType===Fh;if(k.isInterleavedBufferAttribute){let ue=k.data,we=ue.stride,Ie=k.offset;if(ue.isInstancedInterleavedBuffer){for(let $=0;$<G.locationSize;$++)v(G.location+$,ue.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let $=0;$<G.locationSize;$++)m(G.location+$);t.bindBuffer(t.ARRAY_BUFFER,se);for(let $=0;$<G.locationSize;$++)S(G.location+$,j/G.locationSize,oe,V,we*Z,(Ie+j/G.locationSize*$)*Z,re)}else{if(k.isInstancedBufferAttribute){for(let ue=0;ue<G.locationSize;ue++)v(G.location+ue,k.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ue=0;ue<G.locationSize;ue++)m(G.location+ue);t.bindBuffer(t.ARRAY_BUFFER,se);for(let ue=0;ue<G.locationSize;ue++)S(G.location+ue,j/G.locationSize,oe,V,j*Z,j/G.locationSize*ue*Z,re)}}else if(B!==void 0){let V=B[W];if(V!==void 0)switch(V.length){case 2:t.vertexAttrib2fv(G.location,V);break;case 3:t.vertexAttrib3fv(G.location,V);break;case 4:t.vertexAttrib4fv(G.location,V);break;default:t.vertexAttrib1fv(G.location,V)}}}}x()}function b(){M();for(let T in r){let P=r[T];for(let z in P){let N=P[z];for(let U in N){let H=N[U];for(let B in H)h(H[B].object),delete H[B];delete N[U]}}delete r[T]}}function w(T){if(r[T.id]===void 0)return;let P=r[T.id];for(let z in P){let N=P[z];for(let U in N){let H=N[U];for(let B in H)h(H[B].object),delete H[B];delete N[U]}}delete r[T.id]}function E(T){for(let P in r){let z=r[P];for(let N in z){let U=z[N];if(U[T.id]===void 0)continue;let H=U[T.id];for(let B in H)h(H[B].object),delete H[B];delete U[T.id]}}}function y(T){for(let P in r){let z=r[P],N=T.isInstancedMesh===!0?T.id:0,U=z[N];if(U!==void 0){for(let H in U){let B=U[H];for(let W in B)h(B[W].object),delete B[W];delete U[H]}delete z[N],Object.keys(z).length===0&&delete r[P]}}}function M(){A(),o=!0,n!==a&&(n=a,c(n.object))}function A(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:M,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function pS(t,e,i){let r;function a(l){r=l}function n(l,c){t.drawArrays(r,l,c),i.update(c,r,1)}function o(l,c,h){h!==0&&(t.drawArraysInstanced(r,l,c,h),i.update(c,r,h))}function s(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=o,this.renderMultiDraw=s}function fS(t,e,i,r){let a;function n(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(E){return!(E!==ri&&r.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(E){let y=E===Gt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==tr&&E!==Hi&&!y&&r.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(at("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=i.logarithmicDepthBuffer===!0,u=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&u===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),f=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),v=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,maxSamples:b,samples:w}}function mS(t){let e=this,i=null,r=0,a=!1,n=!1,o=new qi,s=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||r!==0||a;return a=u,r=d.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=h(d,u,0)},this.setState=function(d,u,p){let f=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,v=t.get(d);if(!a||f===null||f.length===0||n&&!m)n?h(null):c();else{let x=n?0:r,S=x*4,_=v.clippingState||null;l.value=_,_=h(f,u,S,p);for(let b=0;b!==S;++b)_[b]=i[b];v.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function h(d,u,p,f){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,f!==!0||m===null){let v=p+g*4,x=u.matrixWorldInverse;s.getNormalMatrix(x),(m===null||m.length<v)&&(m=new Float32Array(v));for(let S=0,_=p;S!==g;++S,_+=4)o.copy(d[S]).applyMatrix4(x,s),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var cn=4,gS=6,vS=20,xS=256,Yn=new wf,Xd=new it,Fc=null,Oc=0,Nc=0,Uc=!1,yS=new F,_a=new F,Is=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,r=100,a={}){let{size:n=256,position:o=yS}=a;Fc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s,o),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Fc,Oc,Nc),this._renderer.xr.enabled=Uc,t.scissorTest=!1,nn(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ba||t.mapping===dn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:At,minFilter:At,generateMipmaps:!1,type:Gt,format:ri,colorSpace:pn,depthBuffer:!1},r=jd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jd(t,e,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=_S(a)),this._blurMaterial=MS(a,t,e),this._ggxMaterial=SS(a,t,e)}return r}_compileMaterial(t){let e=new $e(new ht,t);this._renderer.compile(e,Yn)}_sceneToCubeUV(t,e,i,r,a){let n=new ii(90,1,e,i),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Xd),l.toneMapping=yr,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new Ei,new wi({name:"PMREM.Background",side:Mi,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,u=d.material,p=!1,f=t.background;f?f.isColor&&(u.color.copy(f),t.background=null,p=!0):(u.color.copy(Xd),p=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(n.up.set(0,o[g],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+s[g],a.y,a.z)):m===1?(n.up.set(0,0,o[g]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+s[g],a.z)):(n.up.set(0,o[g],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+s[g]));let v=this._cubeSize;nn(r,m*v,g>2?v:0,v,v),l.setRenderTarget(r),p&&l.render(d,n),l.render(t,n)}l.toneMapping=h,l.autoClear=c,t.background=f}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===ba||t.mapping===dn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qd());let a=r?this._cubemapMaterial:this._equirectMaterial,n=this._lodMeshes[0];n.material=a;let o=a.uniforms;o.envMap.value=t;let s=this._cubeSize;nn(e,0,0,3*s,2*s),i.setRenderTarget(e),i.render(n,Yn)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=i}_applyGGXFilter(t,e,i){let r=this._renderer,a=this._pingPongRenderTarget,n=this._ggxMaterial,o=this._lodMeshes[i];o.material=n;let s=n.uniforms,l=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),h=Math.sqrt(l*l-c*c),d=l*1.25,u=h*d,{_lodMax:p}=this,f=this._sizeLods[i],g=3*f*(i>p-cn?i-p+cn:0),m=4*(this._cubeSize-f);s.envMap.value=t.texture,s.roughness.value=u,s.mipInt.value=p-e,nn(a,g,m,3*f,2*f),r.setRenderTarget(a),r.render(o,Yn),s.envMap.value=a.texture,s.roughness.value=0,s.mipInt.value=p-i,nn(t,g,m,3*f,2*f),r.setRenderTarget(t),r.render(o,Yn)}_blur(t,e,i,r){let a=this._pingPongRenderTarget,n=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,i,n),this._blurPass(a,t,i,i,n)}_blurPass(t,e,i,r,a){let n=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let l=o.uniforms;l.envMap.value=t.texture,l.sigma.value=a,l.mipInt.value=this._lodMax-i;let c=this._sizeLods[r],h=3*c*(r>this._lodMax-cn?r-this._lodMax+cn:0),d=4*(this._cubeSize-c);nn(e,h,d,3*c,2*c),n.setRenderTarget(e),n.render(s,Yn)}};function _S(t){let e=[],i=[],r=t,a=t-cn+1+gS;for(let n=0;n<a;n++){let o=Math.pow(2,r);e.push(o);let s=1/(o-2),l=-s,c=1+s,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,p=3,f=new Float32Array(p*u*d),g=new Float32Array(p*u*d);for(let v=0;v<d;v++){let x=v%3*2/3-1,S=v>2?0:-1,_=[x,S,0,x+2/3,S,0,x+2/3,S+1,0,x,S,0,x+2/3,S+1,0,x,S+1,0];f.set(_,p*u*v);for(let b=0;b<u;b++){let w=h[b*2]*2-1,E=h[b*2+1]*2-1;v===0?_a.set(1,E,w):v===1?_a.set(-w,1,-E):v===2?_a.set(-w,E,1):v===3?_a.set(-1,E,-w):v===4?_a.set(-w,-1,E):_a.set(w,E,-1),_a.toArray(g,(v*u+b)*p)}}let m=new ht;m.setAttribute("position",new mt(f,p)),m.setAttribute("outputDirection",new mt(g,p)),i.push(new $e(m,null)),r>cn&&r--}return{lodMeshes:i,sizeLods:e}}function jd(t,e,i){let r=new Ct(t,e,i);return r.texture.mapping=Os,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function nn(t,e,i,r,a){t.viewport.set(e,i,r,a),t.scissor.set(e,i,r,a)}function SS(t,e,i){return new tt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:xS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Hs(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function MS(t,e,i){return new tt({name:"SphericalGaussianBlur",defines:{SAMPLES:vS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Hs(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function qd(){return new tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hs(),fragmentShader:`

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
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function Yd(){return new tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ur,depthTest:!1,depthWrite:!1})}function Hs(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var yn=class extends Ct{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new xn(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ei(5,5,5),a=new tt({name:"CubemapFromEquirect",uniforms:gn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:Ur});a.uniforms.tEquirect.value=e;let n=new $e(r,a),o=e.minFilter;return e.minFilter===$t&&(e.minFilter=At),new $h(1,10,this).update(t,n),e.minFilter=o,n.geometry.dispose(),n.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let a=t.getRenderTarget();for(let n=0;n<6;n++)t.setRenderTarget(this,n),t.clear(e,i,r);t.setRenderTarget(a)}};function bS(t){let e=new WeakMap,i=new WeakMap,r=null;function a(u,p=!1){return u==null?null:p?o(u):n(u)}function n(u){if(u&&u.isTexture){let p=u.mapping;if(p===eo||p===rc)if(e.has(u)){let f=e.get(u).texture;return s(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let g=new yn(f.height);return g.fromEquirectangularTexture(t,u),e.set(u,g),u.addEventListener("dispose",c),s(g.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let p=u.mapping,f=p===eo||p===rc,g=p===ba||p===dn;if(f||g){let m=i.get(u),v=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return r===null&&(r=new Is(t)),m=f?r.fromEquirectangular(u,m):r.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,i.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return f&&x&&x.height>0||g&&x&&l(x)?(r===null&&(r=new Is(t)),m=f?r.fromEquirectangular(u):r.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,i.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function s(u,p){return p===eo?u.mapping=ba:p===rc&&(u.mapping=dn),u}function l(u){let p=0,f=6;for(let g=0;g<f;g++)u[g]!==void 0&&p++;return p===f}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=i.get(p);f!==void 0&&(i.delete(p),f.dispose())}function d(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function wS(t){let e={};function i(r){if(e[r]!==void 0)return e[r];let a=t.getExtension(r);return e[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&hn("WebGLRenderer: "+r+" extension not supported."),a}}}function ES(t,e,i,r){let a={},n=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let f in u.attributes)e.remove(u.attributes[f]);u.removeEventListener("dispose",o),delete a[u.id];let p=n.get(u);p&&(e.remove(p),n.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function s(d,u){return a[u.id]===!0||(u.addEventListener("dispose",o),a[u.id]=!0,i.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)e.update(u[p],t.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,f=d.attributes.position,g=0;if(f===void 0)return;if(p!==null){let x=p.array;g=p.version;for(let S=0,_=x.length;S<_;S+=3){let b=x[S+0],w=x[S+1],E=x[S+2];u.push(b,w,w,E,E,b)}}else{let x=f.array;g=f.version;for(let S=0,_=x.length/3-1;S<_;S+=3){let b=S+0,w=S+1,E=S+2;u.push(b,w,w,E,E,b)}}let m=new(f.count>=65535?zp:Up)(u,1);m.version=g;let v=n.get(d);v&&e.remove(v),n.set(d,m)}function h(d){let u=n.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return n.get(d)}return{get:s,update:l,getWireframeAttribute:h}}function TS(t,e,i){let r;function a(d){r=d}let n,o;function s(d){n=d.type,o=d.bytesPerElement}function l(d,u){t.drawElements(r,u,n,d*o),i.update(u,r,1)}function c(d,u,p){p!==0&&(t.drawElementsInstanced(r,u,n,d*o,p),i.update(u,r,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,p);let f=0;for(let g=0;g<p;g++)f+=u[g];i.update(f,r,1)}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function RS(t){let e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,o,s){switch(i.calls++,o){case t.TRIANGLES:i.triangles+=s*(n/3);break;case t.LINES:i.lines+=s*(n/2);break;case t.LINE_STRIP:i.lines+=s*(n-1);break;case t.LINE_LOOP:i.lines+=s*n;break;case t.POINTS:i.points+=s*n;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:a,update:r}}function AS(t,e,i){let r=new WeakMap,a=new yt;function n(o,s,l){let c=o.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=h!==void 0?h.length:0,u=r.get(s);if(u===void 0||u.count!==d){let p=function(){y.dispose(),r.delete(s),s.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let f=s.morphAttributes.position!==void 0,g=s.morphAttributes.normal!==void 0,m=s.morphAttributes.color!==void 0,v=s.morphAttributes.position||[],x=s.morphAttributes.normal||[],S=s.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),m===!0&&(_=3);let b=s.attributes.position.count*_,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*w*4*d),y=new Lp(E,b,w,d);y.type=Hi,y.needsUpdate=!0;let M=_*4;for(let A=0;A<d;A++){let T=v[A],P=x[A],z=S[A],N=b*w*4*A;for(let U=0;U<T.count;U++){let H=U*M;f===!0&&(a.fromBufferAttribute(T,U),E[N+H+0]=a.x,E[N+H+1]=a.y,E[N+H+2]=a.z,E[N+H+3]=0),g===!0&&(a.fromBufferAttribute(P,U),E[N+H+4]=a.x,E[N+H+5]=a.y,E[N+H+6]=a.z,E[N+H+7]=0),m===!0&&(a.fromBufferAttribute(z,U),E[N+H+8]=a.x,E[N+H+9]=a.y,E[N+H+10]=a.z,E[N+H+11]=z.itemSize===4?a.w:1)}}u={count:d,texture:y,size:new Te(b,w)},r.set(s,u),s.addEventListener("dispose",p)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,i);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let f=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",f),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:n}}function CS(t,e,i,r,a){let n=new WeakMap;function o(c){let h=a.render.frame,d=c.geometry,u=e.get(c,d);if(n.get(u)!==h&&(e.update(u),n.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(i.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,t.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;n.get(p)!==h&&(p.update(),n.set(p,h))}return u}function s(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:o,dispose:s}}var PS={[fp]:"LINEAR_TONE_MAPPING",[mp]:"REINHARD_TONE_MAPPING",[gp]:"CINEON_TONE_MAPPING",[Fs]:"ACES_FILMIC_TONE_MAPPING",[xp]:"AGX_TONE_MAPPING",[yp]:"NEUTRAL_TONE_MAPPING",[vp]:"CUSTOM_TONE_MAPPING"};function LS(t,e,i,r,a,n){let o=new Ct(e,i,{type:t,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,c=new ht;c.setAttribute("position",new Ue([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ue([0,2,0,0,2,0],2));let h=new tx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $e(c,h),u=new wf(-1,1,1,-1,0,1),p=null,f=null,g=!1,m,v=null,x=[],S=!1;this.setSize=function(_,b){o.setSize(_,b),s!==null&&s.setSize(_,b),l!==null&&l.setSize(_,b);for(let w=0;w<x.length;w++){let E=x[w];E.setSize&&E.setSize(_,b)}},this.setEffects=function(_){x=_,S=x.length>0&&x[0].isRenderPass===!0;let b=o.width,w=o.height;x.length>0&&s===null&&(s=new Ct(b,w,{type:Gt,depthBuffer:!1,stencilBuffer:!1}),l=new Ct(b,w,{type:Gt,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<x.length;E++){let y=x[E];y.setSize&&y.setSize(b,w)}},this.begin=function(_,b){if(g||_.toneMapping===yr&&x.length===0)return!1;if(v=b,b!==null){let w=b.width,E=b.height;(o.width!==w||o.height!==E)&&this.setSize(w,E)}return S===!1&&_.setRenderTarget(o),m=_.toneMapping,_.toneMapping=yr,!0},this.hasRenderPass=function(){return S},this.end=function(_,b){_.toneMapping=m,g=!0;let w=o,E=s;for(let y=0;y<x.length;y++){let M=x[y];M.enabled!==!1&&(M.render(_,E,w,b),M.needsSwap!==!1&&(w=E,E=E===s?l:s))}if(p!==_.outputColorSpace||f!==_.toneMapping){p=_.outputColorSpace,f=_.toneMapping,h.defines={},St.getTransfer(p)===Rt&&(h.defines.SRGB_TRANSFER="");let y=PS[f];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(v),_.render(d,u),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Cf=new bi,Ph=new lo(1,1),Pf=new Lp,Lf=new po,If=new xn,Zd=[],$d=[],Kd=new Float32Array(16),Jd=new Float32Array(9),Qd=new Float32Array(4);function _n(t,e,i){let r=t[0];if(r<=0||r>0)return t;let a=e*i,n=Zd[a];if(n===void 0&&(n=new Float32Array(a),Zd[a]=n),e!==0){r.toArray(n,0);for(let o=1,s=0;o!==e;++o)s+=i,t[o].toArray(n,s)}return n}function ai(t,e){if(t.length!==e.length)return!1;for(let i=0,r=t.length;i<r;i++)if(t[i]!==e[i])return!1;return!0}function ni(t,e){for(let i=0,r=e.length;i<r;i++)t[i]=e[i]}function ks(t,e){let i=$d[e];i===void 0&&(i=new Int32Array(e),$d[e]=i);for(let r=0;r!==e;++r)i[r]=t.allocateTextureUnit();return i}function IS(t,e){let i=this.cache;i[0]!==e&&(t.uniform1f(this.addr,e),i[0]=e)}function DS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ai(i,e))return;t.uniform2fv(this.addr,e),ni(i,e)}}function FS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(ai(i,e))return;t.uniform3fv(this.addr,e),ni(i,e)}}function OS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ai(i,e))return;t.uniform4fv(this.addr,e),ni(i,e)}}function NS(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(ai(i,e))return;t.uniformMatrix2fv(this.addr,!1,e),ni(i,e)}else{if(ai(i,r))return;Qd.set(r),t.uniformMatrix2fv(this.addr,!1,Qd),ni(i,r)}}function US(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(ai(i,e))return;t.uniformMatrix3fv(this.addr,!1,e),ni(i,e)}else{if(ai(i,r))return;Jd.set(r),t.uniformMatrix3fv(this.addr,!1,Jd),ni(i,r)}}function zS(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(ai(i,e))return;t.uniformMatrix4fv(this.addr,!1,e),ni(i,e)}else{if(ai(i,r))return;Kd.set(r),t.uniformMatrix4fv(this.addr,!1,Kd),ni(i,r)}}function BS(t,e){let i=this.cache;i[0]!==e&&(t.uniform1i(this.addr,e),i[0]=e)}function HS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ai(i,e))return;t.uniform2iv(this.addr,e),ni(i,e)}}function kS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ai(i,e))return;t.uniform3iv(this.addr,e),ni(i,e)}}function GS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ai(i,e))return;t.uniform4iv(this.addr,e),ni(i,e)}}function VS(t,e){let i=this.cache;i[0]!==e&&(t.uniform1ui(this.addr,e),i[0]=e)}function WS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ai(i,e))return;t.uniform2uiv(this.addr,e),ni(i,e)}}function XS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ai(i,e))return;t.uniform3uiv(this.addr,e),ni(i,e)}}function jS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ai(i,e))return;t.uniform4uiv(this.addr,e),ni(i,e)}}function qS(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a);let n;this.type===t.SAMPLER_2D_SHADOW?(Ph.compareFunction=i.isReversedDepthBuffer()?kh:Hh,n=Ph):n=Cf,i.setTexture2D(e||n,a)}function YS(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(e||Lf,a)}function ZS(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(e||If,a)}function $S(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(e||Pf,a)}function KS(t){switch(t){case 5126:return IS;case 35664:return DS;case 35665:return FS;case 35666:return OS;case 35674:return NS;case 35675:return US;case 35676:return zS;case 5124:case 35670:return BS;case 35667:case 35671:return HS;case 35668:case 35672:return kS;case 35669:case 35673:return GS;case 5125:return VS;case 36294:return WS;case 36295:return XS;case 36296:return jS;case 35678:case 36198:case 36298:case 36306:case 35682:return qS;case 35679:case 36299:case 36307:return YS;case 35680:case 36300:case 36308:case 36293:return ZS;case 36289:case 36303:case 36311:case 36292:return $S}}function JS(t,e){t.uniform1fv(this.addr,e)}function QS(t,e){let i=_n(e,this.size,2);t.uniform2fv(this.addr,i)}function eM(t,e){let i=_n(e,this.size,3);t.uniform3fv(this.addr,i)}function tM(t,e){let i=_n(e,this.size,4);t.uniform4fv(this.addr,i)}function iM(t,e){let i=_n(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,i)}function rM(t,e){let i=_n(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,i)}function aM(t,e){let i=_n(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,i)}function nM(t,e){t.uniform1iv(this.addr,e)}function oM(t,e){t.uniform2iv(this.addr,e)}function sM(t,e){t.uniform3iv(this.addr,e)}function lM(t,e){t.uniform4iv(this.addr,e)}function cM(t,e){t.uniform1uiv(this.addr,e)}function hM(t,e){t.uniform2uiv(this.addr,e)}function uM(t,e){t.uniform3uiv(this.addr,e)}function dM(t,e){t.uniform4uiv(this.addr,e)}function pM(t,e,i){let r=this.cache,a=e.length,n=ks(i,a);ai(r,n)||(t.uniform1iv(this.addr,n),ni(r,n));let o;this.type===t.SAMPLER_2D_SHADOW?o=Ph:o=Cf;for(let s=0;s!==a;++s)i.setTexture2D(e[s]||o,n[s])}function fM(t,e,i){let r=this.cache,a=e.length,n=ks(i,a);ai(r,n)||(t.uniform1iv(this.addr,n),ni(r,n));for(let o=0;o!==a;++o)i.setTexture3D(e[o]||Lf,n[o])}function mM(t,e,i){let r=this.cache,a=e.length,n=ks(i,a);ai(r,n)||(t.uniform1iv(this.addr,n),ni(r,n));for(let o=0;o!==a;++o)i.setTextureCube(e[o]||If,n[o])}function gM(t,e,i){let r=this.cache,a=e.length,n=ks(i,a);ai(r,n)||(t.uniform1iv(this.addr,n),ni(r,n));for(let o=0;o!==a;++o)i.setTexture2DArray(e[o]||Pf,n[o])}function vM(t){switch(t){case 5126:return JS;case 35664:return QS;case 35665:return eM;case 35666:return tM;case 35674:return iM;case 35675:return rM;case 35676:return aM;case 5124:case 35670:return nM;case 35667:case 35671:return oM;case 35668:case 35672:return sM;case 35669:case 35673:return lM;case 5125:return cM;case 36294:return hM;case 36295:return uM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return mM;case 36289:case 36303:case 36311:case 36292:return gM}}var xM=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=KS(e.type)}},yM=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vM(e.type)}},_M=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let o=r[a];o.setValue(t,e[o.id],i)}}},zc=/(\w+)(\])?(\[|\.)?/g;function ep(t,e){t.seq.push(e),t.map[e.id]=e}function SM(t,e,i){let r=t.name,a=r.length;for(zc.lastIndex=0;;){let n=zc.exec(r),o=zc.lastIndex,s=n[1],l=n[2]==="]",c=n[3];if(l&&(s=s|0),c===void 0||c==="["&&o+2===a){ep(i,c===void 0?new xM(s,t,e):new yM(s,t,e));break}else{let h=i.map[s];h===void 0&&(h=new _M(s),ep(i,h)),i=h}}}var Es=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let o=t.getActiveUniform(e,n),s=t.getUniformLocation(e,o.name);SM(o,s,this)}let r=[],a=[];for(let n of this.seq)n.type===t.SAMPLER_2D_SHADOW||n.type===t.SAMPLER_CUBE_SHADOW||n.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(t,e,i,r){let a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,n=e.length;a!==n;++a){let o=e[a],s=i[o.id];s.needsUpdate!==!1&&o.setValue(t,s.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,a=t.length;r!==a;++r){let n=t[r];n.id in e&&i.push(n)}return i}};function tp(t,e,i){let r=t.createShader(e);return t.shaderSource(r,i),t.compileShader(r),r}var MM=37297,bM=0;function wM(t,e){let i=t.split(`
`),r=[],a=Math.max(e-6,0),n=Math.min(e+6,i.length);for(let o=a;o<n;o++){let s=o+1;r.push(`${s===e?">":" "} ${s}: ${i[o]}`)}return r.join(`
`)}var ip=new gt;function EM(t){St._getMatrix(ip,St.workingColorSpace,t);let e=`mat3( ${ip.elements.map(i=>i.toFixed(4))} )`;switch(St.getTransfer(t)){case Cs:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function rp(t,e,i){let r=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let o=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+wM(t.getShaderSource(e),o)}else return a}function TM(t,e){let i=EM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}var RM={[fp]:"Linear",[mp]:"Reinhard",[gp]:"Cineon",[Fs]:"ACESFilmic",[xp]:"AgX",[yp]:"Neutral",[vp]:"Custom"};function AM(t,e){let i=RM[e];return i===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var gs=new F;function CM(){St.getLuminanceCoefficients(gs);let t=gs.x.toFixed(4),e=gs.y.toFixed(4),i=gs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function PM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jn).join(`
`)}function LM(t){let e=[];for(let i in t){let r=t[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function IM(t,e){let i={},r=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=t.getActiveAttrib(e,a),o=n.name,s=1;n.type===t.FLOAT_MAT2&&(s=2),n.type===t.FLOAT_MAT3&&(s=3),n.type===t.FLOAT_MAT4&&(s=4),i[o]={type:n.type,location:t.getAttribLocation(e,o),locationSize:s}}return i}function Jn(t){return t!==""}function ap(t,e){let i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function np(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var DM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(t){return t.replace(DM,OM)}var FM=new Map;function OM(t,e){let i=ct[e];if(i===void 0){let r=FM.get(e);if(r!==void 0)i=ct[r],at('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Lh(i)}var NM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(t){return t.replace(NM,UM)}function UM(t,e,i,r){let a="";for(let n=parseInt(e);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function sp(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}var zM={[vs]:"SHADOWMAP_TYPE_PCF",[$n]:"SHADOWMAP_TYPE_VSM"};function BM(t){return zM[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HM={[ba]:"ENVMAP_TYPE_CUBE",[dn]:"ENVMAP_TYPE_CUBE",[Os]:"ENVMAP_TYPE_CUBE_UV"};function kM(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":HM[t.envMapMode]||"ENVMAP_TYPE_CUBE"}var GM={[dn]:"ENVMAP_MODE_REFRACTION"};function VM(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":GM[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WM={[pp]:"ENVMAP_BLENDING_MULTIPLY",[uv]:"ENVMAP_BLENDING_MIX",[dv]:"ENVMAP_BLENDING_ADD"};function XM(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":WM[t.combine]||"ENVMAP_BLENDING_NONE"}function jM(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function qM(t,e,i,r){let a=t.getContext(),n=i.defines,o=i.vertexShader,s=i.fragmentShader,l=BM(i),c=kM(i),h=VM(i),d=XM(i),u=jM(i),p=PM(i),f=LM(n),g=a.createProgram(),m,v,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(Jn).join(`
`),m.length>0&&(m+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(Jn).join(`
`),v.length>0&&(v+=`
`)):(m=[sp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jn).join(`
`),v=[sp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==yr?"#define TONE_MAPPING":"",i.toneMapping!==yr?ct.tonemapping_pars_fragment:"",i.toneMapping!==yr?AM("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,TM("linearToOutputTexel",i.outputColorSpace),CM(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Jn).join(`
`)),o=Lh(o),o=ap(o,i),o=np(o,i),s=Lh(s),s=ap(s,i),s=np(s,i),o=op(o),s=op(s),i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["#define varying in",i.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=x+m+o,_=x+v+s,b=tp(a,a.VERTEX_SHADER,S),w=tp(a,a.FRAGMENT_SHADER,_);a.attachShader(g,b),a.attachShader(g,w),i.index0AttributeName!==void 0?a.bindAttribLocation(g,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,"position"),a.linkProgram(g);function E(T){if(t.debug.checkShaderErrors){let P=a.getProgramInfoLog(g)||"",z=a.getShaderInfoLog(b)||"",N=a.getShaderInfoLog(w)||"",U=P.trim(),H=z.trim(),B=N.trim(),W=!0,G=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(W=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,g,b,w);else{let k=rp(a,b,"vertex"),V=rp(a,w,"fragment");nt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+k+`
`+V)}else U!==""?at("WebGLProgram: Program Info Log:",U):(H===""||B==="")&&(G=!1);G&&(T.diagnostics={runnable:W,programLog:U,vertexShader:{log:H,prefix:m},fragmentShader:{log:B,prefix:v}})}a.deleteShader(b),a.deleteShader(w),y=new Es(a,g),M=IM(a,g)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(g,MM)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=bM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var YM=0,ZM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $M(t),e.set(t,i)),i}},$M=class{constructor(t){this.id=YM++,this.code=t,this.usedTimes=0}};function KM(t){return t===Gi||t===Ts||t===Rs}function JM(t,e,i,r,a,n){let o=new Vh,s=new ZM,l=new Set,c=[],h=new Map,d=r.logarithmicDepthBuffer,u=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,M,A,T,P,z){let N=T.fog,U=P.geometry,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=e.get(y.envMap||H,B),G=W&&W.mapping===Os?W.image.height:null,k=p[y.type];y.precision!==null&&(u=r.getMaxPrecision(y.precision),u!==y.precision&&at("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=V!==void 0?V.length:0,q=0;U.morphAttributes.position!==void 0&&(q=1),U.morphAttributes.normal!==void 0&&(q=2),U.morphAttributes.color!==void 0&&(q=3);let se,oe,Z,re;if(k){let _e=xr[k];se=_e.vertexShader,oe=_e.fragmentShader}else{se=y.vertexShader,oe=y.fragmentShader;let _e=s.getVertexShaderStage(y),Se=s.getFragmentShaderStage(y);s.update(y,_e,Se),Z=_e.id,re=Se.id}let ue=t.getRenderTarget(),we=t.state.buffers.depth.getReversed(),Ie=P.isInstancedMesh===!0,$=P.isBatchedMesh===!0,fe=!!y.map,ae=!!y.matcap,ie=!!W,pe=!!y.aoMap,me=!!y.lightMap,Re=!!y.bumpMap&&y.wireframe===!1,Ce=!!y.normalMap,Ae=!!y.displacementMap,L=!!y.emissiveMap,O=!!y.metalnessMap,I=!!y.roughnessMap,K=y.anisotropy>0,he=y.clearcoat>0,ve=y.dispersion>0,C=y.retroreflectivity>0,R=y.iridescence>0,X=y.sheen>0,te=y.transmission>0,ce=K&&!!y.anisotropyMap,ge=he&&!!y.clearcoatMap,Me=he&&!!y.clearcoatNormalMap,Y=he&&!!y.clearcoatRoughnessMap,Ee=R&&!!y.iridescenceMap,De=R&&!!y.iridescenceThicknessMap,He=X&&!!y.sheenColorMap,xe=X&&!!y.sheenRoughnessMap,Fe=!!y.specularMap,We=!!y.specularColorMap,et=!!y.specularIntensityMap,pt=te&&!!y.transmissionMap,J=te&&!!y.thicknessMap,ye=!!y.gradientMap,Pe=!!y.alphaMap,Ve=y.alphaTest>0,Xe=!!y.alphaHash,Le=!!y.extensions,Be=yr;y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Be=t.toneMapping);let ee={shaderID:k,shaderType:y.type,shaderName:y.name,vertexShader:se,fragmentShader:oe,defines:y.defines,customVertexShaderID:Z,customFragmentShaderID:re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:$,batchingColor:$&&P._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&P.instanceColor!==null,instancingMorph:Ie&&P.morphTexture!==null,outputColorSpace:ue===null?t.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:fe,matcap:ae,envMap:ie,envMapMode:ie&&W.mapping,envMapCubeUVHeight:G,aoMap:pe,lightMap:me,bumpMap:Re,normalMap:Ce,displacementMap:Ae,emissiveMap:L,normalMapObjectSpace:Ce&&y.normalMapType===mv,normalMapTangentSpace:Ce&&y.normalMapType===wh,packedNormalMap:Ce&&y.normalMapType===wh&&KM(y.normalMap.format),metalnessMap:O,roughnessMap:I,anisotropy:K,anisotropyMap:ce,clearcoat:he,clearcoatMap:ge,clearcoatNormalMap:Me,clearcoatRoughnessMap:Y,dispersion:ve,retroreflection:C,iridescence:R,iridescenceMap:Ee,iridescenceThicknessMap:De,sheen:X,sheenColorMap:He,sheenRoughnessMap:xe,specularMap:Fe,specularColorMap:We,specularIntensityMap:et,transmission:te,transmissionMap:pt,thicknessMap:J,gradientMap:ye,opaque:y.transparent===!1&&y.blending===Qn&&y.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Ve,alphaHash:Xe,combine:y.combine,mapUv:fe&&f(y.map.channel),aoMapUv:pe&&f(y.aoMap.channel),lightMapUv:me&&f(y.lightMap.channel),bumpMapUv:Re&&f(y.bumpMap.channel),normalMapUv:Ce&&f(y.normalMap.channel),displacementMapUv:Ae&&f(y.displacementMap.channel),emissiveMapUv:L&&f(y.emissiveMap.channel),metalnessMapUv:O&&f(y.metalnessMap.channel),roughnessMapUv:I&&f(y.roughnessMap.channel),anisotropyMapUv:ce&&f(y.anisotropyMap.channel),clearcoatMapUv:ge&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:Me&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:De&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:He&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:xe&&f(y.sheenRoughnessMap.channel),specularMapUv:Fe&&f(y.specularMap.channel),specularColorMapUv:We&&f(y.specularColorMap.channel),specularIntensityMapUv:et&&f(y.specularIntensityMap.channel),transmissionMapUv:pt&&f(y.transmissionMap.channel),thicknessMapUv:J&&f(y.thicknessMap.channel),alphaMapUv:Pe&&f(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ce||K),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(fe||Pe),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&Ce===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:q,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&A.length>0,shadowMapType:t.shadowMap.type,toneMapping:Be,decodeVideoTexture:fe&&y.map.isVideoTexture===!0&&St.getTransfer(y.map.colorSpace)===Rt,decodeVideoTextureEmissive:L&&y.emissiveMap.isVideoTexture===!0&&St.getTransfer(y.emissiveMap.colorSpace)===Rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ft,flipSided:y.side===Mi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Le&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&y.extensions.multiDraw===!0||$)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function m(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)M.push(A),M.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(v(M,y),x(M,y),M.push(t.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function S(y){let M=p[y.type],A;if(M){let T=xr[M];A=J1.clone(T.uniforms)}else A=y.uniforms;return A}function _(y,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new qM(t,M,y,a),c.push(A),h.set(M,A)),A}function b(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){s.remove(y)}function E(){s.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:S,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:E}}function QM(){let t=new WeakMap;function e(o){return t.has(o)}function i(o){let s=t.get(o);return s===void 0&&(s={},t.set(o,s)),s}function r(o){t.delete(o)}function a(o,s,l){t.get(o)[s]=l}function n(){t=new WeakMap}return{has:e,get:i,remove:r,update:a,dispose:n}}function eb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function lp(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function cp(){let t=[],e=0,i=[],r=[],a=[];function n(){e=0,i.length=0,r.length=0,a.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function s(u,p,f,g,m,v){let x=t[e];return x===void 0?(x={id:u.id,object:u,geometry:p,material:f,materialVariant:o(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:v},t[e]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=f,x.materialVariant=o(u),x.groupOrder=g,x.renderOrder=u.renderOrder,x.z=m,x.group=v),e++,x}function l(u,p,f,g,m,v,x){x.reversedDepth===!0&&(m=-m);let S=s(u,p,f,g,m,v);f.transmission>0?r.push(S):f.transparent===!0?a.push(S):i.push(S)}function c(u,p,f,g,m,v){let x=s(u,p,f,g,m,v);f.transmission>0?r.unshift(x):f.transparent===!0?a.unshift(x):i.unshift(x)}function h(u,p){i.length>1&&i.sort(u||eb),r.length>1&&r.sort(p||lp),a.length>1&&a.sort(p||lp)}function d(){for(let u=e,p=t.length;u<p;u++){let f=t[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:c,finish:d,sort:h}}function tb(){let t=new WeakMap;function e(r,a){let n=t.get(r),o;return n===void 0?(o=new cp,t.set(r,[o])):a>=n.length?(o=new cp,n.push(o)):o=n[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function ib(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new F,color:new it};break;case"SpotLight":i={position:new F,direction:new F,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new F,color:new it,distance:0,decay:0};break;case"HemisphereLight":i={direction:new F,skyColor:new it,groundColor:new it};break;case"RectAreaLight":i={color:new it,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=i,i}}}function rb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=i,i}}}var ab=0;function nb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ob(t){let e=new ib,i=rb(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new F);let a=new F,n=new Ze,o=new Ze;function s(c){let h=0,d=0,u=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let p=0,f=0,g=0,m=0,v=0,x=0,S=0,_=0,b=0,w=0,E=0,y=0,M=0,A=0;c.sort(nb);for(let P=0,z=c.length;P<z;P++){let N=c[P],U=N.color,H=N.intensity,B=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Gi?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=U.r*H,d+=U.g*H,u+=U.b*H;else if(N.isLightProbe){for(let G=0;G<9;G++)r.probe[G].addScaledVector(N.sh.coefficients[G],H);A++}else if(N.isSunLight){let G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let k=N.shadow,V=i.get(N);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),r.sunShadow[f]=V,r.sunShadowMap[f]=W;let j=k.getViewportCount();for(let q=0;q<j;q++)r.sunShadowMatrix[g+q]=k.getMatrix(q),r.sunShadowCascade[g+q]=k._cascadeData[q];g+=j,f++}r.sun[p]=G,p++}else if(N.isDirectionalLight){let G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let k=N.shadow,V=i.get(N);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize=k.mapSize,r.directionalShadow[m]=V,r.directionalShadowMap[m]=W,r.directionalShadowMatrix[m]=N.shadow.matrix,b++}r.directional[m]=G,m++}else if(N.isSpotLight){let G=e.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(U).multiplyScalar(H),G.distance=B,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,r.spot[x]=G;let k=N.shadow;if(N.map&&(r.spotLightMap[y]=N.map,y++,k.updateMatrices(N),N.castShadow&&M++),r.spotLightMatrix[x]=k.matrix,N.castShadow){let V=i.get(N);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize=k.mapSize,r.spotShadow[x]=V,r.spotShadowMap[x]=W,E++}x++}else if(N.isRectAreaLight){let G=e.get(N);G.color.copy(U).multiplyScalar(H),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),r.rectArea[S]=G,S++}else if(N.isPointLight){let G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){let k=N.shadow,V=i.get(N);V.shadowIntensity=k.intensity,V.shadowBias=k.bias,V.shadowNormalBias=k.normalBias,V.shadowRadius=k.radius,V.shadowMapSize=k.mapSize,V.shadowCameraNear=k.camera.near,V.shadowCameraFar=k.camera.far,r.pointShadow[v]=V,r.pointShadowMap[v]=W,r.pointShadowMatrix[v]=N.shadow.matrix,w++}r.point[v]=G,v++}else if(N.isHemisphereLight){let G=e.get(N);G.skyColor.copy(N.color).multiplyScalar(H),G.groundColor.copy(N.groundColor).multiplyScalar(H),r.hemi[_]=G,_++}}S>0&&(t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_FLOAT_1,r.rectAreaLTC2=ze.LTC_FLOAT_2):(r.rectAreaLTC1=ze.LTC_HALF_1,r.rectAreaLTC2=ze.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let T=r.hash;(T.sunLength!==p||T.directionalLength!==m||T.pointLength!==v||T.spotLength!==x||T.rectAreaLength!==S||T.hemiLength!==_||T.numSunShadows!==f||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==E||T.numSpotMaps!==y||T.numLightProbes!==A)&&(r.sun.length=p,r.directional.length=m,r.spot.length=x,r.rectArea.length=S,r.point.length=v,r.hemi.length=_,r.sunShadow.length=f,r.sunShadowMap.length=f,r.sunShadowMatrix.length=g,r.sunShadowCascade.length=g,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.directionalShadowMatrix.length=b,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=E,r.spotShadowMap.length=E,r.spotLightMatrix.length=E+y-M,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=M,r.numLightProbes=A,T.sunLength=p,T.directionalLength=m,T.pointLength=v,T.spotLength=x,T.rectAreaLength=S,T.hemiLength=_,T.numSunShadows=f,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=E,T.numSpotMaps=y,T.numLightProbes=A,r.version=ab++)}function l(c,h){let d=0,u=0,p=0,f=0,g=0,m=0,v=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let _=c[x];if(_.isSunLight){let b=r.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(v),d++}else if(_.isDirectionalLight){let b=r.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(v),u++}else if(_.isSpotLight){let b=r.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(v),b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(v),f++}else if(_.isRectAreaLight){let b=r.rectArea[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(v),o.identity(),n.copy(_.matrixWorld),n.premultiply(v),o.extractRotation(n),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let b=r.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(v),p++}else if(_.isHemisphereLight){let b=r.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(v),m++}}}return{setup:s,setupView:l,state:r}}function hp(t){let e=new ob(t),i=[],r=[],a=[];function n(u){d.camera=u,i.length=0,r.length=0,a.length=0}function o(u){i.push(u)}function s(u){r.push(u)}function l(u){a.push(u)}function c(){e.setup(i)}function h(u){e.setupView(i,u)}let d={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:s,pushLightProbeGrid:l}}function sb(t){let e=new WeakMap;function i(a,n=0){let o=e.get(a),s;return o===void 0?(s=new hp(t),e.set(a,[s])):n>=o.length?(s=new hp(t),o.push(s)):s=o[n],s}function r(){e=new WeakMap}return{get:i,dispose:r}}var lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cb=`uniform sampler2D shadow_pass;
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
}`,hb=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],ub=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],up=new Ze,Zn=new F,Bc=new F;function db(t,e,i){let r=new Di,a=new Te,n=new Te,o=new yt,s=new ix,l=new rx,c={},h=i.maxTextureSize,d={[Br]:Mi,[Mi]:Br,[ft]:ft},u=new tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:lb,fragmentShader:cb}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new ht;f.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new $e(f,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vs;let v=this.type;this.render=function(w,E,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Y0&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vs);let M=t.getRenderTarget(),A=t.getActiveCubeFace(),T=t.getActiveMipmapLevel(),P=t.state;P.setBlending(Ur),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let z=v!==this.type;z&&E.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=w.length;N<U;N++){let H=w[N],B=H.shadow;if(B===void 0){at("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);let W=B.getFrameExtents();a.multiply(W),n.copy(B.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/W.x),a.x=n.x*W.x,B.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/W.y),a.y=n.y*W.y,B.mapSize.y=n.y));let G=t.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||z===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===$n){if(H.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ct(a.x,a.y,{format:Gi,type:Gt,minFilter:At,magFilter:At,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new lo(a.x,a.y,Hi),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=Hr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=di,B.map.depthTexture.magFilter=di}else H.isPointLight?(B.map=new yn(a.x),B.map.depthTexture=new r1(a.x,_r)):(B.map=new Ct(a.x,a.y),B.map.depthTexture=new lo(a.x,a.y,_r)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=Hr,this.type===vs?(B.map.depthTexture.compareFunction=G?kh:Hh,B.map.depthTexture.minFilter=At,B.map.depthTexture.magFilter=At):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=di,B.map.depthTexture.magFilter=di);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==a.x||B.map.height!==a.y)&&B.map.setSize(a.x,a.y);let k=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,y);for(let V=0;V<k;V++){let j=B.getCamera(V);if(H.isPointLight){let q=B.camera,se=B.matrix,oe=H.distance||q.far;oe!==q.far&&(q.far=oe,q.updateProjectionMatrix()),Zn.setFromMatrixPosition(H.matrixWorld),q.position.copy(Zn),Bc.copy(q.position),Bc.add(hb[V]),q.up.copy(ub[V]),q.lookAt(Bc),q.updateMatrixWorld(),se.makeTranslation(-Zn.x,-Zn.y,-Zn.z),up.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(up,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)t.setRenderTarget(B.map,V),t.clear();else{V===0&&(t.setRenderTarget(B.map),t.clear());let q=B.getViewport(V);o.set(n.x*q.x,n.y*q.y,n.x*q.z,n.y*q.w),P.viewport(o)}r=B.getFrustum(V),_(E,y,j,H,this.type)}B.isPointLightShadow!==!0&&this.type===$n&&x(B,y),B.needsUpdate=!1}v=this.type,m.needsUpdate=!1,t.setRenderTarget(M,A,T)};function x(w,E){let y=e.update(g);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ct(a.x,a.y,{format:Gi,type:Gt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(E,null,y,u,g,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(E,null,y,p,g,null)}function S(w,E,y,M){let A=null,T=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)A=T;else if(A=y.isPointLight===!0?l:s,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let P=A.uuid,z=E.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let U=N[z];U===void 0&&(U=A.clone(),N[z]=U,E.addEventListener("dispose",b)),A=U}if(A.visible=E.visible,A.wireframe=E.wireframe,M===$n?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:d[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=t.properties.get(A);P.light=y}return A}function _(w,E,y,M,A){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===$n)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let P=e.update(w),z=w.material;if(Array.isArray(z)){let N=P.groups;for(let U=0,H=N.length;U<H;U++){let B=N[U],W=z[B.materialIndex];if(W&&W.visible){let G=S(w,W,M,A);w.onBeforeShadow(t,w,E,y,P,G,B),t.renderBufferDirect(y,null,P,G,w,B),w.onAfterShadow(t,w,E,y,P,G,B)}}}else if(z.visible){let N=S(w,z,M,A);w.onBeforeShadow(t,w,E,y,P,N,null),t.renderBufferDirect(y,null,P,N,w,null),w.onAfterShadow(t,w,E,y,P,N,null)}}let T=w.children;for(let P=0,z=T.length;P<z;P++)_(T[P],E,y,M,A)}function b(w){w.target.removeEventListener("dispose",b);for(let E in c){let y=c[E],M=w.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}function pb(t,e){function i(){let J=!1,ye=new yt,Pe=null,Ve=new yt(0,0,0,0);return{setMask:function(Xe){Pe!==Xe&&!J&&(t.colorMask(Xe,Xe,Xe,Xe),Pe=Xe)},setLocked:function(Xe){J=Xe},setClear:function(Xe,Le,Be,ee,_e){_e===!0&&(Xe*=ee,Le*=ee,Be*=ee),ye.set(Xe,Le,Be,ee),Ve.equals(ye)===!1&&(t.clearColor(Xe,Le,Be,ee),Ve.copy(ye))},reset:function(){J=!1,Pe=null,Ve.set(-1,0,0,0)}}}function r(){let J=!1,ye=!1,Pe=null,Ve=null,Xe=null;return{setReversed:function(Le){if(ye!==Le){let Be=e.get("EXT_clip_control");Le?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ye=Le;let ee=Xe;Xe=null,this.setClear(ee)}},getReversed:function(){return ye},setTest:function(Le){Le?ue(t.DEPTH_TEST):we(t.DEPTH_TEST)},setMask:function(Le){Pe!==Le&&!J&&(t.depthMask(Le),Pe=Le)},setFunc:function(Le){if(ye&&(Le=Av[Le]),Ve!==Le){switch(Le){case Hc:t.depthFunc(t.NEVER);break;case kc:t.depthFunc(t.ALWAYS);break;case Gc:t.depthFunc(t.LESS);break;case ro:t.depthFunc(t.LEQUAL);break;case Vc:t.depthFunc(t.EQUAL);break;case Wc:t.depthFunc(t.GEQUAL);break;case Xc:t.depthFunc(t.GREATER);break;case jc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ve=Le}},setLocked:function(Le){J=Le},setClear:function(Le){Xe!==Le&&(Xe=Le,ye&&(Le=1-Le),t.clearDepth(Le))},reset:function(){J=!1,Pe=null,Ve=null,Xe=null,ye=!1}}}function a(){let J=!1,ye=null,Pe=null,Ve=null,Xe=null,Le=null,Be=null,ee=null,_e=null;return{setTest:function(Se){J||(Se?ue(t.STENCIL_TEST):we(t.STENCIL_TEST))},setMask:function(Se){ye!==Se&&!J&&(t.stencilMask(Se),ye=Se)},setFunc:function(Se,je,ke){(Pe!==Se||Ve!==je||Xe!==ke)&&(t.stencilFunc(Se,je,ke),Pe=Se,Ve=je,Xe=ke)},setOp:function(Se,je,ke){(Le!==Se||Be!==je||ee!==ke)&&(t.stencilOp(Se,je,ke),Le=Se,Be=je,ee=ke)},setLocked:function(Se){J=Se},setClear:function(Se){_e!==Se&&(t.clearStencil(Se),_e=Se)},reset:function(){J=!1,ye=null,Pe=null,Ve=null,Xe=null,Le=null,Be=null,ee=null,_e=null}}}let n=new i,o=new r,s=new a,l=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,f=[],g=null,m=!1,v=null,x=null,S=null,_=null,b=null,w=null,E=null,y=new it(0,0,0),M=0,A=!1,T=null,P=null,z=null,N=null,U=null,H=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,W=0,G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=W>=2);let k=null,V={},j=t.getParameter(t.SCISSOR_BOX),q=t.getParameter(t.VIEWPORT),se=new yt().fromArray(j),oe=new yt().fromArray(q);function Z(J,ye,Pe,Ve){let Xe=new Uint8Array(4),Le=t.createTexture();t.bindTexture(J,Le),t.texParameteri(J,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(J,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Be=0;Be<Pe;Be++)J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?t.texImage3D(ye,0,t.RGBA,1,1,Ve,0,t.RGBA,t.UNSIGNED_BYTE,Xe):t.texImage2D(ye+Be,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Xe);return Le}let re={};re[t.TEXTURE_2D]=Z(t.TEXTURE_2D,t.TEXTURE_2D,1),re[t.TEXTURE_CUBE_MAP]=Z(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[t.TEXTURE_2D_ARRAY]=Z(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),re[t.TEXTURE_3D]=Z(t.TEXTURE_3D,t.TEXTURE_3D,1,1),n.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(t.DEPTH_TEST),o.setFunc(ro),Re(!1),Ce(Ju),ue(t.CULL_FACE),pe(Ur);function ue(J){h[J]!==!0&&(t.enable(J),h[J]=!0)}function we(J){h[J]!==!1&&(t.disable(J),h[J]=!1)}function Ie(J,ye){return u[J]!==ye?(t.bindFramebuffer(J,ye),u[J]=ye,J===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=ye),J===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=ye),!0):!1}function $(J,ye){let Pe=f,Ve=!1;if(J){Pe=p.get(ye),Pe===void 0&&(Pe=[],p.set(ye,Pe));let Xe=J.textures;if(Pe.length!==Xe.length||Pe[0]!==t.COLOR_ATTACHMENT0){for(let Le=0,Be=Xe.length;Le<Be;Le++)Pe[Le]=t.COLOR_ATTACHMENT0+Le;Pe.length=Xe.length,Ve=!0}}else Pe[0]!==t.BACK&&(Pe[0]=t.BACK,Ve=!0);Ve&&t.drawBuffers(Pe)}function fe(J){return g!==J?(t.useProgram(J),g=J,!0):!1}let ae={[ea]:t.FUNC_ADD,[Z0]:t.FUNC_SUBTRACT,[$0]:t.FUNC_REVERSE_SUBTRACT};ae[K0]=t.MIN,ae[J0]=t.MAX;let ie={[Q0]:t.ZERO,[Dh]:t.ONE,[ev]:t.SRC_COLOR,[dp]:t.SRC_ALPHA,[ov]:t.SRC_ALPHA_SATURATE,[av]:t.DST_COLOR,[iv]:t.DST_ALPHA,[tv]:t.ONE_MINUS_SRC_COLOR,[Ds]:t.ONE_MINUS_SRC_ALPHA,[nv]:t.ONE_MINUS_DST_COLOR,[rv]:t.ONE_MINUS_DST_ALPHA,[sv]:t.CONSTANT_COLOR,[lv]:t.ONE_MINUS_CONSTANT_COLOR,[cv]:t.CONSTANT_ALPHA,[hv]:t.ONE_MINUS_CONSTANT_ALPHA};function pe(J,ye,Pe,Ve,Xe,Le,Be,ee,_e,Se){if(J===Ur){m===!0&&(we(t.BLEND),m=!1);return}if(m===!1&&(ue(t.BLEND),m=!0),J!==Ih){if(J!==v||Se!==A){if((x!==ea||b!==ea)&&(t.blendEquation(t.FUNC_ADD),x=ea,b=ea),Se)switch(J){case Qn:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Qu:t.blendFunc(t.ONE,t.ONE);break;case ed:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case td:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:nt("WebGLState: Invalid blending: ",J);break}else switch(J){case Qn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Qu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case ed:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case td:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",J);break}S=null,_=null,w=null,E=null,y.set(0,0,0),M=0,v=J,A=Se}return}Xe=Xe||ye,Le=Le||Pe,Be=Be||Ve,(ye!==x||Xe!==b)&&(t.blendEquationSeparate(ae[ye],ae[Xe]),x=ye,b=Xe),(Pe!==S||Ve!==_||Le!==w||Be!==E)&&(t.blendFuncSeparate(ie[Pe],ie[Ve],ie[Le],ie[Be]),S=Pe,_=Ve,w=Le,E=Be),(ee.equals(y)===!1||_e!==M)&&(t.blendColor(ee.r,ee.g,ee.b,_e),y.copy(ee),M=_e),v=J,A=!1}function me(J,ye){J.side===ft?we(t.CULL_FACE):ue(t.CULL_FACE);let Pe=J.side===Mi;ye&&(Pe=!Pe),Re(Pe),J.blending===Qn&&J.transparent===!1?pe(Ur):pe(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),n.setMask(J.colorWrite);let Ve=J.stencilWrite;s.setTest(Ve),Ve&&(s.setMask(J.stencilWriteMask),s.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),s.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),L(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?ue(t.SAMPLE_ALPHA_TO_COVERAGE):we(t.SAMPLE_ALPHA_TO_COVERAGE)}function Re(J){T!==J&&(J?t.frontFace(t.CW):t.frontFace(t.CCW),T=J)}function Ce(J){J!==j0?(ue(t.CULL_FACE),J!==P&&(J===Ju?t.cullFace(t.BACK):J===q0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):we(t.CULL_FACE),P=J}function Ae(J){J!==z&&(B&&t.lineWidth(J),z=J)}function L(J,ye,Pe){J?(ue(t.POLYGON_OFFSET_FILL),(N!==ye||U!==Pe)&&(N=ye,U=Pe,o.getReversed()&&(ye=-ye),t.polygonOffset(ye,Pe))):we(t.POLYGON_OFFSET_FILL)}function O(J){J?ue(t.SCISSOR_TEST):we(t.SCISSOR_TEST)}function I(J){J===void 0&&(J=t.TEXTURE0+H-1),k!==J&&(t.activeTexture(J),k=J)}function K(J,ye,Pe){Pe===void 0&&(k===null?Pe=t.TEXTURE0+H-1:Pe=k);let Ve=V[Pe];Ve===void 0&&(Ve={type:void 0,texture:void 0},V[Pe]=Ve),(Ve.type!==J||Ve.texture!==ye)&&(k!==Pe&&(t.activeTexture(Pe),k=Pe),t.bindTexture(J,ye||re[J]),Ve.type=J,Ve.texture=ye)}function he(){let J=V[k];J!==void 0&&J.type!==void 0&&(t.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function ve(){try{t.compressedTexImage2D(...arguments)}catch(J){nt("WebGLState:",J)}}function C(){try{t.compressedTexImage3D(...arguments)}catch(J){nt("WebGLState:",J)}}function R(){try{t.texSubImage2D(...arguments)}catch(J){nt("WebGLState:",J)}}function X(){try{t.texSubImage3D(...arguments)}catch(J){nt("WebGLState:",J)}}function te(){try{t.compressedTexSubImage2D(...arguments)}catch(J){nt("WebGLState:",J)}}function ce(){try{t.compressedTexSubImage3D(...arguments)}catch(J){nt("WebGLState:",J)}}function ge(){try{t.texStorage2D(...arguments)}catch(J){nt("WebGLState:",J)}}function Me(){try{t.texStorage3D(...arguments)}catch(J){nt("WebGLState:",J)}}function Y(){try{t.texImage2D(...arguments)}catch(J){nt("WebGLState:",J)}}function Ee(){try{t.texImage3D(...arguments)}catch(J){nt("WebGLState:",J)}}function De(J){return d[J]!==void 0?d[J]:t.getParameter(J)}function He(J,ye){d[J]!==ye&&(t.pixelStorei(J,ye),d[J]=ye)}function xe(J){se.equals(J)===!1&&(t.scissor(J.x,J.y,J.z,J.w),se.copy(J))}function Fe(J){oe.equals(J)===!1&&(t.viewport(J.x,J.y,J.z,J.w),oe.copy(J))}function We(J,ye){let Pe=c.get(ye);Pe===void 0&&(Pe=new WeakMap,c.set(ye,Pe));let Ve=Pe.get(J);Ve===void 0&&(Ve=t.getUniformBlockIndex(ye,J.name),Pe.set(J,Ve))}function et(J,ye){let Pe=c.get(ye).get(J);l.get(ye)!==Pe&&(t.uniformBlockBinding(ye,Pe,J.__bindingPointIndex),l.set(ye,Pe))}function pt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},k=null,V={},u={},p=new WeakMap,f=[],g=null,m=!1,v=null,x=null,S=null,_=null,b=null,w=null,E=null,y=new it(0,0,0),M=0,A=!1,T=null,P=null,z=null,N=null,U=null,se.set(0,0,t.canvas.width,t.canvas.height),oe.set(0,0,t.canvas.width,t.canvas.height),n.reset(),o.reset(),s.reset()}return{buffers:{color:n,depth:o,stencil:s},enable:ue,disable:we,bindFramebuffer:Ie,drawBuffers:$,useProgram:fe,setBlending:pe,setMaterial:me,setFlipSided:Re,setCullFace:Ce,setLineWidth:Ae,setPolygonOffset:L,setScissorTest:O,activeTexture:I,bindTexture:K,unbindTexture:he,compressedTexImage2D:ve,compressedTexImage3D:C,texImage2D:Y,texImage3D:Ee,pixelStorei:He,getParameter:De,updateUBOMapping:We,uniformBlockBinding:et,texStorage2D:ge,texStorage3D:Me,texSubImage2D:R,texSubImage3D:X,compressedTexSubImage2D:te,compressedTexSubImage3D:ce,scissor:xe,viewport:Fe,reset:pt}}function fb(t,e,i,r,a,n,o){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,d=new Set,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,R){return f?new OffscreenCanvas(C,R):so("canvas")}function m(C,R,X){let te=1,ce=ve(C);if((ce.width>X||ce.height>X)&&(te=X/Math.max(ce.width,ce.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(te*ce.width),Me=Math.floor(te*ce.height);u===void 0&&(u=g(ge,Me));let Y=R?g(ge,Me):u;return Y.width=ge,Y.height=Me,Y.getContext("2d").drawImage(C,0,0,ge,Me),at("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ge+"x"+Me+")."),Y}else return"data"in C&&at("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),C;return C}function v(C){return C.generateMipmaps}function x(C){t.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(C,R,X,te,ce,ge=!1){if(C!==null){if(t[C]!==void 0)return t[C];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Me;te&&(Me=e.get("EXT_texture_norm16"),Me||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=R;if(R===t.RED&&(X===t.FLOAT&&(Y=t.R32F),X===t.HALF_FLOAT&&(Y=t.R16F),X===t.UNSIGNED_BYTE&&(Y=t.R8),X===t.UNSIGNED_SHORT&&Me&&(Y=Me.R16_EXT),X===t.SHORT&&Me&&(Y=Me.R16_SNORM_EXT)),R===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(Y=t.R8UI),X===t.UNSIGNED_SHORT&&(Y=t.R16UI),X===t.UNSIGNED_INT&&(Y=t.R32UI),X===t.BYTE&&(Y=t.R8I),X===t.SHORT&&(Y=t.R16I),X===t.INT&&(Y=t.R32I)),R===t.RG&&(X===t.FLOAT&&(Y=t.RG32F),X===t.HALF_FLOAT&&(Y=t.RG16F),X===t.UNSIGNED_BYTE&&(Y=t.RG8),X===t.UNSIGNED_SHORT&&Me&&(Y=Me.RG16_EXT),X===t.SHORT&&Me&&(Y=Me.RG16_SNORM_EXT)),R===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(Y=t.RG8UI),X===t.UNSIGNED_SHORT&&(Y=t.RG16UI),X===t.UNSIGNED_INT&&(Y=t.RG32UI),X===t.BYTE&&(Y=t.RG8I),X===t.SHORT&&(Y=t.RG16I),X===t.INT&&(Y=t.RG32I)),R===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(Y=t.RGB8UI),X===t.UNSIGNED_SHORT&&(Y=t.RGB16UI),X===t.UNSIGNED_INT&&(Y=t.RGB32UI),X===t.BYTE&&(Y=t.RGB8I),X===t.SHORT&&(Y=t.RGB16I),X===t.INT&&(Y=t.RGB32I)),R===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(Y=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(Y=t.RGBA16UI),X===t.UNSIGNED_INT&&(Y=t.RGBA32UI),X===t.BYTE&&(Y=t.RGBA8I),X===t.SHORT&&(Y=t.RGBA16I),X===t.INT&&(Y=t.RGBA32I)),R===t.RGB&&(X===t.UNSIGNED_SHORT&&Me&&(Y=Me.RGB16_EXT),X===t.SHORT&&Me&&(Y=Me.RGB16_SNORM_EXT),X===t.UNSIGNED_INT_5_9_9_9_REV&&(Y=t.RGB9_E5),X===t.UNSIGNED_INT_10F_11F_11F_REV&&(Y=t.R11F_G11F_B10F)),R===t.RGBA){let Ee=ge?Cs:St.getTransfer(ce);X===t.FLOAT&&(Y=t.RGBA32F),X===t.HALF_FLOAT&&(Y=t.RGBA16F),X===t.UNSIGNED_BYTE&&(Y=Ee===Rt?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT&&Me&&(Y=Me.RGBA16_EXT),X===t.SHORT&&Me&&(Y=Me.RGBA16_SNORM_EXT),X===t.UNSIGNED_SHORT_4_4_4_4&&(Y=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(Y=t.RGB5_A1)}return(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(C,R){let X;return C?R===null||R===_r||R===oo?X=t.DEPTH24_STENCIL8:R===Hi?X=t.DEPTH32F_STENCIL8:R===no&&(X=t.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===_r||R===oo?X=t.DEPTH_COMPONENT24:R===Hi?X=t.DEPTH_COMPONENT32F:R===no&&(X=t.DEPTH_COMPONENT16),X}function w(C,R){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==di&&C.minFilter!==At?Math.log2(Math.max(R.width,R.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?R.mipmaps.length:1}function E(C){let R=C.target;R.removeEventListener("dispose",E),M(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function y(C){let R=C.target;R.removeEventListener("dispose",y),T(R)}function M(C){let R=r.get(C);if(R.__webglInit===void 0)return;let X=C.source,te=p.get(X);if(te){let ce=te[R.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&A(C),Object.keys(te).length===0&&p.delete(X)}r.remove(C)}function A(C){let R=r.get(C);t.deleteTexture(R.__webglTexture);let X=C.source,te=p.get(X);delete te[R.__cacheKey],o.memory.textures--}function T(C){let R=r.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),r.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(R.__webglFramebuffer[te]))for(let ce=0;ce<R.__webglFramebuffer[te].length;ce++)t.deleteFramebuffer(R.__webglFramebuffer[te][ce]);else t.deleteFramebuffer(R.__webglFramebuffer[te]);R.__webglDepthbuffer&&t.deleteRenderbuffer(R.__webglDepthbuffer[te])}else{if(Array.isArray(R.__webglFramebuffer))for(let te=0;te<R.__webglFramebuffer.length;te++)t.deleteFramebuffer(R.__webglFramebuffer[te]);else t.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&t.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&t.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let te=0;te<R.__webglColorRenderbuffer.length;te++)R.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(R.__webglColorRenderbuffer[te]);R.__webglDepthRenderbuffer&&t.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let X=C.textures;for(let te=0,ce=X.length;te<ce;te++){let ge=r.get(X[te]);ge.__webglTexture&&(t.deleteTexture(ge.__webglTexture),o.memory.textures--),r.remove(X[te])}r.remove(C)}let P=0;function z(){P=0}function N(){return P}function U(C){P=C}function H(){let C=P;return C>=a.maxTextures&&at("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+a.maxTextures),P+=1,C}function B(C){let R=[];return R.push(C.wrapS),R.push(C.wrapT),R.push(C.wrapR||0),R.push(C.magFilter),R.push(C.minFilter),R.push(C.anisotropy),R.push(C.internalFormat),R.push(C.format),R.push(C.type),R.push(C.generateMipmaps),R.push(C.premultiplyAlpha),R.push(C.flipY),R.push(C.unpackAlignment),R.push(C.colorSpace),R.join()}function W(C,R){let X=r.get(C);if(C.isVideoTexture&&K(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let te=C.image;if(te===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{we(X,C,R);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+R)}function G(C,R){let X=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){we(X,C,R);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+R)}function k(C,R){let X=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){we(X,C,R);return}i.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+R)}function V(C,R){let X=r.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&X.__version!==C.version){Ie(X,C,R);return}i.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+R)}let j={[ki]:t.REPEAT,[Bi]:t.CLAMP_TO_EDGE,[ao]:t.MIRRORED_REPEAT},q={[di]:t.NEAREST,[pv]:t.NEAREST_MIPMAP_NEAREST,[ko]:t.NEAREST_MIPMAP_LINEAR,[At]:t.LINEAR,[ac]:t.LINEAR_MIPMAP_NEAREST,[$t]:t.LINEAR_MIPMAP_LINEAR},se={[vv]:t.NEVER,[Mv]:t.ALWAYS,[xv]:t.LESS,[Hh]:t.LEQUAL,[yv]:t.EQUAL,[kh]:t.GEQUAL,[_v]:t.GREATER,[Sv]:t.NOTEQUAL};function oe(C,R){if(R.type===Hi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===At||R.magFilter===ac||R.magFilter===ko||R.magFilter===$t||R.minFilter===At||R.minFilter===ac||R.minFilter===ko||R.minFilter===$t)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,j[R.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,j[R.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,j[R.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,q[R.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,q[R.minFilter]),R.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,se[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===di||R.minFilter!==ko&&R.minFilter!==$t||R.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,a.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function Z(C,R){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,R.addEventListener("dispose",E));let te=R.source,ce=p.get(te);ce===void 0&&(ce={},p.set(te,ce));let ge=B(R);if(ge!==C.__cacheKey){ce[ge]===void 0&&(ce[ge]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ce[ge].usedTimes++;let Me=ce[C.__cacheKey];Me!==void 0&&(ce[C.__cacheKey].usedTimes--,Me.usedTimes===0&&A(R)),C.__cacheKey=ge,C.__webglTexture=ce[ge].texture}return X}function re(C,R,X){return Math.floor(Math.floor(C/X)/R)}function ue(C,R,X,te){let ce=C.updateRanges;if(ce.length===0)i.texSubImage2D(t.TEXTURE_2D,0,0,0,R.width,R.height,X,te,R.data);else{ce.sort((De,He)=>De.start-He.start);let ge=0;for(let De=1;De<ce.length;De++){let He=ce[ge],xe=ce[De],Fe=He.start+He.count,We=re(xe.start,R.width,4),et=re(He.start,R.width,4);xe.start<=Fe+1&&We===et&&re(xe.start+xe.count-1,R.width,4)===We?He.count=Math.max(He.count,xe.start+xe.count-He.start):(++ge,ce[ge]=xe)}ce.length=ge+1;let Me=i.getParameter(t.UNPACK_ROW_LENGTH),Y=i.getParameter(t.UNPACK_SKIP_PIXELS),Ee=i.getParameter(t.UNPACK_SKIP_ROWS);i.pixelStorei(t.UNPACK_ROW_LENGTH,R.width);for(let De=0,He=ce.length;De<He;De++){let xe=ce[De],Fe=Math.floor(xe.start/4),We=Math.ceil(xe.count/4),et=Fe%R.width,pt=Math.floor(Fe/R.width),J=We;i.pixelStorei(t.UNPACK_SKIP_PIXELS,et),i.pixelStorei(t.UNPACK_SKIP_ROWS,pt),i.texSubImage2D(t.TEXTURE_2D,0,et,pt,J,1,X,te,R.data)}C.clearUpdateRanges(),i.pixelStorei(t.UNPACK_ROW_LENGTH,Me),i.pixelStorei(t.UNPACK_SKIP_PIXELS,Y),i.pixelStorei(t.UNPACK_SKIP_ROWS,Ee)}}function we(C,R,X){let te=t.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),R.isData3DTexture&&(te=t.TEXTURE_3D);let ce=Z(C,R),ge=R.source;i.bindTexture(te,C.__webglTexture,t.TEXTURE0+X);let Me=r.get(ge);if(ge.version!==Me.__version||ce===!0){if(i.activeTexture(t.TEXTURE0+X),!(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)){let ye=St.getPrimaries(St.workingColorSpace),Pe=R.colorSpace===ci?null:St.getPrimaries(R.colorSpace),Ve=R.colorSpace===ci||ye===Pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;i.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}i.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment);let Y=m(R.image,!1,a.maxTextureSize);Y=he(R,Y);let Ee=n.convert(R.format,R.colorSpace),De=n.convert(R.type),He=_(R.internalFormat,Ee,De,R.normalized,R.colorSpace,R.isVideoTexture);oe(te,R);let xe,Fe=R.mipmaps,We=R.isVideoTexture!==!0,et=Me.__version===void 0||ce===!0,pt=ge.dataReady,J=w(R,Y);if(R.isDepthTexture)He=b(R.format===Sa,R.type),et&&(We?i.texStorage2D(t.TEXTURE_2D,1,He,Y.width,Y.height):i.texImage2D(t.TEXTURE_2D,0,He,Y.width,Y.height,0,Ee,De,null));else if(R.isDataTexture)if(Fe.length>0){We&&et&&i.texStorage2D(t.TEXTURE_2D,J,He,Fe[0].width,Fe[0].height);for(let ye=0,Pe=Fe.length;ye<Pe;ye++)xe=Fe[ye],We?pt&&i.texSubImage2D(t.TEXTURE_2D,ye,0,0,xe.width,xe.height,Ee,De,xe.data):i.texImage2D(t.TEXTURE_2D,ye,He,xe.width,xe.height,0,Ee,De,xe.data);R.generateMipmaps=!1}else We?(et&&i.texStorage2D(t.TEXTURE_2D,J,He,Y.width,Y.height),pt&&ue(R,Y,Ee,De)):i.texImage2D(t.TEXTURE_2D,0,He,Y.width,Y.height,0,Ee,De,Y.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){We&&et&&i.texStorage3D(t.TEXTURE_2D_ARRAY,J,He,Fe[0].width,Fe[0].height,Y.depth);for(let ye=0,Pe=Fe.length;ye<Pe;ye++)if(xe=Fe[ye],R.format!==ri)if(Ee!==null)if(We){if(pt)if(R.layerUpdates.size>0){let Ve=Wd(xe.width,xe.height,R.format,R.type);for(let Xe of R.layerUpdates){let Le=xe.data.subarray(Xe*Ve/xe.data.BYTES_PER_ELEMENT,(Xe+1)*Ve/xe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ye,0,0,Xe,xe.width,xe.height,1,Ee,Le)}}else i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ye,0,0,0,xe.width,xe.height,Y.depth,Ee,xe.data)}else i.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ye,He,xe.width,xe.height,Y.depth,0,xe.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?pt&&i.texSubImage3D(t.TEXTURE_2D_ARRAY,ye,0,0,0,xe.width,xe.height,Y.depth,Ee,De,xe.data):i.texImage3D(t.TEXTURE_2D_ARRAY,ye,He,xe.width,xe.height,Y.depth,0,Ee,De,xe.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{We&&et&&i.texStorage2D(t.TEXTURE_2D,J,He,Fe[0].width,Fe[0].height);for(let ye=0,Pe=Fe.length;ye<Pe;ye++)xe=Fe[ye],R.format!==ri?Ee!==null?We?pt&&i.compressedTexSubImage2D(t.TEXTURE_2D,ye,0,0,xe.width,xe.height,Ee,xe.data):i.compressedTexImage2D(t.TEXTURE_2D,ye,He,xe.width,xe.height,0,xe.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?pt&&i.texSubImage2D(t.TEXTURE_2D,ye,0,0,xe.width,xe.height,Ee,De,xe.data):i.texImage2D(t.TEXTURE_2D,ye,He,xe.width,xe.height,0,Ee,De,xe.data)}else if(R.isDataArrayTexture)if(We){if(et&&i.texStorage3D(t.TEXTURE_2D_ARRAY,J,He,Y.width,Y.height,Y.depth),pt)if(R.layerUpdates.size>0){let ye=Wd(Y.width,Y.height,R.format,R.type);for(let Pe of R.layerUpdates){let Ve=Y.data.subarray(Pe*ye/Y.data.BYTES_PER_ELEMENT,(Pe+1)*ye/Y.data.BYTES_PER_ELEMENT);i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Pe,Y.width,Y.height,1,Ee,De,Ve)}R.clearLayerUpdates()}else i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,Ee,De,Y.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,0,He,Y.width,Y.height,Y.depth,0,Ee,De,Y.data);else if(R.isData3DTexture)We?(et&&i.texStorage3D(t.TEXTURE_3D,J,He,Y.width,Y.height,Y.depth),pt&&i.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,Ee,De,Y.data)):i.texImage3D(t.TEXTURE_3D,0,He,Y.width,Y.height,Y.depth,0,Ee,De,Y.data);else if(R.isFramebufferTexture){if(et)if(We)i.texStorage2D(t.TEXTURE_2D,J,He,Y.width,Y.height);else{let ye=Y.width,Pe=Y.height;for(let Ve=0;Ve<J;Ve++)i.texImage2D(t.TEXTURE_2D,Ve,He,ye,Pe,0,Ee,De,null),ye>>=1,Pe>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in t){let ye=t.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),Y.parentNode!==ye){ye.appendChild(Y),d.add(R),ye.onpaint=Pe=>{let Ve=Pe.changedElements;for(let Xe of d)Ve.includes(Xe.image)&&(Xe.needsUpdate=!0)},ye.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,Y);else{let Pe=t.RGBA,Ve=t.RGBA,Xe=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Pe,Ve,Xe,Y)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Fe.length>0){if(We&&et){let ye=ve(Fe[0]);i.texStorage2D(t.TEXTURE_2D,J,He,ye.width,ye.height)}for(let ye=0,Pe=Fe.length;ye<Pe;ye++)xe=Fe[ye],We?pt&&i.texSubImage2D(t.TEXTURE_2D,ye,0,0,Ee,De,xe):i.texImage2D(t.TEXTURE_2D,ye,He,Ee,De,xe);R.generateMipmaps=!1}else if(We){if(et){let ye=ve(Y);i.texStorage2D(t.TEXTURE_2D,J,He,ye.width,ye.height)}pt&&i.texSubImage2D(t.TEXTURE_2D,0,0,0,Ee,De,Y)}else i.texImage2D(t.TEXTURE_2D,0,He,Ee,De,Y);v(R)&&x(te),Me.__version=ge.version,R.onUpdate&&R.onUpdate(R)}C.__version=R.version}function Ie(C,R,X){if(R.image.length!==6)return;let te=Z(C,R),ce=R.source;i.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+X);let ge=r.get(ce);if(ce.version!==ge.__version||te===!0){i.activeTexture(t.TEXTURE0+X);let Me=St.getPrimaries(St.workingColorSpace),Y=R.colorSpace===ci?null:St.getPrimaries(R.colorSpace),Ee=R.colorSpace===ci||Me===Y?t.NONE:t.BROWSER_DEFAULT_WEBGL;i.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let De=R.isCompressedTexture||R.image[0].isCompressedTexture,He=R.image[0]&&R.image[0].isDataTexture,xe=[];for(let Le=0;Le<6;Le++)!De&&!He?xe[Le]=m(R.image[Le],!0,a.maxCubemapSize):xe[Le]=He?R.image[Le].image:R.image[Le],xe[Le]=he(R,xe[Le]);let Fe=xe[0],We=n.convert(R.format,R.colorSpace),et=n.convert(R.type),pt=_(R.internalFormat,We,et,R.normalized,R.colorSpace),J=R.isVideoTexture!==!0,ye=ge.__version===void 0||te===!0,Pe=ce.dataReady,Ve=w(R,Fe);oe(t.TEXTURE_CUBE_MAP,R);let Xe;if(De){J&&ye&&i.texStorage2D(t.TEXTURE_CUBE_MAP,Ve,pt,Fe.width,Fe.height);for(let Le=0;Le<6;Le++){Xe=xe[Le].mipmaps;for(let Be=0;Be<Xe.length;Be++){let ee=Xe[Be];R.format!==ri?We!==null?J?Pe&&i.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Be,0,0,ee.width,ee.height,We,ee.data):i.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Be,pt,ee.width,ee.height,0,ee.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Pe&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Be,0,0,ee.width,ee.height,We,et,ee.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Be,pt,ee.width,ee.height,0,We,et,ee.data)}}}else{if(Xe=R.mipmaps,J&&ye){Xe.length>0&&Ve++;let Le=ve(xe[0]);i.texStorage2D(t.TEXTURE_CUBE_MAP,Ve,pt,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(He){J?Pe&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,xe[Le].width,xe[Le].height,We,et,xe[Le].data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,pt,xe[Le].width,xe[Le].height,0,We,et,xe[Le].data);for(let Be=0;Be<Xe.length;Be++){let ee=Xe[Be].image[Le].image;J?Pe&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Be+1,0,0,ee.width,ee.height,We,et,ee.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Be+1,pt,ee.width,ee.height,0,We,et,ee.data)}}else{J?Pe&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,We,et,xe[Le]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,pt,We,et,xe[Le]);for(let Be=0;Be<Xe.length;Be++){let ee=Xe[Be];J?Pe&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Be+1,0,0,We,et,ee.image[Le]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Be+1,pt,We,et,ee.image[Le])}}}v(R)&&x(t.TEXTURE_CUBE_MAP),ge.__version=ce.version,R.onUpdate&&R.onUpdate(R)}C.__version=R.version}function $(C,R,X,te,ce,ge){let Me=n.convert(X.format,X.colorSpace),Y=n.convert(X.type),Ee=_(X.internalFormat,Me,Y,X.normalized,X.colorSpace),De=r.get(R),He=r.get(X);if(He.__renderTarget=R,!De.__hasExternalTextures){let xe=Math.max(1,R.width>>ge),Fe=Math.max(1,R.height>>ge);ce===t.TEXTURE_3D||ce===t.TEXTURE_2D_ARRAY?i.texImage3D(ce,ge,Ee,xe,Fe,R.depth,0,Me,Y,null):i.texImage2D(ce,ge,Ee,xe,Fe,0,Me,Y,null)}i.bindFramebuffer(t.FRAMEBUFFER,C),I(R)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,ce,He.__webglTexture,0,O(R)):(ce===t.TEXTURE_2D||ce>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,ce,He.__webglTexture,ge),i.bindFramebuffer(t.FRAMEBUFFER,null)}function fe(C,R,X){if(t.bindRenderbuffer(t.RENDERBUFFER,C),R.depthBuffer){let te=R.depthTexture,ce=te&&te.isDepthTexture?te.type:null,ge=b(R.stencilBuffer,ce),Me=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;I(R)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,O(R),ge,R.width,R.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,O(R),ge,R.width,R.height):t.renderbufferStorage(t.RENDERBUFFER,ge,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Me,t.RENDERBUFFER,C)}else{let te=R.textures;for(let ce=0;ce<te.length;ce++){let ge=te[ce],Me=n.convert(ge.format,ge.colorSpace),Y=n.convert(ge.type),Ee=_(ge.internalFormat,Me,Y,ge.normalized,ge.colorSpace);I(R)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,O(R),Ee,R.width,R.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,O(R),Ee,R.width,R.height):t.renderbufferStorage(t.RENDERBUFFER,Ee,R.width,R.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ae(C,R,X){let te=R.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(t.FRAMEBUFFER,C),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=r.get(R.depthTexture);if(ce.__renderTarget=R,(!ce.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),te){if(ce.__webglInit===void 0&&(ce.__webglInit=!0,R.depthTexture.addEventListener("dispose",E)),ce.__webglTexture===void 0){ce.__webglTexture=t.createTexture(),i.bindTexture(t.TEXTURE_CUBE_MAP,ce.__webglTexture),oe(t.TEXTURE_CUBE_MAP,R.depthTexture);let De=n.convert(R.depthTexture.format),He=n.convert(R.depthTexture.type),xe;R.depthTexture.format===Hr?xe=t.DEPTH_COMPONENT24:R.depthTexture.format===Sa&&(xe=t.DEPTH24_STENCIL8);for(let Fe=0;Fe<6;Fe++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,xe,R.width,R.height,0,De,He,null)}}else W(R.depthTexture,0);let ge=ce.__webglTexture,Me=O(R),Y=te?t.TEXTURE_CUBE_MAP_POSITIVE_X+X:t.TEXTURE_2D,Ee=R.depthTexture.format===Sa?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(R.depthTexture.format===Hr)I(R)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Ee,Y,ge,0,Me):t.framebufferTexture2D(t.FRAMEBUFFER,Ee,Y,ge,0);else if(R.depthTexture.format===Sa)I(R)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Ee,Y,ge,0,Me):t.framebufferTexture2D(t.FRAMEBUFFER,Ee,Y,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(C){let R=r.get(C),X=C.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),te){let ce=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,te.removeEventListener("dispose",ce)};te.addEventListener("dispose",ce),R.__depthDisposeCallback=ce}R.__boundDepthTexture=te}if(C.depthTexture&&!R.__autoAllocateDepthBuffer)if(X)for(let te=0;te<6;te++)ae(R.__webglFramebuffer[te],C,te);else{let te=C.texture.mipmaps;te&&te.length>0?ae(R.__webglFramebuffer[0],C,0):ae(R.__webglFramebuffer,C,0)}else if(X){R.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(i.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[te]),R.__webglDepthbuffer[te]===void 0)R.__webglDepthbuffer[te]=t.createRenderbuffer(),fe(R.__webglDepthbuffer[te],C,!1);else{let ce=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=R.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,ge)}}else{let te=C.texture.mipmaps;if(te&&te.length>0?i.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=t.createRenderbuffer(),fe(R.__webglDepthbuffer,C,!1);else{let ce=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=R.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ge),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,ge)}}i.bindFramebuffer(t.FRAMEBUFFER,null)}function pe(C,R,X){let te=r.get(C);R!==void 0&&$(te.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&ie(C)}function me(C){let R=C.texture,X=r.get(C),te=r.get(R);C.addEventListener("dispose",y);let ce=C.textures,ge=C.isWebGLCubeRenderTarget===!0,Me=ce.length>1;if(Me||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=R.version,o.memory.textures++),ge){X.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[Y]=[];for(let Ee=0;Ee<R.mipmaps.length;Ee++)X.__webglFramebuffer[Y][Ee]=t.createFramebuffer()}else X.__webglFramebuffer[Y]=t.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let Y=0;Y<R.mipmaps.length;Y++)X.__webglFramebuffer[Y]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(Me)for(let Y=0,Ee=ce.length;Y<Ee;Y++){let De=r.get(ce[Y]);De.__webglTexture===void 0&&(De.__webglTexture=t.createTexture(),o.memory.textures++)}if(C.samples>0&&I(C)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],i.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Y=0;Y<ce.length;Y++){let Ee=ce[Y];X.__webglColorRenderbuffer[Y]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[Y]);let De=n.convert(Ee.format,Ee.colorSpace),He=n.convert(Ee.type),xe=_(Ee.internalFormat,De,He,Ee.normalized,Ee.colorSpace,C.isXRRenderTarget===!0),Fe=O(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,Fe,xe,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,X.__webglColorRenderbuffer[Y])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),fe(X.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ge){i.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),oe(t.TEXTURE_CUBE_MAP,R);for(let Y=0;Y<6;Y++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ee=0;Ee<R.mipmaps.length;Ee++)$(X.__webglFramebuffer[Y][Ee],C,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ee);else $(X.__webglFramebuffer[Y],C,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);v(R)&&x(t.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Me){for(let Y=0,Ee=ce.length;Y<Ee;Y++){let De=ce[Y],He=r.get(De),xe=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xe=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(xe,He.__webglTexture),oe(xe,De),$(X.__webglFramebuffer,C,De,t.COLOR_ATTACHMENT0+Y,xe,0),v(De)&&x(xe)}i.unbindTexture()}else{let Y=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(Y,te.__webglTexture),oe(Y,R),R.mipmaps&&R.mipmaps.length>0)for(let Ee=0;Ee<R.mipmaps.length;Ee++)$(X.__webglFramebuffer[Ee],C,R,t.COLOR_ATTACHMENT0,Y,Ee);else $(X.__webglFramebuffer,C,R,t.COLOR_ATTACHMENT0,Y,0);v(R)&&x(Y),i.unbindTexture()}C.depthBuffer&&ie(C)}function Re(C){let R=C.textures;for(let X=0,te=R.length;X<te;X++){let ce=R[X];if(v(ce)){let ge=S(C),Me=r.get(ce).__webglTexture;i.bindTexture(ge,Me),x(ge),i.unbindTexture()}}}let Ce=[],Ae=[];function L(C){if(C.samples>0){if(I(C)===!1){let R=C.textures,X=C.width,te=C.height,ce=t.COLOR_BUFFER_BIT,ge=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Me=r.get(C),Y=R.length>1;if(Y)for(let De=0;De<R.length;De++)i.bindFramebuffer(t.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.RENDERBUFFER,null),i.bindFramebuffer(t.FRAMEBUFFER,Me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.TEXTURE_2D,null,0);i.bindFramebuffer(t.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let Ee=C.texture.mipmaps;Ee&&Ee.length>0?i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let De=0;De<R.length;De++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ce|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ce|=t.STENCIL_BUFFER_BIT)),Y){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Me.__webglColorRenderbuffer[De]);let He=r.get(R[De]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,He,0)}t.blitFramebuffer(0,0,X,te,0,0,X,te,ce,t.NEAREST),l===!0&&(Ce.length=0,Ae.length=0,Ce.push(t.COLOR_ATTACHMENT0+De),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(Ce.push(ge),Ae.push(ge),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ae)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ce))}if(i.bindFramebuffer(t.READ_FRAMEBUFFER,null),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Y)for(let De=0;De<R.length;De++){i.bindFramebuffer(t.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.RENDERBUFFER,Me.__webglColorRenderbuffer[De]);let He=r.get(R[De]).__webglTexture;i.bindFramebuffer(t.FRAMEBUFFER,Me.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.TEXTURE_2D,He,0)}i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let R=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[R])}}}function O(C){return Math.min(a.maxSamples,C.samples)}function I(C){let R=r.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function K(C){let R=o.render.frame;h.get(C)!==R&&(h.set(C,R),C.update())}function he(C,R){let X=C.colorSpace,te=C.format,ce=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==pn&&X!==ci&&(St.getTransfer(X)===Rt?(te!==ri||ce!==tr)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",X)),R}function ve(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.getTextureUnits=N,this.setTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=k,this.setTextureCube=V,this.rebindTextures=pe,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=$,this.useMultisampledRTT=I,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function mb(t,e){function i(r,a=ci){let n,o=St.getTransfer(a);if(r===tr)return t.UNSIGNED_BYTE;if(r===Oh)return t.UNSIGNED_SHORT_4_4_4_4;if(r===Nh)return t.UNSIGNED_SHORT_5_5_5_1;if(r===bp)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===Ns)return t.UNSIGNED_INT_10F_11F_11F_REV;if(r===Sp)return t.BYTE;if(r===Mp)return t.SHORT;if(r===no)return t.UNSIGNED_SHORT;if(r===Fh)return t.INT;if(r===_r)return t.UNSIGNED_INT;if(r===Hi)return t.FLOAT;if(r===Gt)return t.HALF_FLOAT;if(r===wp)return t.ALPHA;if(r===Us)return t.RGB;if(r===ri)return t.RGBA;if(r===Hr)return t.DEPTH_COMPONENT;if(r===Sa)return t.DEPTH_STENCIL;if(r===Sr)return t.RED;if(r===Uh)return t.RED_INTEGER;if(r===Gi)return t.RG;if(r===zh)return t.RG_INTEGER;if(r===Bh)return t.RGBA_INTEGER;if(r===xs||r===ys||r===_s||r===Ss)if(o===Rt)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===xs)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ys)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===_s)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ss)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===xs)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ys)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===_s)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ss)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===qc||r===Yc||r===Zc||r===$c)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===qc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Yc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Zc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===$c)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Kc||r===Jc||r===Qc||r===eh||r===th||r===Ts||r===ih)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Kc||r===Jc)return o===Rt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Qc)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===eh)return n.COMPRESSED_R11_EAC;if(r===th)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Ts)return n.COMPRESSED_RG11_EAC;if(r===ih)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===rh||r===ah||r===nh||r===oh||r===sh||r===lh||r===ch||r===hh||r===uh||r===dh||r===ph||r===fh||r===mh||r===gh)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(r===rh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ah)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===nh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===oh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===sh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===lh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ch)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===hh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===uh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===dh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ph)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===fh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===mh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===gh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===vh||r===xh||r===yh)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(r===vh)return o===Rt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xh)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===yh)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===_h||r===Sh||r===Rs||r===Mh)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(r===_h)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Sh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Rs)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Mh)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===oo?t.UNSIGNED_INT_24_8:t[r]!==void 0?t[r]:null}return{convert:i}}var gb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vb=`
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

}`,xb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Gp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new tt({vertexShader:gb,fragmentShader:vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yb=class extends Ea{constructor(t,e){super();let i=this,r=null,a=1,n=null,o="local-floor",s=1,l=null,c=null,h=null,d=null,u=null,p=null,f=typeof XRWebGLBinding<"u",g=new xb,m={},v=e.getContextAttributes(),x=null,S=null,_=[],b=[],w=new Te,E=null,y=null,M=new ii;M.viewport=new yt;let A=new ii;A.viewport=new yt;let T=[M,A],P=new vx,z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=_[Z];return re===void 0&&(re=new pc,_[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=_[Z];return re===void 0&&(re=new pc,_[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=_[Z];return re===void 0&&(re=new pc,_[Z]=re),re.getHandSpace()};function U(Z){let re=b.indexOf(Z.inputSource);if(re===-1)return;let ue=_[re];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,l||n),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",B);for(let Z=0;Z<_.length;Z++){let re=b[Z];re!==null&&(b[Z]=null,_[Z].disconnect(re))}z=null,N=null,g.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(x),u=null,d=null,h=null,r=null,S=null,oe.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),y!==null){let Z=y.camera;Z.fov=y.fov,Z.zoom=y.zoom,Z.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&f&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(x=t.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",H),r.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ue=null,we=null;v.depth&&(we=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,re=v.stencil?Sa:Hr,ue=v.stencil?oo:_r);let Ie={colorFormat:e.RGBA8,depthFormat:we,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(Ie),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Ct(d.textureWidth,d.textureHeight,{format:ri,type:tr,depthTexture:new lo(d.textureWidth,d.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,e,re),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Ct(u.framebufferWidth,u.framebufferHeight,{format:ri,type:tr,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),l=null,n=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(Z){for(let re=0;re<Z.removed.length;re++){let ue=Z.removed[re],we=b.indexOf(ue);we>=0&&(b[we]=null,_[we].disconnect(ue))}for(let re=0;re<Z.added.length;re++){let ue=Z.added[re],we=b.indexOf(ue);if(we===-1){for(let $=0;$<_.length;$++)if($>=b.length){b.push(ue),we=$;break}else if(b[$]===null){b[$]=ue,we=$;break}if(we===-1)break}let Ie=_[we];Ie&&Ie.connect(ue)}}let W=new F,G=new F;function k(Z,re,ue){W.setFromMatrixPosition(re.matrixWorld),G.setFromMatrixPosition(ue.matrixWorld);let we=W.distanceTo(G),Ie=re.projectionMatrix.elements,$=ue.projectionMatrix.elements,fe=Ie[14]/(Ie[10]-1),ae=Ie[14]/(Ie[10]+1),ie=(Ie[9]+1)/Ie[5],pe=(Ie[9]-1)/Ie[5],me=(Ie[8]-1)/Ie[0],Re=($[8]+1)/$[0],Ce=fe*me,Ae=fe*Re,L=we/(-me+Re),O=L*-me;if(re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(O),Z.translateZ(L),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ie[10]===-1)Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let I=fe+L,K=ae+L,he=Ce-O,ve=Ae+(we-O),C=ie*ae/K*I,R=pe*ae/K*I;Z.projectionMatrix.makePerspective(he,ve,C,R,I,K),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function V(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let re=Z.near,ue=Z.far;g.texture!==null&&(g.depthNear>0&&(re=g.depthNear),g.depthFar>0&&(ue=g.depthFar)),P.near=A.near=M.near=re,P.far=A.far=M.far=ue,(z!==P.near||N!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,N=P.far),P.layers.mask=Z.layers.mask|6,M.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let we=Z.parent,Ie=P.cameras;V(P,we);for(let $=0;$<Ie.length;$++)V(Ie[$],we);Ie.length===2?k(P,M,A):P.projectionMatrix.copy(M.projectionMatrix),y===null&&Z.isPerspectiveCamera&&(y={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,P,we)};function j(Z,re,ue){ue===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Eh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&u===null))return s},this.setFoveation=function(Z){s=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Z){return m[Z]};let q=null;function se(Z,re){if(c=re.getViewerPose(l||n),p=re,c!==null){let ue=c.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let we=!1;ue.length!==P.cameras.length&&(P.cameras.length=0,we=!0);for(let $=0;$<ue.length;$++){let fe=ue[$],ae=null;if(u!==null)ae=u.getViewport(fe);else{let pe=h.getViewSubImage(d,fe);ae=pe.viewport,$===0&&(t.setRenderTargetTextures(S,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(S))}let ie=T[$];ie===void 0&&(ie=new ii,ie.layers.enable($),ie.viewport=new yt,T[$]=ie),ie.matrix.fromArray(fe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(fe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ae.x,ae.y,ae.width,ae.height),$===0&&(P.matrix.copy(ie.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),we===!0&&P.cameras.push(ie)}let Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){h=i.getBinding();let $=h.getDepthInformation(ue[0]);$&&$.isValid&&$.texture&&g.init($,r.renderState)}if(Ie&&Ie.includes("camera-access")&&f){t.state.unbindTexture(),h=i.getBinding();for(let $=0;$<ue.length;$++){let fe=ue[$].camera;if(fe){let ae=m[fe];ae||(ae=new Gp,m[fe]=ae);let ie=h.getCameraImage(fe);ae.sourceTexture=ie}}}}for(let ue=0;ue<_.length;ue++){let we=b[ue],Ie=_[ue];we!==null&&Ie!==void 0&&Ie.update(we,re,l||n)}q&&q(Z,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),p=null}let oe=new Rf;oe.setAnimationLoop(se),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}},_b=new Ze,Df=new gt;Df.set(-1,0,0,0,1,0,0,0,1);function Sb(t,e){function i(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function r(m,v){v.color.getRGB(m.fogColor.value,_f(t)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function a(m,v,x,S,_){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?n(m,v):v.isMeshLambertMaterial?(n(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(n(m,v),d(m,v)):v.isMeshPhongMaterial?(n(m,v),h(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(n(m,v),u(m,v),v.isMeshPhysicalMaterial&&p(m,v,_)):v.isMeshMatcapMaterial?(n(m,v),f(m,v)):v.isMeshDepthMaterial?n(m,v):v.isMeshDistanceMaterial?(n(m,v),g(m,v)):v.isMeshNormalMaterial?n(m,v):v.isLineBasicMaterial?(o(m,v),v.isLineDashedMaterial&&s(m,v)):v.isPointsMaterial?l(m,v,x,S):v.isSpriteMaterial?c(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function n(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,i(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,i(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,i(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===Mi&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,i(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===Mi&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,i(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,i(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,i(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);let x=e.get(v),S=x.envMap,_=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Df),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,i(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,i(v.aoMap,m.aoMapTransform))}function o(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,i(v.map,m.mapTransform))}function s(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function l(m,v,x,S){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*x,m.scale.value=S*.5,v.map&&(m.map.value=v.map,i(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,i(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function c(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,i(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,i(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function h(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function d(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function u(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,i(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,i(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function p(m,v,x){m.ior.value=v.ior,v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,i(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,i(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,i(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,i(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,i(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Mi&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,i(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,i(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,i(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,i(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,i(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,i(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,i(v.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,v){v.matcap&&(m.matcap.value=v.matcap)}function g(m,v){let x=e.get(v).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Mb(t,e,i,r){let a={},n={},o=[],s=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let w=b.program;r.uniformBlockBinding(_,w)}function c(_,b){let w=a[_.id];w===void 0&&(m(_),w=h(_),a[_.id]=w,_.addEventListener("dispose",x));let E=b.program;r.updateUBOMapping(_,E);let y=e.render.frame;n[_.id]!==y&&(u(_),n[_.id]=y)}function h(_){let b=d();_.__bindingPointIndex=b;let w=t.createBuffer(),E=_.__size,y=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,E,y),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,w),w}function d(){for(let _=0;_<s;_++)if(o.indexOf(_)===-1)return o.push(_),_;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let b=a[_.id],w=_.uniforms,E=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let y=0,M=w.length;y<M;y++){let A=w[y];if(Array.isArray(A))for(let T=0,P=A.length;T<P;T++)p(A[T],y,T,E);else p(A,y,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(_,b,w,E){if(g(_,b,w,E)===!0){let y=_.__offset,M=_.value;if(Array.isArray(M)){let A=0;for(let T=0;T<M.length;T++){let P=M[T],z=v(P);f(P,_.__data,A),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(A+=z.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(M,_.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,y,_.__data)}}function f(_,b,w){typeof _=="number"||typeof _=="boolean"?b[0]=_:_.isMatrix3?(b[0]=_.elements[0],b[1]=_.elements[1],b[2]=_.elements[2],b[3]=0,b[4]=_.elements[3],b[5]=_.elements[4],b[6]=_.elements[5],b[7]=0,b[8]=_.elements[6],b[9]=_.elements[7],b[10]=_.elements[8],b[11]=0):ArrayBuffer.isView(_)?b.set(new _.constructor(_.buffer,_.byteOffset,b.length)):_.toArray(b,w)}function g(_,b,w,E){let y=_.value,M=b+"_"+w;if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let A=E[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function m(_){let b=_.uniforms,w=0,E=16;for(let M=0,A=b.length;M<A;M++){let T=Array.isArray(b[M])?b[M]:[b[M]];for(let P=0,z=T.length;P<z;P++){let N=T[P],U=Array.isArray(N.value)?N.value:[N.value];for(let H=0,B=U.length;H<B;H++){let W=U[H],G=v(W),k=w%E,V=k%G.boundary,j=k+V;w+=V,j!==0&&E-j<G.storage&&(w+=E-j),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=G.storage}}}let y=w%E;return y>0&&(w+=E-y),_.__size=w,_.__cache={},this}function v(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):at("WebGLRenderer: Unsupported uniform value type.",_),b}function x(_){let b=_.target;b.removeEventListener("dispose",x);let w=o.indexOf(b.__bindingPointIndex);o.splice(w,1),t.deleteBuffer(a[b.id]),delete a[b.id],delete n[b.id]}function S(){for(let _ in a)t.deleteBuffer(a[_]);o=[],a={},n={}}return{bind:l,update:c,dispose:S}}var bb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vr=null;function wb(){return vr===null&&(vr=new Kt(bb,16,16,Gi,Gt),vr.name="DFG_LUT",vr.minFilter=At,vr.magFilter=At,vr.wrapS=Bi,vr.wrapT=Bi,vr.generateMipmaps=!1,vr.needsUpdate=!0),vr}var Ff=class{constructor(t={}){let{canvas:e=Tv(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=tr}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let f=u,g=new Set([Bh,zh,Uh]),m=new Set([tr,_r,no,oo,Oh,Nh]),v=new Uint32Array(4),x=new Int32Array(4),S=new F,_=null,b=null,w=[],E=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1,T=null,P=null,z=null,N=null;this._outputColorSpace=Zt;let U=0,H=0,B=null,W=-1,G=null,k=new yt,V=new yt,j=null,q=new it(0),se=0,oe=e.width,Z=e.height,re=1,ue=null,we=null,Ie=new yt(0,0,oe,Z),$=new yt(0,0,oe,Z),fe=!1,ae=new Di,ie=!1,pe=!1,me=new Ze,Re=new F,Ce=new yt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function O(){return B===null?re:1}let I=i;function K(D,Q){return e.getContext(D,Q)}let he,ve,C,R,X,te,ce,ge,Me,Y,Ee,De,He,xe,Fe,We,et,pt,J,ye,Pe,Ve,Xe;try{let D={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r186"),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",_e,!1),e.addEventListener("webglcontextcreationerror",Se,!1),I===null){let Q="webgl2";if(I=K(Q,D),I===null)throw K(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(D){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",_e,!1),e.removeEventListener("webglcontextcreationerror",Se,!1),nt("WebGLRenderer: "+D.message),D}function Le(){he=new wS(I),he.init(),Pe=new mb(I,he),ve=new fS(I,he,t,Pe),C=new pb(I,he),ve.reversedDepthBuffer&&d&&C.buffers.depth.setReversed(!0),P=I.createFramebuffer(),z=I.createFramebuffer(),N=I.createFramebuffer(),R=new RS(I),X=new QM,te=new fb(I,he,C,X,ve,Pe,R),ce=new bS(M),ge=new Cx(I),Ve=new dS(I,ge),Me=new ES(I,ge,R,Ve),Y=new CS(I,Me,ge,Ve,R),pt=new AS(I,ve,te),Fe=new mS(X),Ee=new JM(M,ce,he,ve,Ve,Fe),De=new Sb(M,X),He=new tb,xe=new sb(he),et=new uS(M,ce,C,Y,p,s),We=new db(M,Y,ve),Xe=new Mb(I,R,ve,C),J=new pS(I,he,R),ye=new TS(I,he,R),R.programs=Ee.programs,M.capabilities=ve,M.extensions=he,M.properties=X,M.renderLists=He,M.shadowMap=We,M.state=C,M.info=R}f!==tr&&(y=new LS(f,e.width,e.height,o,r,a));let Be=new yb(M,I);this.xr=Be,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let D=he.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=he.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(D){D!==void 0&&(re=D,this.setSize(oe,Z,!1))},this.getSize=function(D){return D.set(oe,Z)},this.setSize=function(D,Q,de=!0){if(Be.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=D,Z=Q,e.width=Math.floor(D*re),e.height=Math.floor(Q*re),de===!0&&(e.style.width=D+"px",e.style.height=Q+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,D,Q)},this.getDrawingBufferSize=function(D){return D.set(oe*re,Z*re).floor()},this.setDrawingBufferSize=function(D,Q,de){oe=D,Z=Q,re=de,e.width=Math.floor(D*de),e.height=Math.floor(Q*de),this.setViewport(0,0,D,Q)},this.setEffects=function(D){if(f===tr){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let Q=0;Q<D.length;Q++)if(D[Q].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(k)},this.getViewport=function(D){return D.copy(Ie)},this.setViewport=function(D,Q,de,le){D.isVector4?Ie.set(D.x,D.y,D.z,D.w):Ie.set(D,Q,de,le),C.viewport(k.copy(Ie).multiplyScalar(re).round())},this.getScissor=function(D){return D.copy($)},this.setScissor=function(D,Q,de,le){D.isVector4?$.set(D.x,D.y,D.z,D.w):$.set(D,Q,de,le),C.scissor(V.copy($).multiplyScalar(re).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(D){C.setScissorTest(fe=D)},this.setOpaqueSort=function(D){ue=D},this.setTransparentSort=function(D){we=D},this.getClearColor=function(D){return D.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(D=!0,Q=!0,de=!0){let le=0;if(D){let ne=!1;if(B!==null){let Oe=B.texture.format;ne=g.has(Oe)}if(ne){let Oe=B.texture.type,Ge=m.has(Oe),qe=et.getClearColor(),Ye=et.getClearAlpha(),rt=qe.r,_t=qe.g,bt=qe.b;Ge?(v[0]=rt,v[1]=_t,v[2]=bt,v[3]=Ye,I.clearBufferuiv(I.COLOR,0,v)):(x[0]=rt,x[1]=_t,x[2]=bt,x[3]=Ye,I.clearBufferiv(I.COLOR,0,x))}else le|=I.COLOR_BUFFER_BIT}Q&&(le|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(le|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&I.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),T=D},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",_e,!1),e.removeEventListener("webglcontextcreationerror",Se,!1),et.dispose(),He.dispose(),xe.dispose(),X.dispose(),ce.dispose(),Y.dispose(),Ve.dispose(),Xe.dispose(),Ee.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",Ai),Be.removeEventListener("sessionend",yi),Ci.stop()};function ee(D){D.preventDefault(),ld("WebGLRenderer: Context Lost."),A=!0}function _e(){ld("WebGLRenderer: Context Restored."),A=!1;let D=R.autoReset,Q=We.enabled,de=We.autoUpdate,le=We.needsUpdate,ne=We.type;Le(),R.autoReset=D,We.enabled=Q,We.autoUpdate=de,We.needsUpdate=le,We.type=ne}function Se(D){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function je(D){let Q=D.target;Q.removeEventListener("dispose",je),ke(Q)}function ke(D){vt(D),X.remove(D)}function vt(D){let Q=X.get(D).programs;Q!==void 0&&(Q.forEach(function(de){Ee.releaseProgram(de)}),D.isShaderMaterial&&Ee.releaseShaderCache(D))}this.renderBufferDirect=function(D,Q,de,le,ne,Oe){Q===null&&(Q=Ae);let Ge=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,qe=ic(D,Q,de,le,ne);C.setMaterial(le,Ge);let Ye=de.index,rt=1;if(le.wireframe===!0){if(Ye=Me.getWireframeAttribute(de),Ye===void 0)return;rt=2}let _t=de.drawRange,bt=de.attributes.position,Je=_t.start*rt,Pt=(_t.start+_t.count)*rt;Oe!==null&&(Je=Math.max(Je,Oe.start*rt),Pt=Math.min(Pt,(Oe.start+Oe.count)*rt)),Ye!==null?(Je=Math.max(Je,0),Pt=Math.min(Pt,Ye.count)):bt!=null&&(Je=Math.max(Je,0),Pt=Math.min(Pt,bt.count));let Jt=Pt-Je;if(Jt<0||Jt===1/0)return;Ve.setup(ne,le,qe,de,Ye);let Ft,Ot=J;if(Ye!==null&&(Ft=ge.get(Ye),Ot=ye,Ot.setIndex(Ft)),ne.isMesh)le.wireframe===!0?(C.setLineWidth(le.wireframeLinewidth*O()),Ot.setMode(I.LINES)):Ot.setMode(I.TRIANGLES);else if(ne.isLine){let Wt=le.linewidth;Wt===void 0&&(Wt=1),C.setLineWidth(Wt*O()),ne.isLineSegments?Ot.setMode(I.LINES):ne.isLineLoop?Ot.setMode(I.LINE_LOOP):Ot.setMode(I.LINE_STRIP)}else ne.isPoints?Ot.setMode(I.POINTS):ne.isSprite&&Ot.setMode(I.TRIANGLES);if(ne.isBatchedMesh)if(he.get("WEBGL_multi_draw"))Ot.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let Wt=ne._multiDrawStarts,Ke=ne._multiDrawCounts,Pi=ne._multiDrawCount,ma=Ye?ge.get(Ye).bytesPerElement:1,Qi=X.get(le).currentProgram.getUniforms();for(let mr=0;mr<Pi;mr++)Qi.setValue(I,"_gl_DrawID",mr),Ot.render(Wt[mr]/ma,Ke[mr])}else if(ne.isInstancedMesh)Ot.renderInstances(Je,Jt,ne.count);else if(de.isInstancedBufferGeometry){let Wt=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Ke=Math.min(de.instanceCount,Wt);Ot.renderInstances(Je,Jt,Ke)}else Ot.render(Je,Jt)};function dt(D,Q,de,le){T!==null&&D.isNodeMaterial&&T.setObject(le,D),ie===!0&&Fe.setState(D,de,!1),D.transparent===!0&&D.side===ft&&D.forceSinglePass===!1?(D.side=Mi,D.needsUpdate=!0,fa(D,Q,le),D.side=Br,D.needsUpdate=!0,fa(D,Q,le),D.side=ft):fa(D,Q,le)}this.compile=function(D,Q,de=null){de===null&&(de=D),T!==null&&T.renderStart(D,Q,de),b=xe.get(de),b.init(Q),E.push(b),de.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Q.layers)&&(b.pushLight(ne),ne.castShadow&&b.pushShadow(ne))}),D!==de&&D.traverseVisible(function(ne){ne.isLight&&ne.layers.test(Q.layers)&&(b.pushLight(ne),ne.castShadow&&b.pushShadow(ne))}),b.setupLights(),T!==null&&T.updateLights(b.state.lightsArray),pe=this.localClippingEnabled,ie=Fe.init(this.clippingPlanes,pe),ie===!0&&Fe.setGlobalState(this.clippingPlanes,Q),T!==null&&We.render(b.state.shadowsArray,de,Q);let le=new Set;return D.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let Oe=ne.material;if(Oe)if(Array.isArray(Oe))for(let Ge=0;Ge<Oe.length;Ge++){let qe=Oe[Ge];dt(qe,de,Q,ne),le.add(qe)}else dt(Oe,de,Q,ne),le.add(Oe)}),b=E.pop(),T!==null&&T.renderEnd(),le},this.compileAsync=function(D,Q,de=null){let le=this.compile(D,Q,de);return new Promise(ne=>{function Oe(){if(le.forEach(function(Ge){let qe=X.get(Ge).currentProgram;(qe===void 0||qe.isReady())&&le.delete(Ge)}),le.size===0){ne(D);return}setTimeout(Oe,10)}he.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Bt=null;function si(D){Bt&&Bt(D)}function Ai(){Ci.stop()}function yi(){Ci.start()}let Ci=new Rf;Ci.setAnimationLoop(si),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(D){Bt=D,Be.setAnimationLoop(D),D===null?Ci.stop():Ci.start()},Be.addEventListener("sessionstart",Ai),Be.addEventListener("sessionend",yi),this.render=function(D,Q){if(Q!==void 0&&Q.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;T!==null&&T.renderStart(D,Q);let de=Be.enabled===!0&&Be.isPresenting===!0,le=y!==null&&(B===null||de)&&y.begin(M,B);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(Q),Q=Be.getCamera()),D.isScene===!0&&D.onBeforeRender(M,D,Q,B),b=xe.get(D,E.length),b.init(Q),b.state.textureUnits=te.getTextureUnits(),E.push(b),me.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),ae.setFromProjectionMatrix(me,lr,Q.reversedDepth),pe=this.localClippingEnabled,ie=Fe.init(this.clippingPlanes,pe),_=He.get(D,w.length),_.init(),w.push(_),Be.enabled===!0&&Be.isPresenting===!0){let Oe=M.xr.getDepthSensingMesh();Oe!==null&&ui(Oe,Q,-1/0,M.sortObjects)}ui(D,Q,0,M.sortObjects),_.finish(),T!==null&&T.updateLights(b.state.lightsArray),M.sortObjects===!0&&_.sort(ue,we),L=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,L&&et.addToRenderList(_,D),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ie===!0&&Fe.beginShadows();let ne=b.state.shadowsArray;if(We.render(ne,D,Q),ie===!0&&Fe.endShadows(),(le&&y.hasRenderPass())===!1){let Oe=_.opaque,Ge=_.transmissive;if(b.setupLights(),Q.isArrayCamera){let qe=Q.cameras;if(Ge.length>0)for(let Ye=0,rt=qe.length;Ye<rt;Ye++){let _t=qe[Ye];Xr(Oe,Ge,D,_t)}L&&et.render(D);for(let Ye=0,rt=qe.length;Ye<rt;Ye++){let _t=qe[Ye];fr(_,D,_t,_t.viewport)}}else Ge.length>0&&Xr(Oe,Ge,D,Q),L&&et.render(D),fr(_,D,Q)}B!==null&&H===0&&(te.updateMultisampleRenderTarget(B),te.updateRenderTargetMipmap(B)),le&&y.end(M),D.isScene===!0&&D.onAfterRender(M,D,Q),Ve.resetDefaultState(),W=-1,G=null,E.pop(),E.length>0?(b=E[E.length-1],te.setTextureUnits(b.state.textureUnits),ie===!0&&Fe.setGlobalState(M.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?_=w[w.length-1]:_=null,T!==null&&T.renderEnd()};function ui(D,Q,de,le){if(D.visible===!1)return;if(D.layers.test(Q.layers)){if(D.isGroup)de=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Q);else if(D.isLightProbeGrid)b.pushLightProbeGrid(D);else if(D.isLight)b.pushLight(D),D.castShadow&&b.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||D.intersectsFrustum(ae)){le&&Ce.setFromMatrixPosition(D.matrixWorld).applyMatrix4(me);let Oe=Y.update(D),Ge=D.material;Ge.visible&&_.push(D,Oe,Ge,de,Ce.z,null,Q)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||D.intersectsFrustum(ae))){let Oe=Y.update(D),Ge=D.material;if(le&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ce.copy(D.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Ce.copy(Oe.boundingSphere.center)),Ce.applyMatrix4(D.matrixWorld).applyMatrix4(me)),Array.isArray(Ge)){let qe=Oe.groups;for(let Ye=0,rt=qe.length;Ye<rt;Ye++){let _t=qe[Ye],bt=Ge[_t.materialIndex];bt&&bt.visible&&_.push(D,Oe,bt,de,Ce.z,_t,Q)}}else Ge.visible&&_.push(D,Oe,Ge,de,Ce.z,null,Q)}}let ne=D.children;for(let Oe=0,Ge=ne.length;Oe<Ge;Oe++)ui(ne[Oe],Q,de,le)}function fr(D,Q,de,le){let{opaque:ne,transmissive:Oe,transparent:Ge}=D;b.setupLightsView(de),ie===!0&&Fe.setGlobalState(M.clippingPlanes,de),le&&C.viewport(k.copy(le)),ne.length>0&&Ui(ne,Q,de),Oe.length>0&&Ui(Oe,Q,de),Ge.length>0&&Ui(Ge,Q,de),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function Xr(D,Q,de,le){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[le.id]===void 0){let bt=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[le.id]=new Ct(1,1,{generateMipmaps:!0,type:bt?Gt:tr,minFilter:$t,samples:Math.max(4,ve.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let ne=b.state.transmissionRenderTarget[le.id],Oe=le.viewport||k;ne.setSize(Oe.z*M.transmissionResolutionScale,Oe.w*M.transmissionResolutionScale);let Ge=M.getRenderTarget(),qe=M.getActiveCubeFace(),Ye=M.getActiveMipmapLevel();M.setRenderTarget(ne),M.getClearColor(q),se=M.getClearAlpha(),se<1&&M.setClearColor(16777215,.5),M.clear(),L&&et.render(de);let rt=M.toneMapping;M.toneMapping=yr;let _t=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),b.setupLightsView(le),ie===!0&&Fe.setGlobalState(M.clippingPlanes,le),Ui(D,de,le),te.updateMultisampleRenderTarget(ne),te.updateRenderTargetMipmap(ne),he.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Je=0,Pt=Q.length;Je<Pt;Je++){let Jt=Q[Je],{object:Ft,geometry:Ot,material:Wt,group:Ke}=Jt;if(Wt.side===ft&&Ft.layers.test(le.layers)){let Pi=Wt.side;Wt.side=Mi,Wt.needsUpdate=!0,zn(Ft,de,le,Ot,Wt,Ke),Wt.side=Pi,Wt.needsUpdate=!0,bt=!0}}bt===!0&&(te.updateMultisampleRenderTarget(ne),te.updateRenderTargetMipmap(ne))}M.setRenderTarget(Ge,qe,Ye),M.setClearColor(q,se),_t!==void 0&&(le.viewport=_t),M.toneMapping=rt}function Ui(D,Q,de){let le=Q.isScene===!0?Q.overrideMaterial:null;for(let ne=0,Oe=D.length;ne<Oe;ne++){let Ge=D[ne],{object:qe,geometry:Ye,group:rt}=Ge,_t=Ge.material;_t.allowOverride===!0&&le!==null&&(_t=le),qe.layers.test(de.layers)&&zn(qe,Q,de,Ye,_t,rt)}}function zn(D,Q,de,le,ne,Oe){T!==null&&ne.isNodeMaterial&&T.setObject(D,ne),D.onBeforeRender(M,Q,de,le,ne,Oe),D.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ne.onBeforeRender(M,Q,de,le,D,Oe),ne.transparent===!0&&ne.side===ft&&ne.forceSinglePass===!1?(ne.side=Mi,ne.needsUpdate=!0,M.renderBufferDirect(de,Q,le,ne,D,Oe),ne.side=Br,ne.needsUpdate=!0,M.renderBufferDirect(de,Q,le,ne,D,Oe),ne.side=ft):M.renderBufferDirect(de,Q,le,ne,D,Oe),D.onAfterRender(M,Q,de,le,ne,Oe)}function fa(D,Q,de){Q.isScene!==!0&&(Q=Ae);let le=X.get(D),ne=b.state.lights,Oe=b.state.shadowsArray,Ge=ne.state.version,qe=Ee.getParameters(D,ne.state,Oe,Q,de,b.state.lightProbeGridArray),Ye=Ee.getProgramCacheKey(qe),rt=le.programs;le.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?Q.environment:null,le.fog=Q.fog;let _t=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;le.envMap=ce.get(D.envMap||le.environment,_t),le.envMapRotation=le.environment!==null&&D.envMap===null?Q.environmentRotation:D.envMapRotation,rt===void 0&&(D.addEventListener("dispose",je),rt=new Map,le.programs=rt);let bt=rt.get(Ye);if(bt!==void 0){if(le.currentProgram===bt&&le.lightsStateVersion===Ge)return Bn(D,qe),bt}else qe.uniforms=Ee.getUniforms(D),T!==null&&D.isNodeMaterial&&T.build(D,de,qe),D.onBeforeCompile(qe,M),bt=Ee.acquireProgram(qe,Ye),rt.set(Ye,bt),le.uniforms=qe.uniforms;let Je=le.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Je.clippingPlanes=Fe.uniform),Bn(D,qe),le.needsLights=X0(D),le.lightsStateVersion=Ge,le.needsLights&&(Je.ambientLightColor.value=ne.state.ambient,Je.lightProbe.value=ne.state.probe,Je.sunLights.value=ne.state.sun,Je.sunLightShadows.value=ne.state.sunShadow,Je.directionalLights.value=ne.state.directional,Je.directionalLightShadows.value=ne.state.directionalShadow,Je.spotLights.value=ne.state.spot,Je.spotLightShadows.value=ne.state.spotShadow,Je.rectAreaLights.value=ne.state.rectArea,Je.ltc_1.value=ne.state.rectAreaLTC1,Je.ltc_2.value=ne.state.rectAreaLTC2,Je.pointLights.value=ne.state.point,Je.pointLightShadows.value=ne.state.pointShadow,Je.hemisphereLights.value=ne.state.hemi,Je.sunShadowMatrix.value=ne.state.sunShadowMatrix,Je.sunShadowCascade.value=ne.state.sunShadowCascade,Je.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,Je.spotLightMatrix.value=ne.state.spotLightMatrix,Je.spotLightMap.value=ne.state.spotLightMap,Je.pointShadowMatrix.value=ne.state.pointShadowMatrix),le.lightProbeGrid=b.state.lightProbeGridArray.length>0,le.currentProgram=bt,le.uniformsList=null,bt}function Ha(D){if(D.uniformsList===null){let Q=D.currentProgram.getUniforms();D.uniformsList=Es.seqWithValue(Q.seq,D.uniforms)}return D.uniformsList}function Bn(D,Q){let de=X.get(D);de.outputColorSpace=Q.outputColorSpace,de.batching=Q.batching,de.batchingColor=Q.batchingColor,de.instancing=Q.instancing,de.instancingColor=Q.instancingColor,de.instancingMorph=Q.instancingMorph,de.skinning=Q.skinning,de.morphTargets=Q.morphTargets,de.morphNormals=Q.morphNormals,de.morphColors=Q.morphColors,de.morphTargetsCount=Q.morphTargetsCount,de.numClippingPlanes=Q.numClippingPlanes,de.numIntersection=Q.numClipIntersection,de.vertexAlphas=Q.vertexAlphas,de.vertexTangents=Q.vertexTangents,de.toneMapping=Q.toneMapping}function tc(D,Q){if(D.length===0)return null;if(D.length===1)return D[0].texture!==null?D[0]:null;S.setFromMatrixPosition(Q.matrixWorld);for(let de=0,le=D.length;de<le;de++){let ne=D[de];if(ne.texture!==null&&ne.boundingBox.containsPoint(S))return ne}return null}function ic(D,Q,de,le,ne){Q.isScene!==!0&&(Q=Ae),te.resetTextureUnits();let Oe=Q.fog,Ge=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?Q.environment:null,qe=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:St.workingColorSpace,Ye=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,rt=ce.get(le.envMap||Ge,Ye),_t=le.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,bt=!!de.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Je=!!de.morphAttributes.position,Pt=!!de.morphAttributes.normal,Jt=!!de.morphAttributes.color,Ft=yr;le.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ft=M.toneMapping);let Ot=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Wt=Ot!==void 0?Ot.length:0,Ke=X.get(le),Pi=b.state.lights;if(ie===!0&&(pe===!0||D!==G)){let It=D===G&&le.id===W;Fe.setState(le,D,It)}let ma=!1;le.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==Pi.state.version||Ke.outputColorSpace!==qe||ne.isBatchedMesh&&Ke.batching===!1||!ne.isBatchedMesh&&Ke.batching===!0||ne.isBatchedMesh&&Ke.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Ke.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Ke.instancing===!1||!ne.isInstancedMesh&&Ke.instancing===!0||ne.isSkinnedMesh&&Ke.skinning===!1||!ne.isSkinnedMesh&&Ke.skinning===!0||ne.isInstancedMesh&&Ke.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Ke.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Ke.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Ke.instancingMorph===!1&&ne.morphTexture!==null||Ke.envMap!==rt||le.fog===!0&&Ke.fog!==Oe||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Fe.numPlanes||Ke.numIntersection!==Fe.numIntersection)||Ke.vertexAlphas!==_t||Ke.vertexTangents!==bt||Ke.morphTargets!==Je||Ke.morphNormals!==Pt||Ke.morphColors!==Jt||Ke.toneMapping!==Ft||Ke.morphTargetsCount!==Wt||!!Ke.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(ma=!0):(ma=!0,Ke.__version=le.version);let Qi=Ke.currentProgram;ma===!0&&(Qi=fa(le,Q,ne),T&&le.isNodeMaterial&&T.onUpdateProgram(le,Qi,Ke));let mr=!1,qr=!1,ka=!1,Lt=Qi.getUniforms(),Yt=Ke.uniforms;if(C.useProgram(Qi.program)&&(mr=!0,qr=!0,ka=!0),le.id!==W&&(W=le.id,qr=!0),Ke.needsLights){let It=tc(b.state.lightProbeGridArray,ne);Ke.lightProbeGrid!==It&&(Ke.lightProbeGrid=It,qr=!0)}if(mr||G!==D){C.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Lt.setValue(I,"projectionMatrix",D.projectionMatrix),Lt.setValue(I,"viewMatrix",D.matrixWorldInverse);let It=Lt.map.cameraPosition;It!==void 0&&It.setValue(I,Re.setFromMatrixPosition(D.matrixWorld)),ve.logarithmicDepthBuffer&&Lt.setValue(I,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Lt.setValue(I,"isOrthographic",D.isOrthographicCamera===!0),G!==D&&(G=D,qr=!0,ka=!0)}if(Ke.needsLights&&(Pi.state.sunShadowMap.length>0&&Lt.setValue(I,"sunShadowMap",Pi.state.sunShadowMap,te),Pi.state.directionalShadowMap.length>0&&Lt.setValue(I,"directionalShadowMap",Pi.state.directionalShadowMap,te),Pi.state.spotShadowMap.length>0&&Lt.setValue(I,"spotShadowMap",Pi.state.spotShadowMap,te),Pi.state.pointShadowMap.length>0&&Lt.setValue(I,"pointShadowMap",Pi.state.pointShadowMap,te)),ne.isSkinnedMesh){Lt.setOptional(I,ne,"bindMatrix"),Lt.setOptional(I,ne,"bindMatrixInverse");let It=ne.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),Lt.setValue(I,"boneTexture",It.boneTexture,te))}ne.isBatchedMesh&&(Lt.setOptional(I,ne,"batchingTexture"),Lt.setValue(I,"batchingTexture",ne._matricesTexture,te),Lt.setOptional(I,ne,"batchingIdTexture"),Lt.setValue(I,"batchingIdTexture",ne._indirectTexture,te),Lt.setOptional(I,ne,"batchingColorTexture"),ne._colorsTexture!==null&&Lt.setValue(I,"batchingColorTexture",ne._colorsTexture,te));let Yr=de.morphAttributes;if((Yr.position!==void 0||Yr.normal!==void 0||Yr.color!==void 0)&&pt.update(ne,de,Qi),(qr||Ke.receiveShadow!==ne.receiveShadow)&&(Ke.receiveShadow=ne.receiveShadow,Lt.setValue(I,"receiveShadow",ne.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&Q.environment!==null&&(Yt.envMapIntensity.value=Q.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=wb()),qr){if(Lt.setValue(I,"toneMappingExposure",M.toneMappingExposure),Ke.needsLights&&jr(Yt,ka),Oe&&le.fog===!0&&De.refreshFogUniforms(Yt,Oe),De.refreshMaterialUniforms(Yt,le,re,Z,b.state.transmissionRenderTarget[D.id]),Ke.needsLights&&Ke.lightProbeGrid){let It=Ke.lightProbeGrid;Yt.probesSH.value=It.texture,Yt.probesMin.value.copy(It.boundingBox.min),Yt.probesMax.value.copy(It.boundingBox.max),Yt.probesResolution.value.copy(It.resolution)}Es.upload(I,Ha(Ke),Yt,te)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Es.upload(I,Ha(Ke),Yt,te),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Lt.setValue(I,"center",ne.center),Lt.setValue(I,"modelViewMatrix",ne.modelViewMatrix),Lt.setValue(I,"normalMatrix",ne.normalMatrix),Lt.setValue(I,"modelMatrix",ne.matrixWorld),le.uniformsGroups!==void 0){let It=le.uniformsGroups;for(let Hn=0,Ga=It.length;Hn<Ga;Hn++){let Ku=It[Hn];Xe.update(Ku,Qi),Xe.bind(Ku,Qi)}}return Qi}function jr(D,Q){D.ambientLightColor.needsUpdate=Q,D.lightProbe.needsUpdate=Q,D.sunLights.needsUpdate=Q,D.sunLightShadows.needsUpdate=Q,D.directionalLights.needsUpdate=Q,D.directionalLightShadows.needsUpdate=Q,D.pointLights.needsUpdate=Q,D.pointLightShadows.needsUpdate=Q,D.spotLights.needsUpdate=Q,D.spotLightShadows.needsUpdate=Q,D.rectAreaLights.needsUpdate=Q,D.hemisphereLights.needsUpdate=Q}function X0(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(D,Q,de){let le=X.get(D);le.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),X.get(D.texture).__webglTexture=Q,X.get(D.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:de,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,Q){let de=X.get(D);de.__webglFramebuffer=Q,de.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(D,Q=0,de=0){B=D,U=Q,H=de;let le=null,ne=!1,Oe=!1;if(D){let Ge=X.get(D);if(Ge.__useDefaultFramebuffer!==void 0){C.bindFramebuffer(I.FRAMEBUFFER,Ge.__webglFramebuffer),k.copy(D.viewport),V.copy(D.scissor),j=D.scissorTest,C.viewport(k),C.scissor(V),C.setScissorTest(j),W=-1;return}else if(Ge.__webglFramebuffer===void 0)te.setupRenderTarget(D);else if(Ge.__hasExternalTextures)te.rebindTextures(D,X.get(D.texture).__webglTexture,X.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let rt=D.depthTexture;if(Ge.__boundDepthTexture!==rt){if(rt!==null&&X.has(rt)&&(D.width!==rt.image.width||D.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(D)}}let qe=D.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Oe=!0);let Ye=X.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ye[Q])?le=Ye[Q][de]:le=Ye[Q],ne=!0):D.samples>0&&te.useMultisampledRTT(D)===!1?le=X.get(D).__webglMultisampledFramebuffer:Array.isArray(Ye)?le=Ye[de]:le=Ye,k.copy(D.viewport),V.copy(D.scissor),j=D.scissorTest}else k.copy(Ie).multiplyScalar(re).floor(),V.copy($).multiplyScalar(re).floor(),j=fe;if(de!==0&&(le=P),C.bindFramebuffer(I.FRAMEBUFFER,le)&&C.drawBuffers(D,le),C.viewport(k),C.scissor(V),C.setScissorTest(j),ne){let Ge=X.get(D.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ge.__webglTexture,de)}else if(Oe){let Ge=Q;for(let qe=0;qe<D.textures.length;qe++){let Ye=X.get(D.textures[qe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+qe,Ye.__webglTexture,de,Ge)}}else if(D!==null&&de!==0){let Ge=X.get(D.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ge.__webglTexture,de)}W=-1};function $u(D){let Q=X.get(D);return(Q.__readFormat!==D.format||Q.__readType!==D.type)&&(Q.__readFormat=D.format,Q.__readType=D.type,Q.__formatReadable=ve.textureFormatReadable(D.format),Q.__typeReadable=ve.textureTypeReadable(D.type)),Q}this.readRenderTargetPixels=function(D,Q,de,le,ne,Oe,Ge,qe=0){if(!(D&&D.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=X.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ye=Ye[Ge]),Ye){C.bindFramebuffer(I.FRAMEBUFFER,Ye);try{let rt=D.textures[qe],_t=rt.format,bt=rt.type;D.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+qe);let Je=$u(rt);if(Je.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=D.width-le&&de>=0&&de<=D.height-ne&&I.readPixels(Q,de,le,ne,Pe.convert(_t),Pe.convert(bt),Oe)}finally{let rt=B!==null?X.get(B).__webglFramebuffer:null;C.bindFramebuffer(I.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(D,Q,de,le,ne,Oe,Ge,qe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=X.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ye=Ye[Ge]),Ye)if(Q>=0&&Q<=D.width-le&&de>=0&&de<=D.height-ne){C.bindFramebuffer(I.FRAMEBUFFER,Ye);let rt=D.textures[qe],_t=rt.format,bt=rt.type;D.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+qe);let Je=$u(rt);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Pt),I.bufferData(I.PIXEL_PACK_BUFFER,Oe.byteLength,I.STREAM_READ),I.readPixels(Q,de,le,ne,Pe.convert(_t),Pe.convert(bt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let Jt=B!==null?X.get(B).__webglFramebuffer:null;C.bindFramebuffer(I.FRAMEBUFFER,Jt);let Ft=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Rv(I,Ft,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Pt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Oe),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Pt),I.deleteSync(Ft),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,Q=null,de=0){let le=Math.pow(2,-de),ne=Math.floor(D.image.width*le),Oe=Math.floor(D.image.height*le),Ge=Q!==null?Q.x:0,qe=Q!==null?Q.y:0;te.setTexture2D(D,0),I.copyTexSubImage2D(I.TEXTURE_2D,de,0,0,Ge,qe,ne,Oe),C.unbindTexture()},this.copyTextureToTexture=function(D,Q,de=null,le=null,ne=0,Oe=0){let Ge,qe,Ye,rt,_t,bt,Je,Pt,Jt,Ft=D.isCompressedTexture?D.mipmaps[Oe]:D.image;if(de!==null)Ge=de.max.x-de.min.x,qe=de.max.y-de.min.y,Ye=de.isBox3?de.max.z-de.min.z:1,rt=de.min.x,_t=de.min.y,bt=de.isBox3?de.min.z:0;else{let Yt=Math.pow(2,-ne);Ge=Math.floor(Ft.width*Yt),qe=Math.floor(Ft.height*Yt),D.isDataArrayTexture?Ye=Ft.depth:D.isData3DTexture?Ye=Math.floor(Ft.depth*Yt):Ye=1,rt=0,_t=0,bt=0}le!==null?(Je=le.x,Pt=le.y,Jt=le.z):(Je=0,Pt=0,Jt=0);let Ot=Pe.convert(Q.format),Wt=Pe.convert(Q.type),Ke;Q.isData3DTexture?(te.setTexture3D(Q,0),Ke=I.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(te.setTexture2DArray(Q,0),Ke=I.TEXTURE_2D_ARRAY):(te.setTexture2D(Q,0),Ke=I.TEXTURE_2D),C.activeTexture(I.TEXTURE0),C.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Q.flipY),C.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),C.pixelStorei(I.UNPACK_ALIGNMENT,Q.unpackAlignment);let Pi=C.getParameter(I.UNPACK_ROW_LENGTH),ma=C.getParameter(I.UNPACK_IMAGE_HEIGHT),Qi=C.getParameter(I.UNPACK_SKIP_PIXELS),mr=C.getParameter(I.UNPACK_SKIP_ROWS),qr=C.getParameter(I.UNPACK_SKIP_IMAGES);C.pixelStorei(I.UNPACK_ROW_LENGTH,Ft.width),C.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ft.height),C.pixelStorei(I.UNPACK_SKIP_PIXELS,rt),C.pixelStorei(I.UNPACK_SKIP_ROWS,_t),C.pixelStorei(I.UNPACK_SKIP_IMAGES,bt);let ka=D.isDataArrayTexture||D.isData3DTexture,Lt=Q.isDataArrayTexture||Q.isData3DTexture;if(D.isDepthTexture){let Yt=X.get(D),Yr=X.get(Q),It=X.get(Yt.__renderTarget),Hn=X.get(Yr.__renderTarget);C.bindFramebuffer(I.READ_FRAMEBUFFER,It.__webglFramebuffer),C.bindFramebuffer(I.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Ga=0;Ga<Ye;Ga++)ka&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,X.get(D).__webglTexture,ne,bt+Ga),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,X.get(Q).__webglTexture,Oe,Jt+Ga)),I.blitFramebuffer(rt,_t,Ge,qe,Je,Pt,Ge,qe,I.DEPTH_BUFFER_BIT,I.NEAREST);C.bindFramebuffer(I.READ_FRAMEBUFFER,null),C.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(ne!==0||D.isRenderTargetTexture||X.has(D)){let Yt=X.get(D),Yr=X.get(Q);C.bindFramebuffer(I.READ_FRAMEBUFFER,z),C.bindFramebuffer(I.DRAW_FRAMEBUFFER,N);for(let It=0;It<Ye;It++)ka?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yt.__webglTexture,ne,bt+It):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yt.__webglTexture,ne),Lt?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Yr.__webglTexture,Oe,Jt+It):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Yr.__webglTexture,Oe),ne!==0?I.blitFramebuffer(rt,_t,Ge,qe,Je,Pt,Ge,qe,I.COLOR_BUFFER_BIT,I.NEAREST):Lt?I.copyTexSubImage3D(Ke,Oe,Je,Pt,Jt+It,rt,_t,Ge,qe):I.copyTexSubImage2D(Ke,Oe,Je,Pt,rt,_t,Ge,qe);C.bindFramebuffer(I.READ_FRAMEBUFFER,null),C.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Lt?D.isDataTexture||D.isData3DTexture?I.texSubImage3D(Ke,Oe,Je,Pt,Jt,Ge,qe,Ye,Ot,Wt,Ft.data):Q.isCompressedArrayTexture?I.compressedTexSubImage3D(Ke,Oe,Je,Pt,Jt,Ge,qe,Ye,Ot,Ft.data):I.texSubImage3D(Ke,Oe,Je,Pt,Jt,Ge,qe,Ye,Ot,Wt,Ft):D.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Oe,Je,Pt,Ge,qe,Ot,Wt,Ft.data):D.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Oe,Je,Pt,Ft.width,Ft.height,Ot,Ft.data):I.texSubImage2D(I.TEXTURE_2D,Oe,Je,Pt,Ge,qe,Ot,Wt,Ft);C.pixelStorei(I.UNPACK_ROW_LENGTH,Pi),C.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ma),C.pixelStorei(I.UNPACK_SKIP_PIXELS,Qi),C.pixelStorei(I.UNPACK_SKIP_ROWS,mr),C.pixelStorei(I.UNPACK_SKIP_IMAGES,qr),Oe===0&&Q.generateMipmaps&&I.generateMipmap(Ke),C.unbindTexture()},this.initRenderTarget=function(D){X.get(D).__webglFramebuffer===void 0&&te.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?te.setTextureCube(D,0):D.isData3DTexture?te.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?te.setTexture2DArray(D,0):te.setTexture2D(D,0),C.unbindTexture()},this.resetState=function(){U=0,H=0,B=null,C.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=St._getDrawingBufferColorSpace(t),e.unpackColorSpace=St._getUnpackColorSpace()}};var Nt={library:{name:"С библиотекой",summary:"1 спальня и кабинет",area:150},family:{name:"Семейная",summary:"3 спальни, из них две детские",area:150},city:{name:"Городской свет",summary:"Студия с видом на город",area:85},vinyl:{name:"С винилом",summary:"Торцевая студия с полукруглым окном",area:85},penthouse:{name:"Пентхаус",summary:"4 спальни, два уровня",area:418,priceMillions:190,floors:[35,36],entrances:["living","dining","guest"]}},Ra=t=>Nt[t].entrances??[t],Qh=2,eu=36,aa=24,tu={base:226,perFloor:3.4},Of=["city","vinyl"];var Sn=matchMedia("(pointer:coarse)").matches,Et=matchMedia("(prefers-reduced-motion:reduce)").matches,lt=Sn||innerWidth<761,kr=lt||startupGuard.isReduced||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,Mn=()=>navigator.connection&&(navigator.connection.saveData||/2g|3g/.test(navigator.connection.effectiveType)),iu=matchMedia("(max-width:760px) and (orientation:portrait),(max-width:760px) and (min-height:501px)"),ru=matchMedia("(max-height:500px) and (orientation:landscape)");var bn=(t,e)=>Promise.race([t,new Promise(i=>setTimeout(i,e,null))]),Aa=t=>new Promise(e=>setTimeout(e,t)),na=()=>Promise.race([new Promise(requestAnimationFrame),Aa(120)]);function Nf(t){let e=[],i=0;return async r=>{i<t?i++:await new Promise(a=>e.push(a));try{return await r()}finally{e.length?e.shift()():i--}}}var wn=(t,e)=>async i=>{await t(i),e.throwIfAborted()};async function Zi(t,{signal:e,...i}={}){let r=new AbortController,a,n=()=>{clearTimeout(a),a=setTimeout(()=>r.abort(new Error("Файл не загружается: "+t)),2e4)},o=()=>r.abort(e.reason),s=()=>{clearTimeout(a),e?.removeEventListener("abort",o)};e?.aborted?o():e?.addEventListener("abort",o,{once:!0}),r.signal.addEventListener("abort",s,{once:!0}),n();try{let l=await fetch(t,{...i,signal:r.signal});if(!l.ok||!l.body)return s(),l;n();let c=l.body.getReader(),h=new ReadableStream({async pull(d){try{let{value:u,done:p}=await c.read();if(p){s(),d.close();return}n(),d.enqueue(u)}catch(u){s(),d.error(u)}},cancel(d){return s(),c.cancel(d)}});return new Response(h,{status:l.status,headers:l.headers})}catch(l){throw s(),l}}var yo={cache:"no-cache"},Uf=async(t,e,i=yo)=>{let r=await Zi(t,i);if(!r.ok)throw new Error(r.status+" "+t);return r[e]()};var Eb=Nf(2),au=(t,e)=>Eb(()=>createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none",...e})),Tb=(async()=>{try{let t=document.createElement("canvas");t.width=1,t.height=2;let e=t.getContext("2d",{willReadFrequently:!0});e.fillStyle="#fff",e.fillRect(0,0,1,1);let i=await createImageBitmap(await new Promise(r=>t.toBlob(r)),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});return e.clearRect(0,0,1,2),e.drawImage(i,0,0),e.getImageData(0,1,1,1).data[3]>200}catch{return!1}})(),Rb=new bf,Ab=`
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
`,Cb=(()=>{let t=null,e=0,i=new Map;return async(r,a)=>{if(t===!1||typeof OffscreenCanvas!="function")return null;if(!t)try{let n=URL.createObjectURL(new Blob([Ab],{type:"text/javascript"}));t=new Worker(n),t.onmessage=o=>{let s=i.get(o.data.id);i.delete(o.data.id),s&&s(o.data.err?null:o.data)},t.onerror=()=>{t=!1;for(let o of i.values())o(null);i.clear()}}catch{return t=!1,null}return new Promise(n=>{i.set(++e,n),t.postMessage({id:e,blob:r,channels:a})})}})(),Bf=async(t,e,i=!1)=>En(t,e,i?1:4),En=async(t,e,i=0)=>{let r=await Zi(t,e);if(!r.ok)throw new Error(r.status+" "+t);let a=await r.blob();if(!i)return zf(a);let n=await Cb(a,i),o=i===1?Sr:i===2?Gi:ri;if(!n){let l=await zf(a);return l.format=o,l}let s=new Kt(null,n.width,n.height,o);return s.magFilter=At,s.minFilter=$t,s.needsUpdate=!0,s.userData.slices=n.slices,s};async function zf(t){if(!await Tb){let i=URL.createObjectURL(t);try{return await Rb.loadAsync(i)}finally{URL.revokeObjectURL(i)}}let e=new bi(await au(t,{imageOrientation:"flipY"}));return e.flipY=!1,e.needsUpdate=!0,e}var Hf=async(t,e,i,r)=>{let a=await En(t);return a.colorSpace=e?Zt:ci,i&&(a.wrapS=a.wrapT=ki,a.anisotropy=r),a};var Pb=6,kf=54,Gf=typeof DecompressionStream=="function",nu=t=>`${t}geometry.pk${Gf?"z":""}`;async function _o(t,e,i){let r=await Zi(nu(t),i);if(!r.ok)throw new Error(`${r.status} ${t}`);let a=Gf?await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():await r.arrayBuffer();if(a.byteLength!==e)throw new Error(`геометрия повреждена: ${t}`);return new Uint8Array(a)}async function*Gs(t,e,i){let r=0,a=performance.now();for(let n of e){performance.now()-a>Pb&&(await new Promise(g=>setTimeout(g)),i?.throwIfAborted?.(),a=performance.now());let o=n.vertexCount,s=new Int16Array(o*4),l=new Int8Array(o*4),c=new Int16Array(o*2),h=new Uint16Array(o*2),d=new(o>65535?Uint32Array:Uint16Array)(n.indexCount),u=(g,m,v)=>{let x=0;for(let S=0,_=r+o;S<o;S++){let b=t[r+S]|t[_+S]<<8;x=x+(b>>>1^-(b&1))|0,g[S*m+v]=x}r+=2*o},p=(g,m,v)=>{let x=0;for(let S=0;S<o;S++)g[S*m+v]=x=x+t[r+S]|0;r+=o};u(s,4,0),u(s,4,1),u(s,4,2),u(c,2,0),u(c,2,1),u(h,2,0),u(h,2,1),p(l,4,0),p(l,4,1),p(l,4,2);for(let g=0,m=0;g<n.indexCount;g++){let v=t[r++],x=v&127,S=7;for(;v&128;)v=t[r++],x|=(v&127)<<S,S+=7;d[g]=m-x,x||m++}let f=new ht;f.setAttribute("position",new mt(s,4)),f.setAttribute("normal",new mt(l,4,!0)),f.setAttribute("uv",new mt(c,2)),f.setAttribute("uv1",new mt(h,2,!0)),f.setIndex(new mt(d,1)),yield{part:n,geometry:f,lightUvs:h}}}var oa=128,ou=Uint16Array.from({length:256},(t,e)=>Np.toHalfFloat((2**(e*10/255)-1)/8));async function Vf(t,e){let i=await Zi(t,e);if(!i.ok)throw Error("Не загружено отражение "+t);return Lb(await i.blob())}async function Lb(t){let e=await createImageBitmap(t,{colorSpaceConversion:"none"}),i=document.createElement("canvas");i.width=oa*6,i.height=oa;let r=i.getContext("2d",{willReadFrequently:!0});try{if(e.width!==i.width||e.height!==oa)throw Error("Размер отражения");r.drawImage(e,0,0)}finally{e.close()}let a=[];for(let o=0;o<6;o++){let s=r.getImageData(o*oa,0,oa,oa).data,l=new Uint16Array(s.length);for(let c=0;c<s.length;c+=4)l[c]=ou[s[c]],l[c+1]=ou[s[c+1]],l[c+2]=ou[s[c+2]],l[c+3]=15360;a.push(new Kt(l,oa,oa,ri,Gt))}i.width=0;let n=new xn(a);return n.type=Gt,n.minFilter=At,n.generateMipmaps=!1,n.needsUpdate=!0,n}async function su(t,e,i){let r=await Zi(t,i);if(!r.ok)throw new Error(r.status+" "+t);return r[e]()}var lu=new Map;function Ib(t,e,i){let r=t+":"+i,a=lu.get(r);return a||(a=Hf(t,e,1,i),lu.set(r,a),a.catch(()=>lu.delete(r))),a}var uu={loadPackedGeometry:_o,loadLightmap:Bf,loadPicture:En,loadSharedTexture:Ib,readReflection:Vf,loadBytes:async(t,e,i)=>new Uint8Array(await su(t,"arrayBuffer",i)),loadCubeFace:async(t,e)=>au(await su(t,"blob",e)),loadRoom:(t,e)=>su(t+"room.json","json",e)},cu=async()=>{let t=new Kt(new Uint8Array([255,255,255,255]),1,1);return t.needsUpdate=!0,t};function Db(t){let e=new Map;for(let i of t){let r=[i.level,i.group,i.material].join();e.has(r)||e.set(r,{...i,isSample:!0,vertexCount:3,indexCount:3})}return[...e.values()]}var hu=t=>{let e=Db(t.parts);return{...t,parts:e,geometryBytes:e.length*kf}};function Wf(){let t=new Set,e=i=>async(r,...a)=>(t.add(r),i(...a));return{urls:t,async loadPackedGeometry(i,r){return t.add(nu(i)),new Uint8Array(r)},loadLightmap:e(cu),loadPicture:e(cu),loadSharedTexture:e(cu),readReflection:e(()=>null),loadBytes:e(i=>new Uint8Array(i)),loadCubeFace:e(()=>new ImageData(1,1)),loadRoom:async(i,r)=>hu(await uu.loadRoom(i,r))}}function Xf(t){let{interior:e}=t,i={...t,interior:{...hu(e),lightRange:{...e.lightRange}}};if(!t.parts)return i;let{parts:r,geometryBytes:a}=hu(t);return{...i,parts:r,geometryBytes:a,upperGeometryBytes:a}}var cr=t=>t.extensions.has("EXT_color_buffer_float")?{type:Ns,format:Us}:{type:Gt},du=new WeakMap;function Pa(t,e){if(!e)return new Ct(4,4,{...cr(t),samples:4});if(!du.has(t)){let r=t.getContext();du.set(t,r.getParameter(r.SAMPLES))}let i=new Ct(1,1,{samples:du.get(t),internalFormat:"RGBA8",colorSpace:t.outputColorSpace});return i.isXRRenderTarget=!0,i}var pi={value:0};ct.common+=`
uniform float uCompress;
`;ct.tonemapping_fragment+=`
if(uCompress>.5)gl_FragColor.rgb/=1.+max(max(gl_FragColor.r,gl_FragColor.g),gl_FragColor.b);
`;ia.prototype.onBeforeCompile=function(t){t.uniforms.uCompress=pi};var Fb="vec3 expand(vec3 c){return c/max(1.-max(max(c.r,c.g),c.b),.024);}",Ob="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Ca=6;function jf(t){let e=cr(t),i=Pa(t,!1),r=[],a=[];for(let m=0;m<Ca;m++)r.push(new Ct(4,4,{...e,depthBuffer:!1})),m<Ca-1&&a.push(new Ct(4,4,{...e,depthBuffer:!1}));let n=(m,v,x={})=>new tt({uniforms:m,vertexShader:Ob,fragmentShader:"varying vec2 vUv;uniform sampler2D uSource,uBloom;uniform vec2 uTexelSize;uniform float uStrength,uCompress;"+Fb+v,depthTest:!1,depthWrite:!1,toneMapped:!1,...x}),o=()=>({uSource:{value:null},uBloom:{value:null},uTexelSize:{value:new Te},uStrength:{value:1}}),s=n(o(),"void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec3 s=min(expand(texture2D(uSource,vUv+uTexelSize*vec2(i<2?-.5:.5,mod(float(i),2.)<.5?-.5:.5)).rgb),vec3(24.));c+=s*smoothstep(1.15,1.16,dot(s,vec3(.2126,.7152,.0722)));}gl_FragColor=vec4(c*.25,1.);}"),l=n(o(),`
      vec3 sampleAt(float x,float y){
        return texture2D(uSource,vUv+uTexelSize*vec2(x,y)).rgb;
      }
      void main(){
        vec3 c=sampleAt(0.,0.)*.125+(sampleAt(-1.,-1.)+sampleAt(1.,-1.)+sampleAt(-1.,1.)+sampleAt(1.,1.))*.125+(sampleAt(-2.,0.)+sampleAt(2.,0.)+sampleAt(0.,-2.)+sampleAt(0.,2.))*.0625+(sampleAt(-2.,-2.)+sampleAt(2.,-2.)+sampleAt(-2.,2.)+sampleAt(2.,2.))*.03125;
        gl_FragColor=vec4(c,1.);
      }
    `),c=n(o(),`
      vec3 sampleAt(float x,float y){
        return texture2D(uBloom,vUv+uTexelSize*vec2(x,y)).rgb;
      }
      void main(){
        vec3 c=sampleAt(0.,0.)*.25+(sampleAt(-1.,0.)+sampleAt(1.,0.)+sampleAt(0.,-1.)+sampleAt(0.,1.))*.125+(sampleAt(-1.,-1.)+sampleAt(1.,-1.)+sampleAt(-1.,1.)+sampleAt(1.,1.))*.0625;
        gl_FragColor=vec4(texture2D(uSource,vUv).rgb*uStrength+c,1.);
      }
    `),h=n(o(),`
      void main(){
        gl_FragColor=vec4(expand(texture2D(uSource,vUv).rgb)+texture2D(uBloom,vUv).rgb*uStrength,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
        gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;
      }
    `,{toneMapped:!0}),d=new ht;d.setAttribute("position",new Ue([-1,-1,0,3,-1,0,-1,3,0],3)),d.setAttribute("uv",new Ue([0,0,2,0,0,2],2));let u=new $e(d,h),p=new ta,f=new Ta;u.frustumCulled=!1,p.add(u);let g=(m,v)=>{u.material=m,t.setRenderTarget(v),t.render(p,f)};return{target:i,strength:.34,size(m,v){i.setSize(m,v);for(let x=0;x<Ca;x++){let S=Math.max(2,m>>x+1),_=Math.max(2,v>>x+1);r[x].setSize(S,_),a[x]&&a[x].setSize(S,_)}},async warm(){for(let[m,v]of[[s,r[0]],[l,r[0]],[c,r[0]],[h,null]])u.material=m,t.setRenderTarget(v),t.compile(p,f);t.setRenderTarget(null)},render(m,v){let x=t.autoClear;t.setRenderTarget(i),pi.value=1,t.render(m,v),pi.value=0,t.autoClear=!1;let S=(_,b)=>_.uniforms.uTexelSize.value.set(1/b.width,1/b.height);s.uniforms.uSource.value=i.texture,S(s,r[0]),g(s,r[0]);for(let _=1;_<Ca;_++)l.uniforms.uSource.value=r[_-1].texture,S(l,r[_-1]),g(l,r[_]);for(let _=Ca-2;_>=0;_--)c.uniforms.uSource.value=r[_].texture,c.uniforms.uBloom.value=_===Ca-2?r[Ca-1].texture:a[_+1].texture,S(c,r[_+1]),c.uniforms.uStrength.value=.7,g(c,a[_]);h.uniforms.uSource.value=i.texture,h.uniforms.uBloom.value=a[0].texture,h.uniforms.uStrength.value=this.strength*1.9,g(h,null),t.autoClear=x}}}var qf=new Set;function fi(t,e){let i=[...t.properties.get(e).programs?.keys()??[]];if(i.every(r=>qf.has(r))){e.dispose();return}for(let r of i)qf.add(r);t.properties.remove(e),e.uniforms&&(e.uniforms={}),e.userData={}}var Zf=t=>{let[e,i,r,a,n,o,s,l,c]=t,h=e*(n*c-o*l)-i*(a*c-o*s)+r*(a*l-n*s);return[n*c-o*l,r*l-i*c,i*o-r*n,o*s-a*c,e*c-r*s,r*a-e*o,a*l-n*s,i*s-e*l,e*n-i*a].map(d=>d/h)},Yf=t=>`mat3(${[t[0],t[3],t[6],t[1],t[4],t[7],t[2],t[5],t[8]].map(e=>e.toFixed(6)).join()})`,Nb=Zf([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),Ub=Zf([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]),Vs=`
  uniform highp sampler3D uToneMap;
  uniform float uRawColor;
  vec3 toDisplayTone(vec3 c){
    if(uRawColor>.5)return min(c,vec3(12.));
    vec3 q=clamp((log2(max(c,vec3(1e-5)))+9.)/14.,0.,1.),s=texture(uToneMap,q*(31./32.)+.5/32.).rgb;
    s=mix(s/12.92,pow((s+.055)/1.055,vec3(2.4)),step(.04045,s));
    vec3 y=clamp(${Yf(Ub)}*min(s,vec3(.985)),0.,1.005),A=1.-.983729*y,B=.0245786-.432951*y,C=-.000090537-.238081*y;
    return max(${Yf(Nb)}*((-B+sqrt(B*B-4.*A*C))/(2.*A)),0.)*${(.6/.86).toFixed(5)};
  }
`,Tn=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,$f=`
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
`,Ws=`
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
`,Kf=`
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
    float probeWidth=1.+430.*ro*ro;
  #ifdef HAS_PLANAR_MIRROR


    float normalChange=length(fwidth(Ng));
    if(vMirrorId<.5)probeWidth=max(probeWidth,256.*normalChange);
  #endif
    vec3 en=sampleProbe(vLocalPosition,r,min(log2(probeWidth),7.));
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
    ${Tn}
  }
`,Jf=`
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
  `;var zb={leather:[.44,.52,.62],cedar:[.75,.78,.82],boucle:[.36,.35,.35],walnut:[.42,.44,.47],"walnut-panel":[.42,.44,.47],"lounge-chair":[.34,.33,.34],wool:[.62,.78,1.05],velvet:[.42,1.9,2.6],"linen-terracotta":[.22,.42,.75],satin:[.42,.44,.5],"linen-gray":[.62,.6,.62],linen:[.62,.61,.62],rug:[.62,.62,.64],curtain:[.66,.66,.68],"leather-dark":[.22,.26,.3],log:[1,1,1]},Bb={leather:[1.28,1.63,1.98],cedar:[1.24,1.36,1.48],boucle:[1.06,1.07,1.1],walnut:[3.5,3.9,4.1],"walnut-panel":[3.5,3.9,4.1],"lounge-chair":[1.25,1.35,1.5],wool:[1.5,2,2.5],velvet:[1.9,8.5,3.6],"linen-terracotta":[.62,1.35,1.75],satin:[.95,1.05,1.35],"linen-gray":[1.1,1.1,1.1],rug:[1.12,1.14,1.18],curtain:[1.05,1.08,1.12],"leather-dark":[1.2,1.5,1.9]},Qf=[{},zb,Bb];var Er=class{constructor(){this.camera=new ii,this.position=new F,this.direction=new F,this.up=new F,this.plane=new qi,this.clip=new yt,this.corner=new yt}aim(e,i,r,a){let{camera:n,position:o,direction:s,up:l,plane:c}=this;if(typeof i=="number"?c.setComponents(0,1,0,-i):c.copy(i).normalize(),o.setFromMatrixPosition(e.matrixWorld),s.set(0,0,-1).transformDirection(e.matrixWorld).reflect(c.normal),l.set(0,1,0).transformDirection(e.matrixWorld).reflect(c.normal),n.position.copy(o).addScaledVector(c.normal,-2*c.distanceToPoint(o)),n.up.copy(l),n.lookAt(s.add(n.position)),n.updateMatrixWorld(),n.projectionMatrix.copy(e.projectionMatrix),a){let h=n.projectionMatrix.elements,{left:d,right:u,top:p,bottom:f}=a;h[0]*=2/(u-d),h[5]*=2/(p-f),h[8]=(-2*h[8]-d-u)/(u-d),h[9]=(2*h[9]+p+f)/(p-f)}n.matrixWorldInverse.copy(n.matrixWorld).invert(),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse),this.clipSurface()}clipSurface(){let{camera:e,plane:i,clip:r,corner:a}=this;i.constant-=.003,i.applyMatrix4(e.matrixWorldInverse),r.set(i.normal.x,i.normal.y,i.normal.z,i.constant);let{elements:n}=e.projectionMatrix;a.set((Math.sign(r.x)+n[8])/n[0],(Math.sign(r.y)+n[9])/n[5],-1,(1+n[10])/n[14]),r.multiplyScalar(2/r.dot(a)),n[2]=r.x,n[6]=r.y,n[10]=r.z+1,n[14]=r.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}};var tm={"oak-floor":["floor",2,.27,.5],oak:["wood",.95,.42,.35],walnut:["walnut",.95,.34,.3],plaster:["plaster",1.8,.88,.35],ceiling:["plaster",1.8,.95,.2],clay:["plaster",.7,.72,.6],pot:["plaster",.7,.8,.6],boucle:["boucle",.34,1,.9],olive:["boucle",.3,1,.9],terracotta:["linen",.26,.9,.7],linen:["linen",.26,.92,.6],curtain:["linen",.34,.95,.4],stone:["stone",1.2,.24,.2],marble:["marble",1.9,.12,0],rug:["rug",.62,1,.9],tile:["tile",1,.12,.7],deck:["floor",2,.6,.6],art:["art",1,.9,0]},Hb={dark:["#191817",.36,.35],bronze:["#d3b88e",.3,1],white:["#efece6",.1,0],bark:["#4a3626",.9,0],soil:["#241c15",1,0],book1:["#d2c8b6",.7,0],book2:["#7d4a38",.7,0],book3:["#4b5a57",.7,0],onyx:["#171414",.14,0],water:["#1c5560",.06,0],screen:["#20222c",.2,0]},em=ct.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );",`{vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix),q=max((uRoomMax-wp)/reflectVec,(uRoomMin-wp)/reflectVec);reflectVec=normalize(wp+reflectVec*max(min(q.x,min(q.y,q.z)),0.)-uRoomCenter);}
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );`),Ti={uFloorMap:{value:null},uFloorMatrix:{value:new Ze},uFloorStrength:{value:0}};async function im(t,e,i,r){let a={},n=e?4:8,o=new Set(i.parts.map(l=>tm[l.material]?.[0]).filter(Boolean));async function s(l,c){let h=t+(e&&i.zones?"apartments/penthouse/phone-textures/":"textures/")+l+".webp";a[l]=await r.loadSharedTexture(h,c,n)}return await Promise.all([...o].flatMap(l=>[s(l,!0),l==="art"||l==="marble"||e&&/rug|linen|boucle/.test(l)?null:s(l+"-normal",!1)])),a}function rm({details:t,textures:e,lightmaps:i,roomBounds:r,deckUniforms:a,isPhone:n}){let o=t.scale,s=g=>t.reflectionRoomOf[g],l={},c={};function h(g,m){let v=g+m;if(l[v])return l[v];let x=i[g],S=tm[m],_=Hb[m],b;if(S){let M=A=>{if(!A)return null;let T=A.clone();return T.repeat.setScalar(1/(1e3*S[1])),T.needsUpdate=!0,T};b=new br({color:"#fff",roughness:S[2],map:M(e[S[0]]),normalMap:S[3]?M(e[S[0]+"-normal"]):null}),S[3]&&b.normalScale.setScalar(S[3])}else _&&(b=new br({color:_[0],roughness:_[1],metalness:_[2]}));(m==="curtain"||m==="art")&&(b.side=ft),b.lightMap=x,b.lightMapIntensity=t.lightRange[g]*Math.PI;let w=_&&_[2]>=1,E=m==="oak-floor"&&!n,y=m==="deck"&&!t.levels;return b.customProgramCacheKey=()=>[E,y,w,!!b.normalMap].join(),b.onBeforeCompile=M=>{M.uniforms.uCompress=pi,y&&(Object.assign(M.uniforms,a),M.vertexShader=`varying vec2 vDeckPoint;
`+M.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vDeckPoint=position.xz/`+o+".;")),Object.assign(M.uniforms,r[s(g,m)]),E&&(Object.assign(M.uniforms,Ti),M.vertexShader=`varying vec4 vFloorPoint;uniform mat4 uFloorMatrix;
`+M.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vFloorPoint=uFloorMatrix*modelMatrix*vec4(transformed,1.);`)),M.fragmentShader=`uniform vec3 uRoomCenter,uRoomMin,uRoomMax;
`+(y?`varying vec2 vDeckPoint;uniform float uDeckFloor;
`:"")+(E?`varying vec4 vFloorPoint;uniform sampler2D uFloorMap;uniform float uFloorStrength;
`:"")+M.fragmentShader.replace("#include <envmap_physical_pars_fragment>",em).replace("#include <map_fragment>",y?`
                #include <map_fragment>
                {
                  float t=(vDeckPoint.x+10.)/90.84956*6.2831853,wd=2.5+2.9*pow(.5+.5*sin(2.*t+uDeckFloor*.235+.4),1.25)+1.1*(.5+.5*sin(3.*t-uDeckFloor*.16+1.2));
                  if(vDeckPoint.y>wd-.09)discard;
                  diffuseColor.rgb*=mix(1.,.45,smoothstep(wd-.21,wd-.19,vDeckPoint.y));
                }
              `:"#include <map_fragment>").replace("#include <lights_fragment_maps>",ct.lights_fragment_maps.replace(/iblIrradiance \+= getIBLIrradiance\([^;]*;/,"").replace("irradiance += lightMapIrradiance;",`
                  ${b.normalMap?"lightMapIrradiance*=clamp(1.+.55*(mapN.x+mapN.y),.4,1.6);":""}lightMapIrradiance*=vec3(.99,1.,1.05);
                  irradiance += lightMapIrradiance;
                `)+`
                #ifdef USE_LIGHTMAP
                ${w?"":"radiance*=clamp(dot(lightMapTexel.rgb,vec3(3.2)),.25,1.);"}
                ${E?"if(uFloorStrength>0.){vec2 ru=vFloorPoint.xy/vFloorPoint.w+(mapN.xy)*vec2(.012,.03);vec3 rc=vec3(0.);for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){float wg=(3.-abs(float(i)))*(3.-abs(float(j)));rc+=wg*min(textureLod(uFloorMap,ru+vec2(float(i)*.0030,float(j)*.0062),2.2).rgb,vec3(3.));}radiance=mix(radiance,rc/81.*1.25,uFloorStrength);}":""}
                #endif
              `)},b.userData.name=m,b.userData.group=g,b.userData.room=s(g,m),(c[m]=c[m]||[]).push(b),l[v]=b}let d={lamp:new wi({color:new it(1.75,1.42,1.05)}),led:new wi({color:new it(3.4,2.4,1.5)}),spot:new wi({color:new it(7,5.2,3.4)}),fire:new wi({color:new it(3.4,1.15,.22)})},u=new br({color:"#e8ebea",metalness:1,roughness:0});u.customProgramCacheKey=()=>"mirror",u.onBeforeCompile=g=>{g.uniforms.uCompress=pi,Object.assign(g.uniforms,r.bathroom),g.fragmentShader=`uniform vec3 uRoomCenter,uRoomMin,uRoomMax;
`+g.fragmentShader.replace("#include <envmap_physical_pars_fragment>",em)};let p=new br({color:"#9fb0b0",roughness:.03,transparent:!0,opacity:.16,depthWrite:!1}),f=new wi({vertexColors:!0,side:ft});return f.customProgramCacheKey=()=>"leaf",f.onBeforeCompile=g=>{g.uniforms.uCompress=pi,g.vertexShader=`varying float vViewDepth;
`+g.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vViewDepth=-mvPosition.z;`),g.fragmentShader=`varying float vViewDepth;
`+g.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(.35,.95,vViewDepth))discard;`)},{materials:l,materialsByName:c,getMaterial:h,lampMaterials:d,mirror:u,glass:p,leafMaterial:f}}var Qe=72+2*Math.PI*3,Tt=t=>t<2?0:6.6+(t-2)*3.6,am=Tt(36)+3.6;function hr(t){t=(t%Qe+Qe)%Qe;let e=Math.PI*3/2,i=[[20,0],[e,1],[16,0],[e,1],[20,0],[e,1],[16,0],[e,1]],r=0,a=-10,n=11;for(let[o,s]of i){let l=[Math.sin(r),Math.cos(r)],c=[Math.cos(r),-Math.sin(r)];if(t<=o){if(!s)return[a+c[0]*t,n+c[1]*t,l[0],l[1]];let h=r+t/3,d=a-l[0]*3,u=n-l[1]*3;return[d+Math.sin(h)*3,u+Math.cos(h)*3,Math.sin(h),Math.cos(h)]}if(t-=o,!s)a+=c[0]*o,n+=c[1]*o;else{let h=a-l[0]*3,d=n-l[1]*3;r+=Math.PI/2,a=h+Math.sin(r)*3,n=d+Math.cos(r)*3}}return[-10,11,0,1]}var Dt=(t,e)=>{let i=t/Qe*2*Math.PI;return 2.5+2.9*(.5+.5*Math.sin(2*i+e*.235+.4))**1.25+1.1*(.5+.5*Math.sin(3*i-e*.16+1.2))};function Tr(t,e,i){let r=l=>{let[c,h,d,u]=hr(l),p=Dt(l,e)-i;return[c+d*p,h+u*p]},[a,n]=r(t),o=r(t-.3),s=r(t+.3);return[a,n,Math.atan2(-(s[1]-o[1]),s[0]-o[0])]}function Gb(t,e){let i=e==="x"?"z":"x";t.sort((n,o)=>n[i]-o[i]||n.y-o.y);let r=()=>{let n=[];for(let o of t){for(;n.length>=2;){let s=n.at(-2),l=n.at(-1);if((l[i]-s[i])*(o.y-s.y)>(l.y-s.y)*(o[i]-s[i]))break;n.pop()}n.push(o)}return n.pop(),n},a=r();return t.reverse(),a.concat(r())}function Vb(t){let e=new Map;for(let i of t){let r=i.points.map(n=>n.toArray().join()),a=new Set([i]);for(let n of r){let o=e.get(n);if(o)for(let s of o)a.add(s)}i.keys=r;for(let n of a)for(let o of n.keys)e.set(o,a)}return new Set(e.values())}function Wb(t,e,i){return t.rooms[e.group]?t.rooms[e.group]:Object.values(t.rooms).find(r=>r.level===e.level&&r.bounds?.some(([a,n,o,s])=>i.x>=a&&i.x<=n&&-i.z>=o&&-i.z<=s))}function nm(t,e,i){let r=t.attributes.position,a=t.index.array,n=i.scale||1500,o=[],s=new F,l=new F;for(let h=0;h<a.length;h+=3){let d=[0,1,2].map(x=>new F().fromBufferAttribute(r,a[h+x])),[u,p,f]=d;s.subVectors(p,u).cross(l.subVectors(f,u));let g=Math.abs(s.x)>Math.abs(s.z)?"x":"z",m=Math.sign(s[g]);if(!m||Math.abs(s[g])<.99999*s.length())continue;let v=o.find(x=>x.axis===g&&x.sign===m&&Math.abs(x.value-u[g])<=2);v||(v={axis:g,sign:m,value:u[g],triangles:[]},o.push(v)),v.triangles.push({points:d,index:h,area:Math.abs(s[g])/(2*n*n)})}let c=[];for(let{axis:h,sign:d,value:u,triangles:p}of o)if(!(p.reduce((f,g)=>f+g.area,0)<.1))for(let f of Vb(p)){let g=[...f];if(g.reduce((E,y)=>E+y.area,0)<.1)continue;let m=g.flatMap(E=>E.points);for(let E of m)E[h]=u,E.divideScalar(n),i.grid&&(E.z-=11);let v=new ti().setFromPoints(m),x=v.getCenter(new F),S=Wb(i,e,x);if(!S)continue;let[_,b]=S.position,w=new F;w[h]=d,!(d*((h==="x"?_:-b)-x[h])<=0)&&c.push({room:S,center:x,normal:w,bounds:v,points:Gb(m,h),indices:g.map(E=>E.index)})}return c}var Xb=`
attribute float mirrorId;
uniform mat4 uGlassMatrix;
varying vec4 vGlass;
varying float vMirrorId;
`,jb=t=>`
uniform sampler2D uGlass;
uniform float uMirrorId,uGlassMix;
uniform vec2 uGlassSize;
varying vec4 vGlass;
varying float vMirrorId;
vec3 glassColor(){
  vec2 uv=clamp(vGlass.xy/vGlass.w*uGlassSize,vec2(.5),uGlassSize-.5);
  vec3 color=texture2D(uGlass,uv/vec2(textureSize(uGlass,0))).rgb;
  vec3 tint=vec3(.91,.935,.95);
  return color*${t?"mix(tint,vec3(1.),color)":"tint"};
}
`;function pu(t,e="glassColor()"){return`if(uGlassMix>0.&&abs(vMirrorId-uMirrorId)<.25)${t}=mix(${t},${e},uGlassMix);
`}function om(t,e,i,r){Object.assign(t.uniforms,e),t.vertexShader=Xb+t.vertexShader.replace(/void main\s*\(\s*\)\s*{/,`
    void main(){
      vMirrorId=mirrorId;
      vGlass=uGlassMatrix*modelMatrix*vec4(position,1.);
    `);let a=t.fragmentShader;r?a=a.replace("#include <colorspace_fragment>",`$&
`+pu("gl_FragColor.rgb")):i?a=Vs+a.replace("#include <opaque_fragment>",pu("outgoingLight","toDisplayTone(glassColor())")+"$&"):a=a.replace("gl_FragColor=vec4(toDisplayTone(c)",pu("c")+"$&"),t.fragmentShader=jb(r)+a}function qb(){let t=[],e=[],i=["z","x","y"];function r(n){for(;t.length<n+6;)t.push(new yt),e.push(new yt)}function a(n,o){let s=t,l=e,c=n.length;for(let h=0;h<c;h++){let d=n[h];s[h].set(d.x,d.y,d.z,1).applyMatrix4(o)}for(let h of i)for(let d=-1;d<=1;d+=2){let u=0,p=s[c-1],f=p.w+d*p[h];for(let m=0;m<c;m++){let v=s[m],x=v.w+d*v[h];f<0!=x<0&&l[u++].lerpVectors(p,v,f/(f-x)),x>=0&&l[u++].copy(v),p=v,f=x}if(u<3)return 0;c=u;let g=s;s=l,l=g}for(let h=0;h<c;h++)t[h].divideScalar(t[h].w);return c}return{reserve:r,project:a,polygon:t}}function Yb(t,e){for(;t&&t.visible;){if(t===e)return!0;t=t.parent}return!1}function sm(t,e){return e[0]=t.x,e[1]=-t.z,e[2]=t.y,e}function Zb(t){let{reserve:e,project:i,polygon:r}=qb(),a=[0,0,0],n=[0,0,0],o=new F,s=new F,l=new Ze,c=new Ze,h=new Di,d=new F,u=new ir,p=new F,f=(t.walls??[]).map(([x,S,_,b,,w=0,E=9])=>new ti(new F(x,w,-b),new F(S,E,-_)));function g(x,S){if(S&&!t.grid)return S(sm(d,a),sm(x,n));u.origin.copy(d),u.direction.subVectors(x,d);let _=u.direction.length();u.direction.normalize();for(let b of f)if(u.intersectBox(b,p)&&d.distanceTo(p)<_-.002)return!1;return!0}function m(x,S){o.set(0,0,0);for(let b=0;b<x;b++)o.add(r[b]);if(o.divideScalar(x),g(s.copy(o).applyMatrix4(c),S))return!0;let _=Math.ceil(x/8);for(let b=0;b<x;b+=_)if(g(s.copy(r[b]).lerp(o,.04).applyMatrix4(c),S))return!0;return!1}function v(x,S,_,b,w){_.updateMatrixWorld(),S.updateWorldMatrix(!0,!1),l.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse).multiply(S.matrixWorld),c.copy(l).invert(),d.setFromMatrixPosition(_.matrixWorld).sub(S.position),h.setFromProjectionMatrix(l);let E=null,y=0;for(let M of x){if(M.area=0,M.surface.distanceToPoint(d)<=.003)continue;M.left=M.bottom=1,M.right=M.top=-1;for(let T of M.faces){if(!Yb(T.mesh,S)||!h.intersectsBox(T.bounds))continue;let P=i(T.points,l);if(!P||!m(P,b))continue;let z=r[P-1],N=0;for(let U=0;U<P;U++){let H=r[U];N+=z.x*H.y-H.x*z.y,M.left=Math.min(M.left,H.x),M.right=Math.max(M.right,H.x),M.bottom=Math.min(M.bottom,H.y),M.top=Math.max(M.top,H.y),z=H}M.area+=Math.abs(N)/2}let A=M.area*(M===w?1.18:1);A>y&&(E=M,y=A)}return E}return{select:v,reserve:e}}function lm(t,e,i,r){let a=[],n=new WeakSet,o=new Er,s=new qi,{select:l,reserve:c}=Zb(e),h={uGlass:{value:null},uGlassMatrix:{value:new Ze},uGlassSize:{value:new Te},uMirrorId:{value:0},uGlassMix:{value:0},uToneMap:r.uToneMap,uRawColor:r.uRawColor},d=[pi,r.uFloorStrength,r.uTableStrength,Ti.uFloorStrength].filter(Boolean),u=new Array(d.length),p=null,f=null,g=0,m=0,v=i?.55:1;function x(w,E){let{material:y,geometry:M}=w,A=y.uniforms?.uMetalness?.value??y.metalness,T=y.uniforms?.uRoughness?.value??y.roughness;if(!(A>=.98&&T<=.06))return;let P=E.isSample?[]:nm(M,E,e);if(!E.isSample&&!P.length)return;let z=new Float32Array(M.index.count);for(let U of P){let H=a.find(B=>B.surface.normal.equals(U.normal)&&Math.abs(B.surface.distanceToPoint(U.center))<.002);H||(H={surface:new qi().setFromNormalAndCoplanarPoint(U.normal,U.center),faces:[],id:a.length+1},a.push(H)),c(U.points.length),U.mesh=w,H.faces.push(U);for(let B of U.indices)z.fill(H.id,B,B+3);M.addEventListener("dispose",()=>{let B=H.faces.indexOf(U);B!==-1&&H.faces.splice(B,1)})}let N=M.toNonIndexed();M.setIndex(null);for(let[U,H]of Object.entries(N.attributes))M.setAttribute(U,H);if(M.setAttribute("mirrorId",new mt(z,1)),!n.has(y))if(n.add(y),y.isShaderMaterial)y.defines.HAS_PLANAR_MIRROR="",om(y,h,!1,i);else{let U=y.onBeforeCompile,H=y.customProgramCacheKey();y.customProgramCacheKey=()=>H+(i?":planar-screen":":planar"),y.onBeforeCompile=function(B,W){U.call(this,B,W),om(B,h,!0,i)}}}function S(w,E){p??=Pa(t,i),p.setSize(Math.max(1,Math.floor(w*v)),Math.max(1,Math.floor(E*v))),p.scissorTest=!0,t.initRenderTarget(p)}function _(){h.uGlass.value=null,h.uGlassMix.value=0}function b(w,E,y,M,A,T,P,z=performance.now()){_();let N=p&&P&&l(a,y,E,M,f),U=Math.min(32,Math.max(0,z-m))/150;if(m=z,!N)return f=null,g=0,!1;if(N===f?g=Math.min(1,g+U):f?.area&&g>U?g-=U:(f=N,g=0),!g)return!0;let H=Math.min(p.width,Math.ceil((f.right-f.left)*A*v/2)),B=Math.min(p.height,Math.ceil((f.top-f.bottom)*T*v/2));p.viewport.set(0,0,H,B),p.scissor.copy(p.viewport),h.uGlassSize.value.set(H,B),s.copy(f.surface).applyMatrix4(y.matrixWorld),o.aim(E,s,h.uGlassMatrix.value,f);let W=t.getRenderTarget();for(let k=0;k<d.length;k++)u[k]=d[k].value;let G=r.uRawColor.value;try{for(let k of d)k.value=0;r.uRawColor.value=i?0:1,t.setRenderTarget(p),t.clear(),t.render(w,o.camera)}finally{t.setRenderTarget(W),r.uRawColor.value=G;for(let k=0;k<d.length;k++)d[k].value=u[k]}return h.uGlass.value=p.texture,h.uMirrorId.value=f.id,h.uGlassMix.value=g,g<1}return{add:x,resize:S,render:b,reset:_,get active(){return!!f},dispose:()=>p?.dispose()}}var Gr=4680,La=4614,Ia=7,$b=45,fu=Ia+$b+1,Kb=300;function*um({attributes:{position:t,normal:e,uv1:i},index:r}){let a=o=>new F().fromBufferAttribute(t,o),n=o=>new Te().fromBufferAttribute(i,o);for(let o=0;o<r.count;o+=3){let s=r.getX(o),l=r.getX(o+1),c=r.getX(o+2);if(t.getY(s)!==Gr&&t.getY(l)!==Gr)continue;let[h,d,u]=t.getY(s)<Gr?[l,c,s]:t.getY(l)<Gr?[c,s,l]:[s,l,c];t.getY(h)!==Gr||t.getY(d)!==Gr||t.getY(u)>=Gr||(yield{a:a(h),b:a(d),c:a(u),normal:new F().fromBufferAttribute(e,h),uvA:n(h),uvB:n(d),uvC:n(u)})}}function cm(t,e,i){for(let r of i)if(r.normal.equals(e))for(let a of[r.a,r.b]){let n=a.clone().sub(t),o=n.dot(e);if(o>=Ia-1&&o<=fu&&n.lengthSq()===o*o)return a}}function hm(t,e){let i=new t.array.constructor(t.array.length+e.length);return i.set(t.array),i.set(e,t.array.length),new mt(i,t.itemSize,t.normalized)}function Jb(t,e,i){let r={position:[],normal:[],uv:[],uv1:[]},a=[];function n(o,s){let l=e.attributes.position.count+r.position.length/4,[c,h,d]=o,u=h.clone().sub(c).cross(d.clone().sub(c)).normalize().multiplyScalar(127).round();for(let[p,f]of o.entries())r.position.push(Math.round(f.x),f.y,Math.round(f.z),0),r.normal.push(u.x,u.y,u.z,0),r.uv.push(0,0),r.uv1.push(...s[p].clone().multiplyScalar(65535).round().toArray());a.push(l,l+1,l+2,l,l+2,l+3)}for(let{a:o,b:s,c:l,normal:c,uvA:h,uvB:d,uvC:u}of um(t)){if(l.y<=0||l.y>=La)continue;let p=s.clone().sub(o).normalize(),f=cm(o,c,i),g=cm(s,c,i);if(o.distanceTo(s)<=Kb&&i.some(E=>E.a.distanceTo(o)<=fu||E.b.distanceTo(o)<=fu))continue;let m=f??o.clone().addScaledVector(c,Ia).addScaledVector(p,-Ia),v=g??s.clone().addScaledVector(c,Ia).addScaledVector(p,Ia),x=u.sub(l.x===o.x&&l.z===o.z?h:d).multiplyScalar((Gr-La)/(Gr-l.y)),S=h.clone().add(x),_=d.clone().add(x),b=m.clone().setY(La),w=v.clone().setY(La);n([m,v,w,b],[h,d,_,S]),n([b,w,s.setY(La+1),o.setY(La+1)],[S,_,_,S])}if(a.length){for(let[o,s]of Object.entries(r))e.setAttribute(o,hm(e.attributes[o],s));e.setIndex(hm(e.index,a))}}function dm(t){let e=new Map,i=new Map,r=[];for(let{geometry:a,material:n}of t){let{group:o,materialName:s}=n.userData;if(s==="wall"&&i.set(o,a),s==="rail"){e.set(o,a);for(let l of um(a))l.c.y===La&&l.a.distanceTo(l.b)>2*Ia&&r.push(l)}}for(let[a,n]of i){let o=e.get(a);o&&Jb(n,o,r)}}function pm(t,e,i,r,a){let n=e.interior.groups.indexOf(i),o=e.rooms[i],[s,l]=o.position,[c,h,d,u]=o.reflectionBounds??o.bounds.find(([g,m,v,x])=>s>=g&&s<=m&&l>=v&&l<=x),p=o.reflectionCenter||[s,1.46,11-l];Object.assign(t.uniforms,{uTile:{value:new Te(n%4,Math.floor(n/4))},uProbeCenter:{value:new F(...p)},uProbeMin:{value:new F(c,0,11-u)},uProbeMax:{value:new F(h,3.12,11-d)}});let f=t.fragmentShader;if(r==="rim"&&(o.mirrorPolygonOffset&&(t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-2),f=f.replace("en*=clamp","en*=1.08;en*=clamp")),(r==="lamp"||r==="led")&&(f=f.replace("gl_FragColor=vec4(toDisplayTone(c)",`
          c=uGlow*(.94+.16*valueNoise)+.12*c;
          gl_FragColor=vec4(toDisplayTone(c)
        `)),r==="white"&&(t.uniforms.uPanel={value:o.ceilingSeam||0},f=`uniform float uPanel;
`+f,f=f.replace("vec3 lm=texture2D(uLightmap,vLightUv).rgb*uLightRange;",`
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
        `)),(r==="oak"||r==="birch")&&!a.library){let g=o.hasPlainTrim&&r==="oak";g&&(t.uniforms.uNormalStrength.value=.08),t.uniforms.uGrain={value:e.facesCity?1:g?.17:.48},f=`uniform float uGrain;
`+f.replace("al*=mt.rgb;",`
        al*=mix(vec3(.38,.287,.195),mt.rgb,uGrain);`)}t.fragmentShader=f}var Qb={"walls:stucco":-1,"master:brass":1,"walls:walnut":2};function fm(t,e,i){let r=Qb[`${e}:${i}`]??0;t.polygonOffset=r!==0,t.polygonOffsetFactor=r,t.polygonOffsetUnits=4*r}var mm=[500,1500];function ew(t,e){return new Promise(i=>{let r=setTimeout(a,t);function a(){clearTimeout(r),e?.removeEventListener("abort",a),i()}e?.addEventListener("abort",a,{once:!0})})}function gm(t){t?.then(e=>e.dispose(),()=>{})}function vm(t){let e=t.load();return e.then(()=>e.isReady=!0,()=>{}),e}async function Xs(t,{upload:e,nextFrame:i,isNeeded:r,signal:a,prefetch:n}){let o=()=>!a?.aborted&&r();for(let s=0;t.length&&o();s++){s&&await ew(mm[s-1],a);let l=[],c;for(let[h,d]of t.entries()){if(!o()){gm(c);return}let u=c??vm(d);c=null;let p=!u.isReady,f;try{f=await u}catch{if(!o())return;s<mm.length&&l.push(d);continue}n&&t[h+1]&&o()&&(c=vm(t[h+1]));try{p&&o()&&await i(),o()&&await e(f,i),o()?d.use(f):f.dispose()}catch(g){throw f.dispose(),gm(c),g}}t=l}}var So=5;function xm(t,e){let i=new F,r=new Ze,a=new Ct(4,4,{type:Gt,generateMipmaps:!0,minFilter:$t}),n=new Er,o=.36,s=new Di,l=new ti(new F(-1.5,.3,-4.4),new F(-.1,.4,-2.9)),c=new F;n.camera.layers.set(So);function h(u,p){a.setSize(u>>2,p>>2),t.initRenderTarget(a)}function d(u,p,f,g,m){e.uTableStrength.value=0,p.updateMatrixWorld(),c.setFromMatrixPosition(p.matrixWorld);let v=f.position.y+o,x=c.x-f.position.x+.8,S=c.z-f.position.z+3.65;if(c.y<v+.05||x*x+S*S>30||(s.setFromProjectionMatrix(r.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse)),!s.intersectsBox(l.clone().translate(f.position))))return;h(g,m),n.aim(p,v,e.uTableMatrix.value);let _=t.getRenderTarget(),b=t.getClearColor(new it),w=t.getClearAlpha();e.uRawColor.value=1,i.copy(e.uCameraPoint.value),e.uCameraPoint.value.set(n.camera.position.x-f.position.x,n.camera.position.y-f.position.y,n.camera.position.z-f.position.z),t.setRenderTarget(a),t.setClearColor(0,0),t.clear(),t.render(u,n.camera),t.setRenderTarget(_),t.setClearColor(b,w),e.uRawColor.value=0,e.uCameraPoint.value.copy(i),e.uTableMap.value=a.texture,e.uTableStrength.value=1}return{render:d,resize:h,dispose:()=>a.dispose()}}var js=32,tw=js**3*4,ym={led:[4,2.88,1.76],"led-soft":[5,3.7,2.3],spot:[20,16,11.6],"fire-glow":[14,8.4,3.36]};async function _m({renderer:t,folder:e,details:i,isPhone:r,options:a,files:n}){let o=i.interior,s=e+"interior/",l={},c={},h=r?4:8,d=(L,O)=>L[O]&&(L.library?`materials/${L[O]}`:L[O]),u=(L,O)=>O?`${e}../../${L}`:`${s}textures/${L}`,p=async(L,{isColor:O,isClamped:I,isShared:K,format:he},ve="-half",C=a)=>{let R=await n.loadPicture(u(L,K)+ve+".webp",C,r&&!ve?he===Gi?2:he===Sr?1:4:0);return R.colorSpace=O?Zt:ci,R.wrapS=R.wrapT=i.grid&&L!=="planks"&&!I&&!K?ao:I?Bi:ki,R.anisotropy=h,he&&(R.format=he),R},f=async(L,O,I)=>{let K=v.includes(`${L}-tint`),he=`${s}light-${L}${O}.webp`,ve=await n.loadLightmap(he,I,K);return ve.colorSpace=K?ci:Zt,ve.wrapS=ve.wrapT=Bi,ve.anisotropy=4,ve.generateMipmaps=!0,ve},g=o.materials,m={};for(let[L,O]of Object.entries(o.roomMaterials||{}))m[L]={...g,...O};let v=o.lights||o.groups,x=new Map;for(let L of[g,...Object.values(m)].flatMap(Object.values))for(let[O,I,K]of[["map",1],["normalMap",0,Gi],["roughnessMap",0,Sr]])L[O]&&!(r&&O==="normalMap"&&L.mel)&&x.set(d(L,O),{isColor:I,isClamped:L.clamp,isShared:!!L.library,format:L.library&&K});let S=new Set;if(r)for(let{group:L,material:O}of o.parts){let I=(m[L]||g)[O];if(I)for(let K of["map","normalMap","roughnessMap"])I[K]&&S.add(d(I,K))}let _=(async()=>{let L=await n.loadBytes(s+"tone-map.bin",tw,a),O=new po(L,js,js,js);return O.minFilter=O.magFilter=At,O.unpackAlignment=1,O.needsUpdate=!0,O})(),b=(async()=>{let L=await Promise.all(["px","nx","py","ny","pz","nz"].map(I=>n.loadCubeFace(`${s}probe-${I}.webp`,a))),O=new xn(L);return O.flipY=!1,O.colorSpace=ci,O.generateMipmaps=!0,O.minFilter=$t,O.needsUpdate=!0,O})(),w=n.loadPackedGeometry(s,o.geometryBytes,a),[E,y,M]=await Promise.all([w,_,b,...[...x].map(async([L,O])=>{(!r||S.has(L))&&(c[L]=await p(L,O))}),...v.map(async L=>{l[L]=await f(L,"-half",a)})]),A=new Kt(new Uint8Array([255,255,255,255]),1,1);A.needsUpdate=!0;let T={uCompress:pi,uToneMap:{value:y},uRawColor:{value:0},uProbe:{value:M},uCameraPoint:{value:new F},uFlicker:{value:new yt(1,0,0,0)},uFloorMap:{value:A},uFloorMatrix:{value:new Ze},uFloorStrength:{value:0},uTableMap:{value:A},uTableMatrix:{value:new Ze},uTableStrength:{value:0},uWaterTime:{value:0}},P=new Ht,z={},N=[],U=[];P.scale.setScalar(1/1500);let H=(L,O,I={})=>new tt({uniforms:{...T,...L},vertexShader:$f,fragmentShader:Vs+O,...I}),B=(L,O)=>H({},Ws+`
          varying vec3 vLocalPosition;
          uniform vec3 uCameraPoint;
          uniform float uCompress;
          void main(){
            vec3 v=normalize(vLocalPosition-uCameraPoint),n=normalize(cross(dFdx(vLocalPosition),dFdy(vLocalPosition)));
            if(dot(n,v)>0.)n=-n;
            float f=${O}+.5*pow(clamp(1.+dot(n,v),0.,1.),5.);
            gl_FragColor=vec4(toDisplayTone(mix(vec3(.02),sampleProbe(vLocalPosition,reflect(v,n),1.),f/(f+${L}))),f+${L});
            ${Tn}gl_FragColor.a=f+${L};
          }
        `,{transparent:!0,depthWrite:!1,side:ft}),W=(L,O="")=>H({c:{value:new F(...L)}},`
        uniform vec3 c;
        uniform float uCompress;
        void main(){
          gl_FragColor=vec4(toDisplayTone(c${O}),1.);
          ${Tn}
        }
      `),G={lamp:H({},`
        varying vec3 vLocalPosition,vNormal;
        uniform vec3 uCameraPoint;
        uniform float uCompress;
        void main(){
          float k=max(dot(normalize(vNormal),normalize(uCameraPoint-vLocalPosition)),0.);
          gl_FragColor=vec4(toDisplayTone(vec3(1.55,1.12,.70)*(.30+.62*k*k+.35*smoothstep(.55,1.,k))),1.);
          ${Tn}
        }
      `),"window-glass":B(".03",".006"),"smoked-glass":B(".05",".006"),cake:W([.045,.13,.1])};for(let L in ym)G[L]=W(ym[L]);let k=H({},Ws+`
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
          ${Tn}
        }
      `),V=i.grid?Jf:Ws;G.water=k;let j=(L,O,I=L)=>{let K=L+O+I;if(z[K])return z[K];let he=(m[L]||g)[O]||{size:1,tint:[.5,.5,.5],roughness:.6},ve=he.alpha||/^(curtain|leaf)$/.test(O),C={};he.map&&he.mode!=="floor"&&(C.HAS_COLOR_MAP=""),c[d(he,"normalMap")]&&(C.HAS_NORMAL_MAP=""),he.roughnessMap&&(C.HAS_ROUGHNESS_MAP=""),he.library&&(C.IS_LIBRARY=""),l[`${I}-tint`]&&(C.HAS_LIGHT_TINT=""),he.planks&&(C.PLANK_ROWS=he.planks.toFixed(1)),he.mode==="floor"&&(C.IS_PARQUET=""),he.mode==="velvet"&&(C.IS_VELVET=""),he.alpha&&(C.HAS_CUTOUT=""),ve&&(C.IS_TWO_SIDED=""),O==="curtain"&&(C.IS_CURTAIN=""),L==="corner"&&O==="black-marble"&&(C.IS_TABLE="");let R=H({uColorMap:{value:c[d(he,"map")]||A},uNormalMap:{value:c[d(he,"normalMap")]||A},uRoughnessMap:{value:c[d(he,"roughnessMap")]||A},uLightmap:{value:l[I]},uLightTint:{value:l[`${I}-tint`]||A},uLightRange:{value:o.lightRange[I]},uTint:{value:new F(...he.tint)},uSheen:{value:new F(...he.sheen||[0,0,0])},uGlow:{value:new F(...he.glow||[0,0,0])},uTileSize:{value:he.size||1},uRoughness:{value:he.roughness},uMetalness:{value:he.metalness||0},uNormalStrength:{value:he.normalStrength??1},uWrap:{value:he.wrap??.25}},V+Kf,{defines:C,side:ve?ft:Br});return i.grid?pm(R,i,L,O,he):fm(R,L,O),R.userData={group:L,light:I,materialName:O,baseTint:new F(...he.tint),baseSheen:new F(...he.sheen||[0,0,0]),nextTint:new F(...he.tint),nextSheen:new F(...he.sheen||[0,0,0])},z[K]=R},q=lm(t,i,r,T),se=async(L,O,I)=>{for await(let{part:K,geometry:he}of Gs(L,O,a.signal)){if(K.group==="unlit"&&(K.material==="bowl-flame"||K.material==="embers")){he.dispose();continue}let ve=K.group==="unlit"?G[K.material]:j(K.group,K.material,K.light);if(!ve)continue;let C=new $e(he,ve);q.add(C,K),C.userData.part="interior:"+K.group+":"+K.material,ve.transparent&&(C.renderOrder=4),I===P&&(K.material==="floor"||K.material==="rug")&&N.push(C),(K.group==="corner"&&K.material!=="black-marble"||K.material==="fire-glow")&&I===P&&U.push(C),I.add(C)}};await se(E,o.parts,P),i.grid&&dm(P.children);for(let L of U)L.layers.enable(So);let oe=0,Z=0,re=()=>{for(let L of Object.values(z)){let O=Qf[oe]?.[L.userData.materialName]||[1,1,1];L.userData.nextTint.copy(L.userData.baseTint).multiply(new F(...O)),L.userData.nextSheen.copy(L.userData.baseSheen).multiply(new F(...O))}},ue=()=>{for(let L of Object.values(z))L.uniforms.uTint.value.copy(L.userData.nextTint),L.uniforms.uSheen.value.copy(L.userData.nextSheen)},we=r||i.grid?null:xm(t,T),Ie=new F,$={},fe={},ae=new Set,ie=(L,O)=>{for(let I of Object.values(z))for(let K of["uColorMap","uNormalMap","uRoughnessMap"])I.uniforms[K].value===L&&(I.uniforms[K].value=O)},pe=(L,O)=>{for(let{userData:I,uniforms:K}of Object.values(z))I.light===L&&(K.uLightmap.value=O),`${I.light}-tint`===L&&(K.uLightTint.value=O)},me=(L,O)=>{L.updateMatrixWorld(),Ie.setFromMatrixPosition(L.matrixWorld),i.grid?T.uCameraPoint.value.setFromMatrixPosition(O.matrixWorld).negate().add(Ie):T.uCameraPoint.value.subVectors(Ie,O.position)},Re=null,Ce=(L,O,I)=>{Re&&me(I,Re)};for(let L of P.children)L.onBeforeRender=Ce;async function Ae(L,O,I,K,he){m[L]&&pe(L,I),m[L]=O.materials,l[L]=I,o.lightRange[L]=O.lightRange,await se(K,O.parts,he);for(let ve of he.children)ve.onBeforeRender=(C,R,X)=>{Ce(C,R,X),ve.material===k&&(T.uWaterTime.value=performance.now()/1e3%600)};re(),Z||ue()}return{addRoom:Ae,loadRoomMaterial(L){if(x.has(L))return p(L,x.get(L))},discardRoomLight(L,O){l[L]===O&&(delete l[L],pe(L,null))},textures:c,group:P,mirrors:q,floorMeshes:N,sharedUniforms:T,materials:z,water:k,updateCamera(L){Ce(0,0,L)},setWaterTime(L){T.uWaterTime.value=L},set holder(L){Re=L},setFireFlicker(L){T.uFlicker.value=L},setRawColor(L){T.uRawColor.value=L},setFloorReflection(L){T.uFloorMap.value=L.uFloorMap.value||A,T.uFloorMatrix.value.copy(L.uFloorMatrix.value),T.uFloorStrength.value=L.uFloorMap.value?L.uFloorStrength.value:0},resizeTableReflection(L,O){we?.resize(L,O)},renderTableReflection(...L){we?we.render(...L):T.uTableStrength.value=0},async warm(L,O){await O(),t.initTexture(y),(i.grid||r)&&await O(),t.initTexture(M);let[I]=M.image;await O(M.image.length*I.width*I.height);for(let K of[...Object.values(l),...Object.values(c)])await L(K)},async sharpen(L,O,I,K,he){if(r&&i.grid)return;let ve=o.groups.includes(K)?K:null,C=new Set,R=new Set;if(ve)for(let te of o.parts){if(te.group!==ve)continue;let ce=te.light||te.group;R.add(ce).add(`${ce}-tint`);let ge=(m[ve]||g)[te.material];if(ge)for(let Me of["map","normalMap","roughnessMap"])ge[Me]&&C.add(d(ge,Me))}let X=[];for(let te of ve?[!0,!1]:[!1]){for(let ce of r?[]:v)R.has(ce)!==te||$[ce]||X.push({load:()=>f(ce,"",{cache:"no-cache",signal:a.signal}),use(ge){$[ce]=ge,pe(ce,ge)}});for(let[ce,ge]of x)C.has(ce)!==te||!c[ce]||fe[ce]||ae.has(ce)||X.push({load:()=>p(ce,ge,"",{cache:"no-cache",signal:a.signal}),use(Me){let Y=c[ce];ie(Y,Me),r?(ae.add(ce),c[ce]=Me,Y.dispose(),Y.image?.close?.(),he?.()):fe[ce]=Me}})}await Xs(X,{upload:L,nextFrame:O,isNeeded:I,signal:a.signal,prefetch:!r})},soften(){if(!r){for(let L in $)pe(L,l[L]),$[L].dispose(),delete $[L];for(let L in fe)ie(fe[L],c[L]),fe[L].dispose(),delete fe[L]}},finish(L,O){oe=L,re(),O?(ue(),Z=0):Z=1},tick(L){if(Z<=0)return!1;Z-=L*.7;let O=1-Math.exp(-L*6);for(let I of Object.values(z))I.uniforms.uTint.value.lerp(I.userData.nextTint,O),I.uniforms.uSheen.value.lerp(I.userData.nextSheen,O);return Z<=0&&ue(),!0},get sharedMaps(){return r?[]:[...x].filter(([,L])=>L.isShared).map(([L])=>u(L,!0)+".webp")},get full(){return Object.keys($).length},dispose(){for(let L of[...Object.values(z),...Object.values(G)])fi(t,L);for(let L of[y,M,A,...Object.values(l),...Object.values($),...Object.values(fe),...Object.values(c)])L.dispose();q.dispose(),we?.dispose()}}}var Rn=class extends Ht{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}refreshPlacement(){super.updateMatrixWorld(!0)}};var Em=Qe/2,Sm=3-17.65-1.5*Math.PI,Mm=20+1.5*Math.PI+13.6812-3,bm=10-3.27882,wm=Em+10-2.55,Da=(t,e,i,r,{facing:a=1,room:n,welcome:o,landing:s,portraitLanding:l=s}={})=>({x:t,y:e,facing:a,span:[i,r],angle:Math.atan2(t,11-e),station:(a===1?0:Em)+10+a*t,room:n,welcome:o,landing:s,portraitLanding:l}),hi={library:Da(-10.32,0,Sm,bm,{welcome:{position:[-9.4,6.2],lookAt:[-11.6,2.5,1.2],lens:18,eyeHeight:1.4}}),family:Da(10.4,0,bm,Mm,{welcome:"living"}),city:Da(-9.62,22,wm,Qe+Sm,{facing:-1}),vinyl:Da(10.23,22,Mm,wm,{facing:-1,welcome:{position:[11.2,18.2],lookAt:[11.65,22.4,1.1],lookAtPortrait:[10.3,21.5,1.1],lens:17,eyeHeight:1.47}}),living:Da(1.5,0,-12,32,{room:"living",welcome:{position:[1.25,2.9],lookAt:[-4.9,-1.5,2.25],lookAtPortrait:[-5.2,-2.6,1.9]}}),dining:Da(-6.425,0,-12,32,{room:"dining",landing:{position:[-6.425,.76],lookAt:[-7.37,3.81,1.21]}}),guest:Da(9.46,0,-12,32,{room:"guest",landing:{position:[9.46,.76],lookAt:[11.45,3.25,1.48]},portraitLanding:{position:[9.46,.76],lookAt:[12.8,3.8,.88],lens:13}})},qs=(t,e)=>Math.abs(Math.atan2(Math.sin(t-e),Math.cos(t-e)));function Ys(t,e){return e.reduce((i,r)=>qs(t,hi[r].angle)<qs(t,hi[i].angle)?r:i)}function Tm(t){let e=Object.keys(Nt).filter(n=>hi[n]),i=Ys(t,e),r=null,a=0;return{get value(){return i},update(n,o,s){let l=Ys(n,e),c=qs(n,hi[i].angle)-qs(n,hi[l].angle);return s||l===i||c<Math.PI/15?(r=null,!1):r!==l?(r=l,a=o,!1):o-a<250?!1:(i=l,r=null,!0)}}}var rr={floor:Nt.penthouse.floors[0],cutout:[5.72,15.48,.95],doubleHeight:[5.8,15.4],openDepths:[9.45,12.1]},mu={35:[17.9,21.5,24.6,30.5,36,41,46,51,56,61,66,71,75.5,79.5,83.2],36:[1.6,4.2,17.3,19.6,23,27,31,35,39,43,47,51,55,59,63,67,71,75,78.5,81.5,85,88.4]};var ar=`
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
`,Mo=[-.6,.075,.8],Rm=ar+`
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
  `,Ut=`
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
`;var bo=new F(...Mo).normalize();function sa(t,e,i,r){let a=new ht;a.setAttribute("position",new Ue(t,3)),e&&a.setAttribute("color",new Ue(e,3));for(let n in r)a.setAttribute(n,new Ue(r[n][0],r[n][1]));return a.setIndex(i),a}function Zs(t,e,i){let r=Math.max(0,t*bo.x+e*bo.y+i*bo.z),a=.5+.5*(t*bo.x+i*bo.z),n=.5+.5*e;return[.045+.05*a+.02*n+.62*r,.048+.025*a+.035*n+.27*r,.085+.015*a+.06*n+.15*r]}function $s(t){return()=>(t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296)}function la(t){if(mu[t])return mu[t];let e=$s(t*7919+13),i=[];for(let r of[2.4,5.7,8.3,15.7,18.1])e()<.62&&i.push(r);for(let r=22;r<Qe-1.5;r+=3.1)e()<.5&&i.push(r+e());return[hi.city.station,hi.vinyl.station].reduce((r,a)=>r.map(n=>Math.abs(n-a)<2.05?a+Math.sign(n-a)*2.05:n),i)}var Am=t=>1.5*Math.PI+t-3,iw=.4,Ks=3.26,wo=.042;function An(t){let e=t.innerDepth,i=Am(e);return[-1,1].map(r=>{let a=r<0?Qe-i:20+i,n=13+Dt(a,t.floor)-.12;return{start:r*13,end:r*n,y:e}})}function Js(t){let e=Am(t.innerDepth)-1;return la(t.floor).filter(i=>i<20+e||i>Qe-e)}var Fa=(t,e,i)=>Math.abs(e)>13&&i>=t.innerDepth-iw;function Cm(){let t=[],e=[],i=[],r=(s,l,c,h,d,u=0,p=0)=>{s.rotateX(p).rotateY(u).translate(c,h,d);let{position:f,normal:g}=s.attributes;for(let m of s.index.array)t.push(f.getX(m),f.getY(m),f.getZ(m)),e.push(g.getX(m),g.getY(m),g.getZ(m)),i.push(...l);s.dispose()};return{shape:r,box:(s,l,c,h,d,u,p,f,g)=>r(new Ei(d,u,p),s,l,c,h,f,g),drum:(s,l,c,h,d,u,p=1)=>r(new Bs(d,d*p,u,32),s,l,c,h),mesh:()=>{let s=new ht;for(let[l,c]of Object.entries({position:t,normal:e,color:i}))s.setAttribute(l,new Ue(c,3));return s}}}var ur=[.205,.108,.058],Cn=[.084,.042,.024],Qs=[.79,.596,.377],gu=(t,e)=>t.map(i=>i*(.94+.1*Math.sin(e*53)));function Pm(t=!1){let e=Cm();t&&e.box(Cn,0,1.05,0,1,2.1,.02);for(let i of[.12,1.98])e.box(Cn,0,i,0,1,.053,.05);for(let i=0;i<42;i++)e.box(gu(ur,i),(i+.5)/42-.5,1.05,0,.018,2.1,wo*2);return e.mesh()}function rw(t){let e=Cm(),i=t?[.58,.202,.084]:[.105,.206,.158];if(t){for(let r=-4;r<=4;r++)e.box(gu(ur,r),0,.746,r*.092,1.84,.05,.087);for(let r of[-.68,.68]){for(let a of[-.31,.31,.52,.78])e.box(Cn,r,a>.4?.22:.36,a,.052,a>.4?.44:.72,.052);e.box(Cn,r,.68,0,.064,.08,.75),e.box(ur,r,.69,.83,.05,.56,.05,0,.12)}e.box(ur,0,.42,.65,1.86,.062,.46);for(let r=-1;r<=1;r++)e.box(Qs,r*.601,.49,.65,.59,.08,.44);for(let r=0;r<3;r++)e.box(gu(ur,r),0,.685+r*.105,.81+r*.013,1.86,.094,.035,0,.12);e.drum(i,.36,.867,0,.094,.19,.68);for(let r of[-.49,-.26])e.drum(Qs,r,.83,.06,.045,.112,.87)}else{for(let r of[-1,1]){let a=-r*.88,n=(o,s,l,c,h,d,u,p=0)=>{e.box(o,r*.97+s*Math.cos(a)+c*Math.sin(a),l,c*Math.cos(a)-s*Math.sin(a)+r*.22,h,d,u,a,p)};for(let o of[-.345,.345]){for(let s of[-.275,.275])n(ur,o,.29,s,.047,.58,.047);n(ur,o,.606,0,.079,.041,.72),n(ur,o,.326,0,.038,.071,.68)}n(ur,0,.327,0,.66,.048,.68);for(let o=-4;o<=4;o++)n(ur,o*.073,.63,-.33,.06,.57,.03,-.21);n(Qs,0,.404,.013,.64,.122,.62),n(i,0,.667,-.23,.633,.449,.14,-.21)}e.drum(Cn,0,.046,-.22,.195,.041),e.drum(Cn,0,.25,-.22,.044,.41,1.85),e.drum(ur,0,.475,-.22,.342,.049),e.drum(Qs,.08,.56,-.19,.042,.121,.81),e.drum(i,-.11,.567,-.24,.064,.14,.68)}return e.mesh()}function Lm(t=new Te){return new tt({vertexColors:!0,side:ft,uniforms:{seat:{value:t}},vertexShader:`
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
    `})}function Im(t,e){let i=Lm();for(let r of e)for(let{start:a,end:n,y:o}of An(r)){let s=new $e(Pm(!0),i);s.name="terrace-divider",s.position.set((a+n)/2,r.height-.01,-o),s.scale.set(Math.abs(n-a),(Ks+.01)/2.1,1),t.add(s)}return i}function Dm(t,e,i,r,a){let n=!!a.facesCity,o=a.entry.position[0]>0,s=!!a.hasOwnTerraceFurniture,l=s?8.15:n?-4.5:o?5.82:-6.62,c=new Te(l,0),h=Lm(c),d=x=>{let S=new $e(x,h);return e.add(S),S},u=s?null:d(rw(o)),p=i.map(()=>d(Pm())),f=160,g=new Yi(1,1,f,1);g.rotateX(-Math.PI/2);let m=g.attributes.position;g.setAttribute("color",new Ue(new Array(m.count*3).fill(-1),3)),d(g);function v(x){for(let _=0;_<=f;_++){let b=i[0]+(i[1]-i[0])*_/f;for(let w=0;w<2;w++){let[E,y]=r(b,w?Dt(b,x)-.16:.02);m.setXYZ(_+w*(f+1),E,-.011,-y)}}m.needsUpdate=!0,g.computeBoundingSphere(),i.forEach((_,b)=>{let[w,E]=r(_,0),[y,M]=r(_,Dt(_,x)-.15);p[b].position.set((w+y)/2,0,-(E+M)/2),p[b].rotation.y=Math.atan2(M-E,y-w),p[b].scale.x=Math.hypot(y-w,M-E)});let S=Math.min(...[-1.28,0,1.28].map(_=>Dt((n?46+3*Math.PI-l:10+l)+_,x)));if(c.y=Math.min(2.42,S-(o?1.55:1.28)),s){c.y=-22.85;return}n&&(u.rotation.y=Math.PI,c.y=-22-c.y),u.position.set(l,-.011,c.y)}return{place:v,dispose:()=>fi(t,h)}}var el={},tl=(t,e)=>(el[e]||(el[e]=new Is(t),el[e].compileCubemapShader()),el[e]),vu={},xu=(t,e)=>{if(!vu[e]){let i=new yn(e,{type:Gt});t.initRenderTarget(i),vu[e]=tl(t,e).fromCubemap(i.texture),i.dispose()}return vu[e].texture},Fm=t=>xu(t,128);function Pn(t,e){function i(o){let{source:s,generateMipmaps:l}=o,{dataReady:c}=s;o.isFramebufferTexture=!0,o.generateMipmaps=!1,s.dataReady=!1;try{t.initTexture(o)}finally{delete o.isFramebufferTexture,o.generateMipmaps=l,s.dataReady=c}}async function r(o,s){let l=o.userData.slices;if(l){o.userData.slices=null;let x=new Te,S=o.image.width;i(o),await s();for(let _ of l){let b=new Uint8Array(_.d.buffer),w=new Kt(b,S,_.n,o.format);w.colorSpace=o.colorSpace,x.set(0,_.y),o.generateMipmaps=_===l.at(-1),t.copyTextureToTexture(w,o,null,x),await s(S*_.n)}return}let c=o.image,h=c.width,d=c.height;if(!(typeof ImageBitmap=="function"&&c instanceof ImageBitmap&&h*d>12e5)||t.properties.get(o).__webglInit){let x=t.info.memory.textures;return t.initTexture(o),s(t.info.memory.textures>x?h*d:0)}let p=o.onUpdate,f=new bi(c),g=new Tf,m=new Te,v=Math.max(64,Math.floor(1e6/h/64)*64);f.flipY=!1,o.onUpdate=null,i(o),await s();for(let x=0;x<d;x+=v){let S=Math.min(d,x+v);g.min.set(0,x),g.max.set(h,S),m.set(0,x),o.generateMipmaps=S===d,t.copyTextureToTexture(f,o,g,m),await s(h*(S-x))}p&&p(o)}let a=(o,s=2e5)=>{if(e)return o;let l=performance.now(),c=0;return async(h=0)=>{c+=h,(performance.now()-l>2||c>s)&&(await o(),l=performance.now(),c=0)}};return{upload:r,pace:a,uploadGently:(o,s)=>r(o,a(s))}}function il(t,e){let i=Om(t,e);return i.renderOrder=5,i}function Om(t,e){let i=[],r=[],a=[];t.forEach(([o,s,l,c,h,d],u)=>{let p=Math.hypot(l-o,c-s),f=(c-s)/p,g=(l-o)/p;for(let[m,v,x]of[[o,s,h],[l,c,h],[l,c,d],[o,s,d]])i.push(m,x,-v),r.push(f,0,g);u*=4,a.push(u,u+1,u+2,u,u+2,u+3)});let n=new ht;return n.setAttribute("position",new Ue(i,3)),n.setAttribute("normal",new Ue(r,3)),n.setIndex(a),new $e(n,e)}function Nm(t,e){let i=new Ht;for(let[r,a,n,o,s,l]of t||[]){let c=new $e(new Ei(a-r,l-s,o-n),e);c.position.set((r+a)/2,(s+l)/2,-(n+o)/2),i.add(c)}return i}function Um(t,e,i){let r=e.material==="bronze";if(!t.lockedDoorways||!r&&e.material!=="walnut")return;let{position:a,normal:n,uv:o}=i.attributes,s=t.scale;for(let[l,c,h,d,u,p,f]of t.lockedDoorways){if(u!==e.level)continue;let g=c-l<d-h,[m,v,x,S]=g?[l,c,h,d]:[h,d,l,c],_=[],b=1/0,w=-1/0;for(let M=0;M<a.count;M++){let A=a.getX(M)/s,T=-a.getZ(M)/s,P=a.getY(M)/s;if(A<l||A>c||T<h||T>d||P<p||P>f)continue;let z=g?T:A;b=Math.min(b,z),w=Math.max(w,z),_.push(M)}let E=.05-.003,y=(b+w)/2;for(let M of _){let A=a.getX(M)/s,T=-a.getZ(M)/s,P=a.getY(M)/s,z=g?T:A,U=(g?A:T)<(m+v)/2,H=r?U?m-.03:v+.03:U?m:v,B=r?z-y+(y<(x+S)/2?x+.16:S-.16):z<y?x+E:S-E;if(A=g?H:B,T=g?B:H,!r){P=P<(f+p)/2?p-.003:f-E;let W=n.getY(M);o.setXY(M,Math.round(1e3*(W?B:P-p)),Math.round(1e3*(W?H:n.getX(M)?T:A)))}a.setXYZ(M,Math.round(A*s),Math.round(P*s),-Math.round(T*s))}}}function rl(t){if(!t.rooms)return null;let e=[];function i([n,o,s,l,,c,h],d,u){if(o-n<l-s){let g=d<(n+o)/2?o+.037:n-.037;e.push([g,s-.04,g,l+.04,c-.04,h+.04])}else{let g=u<(s+l)/2?l+.037:s-.037;e.push([n-.04,g,o+.04,g,c-.04,h+.04])}}if(t.levels){let{gallery:n,hall:o}=t.rooms;for(let d of t.lockedDoorways??[])i(d,...(d[4]===n.level?n:o).position);let[[s,l,,c]]=n.bounds,{height:h}=t.levels[n.level-1];e.push([s,c+.093,l,c+.093,h-.01,h+3.61])}else{let n=t.rooms.hallway;for(let o of t.walls){let[s,l,c,h]=o;if(Math.abs(Math.min(l-s,h-c)-.1)>1e-5)continue;let d=(s+l)/2,u=(c+h)/2;n.bounds.some(([p,f,g,m])=>Math.abs(Math.min(d-p,f-d,u-g,m-u))<1e-5)&&i(o,...n.position)}}let r=new wi({color:1051915,side:ft}),a=Om(e,r);return a.name="door-backs",a.visible=!1,a}var Rr=[{id:"oak",name:"Дуб и глина",swatches:["#b07a4c","#a14a2c","#e6d9c6"],colors:{"oak-floor":"#ba9068",oak:"#bd9364",walnut:"#744a2c",plaster:"#f0ebe2",boucle:"#ece5d8",olive:"#676a55",terracotta:"#94603f",linen:"#ebe4d7",curtain:"#e6ddcf",stone:"#e2d6c3",marble:"#f4f1ec",rug:"#e0d6c5",tile:"#a3b0a3",clay:"#94664d",pot:"#c0ad94",deck:"#a88f74"}},{id:"milk",name:"Молоко и лён",swatches:["#dcc6a4","#8fa0a6","#f3eee4"],colors:{"oak-floor":"#dcc3a0",oak:"#dcc09a",walnut:"#cdb18b",plaster:"#f0ebe2",boucle:"#eee8dc",olive:"#93a3a8",terracotta:"#8aa0a8",linen:"#efe9df",curtain:"#ebe4d8",stone:"#ece6db",marble:"#f7f5f1",rug:"#e4dccd",tile:"#d9dcd6",clay:"#c9b8a4",pot:"#e0d6c7",deck:"#c0ad93"}},{id:"night",name:"Орех и графит",swatches:["#5a3a28","#2f3b3f","#a79a8a"],colors:{"oak-floor":"#75543f",oak:"#6f4e3a",walnut:"#3b302b",plaster:"#a9a094",boucle:"#a79c8c",olive:"#33454a",terracotta:"#93683a",linen:"#c3b8a7",curtain:"#8f8779",stone:"#a39c94",marble:"#6f6a68",rug:"#7f7a72",tile:"#57666a",clay:"#6b4a3b",pot:"#7f766b",deck:"#6d5a4a"}}];var aw={penthouse:[{materials:/^(shell|ceiling|living)/,position:[-.45,6.85],sill:.45,isTurned:0,halfWidth:1.2,height:.66,halfDepth:.3,flameHalfLength:1.07,flameHalfDepth:.036,flameHeight:.38,lightPower:3.4},{materials:/^terrace-upper/,position:[15.67,7.798],sill:3.976,isTurned:0,halfWidth:0,height:0,halfDepth:0,flameHalfLength:0,flameHalfDepth:.15,flameHeight:.46,lightPower:1.1,zone:"fire-terrace"}]},dr=null,zm=()=>{if(dr)return dr;let t=32,e=new Uint8Array(t*t*t*4),i=20261226;for(let r=0;r<e.length;r++){i=i+1831565813|0;let a=Math.imul(i^i>>>15,1|i);a=a+Math.imul(a^a>>>7,61|a)^a,e[r]=(a^a>>>14)>>>24}return dr=new po(e,t,t,t),dr.format=ri,dr.minFilter=dr.magFilter=At,dr.wrapS=dr.wrapT=dr.wrapR=ki,dr.needsUpdate=!0,dr},nw=`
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
`,yu=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,ow=`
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
    ${yu}
    gl_FragColor.a=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
  }
`,ca;function sw(){return ca||(ca=new Kt(zm().image.data.subarray(0,16384*4),128,128),ca.minFilter=ca.magFilter=At,ca.wrapS=ca.wrapT=ki,ca.needsUpdate=!0),ca}var lw=`
  varying vec3 vLocalPosition;
  flat varying vec3 vCameraPoint;
  void main(){
    vLocalPosition=position;
    vCameraPoint=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,cw=`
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
    ${yu}
  }
`,hw=`
  attribute vec3 aShade;
  varying vec3 vLocalPosition,vShade;
  flat varying vec3 vCameraPoint;
  void main(){
    vLocalPosition=position;
    vShade=aShade;
    vCameraPoint=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,uw=`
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
`,dw=`
  uniform float uCompress;
  varying float vAlpha;
  void main(){
    vec2 q=gl_PointCoord*2.-1.;
    float r=1.-dot(q,q);
    if(r<0.)discard;
    gl_FragColor=vec4(vec3(9.,3.4,.7)*vAlpha*r,1.);
    ${yu} gl_FragColor.a=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
  }
`;function pw(t,e,i){let r=[],a=[],n=[],o=new jh(1,0),s=o.getAttribute("position"),l=[],c=[];for(let m=0;m<s.count;m++){let v=[s.getX(m),s.getY(m),s.getZ(m)],x=l.findIndex(S=>Math.abs(S[0]-v[0])+Math.abs(S[1]-v[1])+Math.abs(S[2]-v[2])<1e-4);x<0&&(x=l.length,l.push(v)),c.push(x)}o.dispose();let h=new Ii,d=new F,u=(m,v,x)=>{let S=r.length/3,_=e();h.set(e()*6,e()*6,e()*6);let b=t.halfWidth?.02*Math.exp(-v*v/.0055):.045*Math.exp(-(m*m+v*v)/.03),w=.75+e()*.6,E=.55+e()*.35;for(let y of l){let M=x*(.78+e()*.44);d.set(y[0]*w,y[1],y[2]).multiplyScalar(M).applyEuler(h),d.y*=E;let A=b+x*.28+d.y;r.push(m+d.x,Math.max(A,.001),v+d.z),a.push(_,d.y/x*.5+.5,0)}for(let y of c)n.push(S+y)},p=i?.052:.04,f=t.halfWidth?0:.35;if(t.halfWidth)for(let m=-t.halfWidth+.02;m<t.halfWidth-.015;m+=p)for(let v=-t.halfDepth+.03;v<t.halfDepth-.022;v+=p)u(m+(e()-.5)*p*.9,v+(e()-.5)*p*.9,p*(.55+e()*e()*.55));else for(let m=-f;m<f;m+=p)for(let v=-f;v<f;v+=p){let x=m+(e()-.5)*p*.9,S=v+(e()-.5)*p*.9;x*x+S*S<f*f&&u(x,S,p*(.55+e()*e()*.6))}if(t.halfWidth){let m=r.length/3,v=t.halfWidth-.086,x=.085,S=.0145;for(let[_,b]of[[-v,-x],[v,-x],[v,x],[-v,x]])r.push(_,S,b),a.push(0,0,1);for(let[_,b]of[[-v,-x],[v,-x],[v,x],[-v,x]])r.push(_,0,b),a.push(0,0,1);n.push(m,m+2,m+1,m,m+3,m+2);for(let _=0;_<4;_++){let b=(_+1)%4;n.push(m+_,m+b,m+4+b,m+_,m+4+b,m+4+_)}}let g=new ht;return g.setAttribute("position",new Ue(r,3)),g.setAttribute("aShade",new Ue(a,3)),g.setIndex(n),g}function Bm({renderer:t,layoutId:e,root:i,holder:r,materials:a,isPhone:n}){let o=aw[e];if(!o?.length)return null;let s=matchMedia("(prefers-reduced-motion:reduce)").matches;i.children.forEach(x=>{x.userData.part==="raw:fire"&&(x.visible=!1)});let l=0,c={value:900},h=[],d=[],u=new Di,p=new Ze,f=new ti,g={transparent:!0,depthWrite:!1,blending:Ih,blendSrc:Dh,blendDst:Ds,blendEquation:ea};o.forEach((x,S)=>{let _=S*77+5,b=()=>(_=_*16807%2147483647,_/2147483647),w=!x.halfWidth,E={value:37+S*4.7},y={value:new yt(x.flameHalfLength,x.flameHalfDepth,x.flameHeight,w?.17:.085)},M={value:new yt(1,0,0,0)},A={value:1},T={uCompress:pi,uTime:E,uFlameSize:y,uFlicker:M},P=new Ht;P.position.set(x.position[0],x.sill,-x.position[1]),x.isTurned&&(P.rotation.y=Math.PI/2),r.add(P);let z=[w?.24:x.halfWidth-.024,w?.5:Math.min(x.height-.03,x.flameHeight*1.38),w?.24:.075],N=new Ei(z[0]*2,z[1],z[2]*2);N.translate(0,z[1]/2,0);let U={SLICES:n?2:3,FLAME_BOX:`vec3(${z.map(se=>se.toFixed(3))})`,FLAME_GAIN:w?"(1.65)":"(2.1)",...w?{IS_BOWL:1}:{}},H=new $e(N,new tt({uniforms:{...T,uFlowMap:{value:sw()},uAmplitude:A},vertexShader:lw,fragmentShader:ow,defines:U,...g}));H.position.y=w?.045:.023,H.renderOrder=2;let B=new $e(pw(x,b,n),new tt({uniforms:{...T,uNoiseMap:{value:zm()}},vertexShader:hw,fragmentShader:cw})),W=n?3:6,G=new ht,k=new Float32Array(W*2);for(let se=0;se<W*2;se++)k[se]=b();G.setAttribute("position",new Ue(new Float32Array(W*3),3)),G.setAttribute("aSeed",new mt(k,2));let V=new kp(G,new tt({uniforms:{...T,uPointScale:c},vertexShader:uw,fragmentShader:dw,...g}));V.frustumCulled=!1,V.renderOrder=3;for(let se of[B,H,V])se.userData.part="fire",P.add(se),se.geometry.addEventListener("dispose",()=>fi(t,se.material));let j={uHomePosition:{value:r.position},uFireCenter:{value:new F(x.position[0],x.sill,-x.position[1])},uFireSize:{value:new yt(x.halfWidth,x.height,x.halfDepth,w?.06:x.flameHalfLength)},uFlicker:M,uFireColor:{value:new it(1,.4,.115).multiplyScalar(x.lightPower*(w?3:1))},uFireTurned:{value:x.isTurned}};for(let se in a){let oe=a[se];if(!x.materials.test(se)||!/oak-floor|marble|rug|boucle|terracotta|linen|olive|walnut|deck|dark|stone/.test(se))continue;let Z=oe.onBeforeCompile,re=oe.customProgramCacheKey;oe.customProgramCacheKey=()=>re()+",fire",oe.onBeforeCompile=ue=>{Z(ue),Object.assign(ue.uniforms,j),ue.fragmentShader=nw+ue.fragmentShader.replace("irradiance += lightMapIrradiance;","irradiance += lightMapIrradiance+fireLight(cameraPosition-vViewPosition*mat3(viewMatrix),inverseTransformDirection(normal,viewMatrix));")}}x.zone&&(P.visible=!1),h.push({place:x,flicker:M.value,amplitude:A,time:E,group:P,flame:H});let q=x.isTurned?[z[2],z[0]]:[z[0],z[2]];d.push(new ti(new F(x.position[0]-q[0],x.sill,-x.position[1]-q[1]),new F(x.position[0]+q[0],x.sill+z[1],-x.position[1]+q[1])))});function m(x,S){x.time.value=S;let _=.45*Math.sin(S*1.31)+.3*Math.sin(S*2.17+1.3)+.25*Math.sin(S*3.73+.6*Math.sin(S*.71));x.flicker.x=1+.13*_,x.flicker.y=x.place.flameHalfLength*(.045*Math.sin(S*.83)+.03*Math.sin(S*1.9+2)),x.amplitude.value=1+.1*_}for(let x of h)m(x,x.time.value);function v(x,S){x.updateMatrixWorld(),u.setFromProjectionMatrix(p.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse));let _=x.position.x-r.position.x,b=r.position.z-x.position.z,w=!1;for(let[E,y]of h.entries()){if(y.place.zone&&!y.enabled){y.active=!1;continue}let{position:M,isTurned:A,halfWidth:T,halfDepth:P}=y.place,z=A?Math.sign(_-M[0])*(P+.02):0,N=A?0:Math.sign(b-M[1])*(P+.02),U=H=>{if(!S)return!0;let B=M[0]+z+(A?0:H),W=M[1]+N+(A?H:0);if(e==="penthouse")return S([_,b,x.position.y-r.position.y],[B,W,y.place.sill+.23]);if(b<-.12&&W<-.12)return!0;if(b*W<0){let G=_+(B-_)*b/(b-W);return b>0?S([_,b],[G,.05]):S([G,.05],[B,W])}return S([_,b],[B,W])};y.active=u.intersectsBox(f.copy(d[E]).translate(r.position))&&(U(0)||U(-T*.88)||U(T*.88)),w||=y.active}return w}return{places:o,fires:h,get inView(){return h.some(x=>x.active)},step(x,S,_){if(!(!r.visible||!v(S,_)))for(let b of h)b.active&&m(b,b.time.value+Math.min(x,.1)*(s?.018:1))},prepareDraw(x,S,_){if(r.visible){v(S,_),c.value=x.domElement.height;for(let b of h)b.group.visible=b.active}},needsDraw(x,S,_){return x-l<(s?250:32)?!1:(l=x,v(S,_))},get time(){return h[0].time.value},set time(x){h.forEach((S,_)=>m(S,x+_*4.7))}}}var Hm={living:["dining","study","terrace"],hall:["dining","study","toilet"],dining:["dining","back-kitchen","terrace"],kitchen:["dining","back-kitchen"],terrace:["terrace","dining"],"back-kitchen":["back-kitchen","dining"],"coat-room":["back-kitchen","dining"],study:["study","guest","toilet"],guest:["guest","guest-bathroom","toilet"],"guest-bathroom":["guest-bathroom","guest"],toilet:["toilet","study","guest"],"guest-lobby":["guest","guest-bathroom","toilet"],lobby:["study","guest","toilet"],gallery:["master","bedroom-2","cinema"],"master-lobby":["master","dressing"],master:["master","dressing","master-bathroom","fire-terrace"],dressing:["dressing","master","master-bathroom","gym"],"master-bathroom":["master-bathroom","master","dressing"],gym:["gym","sauna","dressing"],"gym-lobby":["gym","sauna","dressing"],sauna:["sauna","gym"],"gym-shower":["gym","sauna"],"bedroom-2":["bedroom-2","bedroom-3","fire-terrace"],"bedroom-3":["bedroom-3","bedroom-2","fire-terrace"],"bathroom-2":["bedroom-2"],"bathroom-3":["bedroom-3"],"lobby-2":["bedroom-2","cinema"],"lobby-3":["bedroom-3","cinema"],"upper-corridor":["bedroom-2","bedroom-3","cinema","fire-terrace"],cinema:["cinema","fire-terrace"],laundry:["cinema","fire-terrace"],"fire-terrace":["fire-terrace","cinema","bedroom-3"],"master-terrace":["fire-terrace","master"]},fw=new Set(["living","hall","dining","kitchen","terrace","study","lobby","gallery"]);function km({details:t,folder:e,isPhone:i,options:r,files:a,interior:n,stage:o,upload:s}){let l=new Set,c=t.zones,h=r.signal,d=n.textures,u=new Map,p=new Map,f=new Map,g=new Map;function m(W,G){for(let k of Object.values(n.materials))k.userData.group===W&&(k.uniforms.uLightmap.value=G)}function v(W,G){for(let k of Object.values(n.materials))k.uniforms.uColorMap.value===W&&(k.uniforms.uColorMap.value=G)}function x(W){for(let[G,k]of p)W.has(G)||(m(G,u.get(G)),k.dispose(),p.delete(G));for(let[G,k]of g)W.has(G)||(v(k,d[f.get(G).name]),k.dispose(),g.delete(G))}async function S(W,G,k,V=!1){let j=await(V?a.loadLightmap:a.loadPicture)(W,r);return j.colorSpace=G?Zt:ci,j.wrapS=j.wrapT=k?Bi:ki,j.anisotropy=V||i?4:8,j.generateMipmaps=!0,j}let _=i,b="living",w=null,E=!1,y=!1,M=0,A=()=>!y&&!h?.aborted,T=W=>e+"rooms/"+W+"/";async function P(W,G,k){let V=wn(G,h),j=T(W),q=await a.loadRoom(j,r),se=new Map;for(let we of Object.values(q.materials))for(let[Ie,$]of[["map",1],["normalMap",0],["roughnessMap",0]]){let fe=we[Ie];if(fe&&!d[fe]&&!se.has(fe)){let ae=n.loadRoomMaterial?.(fe);if(ae){se.set(fe,ae);continue}if(Ie!=="map")throw Error("Нет общей текстуры "+fe);f.set(W,{name:fe,clamp:we.clamp}),se.set(fe,S(j+fe+"-half.webp",$,we.clamp))}}let[oe,Z,...re]=await Promise.all([a.loadPackedGeometry(j,q.geometryBytes,r),S(j+"light-"+W+"-quarter.webp",!0,!0,!0),...se.values()]),ue=new Ht;try{await V();let we=0;for(let Ie of se.keys()){let $=re[we++];await s($,V),d[Ie]=$}await s(Z,V),await n.addRoom(W,q,Z,oe,ue),await V(),await o(ue,V,k),await V()}catch(we){ue.traverse($=>$.geometry?.dispose()),n.discardRoomLight(W,Z),Z.dispose();let Ie=0;for(let $ of se.keys()){let fe=re[Ie++];d[$]!==fe&&fe.dispose()}throw we}u.set(W,Z),n.group.add(ue),ue.updateWorldMatrix(!0,!0),l.add(W),B.redraw?.(),await V()}async function z(W,G,k){let V=Object.keys(c).filter(j=>t.rooms[c[j]].level===W&&!l.has(j));for(;V.length&&A();){let j=Hm[b]||[],q=V.findIndex(Z=>c[Z]===b),se=V.findIndex(Z=>j.includes(Z)),[oe]=V.splice(q>=0?q:se>=0?se:0,1);await H(c[oe],G,k)}}function N(){if(!E||w||!A())return w;let W=M;return w=(async()=>{let G=new Set((Hm[b]||[]).filter(q=>l.has(q))),k=fw.has(b),V=()=>E&&W===M&&A()&&E.isNeeded();x(G),k||n.soften();let j=[];for(let q of G){p.has(q)||j.push({load:()=>S(T(q)+"light-"+q+(_?"-half":"")+".webp",!0,!0,!0),use(oe){p.set(q,oe),m(q,oe),B.redraw?.()}});let se=f.get(q);se&&!_&&!g.has(q)&&j.push({load:()=>S(T(q)+se.name+".webp",!0,se.clamp),use(oe){g.set(q,oe),v(d[se.name],oe)}})}j.length&&V()&&await Xs(j,{upload:s,nextFrame:E.nextFrame,isNeeded:V,signal:h}),(i||k&&!_)&&V()&&await n.sharpen(s,E.nextFrame,V,void 0,B.redraw)})().catch(G=>{A()}).finally(()=>{w=null,W!==M&&N()}),w}let U=new Map;function H(W,G,k){let V=Object.keys(c).find(j=>c[j]===W);if(!V||l.has(V))return Promise.resolve();if(!U.has(V)){let j=P(V,G,k).finally(()=>U.delete(V));U.set(V,j)}return U.get(V)}let B={loadLevel:z,readyGroups:l,loadEntrance:H,limitSharpness(W){_=i||W},setFocus(W){return b!==W&&(b=W,M++,N()),w},get isBusy(){return!!w},async sharpen(W,G){for(E={nextFrame:W,isNeeded:G},await N();w&&A()&&E;)await w},get sharpCount(){return p.size},soften(){E=!1,M++,x(new Set),n.soften()},dispose(){return y=!0,this.soften(),Promise.allSettled([...U.values(),w])}};return B}var mw=/^interior:(master|bedroom-2|bedroom-3|dressing|master-bathroom|fire-terrace|gym|sauna|cinema|guest|guest-bathroom|toilet|study|back-kitchen):/;async function Gm({renderer:t,baseUrl:e,folder:i,layoutId:r,isPhone:a,details:n,options:o,files:s,interiorPromise:l,nextStep:c,drawBeforeShow:h}){let d=n.scale,u=ee=>n.levels[(ee[7]||1)-1].height,p=n.groups.filter(ee=>n.levelOf[ee]!==2),f={},g=async(ee,_e,Se)=>{let je=await s.loadLightmap(`${i}light-${ee}${_e}.webp`,Se);return je.colorSpace=Zt,je.channel=1,je.anisotropy=4,je.generateMipmaps=!0,je.onUpdate=()=>{je.onUpdate=null,je.image.close&&je.image.close()},je},m=ee=>s.readReflection(i+"reflections/"+ee+".webp",o),v=a?m("living"):null;v?.catch(()=>{});let[x,S]=await Promise.all([s.loadPackedGeometry(i,n.geometryBytes,o),im(e,a,n,s),...p.map(async ee=>{f[ee]=await g(ee,"-half",o)})]),_={};for(let ee in n.reflectionRooms)_[ee]={uRoomCenter:{value:new F},uRoomMin:{value:new F},uRoomMax:{value:new F}};let b={uDeckFloor:{value:24}},w=new Ht,E=new Ht,{materials:y,materialsByName:M,getMaterial:A,lampMaterials:T,mirror:P,glass:z,leafMaterial:N}=rm({details:n,textures:S,lightmaps:f,roomBounds:_,deckUniforms:b,isPhone:a}),U=async(ee,_e,Se,je)=>{for await(let{part:ke,geometry:vt,lightUvs:dt}of Gs(ee,_e,o.signal)){Um(n,ke,vt);let Bt;if(ke.group.startsWith("unlit"))Bt=T[ke.material]||(ke.material==="mirror"?P:z);else if(ke.group.endsWith("-leaf")){let Ai=new Float32Array(ke.vertexCount*3);for(let yi=0;yi<ke.vertexCount;yi++){let Ci=Math.min(1.6,dt[yi*2]/65535*4)*1.9+.05;Ai[yi*3]=.105*Ci,Ai[yi*3+1]=.15*Ci,Ai[yi*3+2]=.055*Ci}vt.setAttribute("color",new mt(Ai,3)),Bt=N}else Bt=A(ke.group,ke.material);let si=new $e(vt,Bt);Bt===P&&je?.add(si,ke),si.userData.part=ke.group+":"+ke.material,(ke.group.startsWith("planter")?E:Se).add(si)}};await U(x,n.parts.filter(ee=>ee.level===1),w),w.scale.setScalar(1/d);let H=new Rn;H.add(w);let B=Im(H,n.levels),W=await l;W&&(W.holder=H,H.add(W.group),w.children.forEach(ee=>{ee.userData.part.endsWith(":water")&&(ee.material=W.water,ee.onBeforeRender=(_e,Se,je)=>{W.setWaterTime(performance.now()/1e3%600),W.updateCamera(je)})}));let G=new br({color:"#0c1013",roughness:.02,metalness:0,transparent:!0,opacity:.1,depthWrite:!1,side:ft});H.add(il(n.glass,G));let k=new br({color:"#191817",roughness:.4}),V=Nm(n.closedDoorways,k);H.add(V);let j=rl(n);j&&H.add(j);let q=n.levels.flatMap(ee=>Js(ee).map(_e=>[_e,ee.floor,ee.height])),se=Array.from({length:q.length},()=>{let ee=new Ht,_e=new Ht;return _e.scale.setScalar(1/d),_e.position.z=-6.2,E.children.forEach(Se=>{let je=new $e(Se.geometry,Se.material);je.userData.part=Se.userData.part,_e.add(je)}),ee.add(_e),H.add(ee),ee}),oe=Object.keys(n.reflectionRooms).filter(ee=>(n.reflectionRooms[ee][7]||1)===1),Z=0,re=ee=>{ee!==Z&&K?.stale(),Z=ee;let _e=Tt(ee),Se=11;H.position.set(0,_e,Se),b.uDeckFloor.value=ee;for(let je in _){let ke=n.reflectionRooms[je],vt=_[je],dt=_e+u(ke);vt.uRoomCenter.value.set(ke[0],dt+1.35,Se-ke[1]),vt.uRoomMin.value.set(ke[2],dt,Se-ke[5]),vt.uRoomMax.value.set(ke[3],dt+ke[6],Se-ke[4]+.05)}se.forEach((je,ke)=>{let[vt,dt,Bt]=q[ke],[si,Ai,yi]=Tr(vt,dt,.36);je.position.set(si,Bt,Ai-Se),je.rotation.y=yi}),H.refreshPlacement()},ue={};for(let ee in Rr[0].colors)ue[ee]=new it(Rr[0].colors[ee]);let we=()=>{for(let ee in ue)(M[ee]||[]).forEach(_e=>_e.color.copy(ue[ee]))};we();let Ie=0,$=-1,fe=(ee,_e)=>{if(!($===ee&&_e&&Ie<=0)){$=ee,W&&W.finish(ee,_e);for(let Se in Rr[ee].colors)ue[Se].set(Rr[ee].colors[Se]);if(W){for(let Se in ue)ue[Se].set(Rr[[0,2,1][ee]].colors[Se]);ue.walnut.setRGB(...n.interior.materials.walnut.tint).multiply(new it(...[[1,1,1],[.42,.44,.47],[3.5,3.9,4.1]][ee]))}_e?(we(),Ie=0,K?.stale()):Ie=1}},ae=ee=>{let _e=W?W.tick(ee):!1;if(Ie<=0)return _e;Ie-=ee*.7;let Se=1-Math.exp(-ee*6);for(let je in ue)(M[je]||[]).forEach(ke=>ke.color.lerp(ue[je],Se));return Ie<=0&&(we(),K?.stale()),!0},ie={},pe={},me=ee=>a?128:ee==="bathroom"?512:256,Re=ee=>{ie[ee]=xu(t,me(ee))},Ce=[...Object.values(M).flat(),P],Ae=(ee,_e)=>{ee.envMap||(ee.needsUpdate=!0),ee.envMap=_e},L=new Set,O=()=>{for(let ee in y){let _e=y[ee].userData.room;Ae(y[ee],ie[L.has(_e)||_e==="bathroom"?_e:"living"])}Ae(P,ie.bathroom||ie.living),Ae(z,ie.bathroom||ie.living),Ae(G,ie.living)};await c(),oe.forEach(ee=>Re(ee)),O();function I(){let ee=new Set(oe),_e=()=>oe.forEach(ke=>ee.add(ke)),Se=null;return{renew:ke=>{if(Se&&Se.floor!==Z&&(Se.target.dispose(),Se=null,_e()),!Se){let ui=ee.has("living")?"living":ee.values().next().value;if(!ui)return!1;let fr=n.reflectionRooms[ui],Xr=new yn(me(ui),cr(t)),Ui=new $h(.1,6e3,Xr);return ee.delete(ui),Ui.position.set(fr[0],H.position.y+u(fr)+1.35,H.position.z-fr[1]),Ui.coordinateSystem=t.coordinateSystem,Ui.updateCoordinateSystem(),Ui.updateMatrixWorld(!0),Se={room:ui,target:Xr,cubeCamera:Ui,face:0,floor:Z},t.initRenderTarget(Xr),!0}let{room:vt,target:dt,cubeCamera:Bt}=Se;if(Se.face>5)return pe[vt]=tl(t,me(vt)).fromCubemap(dt.texture,pe[vt]||null),ie[vt]=pe[vt].texture,L.add(vt),dt.dispose(),Se=null,O(),!0;let si=H.visible,Ai=Ti.uFloorStrength.value,yi=Ce.map(ui=>ui.envMapIntensity),Ci=t.getRenderTarget();return H.visible=!0,Ti.uFloorStrength.value=0,Ce.forEach(ui=>ui.envMapIntensity=.4),t.setRenderTarget(dt,Se.face),t.render(ke,Bt.children[Se.face++]),t.setRenderTarget(Ci),Ce.forEach((ui,fr)=>ui.envMapIntensity=yi[fr]),H.visible=si,Ti.uFloorStrength.value=Ai,!0},stale:_e,dispose(){Se?.target.dispose()},get pending(){return ee.size+(Se?1:0)},get living(){return ee.has("living")||Se?.room==="living"}}}let K=a?null:I(),he=!1;async function ve(ee,_e,Se){if(he||L.has(ee))return;let je=await(Se??m(ee));if(je)try{if(await _e(),he)return;pe[ee]=tl(t,128).fromCubemap(je),ie[ee]=pe[ee].texture,L.add(ee),O()}finally{je.dispose()}}let{upload:C,pace:R,uploadGently:X}=Pn(t,a),te=async ee=>{let _e=R(ee),Se=new Set,je=[...Object.values(f),...Object.values(y).flatMap(ke=>[ke.map,ke.normalMap])];for(let ke of je)ke&&!Se.has(ke.source)&&(Se.add(ke.source),await C(ke,_e));if(W){let ke=R(ee,5e5);await W.warm(vt=>C(vt,vt.userData.slices?_e:ke),ee)}},ce=async ee=>{await ee(),await te(ee),a&&await ve("living",ee,v)},ge=!1;async function Me(ee,_e,Se){await Se(ee),await _e(),await h([ee],()=>he)}W&&n.zones&&(W.stream=km({details:n,folder:i,isPhone:a,options:o,files:s,interior:W,stage:Me,upload:(ee,_e)=>C(ee,()=>_e())}));let Y=async(ee,_e)=>{if(!(ge||!ye)){ge=!0;try{await W.stream.sharpen(ee,_e)}finally{ge=!1}}},Ee=()=>{W.stream.soften()},De=a?null:new Ct(4,4,{...cr(t),generateMipmaps:!0,minFilter:$t}),He=new Er,xe=[];w.children.forEach(ee=>{/oak-floor|rug|:deck/.test(ee.userData.part)&&xe.push(ee)}),W&&xe.push(...W.floorMeshes);function Fe(ee,_e){De&&(De.setSize(ee>>1,_e>>1),t.initRenderTarget(De),W?.resizeTableReflection(ee,_e))}function We(ee,_e,Se,je,ke){if(!De)return;let vt=H.position.y+et;if(_e.updateMatrixWorld(),_e.matrixWorld.elements[13]<vt+.05){Ti.uFloorStrength.value=0;return}De.setSize(je>>1,ke>>1),He.aim(_e,vt,Ti.uFloorMatrix.value),Ti.uFloorStrength.value=0,Ti.uFloorMap.value=null,xe.forEach(Bt=>Bt.visible=!1),Se.visible=!1;let dt=t.getRenderTarget();t.setRenderTarget(De),t.clear(),t.render(ee,He.camera),t.setRenderTarget(dt),xe.forEach(Bt=>Bt.visible=!0),Se.visible=!0,Ti.uFloorMap.value=De.texture,Ti.uFloorStrength.value=1}let et=0,pt=null,J=null,ye=!1,Pe=!1,Ve=n.levels?(ee,_e)=>pt??=(async()=>{let Se=wn(ee,o.signal);if(W?.stream&&await W.stream.loadLevel(1,Se,_e),!Pe){let[je]=await Promise.all([s.loadPackedGeometry(i+"upper-level/",n.upperGeometryBytes,o),...n.groups.filter(dt=>n.levelOf[dt]===2).map(async dt=>{f[dt]??=await g(dt,"-half",o)})]),ke=new Ht;J=ke,ke.scale.setScalar(1/d),ke.visible=!1,await U(je,n.parts.filter(dt=>dt.level===2),ke,W?.mirrors),H.add(ke),we();for(let dt of Object.values(M).flat())Ce.includes(dt)||Ce.push(dt);await Se(),Object.keys(n.reflectionRooms).filter(dt=>n.reflectionRooms[dt][7]===2).forEach(dt=>{oe.includes(dt)||(oe.push(dt),Re(dt))}),O(),await Se();for(let dt of n.groups.filter(Bt=>n.levelOf[Bt]===2))await X(f[dt],Se);await Me(ke,Se,_e),ke.updateMatrixWorld(!0),ke.children.forEach(dt=>{/oak-floor|rug|:deck/.test(dt.userData.part)&&xe.push(dt)}),ke.visible=!0,J=null,Pe=!0}if(W?.stream&&await W.stream.loadLevel(2,Se,_e),V.visible=!1,ye=!0,K?.stale(),a)for(let je of oe){if(he)return;try{await ve(je,Se)}catch{}}})().catch(Se=>{throw J&&(J.removeFromParent(),J.traverse(je=>je.geometry?.dispose()),J=null),pt=null,Se}):null,Xe=async()=>{he=!0,H.removeFromParent(),await Promise.allSettled([W?.stream?.dispose(),pt]),W&&W.dispose(),K?.dispose(),H.traverse(ee=>ee.geometry&&ee.geometry.dispose()),fi(t,B),fi(t,G),j&&fi(t,j.material),fi(t,k),Object.values(y).forEach(ee=>{ee.map&&ee.map.dispose(),ee.normalMap&&ee.normalMap.dispose(),fi(t,ee)}),Object.values(f).forEach(ee=>ee.dispose()),Object.values(pe).forEach(ee=>ee.dispose()),De&&De.dispose()};W&&await new Promise(ee=>setTimeout(ee));let Le=Bm({renderer:t,layoutId:r,root:w,holder:H,materials:y,isPhone:a});if(W&&Le){W.setFireFlicker(Le.fires[0].flicker);for(let ee of Le.fires)ee.place.zone&&Object.defineProperty(ee,"enabled",{get:()=>!!W.stream?.readyGroups.has(ee.place.zone)})}let Be=W?(ee,_e,Se,je,ke)=>{Ti.uFloorMap.value=null,W.setFloorReflection(Ti),W.setRawColor(1),We(ee,_e,Se,je,ke),W.setRawColor(0),W.setFloorReflection(Ti),W.renderTableReflection(ee,_e,H,je,ke)}:We;return{mirrors:W?.mirrors,stream:W?.stream,async prepareEntrance(ee,_e,Se){W.stream.setFocus(ee),await W.stream.loadEntrance(ee,_e,Se)},get isComplete(){return ye&&!W.stream.isBusy},isHiddenInFlight:(ee,_e)=>mw.test(ee)&&!ee.startsWith(`interior:${_e}:`),cacheLimit:2,fire:Le,root:H,doorBacks:j,loadUpperLevel:Ve,get upperLevelReady(){return ye},set reflectionHeight(ee){et=ee},layoutId:r,details:n,finish:fe,tick:ae,reflections:K,warm:ce,sharpen:Y,soften:Ee,reflect:Be,resizeReflections:Fe,place:re,dispose:Xe,get full(){return W.full+W.stream.sharpCount},get finishIndex(){return $},get floor(){return Z}}}var al=(t,e)=>{let[i,r,a,n]=hr(t);return[i+a*e,11-r-n*e]};function Eo(t){if(t.facesCity)return hi[t.layoutId].span;let e=[...t.glass,t.portal].flatMap(([a,n,o,s])=>[[a,n],[o,s]]),i=Math.max(...e.map(a=>a[1]));if(t.entry.position[0]>0)return[Math.min(...e.map(n=>n[0]))+10,20+1.5*Math.PI+i-3];let r=Math.max(...e.map(a=>a[0]));return[3-i-1.5*Math.PI,r+10]}function _u(t,e){let[i,r]=Eo(t),a=[],n=[];for(let o=0;o<=150;o++){let s=i+(r-i)*o/150;a.push(al(s,Dt(s,e)-.13)),n.unshift(al(s,0))}return a.concat(n)}function Vm(t,e){let i=_u(t,e),r=0,a=i.at(-1);for(let[n,o]of i)r+=a[0]*o-a[1]*n,a=[n,o];return Math.round(Math.abs(r)/2)}function Wm(t,e,i){let r=new Rn;i.group.position.z=-11,r.add(i.group),i.holder=i.group;let a=new tt({transparent:!0,depthWrite:!1,side:ft,uniforms:{uSmoke:{value:+!!e.hasSmokedPartition}},vertexShader:`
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
    `}),n=e.facesCity?new wi({color:8942951}):new br({color:2762016,roughness:.52}),o=il(e.glass,a),s=o.geometry.attributes.position,l=new Float32Array(s.count);for(let u of e.facesCity?e.ribbedGlass:[])l.fill(1,4*u,4*u+4);o.geometry.setAttribute("aRib",new mt(l,1)),r.add(o);let c=(u,p,f,g,m)=>{let[v,x]=u,[S,_]=p,b=new $e(new Ei(Math.hypot(S-v,_-x)+.025,g,m),n);return b.position.set((v+S)/2,f,-(x+_)/2),b.rotation.y=Math.atan2(_-x,S-v),r.add(b),b};for(let[u,p,f,g,,m]of[...e.glass,e.portal])if(!(m<(e.facesCity?3.1:3))){if(e.facesCity){c([u,p],[f,g],3.195,.23,.21),c([u,p],[f,g],-.027,.088,.21);continue}c([u,p],[f,g],3.19,.18,.16),c([u,p],[f,g],-.018,.046,.16)}let h=Dm(t,r,Eo(e),al,e);function d(u){r.position.set(0,Tt(u),11),h.place(u),r.refreshPlacement()}return{holder:r,place:d,dispose(){fi(t,a),fi(t,n),h.dispose()}}}async function Xm({renderer:t,layoutId:e,isPhone:i,details:r,interiorPromise:a}){let{upload:n}=Pn(t,i),o=await a,s=Wm(t,r,o),l,c=rl(r);c&&s.holder.add(c);let h=!1,d=p=>o.warm(f=>n(f,p),p),u=async(p,f,g)=>{if(!(i||h)){h=!0;try{await o.sharpen(m=>n(m,p),p,f,g)}finally{h=!1}}};return{layoutId:e,details:r,root:s.holder,doorBacks:c,warm:d,sharpen:u,soften:o.soften,tick:o.tick,place(p){p!==l&&(l=p,s.place(p))},get floor(){return l},sharedMaps:o.sharedMaps,get full(){return o.full},prepareEntrance:async()=>{},mirrors:o.mirrors,resizeReflections(){},isComplete:!0,upperLevelReady:!1,isHiddenInFlight:()=>!1,finishIndex:0,finish(){},reflect(){},dispose(){s.holder.removeFromParent(),s.holder.traverse(p=>p.geometry?.dispose()),c&&fi(t,c.material),s.dispose(),o.dispose()}}}var gw=(t,e,[i,r,a,n])=>{let[o,s]=[0,1];for(let[l,c,h,d]of[[t[0],e[0],i,r],[t[1],e[1],a,n]]){if(Math.abs(c-l)<1e-9){if(l<=h||l>=d)return!1;continue}let u=(h-l)/(c-l),p=(d-l)/(c-l);o=Math.max(o,Math.min(u,p)),s=Math.min(s,Math.max(u,p))}return o<s},nl=(t,e,i)=>Math.sign((e[0]-t[0])*(i[1]-t[1])-(e[1]-t[1])*(i[0]-t[0])),vw=(t,e,[i,r,a,n])=>{let[o,s]=[[i,r],[a,n]];return nl(o,s,t)*nl(o,s,e)<0&&nl(t,e,o)*nl(t,e,s)<0},ol=(t,e)=>{let i=(r,a,n)=>r<n+.5&&a>n+.5;return(r,a,n)=>t.some(o=>i(o[5]??0,o[6]??3,n)&&gw(r,a,o))||e.some(o=>i(o[4],o[5],n)&&vw(r,a,o))};var xw=(t,e,[i,r,a,n])=>{let[o,s]=[a-i,n-r],l=((t-i)*o+(e-r)*s)/(o*o+s*s||1),c=Math.max(0,Math.min(1,l));return Math.hypot(t-i-c*o,e-r-c*s)},sl=(t,e)=>(i,r,a)=>t.some(([n,o,s,l,,c=0,h=3])=>Math.abs(Math.max(n-i,i-o,s-r,r-l,c-a,a-h))<.015)||e.some(n=>a>n[4]-.08&&a<n[5]+.08&&xw(i,r,n)<.08);var ll=t=>Math.max(1.1,t+.15),cl=t=>t*1.6+1.5;function hl(t,e,i,r,a,n,o,s,l,c){i=Math.max(0,Math.min(a-1,i)),r=Math.max(0,Math.min(n-1,r));let h=1/0,d=1/0,u;for(let p=0;p<Math.max(a,n);p++){let f=i-p,g=i+p;for(let m=Math.max(0,r-p);m<=Math.min(n-1,r+p);m++){let v=Math.abs(m-r)===p?1:2*p;for(let x=f;x<=g;x+=v){if(x<0||x>=a)continue;let S=m*a+x;if(!l(S))continue;let _=s(S),b=(_[0]-t)**2+(_[1]-e)**2;b>h||(c?.(_)&&(b+=1e6),(b<h||b===h&&S<d)&&(h=b,d=S,u=_))}}if(h<(p*o)**2)break}return u}var Su=class{costs=[];values=[];get size(){return this.costs.length}put(e,i){let{costs:r,values:a}=this,n=r.length;for(;n;){let o=n-1>>1;if(r[o]<=e)break;r[n]=r[o],a[n]=a[o],n=o}r[n]=e,a[n]=i}take(){let{costs:e,values:i}=this,[r]=i,a=e.pop(),n=i.pop(),o=e.length;if(o){let s=0;for(;;){let l=2*s+1;if(l>=o||(l+1<o&&e[l+1]<e[l]&&l++,e[l]>=a))break;e[s]=e[l],i[s]=i[l],s=l}e[s]=a,i[s]=n}return r}},yw=1.6,jm=.07,_w=5,Sw=.5;function ul(t){let e=new Float32Array(t.size),i=new Int32Array(t.size),r=new Uint8Array(t.size),a=(h,d)=>{let u=Math.hypot(d[0]-h[0],d[1]-h[1])||1,p=-(d[1]-h[1])/u*jm,f=(d[0]-h[0])/u*jm,g=(m,v)=>[m[0]+v*p,m[1]+v*f,m[2]];return[0,1,-1].every(m=>t.clearStep(g(h,m),g(d,m),h[2]))},n=(h,d,u)=>{let p=d+1,f=h.length;for(let g=2;p===d+g/2&&d+g<h.length;g*=2)u(h[d],h[d+g])?p=d+g:f=d+g;if(f===h.length&&u(h[d],h.at(-1)))return h.length-1;for(;f-p>1;){let g=p+f>>1;u(h[d],h[g])?p=g:f=g}return p},o=h=>{let d=[h[0]],u=(p,f)=>p[2]===f[2]&&t.clearStep(p,f,p[2]);for(let p=0;p<h.length-1;){let f=n(h,p,(g,m)=>g[2]===m[2]&&a(g,m));f===p+1&&(f=n(h,p,u)),d.push(h[f]),p=f}return d},s=(h,d,u)=>{r.fill(0);let p=new Su;for(r[h]=1,e[h]=0,p.put(d(h),h);p.size;){let f=p.take();if(u(f))return f;r[f]!==2&&(r[f]=2,t.neighbors(f,(g,m)=>{let v=e[f]+m*(t.isCrowded(g)?yw:1);r[g]&&v>=e[g]-1e-5||(r[g]||=1,e[g]=v,i[g]=f,p.put(v+d(g),g))}))}return-1};return{findPath:(h,d,u,p,f)=>{if(u===p)return[h,d];if(s(u,f,m=>m===p)<0)return null;let g=[d];for(let m=i[p];m>=0&&m!==u;m=i[m])g.push(t.pointOf(m));return g.push(h),o(g.reverse())},findPlace:(h,d,{isSuitable:u,isSeen:p,limit:f,remoteness:g})=>{if(u(h))return h;let m=[],v=w=>m.every(([E,y])=>Math.hypot(E-w[0],y-w[1])>Sw),x=w=>(m.push(w),p(w)),S=d,_=g(h),b;if(s(d,()=>0,w=>{if(e[w]>f)return!0;let E=t.pointOf(w);if(u(E))return _>0&&(S=w),_=0,v(E)&&x(E)&&(b=E),!!b||m.length===_w;if(_===0)return!1;let y=g(E);return y<_&&(S=w,_=y),!1}),b)return b;m.length=0;for(let w=S;w>=0&&w!==d;w=i[w]){let E=t.pointOf(w);if(v(E)&&x(E))return E}return S===d?h:t.pointOf(S)}}}function dl(t,e,i){return(r,a,n)=>{let[o,s]=t(r[0],r[1]),[l,c]=t(a[0],a[1]),h=a[2]??n,d=l-o,u=c-s;if(!Number.isFinite(d)||!Number.isFinite(u))return!1;let p=Math.sign(d),f=Math.sign(u),g=Math.floor(o),m=Math.floor(s);if(!e(g,m,n))return!1;for(;g!==Math.floor(l)||m!==Math.floor(c);){let v=g===Math.floor(l)?1/0:(g+(p>0?1:0)-o)/d,x=m===Math.floor(c)?1/0:(m+(f>0?1:0)-s)/u;if(Math.abs(v-x)<1e-9&&(!e(g+p,m,n)||!e(g,m+f,n))||(v<=x&&(g+=p),x<=v&&(m+=f),i&&n!==h&&(n=i(g,m,n)),!e(g,m,n)))return!1}return n===h}}var qm=([t,e,i,r],a,n)=>a>=t&&a<=e&&n>=i&&n<=r,Mu=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1]),ha=new Map;function Ym(t,e){let i=t.entry.position.join()+":"+e;if(!ha.has(i)){let r=Km(t,e),a=r.next();for(;!a.done;)a=r.next();Zm(i,a.value)}return ha.get(i)}function Zm(t,e){ha.size>3&&ha.delete(ha.keys().next().value),ha.set(t,e)}var pl=new Map;function $m(t,e,i){let r=t.entry.position.join()+":"+e;if(ha.has(r))return Promise.resolve();if(!pl.has(r)){let a=Mw(r,t,e,i);pl.set(r,a.finally(()=>pl.delete(r)))}return pl.get(r)}async function Mw(t,e,i,r){let a=Km(e,i),n=performance.now(),o=a.next();for(;!o.done;)performance.now()-n>4&&(await r(),n=performance.now()),o=a.next();ha.has(t)||Zm(t,o.value)}function*Km(t,e){let{step:i,width:r,left:a,top:n,runs:o}=t.grid,s=Math.ceil((n+7)/i),l=r+280,c=new Uint8Array(s*l),h=(j,q)=>Math.floor((n-q)/i)*l+Math.floor((j-a)/i)+140,d=j=>[a+(j%l-139.5)*i,n-(Math.floor(j/l)+.5)*i];for(let j=0;j<o.length;j+=2)for(let q=o[j];q<o[j+1];q++)c[Math.floor(q/r)*l+q%r+140]=1;let[u,p]=Eo(t),f=la(e).map(j=>!t.facesCity&&j>Qe/2?j-Qe:j).filter(j=>j>=u-1&&j<=p+1).map(j=>{let[q,se,oe]=Tr(j,e,.36),Z=.86*Math.abs(Math.cos(oe))+.21*Math.abs(Math.sin(oe)),re=.86*Math.abs(Math.sin(oe))+.21*Math.abs(Math.cos(oe));return[q-Z,q+Z,11-se-re,11-se+re]}),g=t.facesCity?t.obstacles.filter(j=>j[2]>22):[],[m,v,x,S]=t.portal,_=[Math.min(m,x)+.14,Math.max(m,x)-.14,Math.min(v,S)-.43,Math.max(v,S)+.43];for(let j=0;j<s;j++){j%16===0&&(yield);for(let q=0;q<l;q++){let se=j*l+q,oe=a+(q-139.5)*i,Z=n-(j+.5)*i;if(qm(_,oe,Z)){c[se]=1;continue}let re=t.facesCity?22-Z:Z;if(Math.abs(oe)<10&&re>0||Math.abs(oe)<13&&re>3)continue;let ue=Math.abs(oe)<=10?-re:re>=3?Math.abs(oe)-13:Math.hypot(Math.abs(oe)-10,3-re)-3;if(ue<.24||ue>7)continue;let we=oe>10,Ie=we?20+(Z>=3?Z-3+1.5*Math.PI:3*Math.atan2(oe-10,3-Z)):oe>=-10?oe+10:Z>=3?3-Z-1.5*Math.PI:3*Math.atan2(oe+10,3-Z),$=()=>we?Qe/2-(re>=3?1.5*Math.PI+re-3:3*Math.atan2(oe-10,3-re)):Qe/2+20-(oe>=-10?oe+10:re>=3?3-re-1.5*Math.PI:3*Math.atan2(oe+10,3-re)),fe=t.facesCity?$():Ie;fe<u+.25||fe>p-.25||ue>Dt(fe,e)-.4||[...f,...g].some(([ae,ie,pe,me])=>oe>ae-.2&&oe<ie+.2&&Z>pe-.2&&Z<me+.2)||(c[se]=2)}}let b=new Int32Array(c.length),w=h(...t.entry.position);b[0]=w,c[w]|=4;for(let j=0,q=1;j<q;j++){j%2e4===0&&(yield);let se=b[j];for(let oe of[se-1,se+1,se-l,se+l])!c[oe]||c[oe]&4||(c[oe]|=4,b[q++]=oe)}for(let j=0;j<c.length;j++)c[j]=c[j]&4?c[j]&3:0;let E=(j,q)=>j>=-20&&j<20&&q<=n&&q>=-7&&!!c[h(j,q)],y=(j,q,se)=>{if(E(j,q))return[j,q];let oe=Math.floor((j-a)/i)+140,Z=Math.floor((n-q)/i);return hl(j,q,oe,Z,l,s,i,d,re=>c[re],se)},M=(j,q)=>{let se=Math.ceil(Mu(j,q)/.005);for(let oe=1;oe<=se;oe++)if(!E(j[0]+(q[0]-j[0])*oe/se,j[1]+(q[1]-j[1])*oe/se))return!1;return!0},A=dl((j,q)=>[(j-a)/i,(n-q)/i],(j,q)=>c[q*l+j+140]),T,P=()=>{let j=Math.max(1,Math.round(.12/i)),q=new Uint8Array(c.length);for(let se=j*l;se<c.length-j*l;se++)q[se]=c[se]&&!(c[se-j]&&c[se+j]&&c[se-j*l]&&c[se+j*l]);return q},z=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]],{findPath:N,findPlace:U}=ul({size:c.length,clearStep:A,pointOf:d,isCrowded:j=>T[j],neighbors(j,q){for(let[se,oe]of z){let Z=j+se+oe*l;!c[Z]||se&&oe&&!(c[j+se]&&c[j+oe*l])||q(Z,se&&oe?Math.SQRT2:1)}}}),H=(j,q)=>{let se=y(...q);T??=P();let oe=h(...se),Z=oe%l,re=Math.floor(oe/l),ue=we=>Math.hypot(we%l-Z,Math.floor(we/l)-re);return N(j,se,h(...j),oe,ue)},B=ol(t.walls,t.glass),W=(j,q,se)=>Math.abs(se)>.12?null:y(j,q,oe=>B([j,q],oe,0))??null,G=sl(t.walls,[...t.glass,t.portal]),k=(j,q,se,oe,Z)=>{if(G(q,se,oe))return null;let re=$=>B([q,se],$,0),ue=y(q,se,re),we=ll(Mu(ue,[q,se]));T??=P();let Ie=$=>Mu($,[q,se]);return U(j,h(...y(...j)),{isSuitable:$=>Ie($)<=we&&!re($),isSeen:Z,limit:cl(Ie(j))/i,remoteness:$=>Math.max(1.1,Ie($))})};function V(j,q){if(c[h(j,q)]===2||q<0||t.facesCity&&q>22)return"terrace";for(let[se,oe]of Object.entries(t.rooms))if(oe.bounds.some(Z=>qm(Z,j,q)))return se;return"living"}return{findPath:H,roomAt:V,nearestFree:y,standAt:W,placeNear:k,isFree:E,isClear:M,clearStep:A,isVisible:M,planters:f,closedRooms:[],outline:_u(t,e)}}var Jm=1.5*Math.PI,jt=.2,mi=.2,gi=2,bw=.6,Qm=.15,eg=.35;function wu(t,e){if(Math.abs(t)<=10&&e<3)return[(t+10+Qe)%Qe,-e];if(e>=3)return t<0?[Qe-Jm-(e-3),-t-13]:[20+Jm+(e-3),t-13];let i=Math.abs(t)-10,r=Math.atan2(i,3-e);return[t>0?20+3*r:Qe-3*r,Math.hypot(i,3-e)-3]}var ww=(t,e,i,r,a,n)=>{let o=a-i,s=n-r,l=Math.max(0,Math.min(1,((t-i)*o+(e-r)*s)/(o*o+s*s||1)));return Math.hypot(t-i-l*o,e-r-l*s)},ml=new WeakMap,tg=new WeakMap,ig=t=>{let e=tg.get(t);e||tg.set(t,e=Ew(t));let i=e.next();return i.done&&ml.set(t,i.value),i.done};function rg(t){for(;!ml.has(t);)ig(t);let e=ml.get(t);return e.currentZone=0,e}async function Eu(t,e){let i=performance.now();for(;!ml.has(t)&&!ig(t);)performance.now()-i>3&&(await e(),i=performance.now())}function*Ew(t){let e=t.levels,i=t.stair,r=Math.floor(Math.min(...e.map(L=>L.x[0]))/jt)*jt,a=Math.floor(Math.min(...e.map(L=>L.y[0]))/jt)*jt,n=Math.ceil((Math.max(...e.map(L=>L.x[1]))-r)/jt),o=Math.ceil((Math.max(...e.map(L=>L.y[1]))-a)/jt),s=n*o,l=new Uint8Array(s*3).fill(1),c=(L,O)=>[Math.floor((L-r)/jt+1e-6),Math.floor((O-a)/jt+1e-6)],h=(L,O)=>[r+(L+.5)*jt,a+(O+.5)*jt],d=i.x,u=[Math.round((i.y[0]-a)/jt)*jt+a,Math.ceil((i.y[1]-a)/jt-1e-6)*jt+a],p=(d[0]+d[1])/2,f=(d[1]-d[0])/2-.22,g=L=>O=>(O[4]||1)===L,m=(L,O)=>L>d[0]&&L<d[1]&&O>u[0]&&O<u[1],v=[],x=t.lockedDoorways??[],S=e.flatMap((L,O)=>An(L).map(({start:I,end:K,y:he})=>[Math.min(I,K),Math.max(I,K),he-wo,he+wo,O+1,L.height,L.height+Ks])),_=t.walls.concat(x,S),b=t.walkGrid?.columns===n&&t.walkGrid.rows===o&&JSON.stringify(t.walkGrid.doors??[])===JSON.stringify(x)?atob(t.walkGrid.cells):null;if(b)for(let L=0;L<s*3;L++)l[L]=b.charCodeAt(L>>3)>>(L&7)&1;for(let[L,O]of e.entries()){let I=L+1,K=_.filter(g(I)),he=t.obstacles.filter(g(I)),ve=(t.windowObstacles||[]).filter(g(I)),C=t.glass.filter(ge=>ge[6]===I&&ge[4]<=O.height+1),R=Js(O).map(ge=>Tr(ge,O.floor,.36)).map(([ge,Me,Y])=>[ge,11-Me,Y]);v.push(R);let X=O.void,te=O.cutout,ce=b?Math.max(0,c(0,O.innerDepth-2)[1]):0;for(let ge=ce;ge<o;ge++){yield;for(let Me=0;Me<n;Me++){let[Y,Ee]=h(Me,ge);if(b&&Math.abs(Y)<=13)continue;let[De,He]=wu(Y,Ee),xe;if(He>0){let Fe=Dt(De,O.floor);if(xe=He>Fe-.55||Fa(O,Y,Ee),te){let We=De>Qe/2?De-Qe:De;xe=xe||We>te[0]-mi&&We<te[1]+mi}for(let[We,et,pt]of R)if(!xe){let J=(Y-We)*Math.cos(pt)+(Ee-et)*Math.sin(pt),ye=(Ee-et)*Math.cos(pt)-(Y-We)*Math.sin(pt);xe=Math.abs(J)<.95&&Math.abs(ye)<.4}}else xe=Ee>O.innerDepth-.1,X&&(xe=xe||Y>X[0]-mi*.9&&Y<X[1]+(Ee>X[3]-.01?0:mi)&&Ee<X[3]+mi*.9);if(!xe){for(let Fe of K)if(Y>Fe[0]-mi&&Y<Fe[1]+mi&&Ee>Fe[2]-mi&&Ee<Fe[3]+mi){xe=!0;break}}if(!xe)for(let Fe of ve)Y>Fe[0]-mi&&Y<Fe[1]+mi&&Ee>Fe[2]-mi&&Ee<Fe[3]+mi&&(xe=!0);if(!xe){for(let Fe of he)if(Y>Fe[0]-.095&&Y<Fe[1]+.095&&Ee>Fe[2]-.095&&Ee<Fe[3]+.095){xe=!0;break}}if(!xe){for(let Fe of C)if(ww(Y,Ee,Fe[0],Fe[1],Fe[2],Fe[3])<mi){xe=!0;break}}!xe&&L===0&&(xe=Y>d[0]-mi*.6&&Y<d[1]+mi&&Ee>u[0]&&Ee<i.clearanceEnd),l[L*s+ge*n+Me]=xe?1:0}}}if(!b)for(let L=0;L<o;L++)for(let O=0;O<n;O++){let[I,K]=h(O,L);K>u[0]&&K<u[1]&&Math.abs(I-p)<f&&(l[gi*s+L*n+O]=0)}let w=(L,O,I,K)=>{let he=h(O,I)[1];return L===0&&K===1&&Math.abs(he+jt/2-u[0])<.01||L===1&&K===-1&&Math.abs(he-jt/2-u[1])<.01?gi:L===gi&&K===-1&&Math.abs(he-jt/2-u[0])<.01?0:L===gi&&K===1&&Math.abs(he+jt/2-u[1])<.01?1:-1},E=(L,O)=>{let I=L/s|0,K=L%s,he=K%n,ve=K/n|0,C=I*s;for(let R=-1;R<2;R++)for(let X=-1;X<2;X++){if(!X&&!R)continue;let te=he+X,ce=ve+R;if(te<0||ce<0||te>=n||ce>=o||X&&R&&(l[C+ve*n+te]||l[C+ce*n+he]))continue;let ge=C+ce*n+te,Me=X?-1:w(I,he,ve,R);Me>=0&&(ge=Me*s+ce*n+te),l[ge]||O(ge,Math.hypot(X,R))}},y=L=>{let[O,I]=c(L[0],L[1]);return O<0||I<0||O>=n||I>=o?-1:L[2]*s+I*n+O},M=(L,O,I)=>I===gi?O<=u[0]?0:O>=u[1]?1:gi:m(L,O)&&(I!==0||O<i.clearanceEnd)?gi:I,A=(L,O,I)=>{let K=y([L,O,I]);return K>=0&&!l[K]};if(!b){let L=y([...t.rooms.living.position,0]),O=new Uint8Array(s*3),I=[L];for(O[L]=1;I.length;)E(I.pop(),K=>{O[K]||(O[K]=1,I.push(K))});for(let K=0;K<s*3;K++)O[K]||(l[K]=1)}let T=L=>{let O=K=>Math.max(0,Math.min(1.8,K*.6206896551724138)),I=0;for(let K=-4;K<=4;K++)I+=O(L+K*.085-.86)+O(L+K*.085-4.57);return I/9},P=(L,O,I)=>I===gi?T(O):U(L,O,I)+N(L,O,I);function z(L,O,I){return L>d[0]-.1&&L<d[1]+.1&&O>.42&&O<7.98&&(I!==0||O<i.clearanceEnd)?T(O):P(L,O,I)}function N(L,O,I){if(I===1&&L>5.33&&L<7.6&&O>8.85){let K=Math.max(0,Math.min(1,(O-8.91)/.77))*Math.max(0,Math.min(1,(7.58-L)/.49));return .32*K*K*(3-2*K)}return 0}function U(L,O,I){let K=e[I].height;if(I===1?O<u[1]-.85:O>u[0]+.85)return K;let he=Math.max(0,Math.min(1,(.96-Math.abs(L-p))/.65));return K+(T(O)-K)*he*he*(3-2*he)}let H=(L,O,I)=>{let K=Math.hypot(O[0]-L[0],O[1]-L[1]),he=Math.max(1,Math.ceil(K/.025)),ve=-(O[1]-L[1])/(K||1)*.03,C=(O[0]-L[0])/(K||1)*.03;for(let R=0;R<=he;R++){let X=L[0]+(O[0]-L[0])*R/he,te=L[1]+(O[1]-L[1])*R/he;if(!A(X,te,I)||R>0&&R<he&&(!A(X+ve,te+C,I)||!A(X-ve,te-C,I)))return!1}return!0},B=(L,O,I=Ae.currentZone,K)=>{if(A(L,O,I))return[L,O,I];let[he,ve]=c(L,O),C=hl(L,O,he,ve,n,o,jt,R=>h(R%n,Math.floor(R/n)),R=>!l[I*s+R],K);return C?[...C,I]:null},W=new Map;for(let[L,O,I,K,he]of x){let ve=(L+O)/2,C=(I+K)/2;for(let[R,X]of Object.entries(t.rooms)){if(X.level!==he||A(...X.position,he-1))continue;X.bounds?.some(([ce,ge,Me,Y])=>Math.max(ce-ve,ve-ge,Me-C,C-Y)<mi)&&W.set(R,B(ve,C,he-1))}}function G(L,O,I){for(let[K,he]of W){let ve=t.rooms[K];if(ve.level===I+1&&ve.bounds.some(([C,R,X,te])=>L>=C&&L<=R&&O>=X&&O<=te))return he}return null}let k=L=>l[L-1]||l[L+1]||l[L-n]||l[L+n],V=dl((L,O)=>[(L-r)/jt+1e-6,(O-a)/jt+1e-6],(L,O,I)=>l[I*s+O*n+L]===0,(L,O,I)=>M(...h(L,O),I)),{findPath:j,findPlace:q}=ul({size:s*3,neighbors:E,isCrowded:k,clearStep:V,pointOf:L=>{let O=L%s;return[...h(O%n,O/n|0),L/s|0]}});function se(L,O){let I=L[2]??(L.level?L.level-1:Ae.currentZone),K=O[2]??(O.level?O.level-1:Ae.currentZone);if(e[K]&&Fa(e[K],O[0],O[1])||G(L[0],L[1],I)||G(O[0],O[1],K)||(L=B(L[0],L[1],I),O=B(O[0],O[1],K),!L||!O))return null;let he=y(L),ve=y(O),[C,R]=c(O[0],O[1]),X=ve/s|0,[te,ce]=c(p,u[0]),ge=c(p,u[1])[1];return j(L,O,he,ve,Y=>{let Ee=Y/s|0,De=Y%s,He=De%n,xe=De/n|0,Fe=(We,et)=>Math.hypot(He-We,xe-et);return Ee===X||Ee===gi||X===gi?Ee===X?Fe(C,R):0:Math.max(0,Fe(te,Ee===0?ce:ge)-6)+(ge-ce)})}let oe=ol(_,t.glass),Z=(L,O,I)=>{if(!(L>d[0]-Qm&&L<d[1]+Qm&&O>u[0]&&O<u[1]&&Math.abs(I-T(O))<bw))return null;let he=Math.max(u[0]+eg,Math.min(u[1]-eg,O)),ve=B(L,he,gi);return ve&&[...ve,P(...ve)]},re=(L,O,I)=>{let K=[0,1,gi].find(ve=>(ve!==gi||L>d[0]&&L<d[1]&&O>u[0]&&O<u[1])&&(ve===gi?Math.abs(I-P(L,O,ve))<.35:[P(L,O,ve),e[ve].height].some(C=>Math.abs(I-C)<.12)));if(K===void 0||e[K]&&Fa(e[K],L,O)||G(L,O,K))return null;let he=B(L,O,K,ve=>K!==gi&&oe([L,O],ve,e[K].height));return he&&[...he,P(...he)]},ue=sl(_,t.glass),we=([L,O,I])=>I===0&&m(L,O),Ie=(L,O,I,K,he)=>{if(ue(O,I,K))return null;let ve=K>e[1].height-.12?1:0;if(Fa(e[ve],O,I))return null;let C=Me=>oe([O,I],Me,e[ve].height),R=B(O,I,ve,C),X=ll(Math.hypot(R[0]-O,R[1]-I)),te=Me=>Math.hypot(Me[0]-O,Me[1]-I),ce=Me=>{if(we(Me))return 1/0;let Y=P(...Me),Ee=.9*(Y+1.55-K);return Math.max(1.1,Ee,te(Me))+Math.abs(Y-e[ve].height)},ge=q(L,y(B(...L)),{isSuitable:Me=>Me[2]===ve&&te(Me)<=X&&!C(Me)&&!we(Me),isSeen:Me=>!we(Me)&&he([...Me,P(...Me)]),limit:cl(te(L))/jt,remoteness:ce});return[...ge,P(...ge)]},$=(L,O,I)=>{let K=0,he=1e9;for(let ve=0;ve<3;ve++){let C=L[ve],R=O[ve],X=ve===2?I[5]??0:I[2*ve],te=ve===2?I[6]??9:I[2*ve+1];if(R!==void 0)if(Math.abs(R)<1e-7){if(C<X||C>te)return 1e9}else{let ce=(X-C)/R,ge=(te-C)/R;if(ce>ge&&([ce,ge]=[ge,ce]),K=Math.max(K,ce),he=Math.min(he,ge),K>he)return 1e9}}return K},fe=(L,O,I)=>{let K=e[I];if(L<K.x[0]||L>K.x[1]||O<K.y[0]||O>K.y[1])return!1;let[he,ve]=wu(L,O);if(ve>0){if(O>=K.innerDepth||ve>Dt(he,K.floor)-.2)return!1;let C=he>Qe/2?he-Qe:he;return!(K.cutout&&C>K.cutout[0]&&C<K.cutout[1])}return O<K.innerDepth&&!(K.void&&L>K.void[0]&&L<K.void[1]&&O<K.void[3])},ae=Object.entries(t.rooms).filter(([L,O])=>O.bounds&&!W.has(L));function ie(L,O,I){if(I===gi)return O<(u[0]+u[1])/2?"living":"gallery";if(wu(L,O)[1]>.02)return I===0?"terrace":L<0?"master-terrace":"fire-terrace";let K=null,he=1e9;for(let[ve,C]of ae)if(C.level===I+1)for(let R of C.bounds){let X=Math.hypot(Math.max(R[0]-L,0,L-R[1]),Math.max(R[2]-O,0,O-R[3]));X<he-1e-6&&(he=X,K=ve)}return K}let pe=(L,O,I,K)=>I!==0&&!Ae.isUpperOpen&&(t.closedDoorways||[]).some(he=>L>he[0]-K&&L<he[1]+K&&O>he[2]-K&&O<he[3]+K),me=[0,0,0];function Re(L,O){let I=me;for(let K=0;K<3;K++)I[K]=O[K]-L[K];if(Math.abs(I[2])>1e-6){let K=(e[1].height-L[2])/I[2];if(K>0&&K<1&&fe(L[0]+K*I[0],L[1]+K*I[1],1))return!1}for(let K of _)if($(L,I,K)<.999)return!1;return!0}let Ce=(L,O)=>{if(Ae.isUpperOpen||L[2]!==1&&O[2]!==1)return 1/0;let I=[O[0]-L[0],O[1]-L[1]],K=1/0;for(let he of t.closedDoorways??[])K=Math.min(K,$(L,I,he));return K},Ae={crossesClosedDoor:(L,O)=>Ce(L,O)<=1,isTwoLevel:!0,isVisible:Re,currentZone:0,isUpperOpen:!1,COLUMNS:n,ROWS:o,CELLS:s,grid:l,details:t,planters:v,cellCenter:h,zoneOf:M,nearestFree:B,stairSpot:Z,standAt:re,placeNear:Ie,lockedRooms:W,doorAt:G,findPath:se,levelRoomAt:ie,floorHeightAt:P,cameraFloorHeightAt:z,stairHeightAt:T,hasFloor:fe,clearStep:V,isClear:(L,O,I=Ae.currentZone)=>H(L,O,I),isFree:(L,O,I)=>{let K=I??M(L,O,Ae.currentZone);return A(L,O,K)&&!(I===void 0&&pe(L,O,K,.3))},updateZone:(L,O)=>Ae.currentZone=M(L,O,Ae.currentZone)};return Ae}var ag=t=>`apartments/${t}`,ng=async(t,e)=>({layoutId:e,...await Uf(`${t}${ag(e)}/apartment.json`,"json")});async function gl({renderer:t,baseUrl:e,layoutId:i,isPhone:r,details:a,files:n=uu,signal:o,nextStep:s,drawBeforeShow:l}){let c=`${e}${ag(i)}/`,h={...yo,signal:o},d=_m({renderer:t,folder:c,details:a,isPhone:r,options:h,files:n});d.catch(()=>{});let u={renderer:t,baseUrl:e,folder:c,layoutId:i,isPhone:r,details:a,options:h,files:n,interiorPromise:d,nextStep:s,drawBeforeShow:l};return a.grid?Xm(u):Gm(u)}var Tu=(t,e,i)=>t.grid?$m(t,e,i):Eu(t,i),og=async(t,e)=>{t.grid||await Eu(t,e)},sg=(t,e)=>t.grid?Ym(t,e):rg(t);var vl=(t,e)=>!!t&&!!e&&t.layoutId===e.layoutId&&t.entrance===e.entrance&&t.floor===e.floor,xl=class{constructor(e){this.app=e,this.nearCity=Promise.resolve(),this.details={},this.pendingDetails=new Map,this.state={layoutId:null,hasFailed:!1},this.cacheLimit=lt?1:kr?2:3,this.cache=new Map,this.releasing=new Set,this.waiterCounts=new Map,this.job=0,this.readyVisit=null,this.currentLoad=null,this.preloadTimer=null}loadDetails(e){return this.details[e]?Promise.resolve(this.details[e]):(this.pendingDetails.has(e)||this.pendingDetails.set(e,this.nearCity.then(()=>ng("assets/42127434de/",e)).then(i=>this.details[e]=i).catch(()=>null).finally(()=>this.pendingDetails.delete(e))),this.pendingDetails.get(e))}loadAllDetails(){return Promise.all(Object.keys(Nt).map(e=>this.loadDetails(e)))}isReady(e){let{apartment:i}=this.app;return i?.layoutId===e.layoutId&&i.floor===e.floor&&vl(this.readyVisit,e)}request(e){let{currentLoad:i}=this;if(i?.job===this.job&&vl(i.visit,e))return i.promise;let r=this.currentLoad={visit:e,job:this.job+1};return r.promise=this.prepare(e).finally(()=>{this.currentLoad===r&&(this.currentLoad=null)}),r.promise}cancel(){this.job++,this.state={layoutId:null,hasFailed:!1}}trimCache(){let{app:e}=this;for(let[i,r]of this.cache)this.cache.size>Math.min(this.cacheLimit,e.apartment?.cacheLimit??this.cacheLimit)&&i!==e.apartment?.layoutId&&!this.waiterCounts.get(i)&&this.release(i,r)}getModel(e){let i=this.cache.get(e);return i?(this.cache.delete(e),this.cache.set(e,i),i):(i={controller:new AbortController,isDownloading:!0},this.cache.set(e,i),i.model=this.loadModel(e,i),i.model.catch(()=>{this.cache.get(e)===i&&this.cache.delete(e)}),i)}async loadModel(e,i){let{app:r}=this,{stage:a}=r,n=this.details[e],{signal:o}=i.controller,s=wn(a.nextStep,o),l=()=>lt&&r.flights.isHolding?a.nextStep():na(),c=Tu(n,r.selectedFloor,l),h=await gl({renderer:a.renderer,baseUrl:"assets/42127434de/",layoutId:e,isPhone:lt,details:n,signal:o,nextStep:s,drawBeforeShow:(u,p)=>a.drawBeforeShow(u,p)});i.isDownloading=!1,this.placeModel(h);let d=a.compileShaders(h.root);try{return lt?(await d,await s(),await h.warm(s)):await Promise.all([d,h.warm(s)]),await c,h}catch(u){throw await d.catch(()=>{}),await h.dispose(),u}}placeModel(e){let{app:i}=this;e.place(i.selectedFloor),e.finish(i.selection.selectedFinish(e.layoutId,i.selectedFloor),1)}async makeRoom(e){let{app:i}=this,r=this.cacheLimit===1;for(let[a,n]of this.cache)a===e||!(r||n.isDownloading)||(i.apartment?.layoutId===a&&(i.apartment=this.readyVisit=null),this.release(a,n));r&&await Promise.all(this.releasing)}release(e,i){let r=!i.isDownloading;this.cache.delete(e),i.controller.abort();let a=i.model.then(async n=>{await this.app.stage.nextStep(),await n.dispose()},()=>{}).finally(()=>this.releasing.delete(a));r&&this.releasing.add(a)}giveUp({layoutId:e,floor:i}){this.cancel();let r=this.cache.get(e);r&&this.app.apartment?.layoutId!==e&&this.release(e,r),this.state={layoutId:e,floor:i,hasFailed:!0}}async prepare(e){let{app:i}=this,{stage:r}=i,{layoutId:a,floor:n}=e,o=++this.job,s=()=>o!==this.job||i.mode!=="tower"||!vl(e,i.selection.visit);if(s())return!1;if(this.isReady(e))return!0;this.waiterCounts.set(a,(this.waiterCounts.get(a)||0)+1),this.state={layoutId:a,floor:n,hasFailed:!1};try{if(!await this.loadDetails(a))throw new Error("нет описания");if(s()||(await this.makeRoom(a),s()))return!1;let l=await this.getModel(a).model;if(s()||(l.root.parent||(r.scene.add(l.root),l.root.visible=!1),i.apartment&&i.apartment!==l&&(i.apartment.root.visible=!1),i.apartment===l&&(this.readyVisit=null),this.placeModel(l),await l.prepareEntrance(i.viewpoints.currentEntrance().room,r.nextStep,c=>r.compileShaders(c)),s())||(await r.drawBeforeShow([l.root,i.flights.veil],s),s())||(await Tu(l.details,n,na),s()))return!1;for(;l.reflections?.living;)if(this.captureReflections(l),await r.nextStep(),s())return!1;return this.readyVisit=null,i.useApartment(l),r.prepareReflections(l),await r.finishGpuWork(s),s()?!1:(this.readyVisit=e,this.state={layoutId:a,floor:n,hasFailed:!1},i.card.updateEnterButton(),!0)}catch(l){return l.name,o===this.job&&(this.state={layoutId:a,floor:n,hasFailed:!0},i.card.updateEnterButton()),!1}finally{this.waiterCounts.set(a,this.waiterCounts.get(a)-1),this.trimCache()}}captureReflections(e){let{app:i}=this,r=i.building.uniforms.uOpenFloor.value;i.building.uniforms.uOpenFloor.value=e.floor;try{return e.reflections.renew(i.stage.scene)}finally{i.building.uniforms.uOpenFloor.value=r}}schedulePreload(){let{app:e}=this;clearTimeout(this.preloadTimer);let{visit:i}=e.selection;!window.READY||Mn()||(this.preloadTimer=setTimeout(()=>{if(!(e.mode!=="tower"||!vl(i,e.selection.visit)||document.hidden)){if(e.input.drag||e.selection.heldPointers.size){this.schedulePreload();return}this.isReady(i)||this.request(i)}},600))}refreshReflections(){for(let{model:e}of this.cache.values())e.then(({reflections:i})=>i?.stale(),()=>{})}};var yl=class{constructor(e){this.app=e,this.isFinished=!1,this.downloading=Promise.resolve(),this.sharedMaps=new Set}async start(){let{loader:e}=this.app;for(let i of Object.keys(Nt))if(!e.cache.has(i))try{await this.rehearse(i)}catch{}await this.downloading,await this.download(this.sharedMaps),this.isFinished=!0}async rehearse(e){let{stage:i,loader:r,selectedFloor:a}=this.app,n=i.nextQuietStep,o=(d,u)=>i.drawBeforeShow(d,u,{isQuiet:!0}),s=d=>i.compileShaders(d,{isQuiet:!0}),l=Wf(),c=await r.loadDetails(e);await n();let h=await gl({renderer:i.renderer,baseUrl:"assets/42127434de/",layoutId:e,isPhone:lt,details:Xf(c),files:l,signal:new AbortController().signal,nextStep:n,drawBeforeShow:o});try{h.place(a),h.finish(0,!0),await s(h.root),await o([h.root]);for(let u of Ra(e))await h.prepareEntrance(hi[u].room,n,s);let d=[...l.urls];for(let u of h.sharedMaps||[])this.sharedMaps.add(u);this.downloading=this.downloading.then(()=>this.download(d)),await og(c,n),await h.loadUpperLevel?.(n,s)}finally{await h.dispose()}}async download(e){if(!Mn())for(let i of e){await this.app.stage.untilQuiet();try{await(await Zi(i,yo)).arrayBuffer()}catch{}}}};var _l=Object.keys(Nt).filter(t=>!Nt[t].floors),Tw=t=>tu.base+t*tu.perFloor,Rw=t=>{let e=Math.sin(t*91.7+4.1)*4375.5;return e-Math.floor(e)},To=Nt.penthouse.floors,Ar=t=>To.includes(t),ua=t=>Ar(t)?To[0]:t,Sl=t=>Ar(t)?"penthouse":t%2?"family":"library",lg=()=>0,Vr={};for(let t=Qh;t<=eu;t++){let e=Sl(t),i=Nt[e];if(Ar(t)){Vr[t]={layoutId:e,freeCount:1,total:1,isAvailable:!0,area:i.area,priceMillions:i.priceMillions};continue}let r=Math.floor(Rw(t)*5)%5;Vr[t]={layoutId:e,freeCount:r>3?1:r,total:_l.length,isAvailable:r>0,area:i.area,priceMillions:Math.round(Tw(t)*i.area/100)/10}}Object.assign(Vr[aa],{freeCount:2,isAvailable:!0});var Ro={};for(let t=Qh;t<=eu;t++){let e=Vr[t];if(Ar(t)){Ro[t]={penthouse:e};continue}let i=_l.filter(a=>a!==e.layoutId),r=[e.layoutId,...i.slice(t%3),...i.slice(0,t%3)].slice(0,e.freeCount);Ro[t]=Object.fromEntries(_l.map(a=>[a,{layoutId:a,area:Nt[a].area,priceMillions:Of.includes(a)?null:e.priceMillions,isAvailable:r.includes(a)}]))}var Oa=t=>Ar(t)?`${To[0]}-й и ${To[1]}-й этажи`:`${t}-й этаж`,Ml=t=>Ar(t)?To.join("–"):t,cg=t=>{let e=Vr[t];return e.freeCount?e.total===_l.length?`${e.freeCount} из ${e.total} `+(e.freeCount===1?"свободна":"свободны"):`${Nt[e.layoutId].name} свободен`:"Всё продано"},bl=(t,e,i=Sl(t))=>{let r=Ro[t][i];return Ar(t)?`${r.area} м² и три террасы`:`${r.area} м² и терраса ${e} м²`};for(let[t,e]of Object.entries(Nt)){["name","summary","area"].filter(r=>!e[r]).length;for(let r of Ra(t))hi[r]}var be=t=>document.querySelector(t);var hg=(t,e,i,r)=>{let a=t%10,n=t%100;return a===1&&n!==11?e:a>1&&a<5&&(n<12||n>14)?i:r},ug=t=>t.toFixed(1).replace(".",",")+" млн ₽";var wl=class{constructor(e){this.app=e,this.chosenFinishes={},this.sides=Tm(e.orbit.azimuth),this.nearestDoor=null,this.actionUntil=0,this.heldPointers=new Set;for(let i of[be("#apartment-card"),be("#floor-slider")])i.addEventListener("pointerdown",r=>this.heldPointers.add(r.pointerId));for(let i of["pointerup","pointercancel"])addEventListener(i,r=>this.heldPointers.delete(r.pointerId));for(let i of["pointerdown","wheel","keydown"])addEventListener(i,()=>{this.actionUntil=performance.now()+1400},{passive:!0,capture:!0});addEventListener("blur",()=>this.heldPointers.clear())}layoutOf(e){return Ar(e)?"penthouse":this.sides.value}get entrance(){let e=Ra(this.layoutOf(this.app.selectedFloor));return e.includes(this.nearestDoor)?this.nearestDoor:e[0]}get visit(){let e=this.app.selectedFloor;return{layoutId:this.layoutOf(e),entrance:this.entrance,floor:e}}updateDoor(){let{app:e}=this,i=this.entrance;return this.nearestDoor=Ys(e.orbit.azimuth,Ra(this.layoutOf(e.selectedFloor))),this.entrance!==i}paletteOf(e){return e==="penthouse"?"penthouse":"regular"}selectedFinish(e,i){let{app:r}=this;return r.loader.details[e]?.grid?0:this.chosenFinishes[this.paletteOf(e)]??lg(i)}unitOn(e){return Ro[e][this.layoutOf(e)]}priceOn(e){return this.unitOn(e).priceMillions===null?"Цена по запросу":ug(this.unitOn(e).priceMillions)}terraceAreaOn(e){let{app:i}=this,r=i.loader.details[this.layoutOf(e)];return r?.grid?Vm(r,e):0}updateNearestApartment(e){let{app:i}=this;if(!window.READY||i.flights.isWaiting&&!i.input.drag&&!i.orbit.isTurning)return;let r=this.sides.update(i.orbit.azimuth,e,this.heldPointers.size>0);!this.heldPointers.size&&this.updateDoor()&&(i.flights.cancelWaiting(),e<this.actionUntil&&i.loader.schedulePreload()),!(!r||Ar(i.selectedFloor))&&(i.flights.cancelWaiting(),i.loader.cancel(),i.card.show(i.card.shownFloor||i.selectedFloor),i.framesToDraw=2,clearTimeout(i.loader.preloadTimer),(e<this.actionUntil||i.input.drag)&&(be("#choice-status").textContent=be("#card-summary").textContent,i.loader.schedulePreload()))}nearestAvailableFloor(){let{app:e}=this;for(let i=1;i<36;i++)for(let r of[e.selectedFloor+i,e.selectedFloor-i])if(Vr[r]&&this.layoutOf(r)===this.layoutOf(e.selectedFloor)&&this.unitOn(r).isAvailable)return r;return 0}};var oi=(t,e,i)=>new F(t,e,i),Aw=new Ze,Ao=oi(0,1,0),Co=(t,e)=>new ei().setFromRotationMatrix(Aw.lookAt(t,e,Ao));var El=class{constructor(e){this.app=e,this.defaultLanding={position:[1.5,.75],lookAt:[2.7,6.6,1.18]}}currentEntrance(){let{app:e}=this;return hi[e.selection.entrance]}landingView(){let{app:e}=this,i=e.loader.details[e.selection.layoutOf(e.selectedFloor)]?.entry;if(i)return i;let{landing:r,portraitLanding:a}=this.currentEntrance();return(e.stage.width/e.stage.height<.8?a:r)||e.roomViews.living||this.defaultLanding}welcomeView(){let{app:e}=this,{welcome:i,room:r}=this.currentEntrance(),a=i??r??this.roomAt(...this.landingView().position);if(typeof a=="string")return e.roomViews[a];let n=e.stage.width/e.stage.height<.8;return{...a,lookAt:n&&a.lookAtPortrait?a.lookAtPortrait:a.lookAt}}windowPoint(e=1.55){return this.toWorld(this.currentEntrance().x,this.currentEntrance().y,e)}lensToFov(e){let{app:i}=this;return i.stage.width/i.stage.height<.8?Math.max(78,2*Math.atan(18/e)*180/Math.PI):2*Math.atan(18*i.stage.height/(i.stage.width*e))*180/Math.PI}updateRoomViews(){let{app:e}=this,i=e.loader.details[e.selection.layoutOf(e.selectedFloor)];if(i.levels){e.roomViews=e.twoLevel.getRoomViews(i,e.stage.width/e.stage.height<.8);return}let r=e.stage.width/e.stage.height<.8,a={};for(let[h,d]of Object.entries(i.rooms))a[h]={...d,lookAt:r?d.lookAtPortrait:d.lookAt};let[n]=i.entry.position,o=Math.sign(n),s=i.facesCity?1:-1,l=i.facesCity?22:0,c=e.selection.terraceAreaOn(e.selectedFloor);a.terrace={name:"Терраса",description:`${c} м², ${i.facesCity?"вид на город":e.building.place.waterView}`,position:[n-o*6.6,l+s*.8],lookAt:[n-o*2.1,l+s*4,.8],lens:17},e.roomViews=a}toWorld(e,i,r){let{app:a}=this;return oi(e,Tt(a.selectedFloor)+r,11-i)}roomAt(e,i){let{app:r}=this;return r.navigation.roomAt?r.navigation.roomAt(e,i):r.navigation.levelRoomAt(e,i,r.navigation.updateZone(e,i))}};var Tl=class{constructor(){this.mode="loading",this.selectedFloor=aa,this.apartment=null,this.navigation=null,this.roomViews={},this.currentRoom="living",this.flight=null,this.isLeaving=!1,this.framesToDraw=2}setMode(e){e!==this.mode&&this.input?.cancelGesture(),this.mode=e,this.apartment?.doorBacks&&(this.apartment.doorBacks.visible=e==="apartment"),document.body.dataset.mode=e,this.framesToDraw=2,this.twoLevel.onModeChange(e)}useApartment(e){if(e.layoutId!==this.selection.layoutOf(this.selectedFloor))return;this.apartment&&this.apartment!==e&&this.apartment.soften(),this.apartment=e,be("#finish-buttons").style.display=e.details.grid?"none":"",document.body.classList.toggle("single-level",!!e.details.grid),e.place(this.selectedFloor),this.navigation=sg(e.details,this.selectedFloor),this.viewpoints.updateRoomViews(),this.panel.renderRoomButtons(),this.panel.drawPlan();let i=this.selection.selectedFinish(e.layoutId,this.selectedFloor);e.finishIndex!==i&&e.finish(i,1),this.panel.finishIndex=i,this.panel.labelFinishes(),this.panel.markFinish(),this.framesToDraw=2}};var dg="assets/42127434de/places/presnya/";function pg(t,e){return Promise.allSettled([t,e])}function fg(t,e,i){let r={buildings:{value:1},streets:{value:1},trees:{value:1},plants:{value:1}};Object.assign(t,{uCity:r.buildings,uStreets:r.streets,uTrees:r.trees,uPlants:r.plants});let a=new Map,n=!1,o=!1,s;function l(u){u==="buildings"&&(n=!0),o&&!i&&(r[u].value=0,a.set(r[u],performance.now())),e()}function c(){if(!a.size)return;let u=performance.now();for(let[p,f]of a){let g=Math.min(1,(u-f)/650);p.value=g*g*(3-2*g),g===1&&a.delete(p)}a.size&&e()}function h(u){if(o)return;function p(){clearTimeout(s),o=!0,u()}n?p():s===void 0&&(s=setTimeout(p,1500))}function d(){clearTimeout(s),o=!0,a.clear()}return{show:l,beforeDraw:c,afterDraw:h,stop:d}}var Cr=`
  void revealLayer(float share){
    if(share<1.){
      float threshold=fract(52.982 * fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))));
      if(threshold>=share) discard;
    }
  }
`;var Cw={i8:Int8Array,u8:Uint8Array,i16:Int16Array,u16:Uint16Array,u32:Uint32Array},Pw=4;async function mg(t,e,i){let r={},a=0,n=performance.now();for(let{name:o,type:s,stride:l,count:c}of e){let h=new Cw[s](c*l),d=h.BYTES_PER_ELEMENT;for(let u=0;u<l;u++){performance.now()-n>Pw&&(await i(),n=performance.now());let p=0;for(let f=0;f<c;f++){let g=0;for(let m=0;m<d;m++)g|=t[a+m*c+f]<<8*m;p+=g>>>1^-(g&1),h[f*l+u]=p}a+=d*c}r[o]=h}return r}async function gg(t,e){let i=await Zi(`${t}place.json`);if(!i.ok)throw new Error(`${i.status} ${t}`);let r=await i.json();e.done("place");let[a,n]=lt?["phone","-phone/"]:["desktop","/"],o=r.buildings[a],s=await _o(`${t}ground/`,r.ground.size);e.done("ground");let l=[],c=(d,{size:u,sections:p})=>{let f=_o(t+d,u).catch(g=>{});return l.push(f),async g=>{let m=await f;return m?(await g(),mg(m,p,g)):null}},h=c(`buildings${n}`,o);return{...r,ground:await mg(s,r.ground.sections,()=>Aa(0)),readStreets:c(`streets${n}`,r.streets[a]),cityFiles:Promise.all(l).then(()=>{}),async readBuildings(d){let u=await h(d);return u&&{parts:o.parts,...u}}}}function Ru(t,e,i=!1){let r=t.length,a=new Yi(1,1);a.translate(0,.5,0);let n=new fo(a,new tt({uniforms:e,side:ft,alphaToCoverage:!0,vertexShader:`
          attribute vec3 aTree;
          uniform float uOpenFloor;
          ${i?"uniform float uDetail;":""}
          varying vec2 vUv;
          varying vec3 vWorldPosition;
          varying float vTone;
          void main(){
            vec3 o=instanceMatrix[3].xyz;
            float w=length(instanceMatrix[0].xyz),h=length(instanceMatrix[1].xyz);
            vec2 e=cameraPosition.xz-o.xz,d=normalize(e);

            if(aTree.z>.5&&abs(aTree.z-uOpenFloor)<.5)w=h=0.;
            vec3 rt=vec3(d.y,0.,-d.x);
            ${i?`

            if(uDetail>0.){
              float k=uDetail*(1.-smoothstep(54.,85.,length(e)));
              float yaw=(fract(aTree.y*17.1)-.5)*.84*k;
              rt=normalize(rt+vec3(d.x,0.,d.y)*yaw);
              w*=1.+k*(fract(aTree.y*13.4)-.5)*.22;
              h*=1.+k*(fract(aTree.y*23.9)-.5)*.14;
            }
            `:""}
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
          ${Cr}
          ${Ut}
          void main(){
            vec4 t=texture2D(uPlantAtlas,vUv);
            float a=clamp((t.a-.5)/max(fwidth(t.a),.0001)+.5,0.,1.);
            if(a<.05)discard;
            revealLayer(${i?"uTrees":"uPlants"});
            vec3 c=pow(t.rgb,vec3(2.2));
            c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,.70)*vec3(1.08,.98,.92)*(.34+.26*vTone)*mix(.45,1.15,vUv.y);
            gl_FragColor=vec4(applyHaze(c,vWorldPosition-cameraPosition,4200.),a);
          }
        `}),r),o=new Fi,s=new Float32Array(r*3);t.forEach((g,m)=>{o.position.set(g[0],g[1],g[2]),o.scale.set(g[3],g[4],1),o.updateMatrix(),n.setMatrixAt(m,o.matrix),s.set([g[5],g[6],g[7]],m*3)});let l=new Vi(s,3),c=n.instanceMatrix.array.slice(),h=s.slice(),d=Array.from({length:r},(g,m)=>m),u=new Float32Array(r);a.setAttribute("aTree",l),n.frustumCulled=!1;let p=null,f=g=>{let m=Math.round(Math.atan2(g.x,g.z)*12/Math.PI)+(Math.hypot(g.x,g.z)<60?100:0);if(m===p)return;p=m;for(let x=0;x<r;x++)u[x]=(c[x*16+12]-g.x)**2+(c[x*16+14]-g.z)**2;d.sort((x,S)=>u[x]-u[S]);let v=n.instanceMatrix.array;for(let x=0;x<r;x++){let S=d[x];v.set(c.subarray(S*16,S*16+16),x*16),s[x*3]=h[S*3],s[x*3+1]=h[S*3+1],s[x*3+2]=h[S*3+2]}n.instanceMatrix.needsUpdate=l.needsUpdate=!0};return n.visible=!1,{mesh:n,sort:f}}function vg(t,e,i){let r=$s(77),a=[],n=[];for(let u=2;u<=36;u++)for(let p of la(u)){if(i&&p>20&&r()<.4)continue;let[f,g,m]=Tr(p,u,.36);n.push([f,Tt(u)+.2,g,m,u]);for(let v of[-.52,0,.52]){let x=.55+r()*.42;a.push([f+Math.cos(m)*v,Tt(u)+.36,g-Math.sin(m)*v,x*1.2,x,r()<.45?3:4,r(),u])}}let{mesh:o,sort:s}=Ru(a,e);t.add(o),t.userData.plants=o,t.userData.sortPlants=s;let l=new Ei(1.7,.48,.38),c=new fo(l,new tt({uniforms:e,vertexShader:`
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
          ${Ut}
          void main(){
            vec3 N=normalize(vNormal);
            vec3 c=vec3(.36,.30,.24)*(vec3(.075,.07,.095)+.05*N.y+vec3(.62,.27,.15)*max(dot(N,normalize(vec3(-.6,.075,.8))),0.)+vec3(.30,.18,.09));
            gl_FragColor=vec4(applyHaze(c,vWorldPosition-cameraPosition,5200.),1.);
          }
        `}),n.length),h=new Fi,d=new Float32Array(n.length);n.forEach((u,p)=>{h.position.set(u[0],u[1],u[2]),h.rotation.set(0,u[3],0),h.scale.set(1,1,1),h.updateMatrix(),c.setMatrixAt(p,h.matrix),d[p]=u[4]}),l.setAttribute("aFloor",new Vi(d,1)),c.frustumCulled=!1,t.add(c)}var ut=Math.fround,Rl=t=>t-Math.floor(t);function xg(t,e){let i=Rl(ut(t*ut(.1031))),r=Rl(ut(e*ut(.1031))),a=ut(i*ut(r+ut(33.33))),n=ut(r*ut(i+ut(33.33))),o=ut(i*ut(i+ut(33.33))),s=ut(ut(a+n)+o);return Rl(ut(ut(ut(i+s)+ut(r+s))*ut(i+s)))}var Au=[[.92,.91,.85],[.49,.55,.61],[.78,.57,.34],[.055,.19,.115],[.37,.53,.65],[.065,.079,.105],[.46,.145,.073],[.85,.049,.028],[.035,.18,.72],[1,.59,.035]],Pu=`
  const vec3 enamel[${Au.length}]=vec3[${Au.length}](
    ${Au.map(t=>"vec3("+t.map(e=>e.toFixed(3)).join(",")+")").join(",")}
  );

  const vec3 roofLight=vec3(.162,.150,.142);
  vec3 roofColor(float k){return enamel[int(k)]*roofLight;}
`,yg=[[0,3,1,7,6,0,1,3,0,6],[5,4,8,2,5,4,2,9,4,2],[1,7,3,6,1,0,6,3,6,0],[5,9,4,5,2,4,8,5,2,4],[1,6,1,3,0,7,6,1,0,3],[5,2,4,5,8,2,4,5,2,9]],Po=[0,2,1,0,3,1,2,0,1,2,3],Lo=4096,Al=400;function Lw(t){let e=Math.max(1,t.length),i=new Float32Array(Lo*e),r=1;for(let{path:n}of t)r=Math.max(r,1+n.length);let a=new Float32Array(4*r*e);for(let n=0;n<t.length;n++){let{key:o,valid:s,path:l,n:c}=t[n];if(!s)continue;let h=l[0],d=l.at(-1),u=+((Math.abs(d.x-h.x)>Math.abs(d.z-h.z)?d.x-h.x:d.z-h.z)<0),p=yg[(c+u*3)%yg.length],f=0;for(let x=0;x<=Al;x++)xg(x,o)<=.4&&f++;let g=0,m=0;for(let x=0;x<Lo;x++){let S=xg(Al-x,o),_=n*Lo+x;if(i[_]=-1,S>.4)continue;f--;let b=(f%p.length+p.length)%p.length,w=((f+c*2+u*3)%Po.length+Po.length)%Po.length;i[_]=p[b]*4+Po[w]+S,g++,g%p.length===0&&g%Po.length===0&&(m=x+1)}let v=4*n*r;a.set([h.s,d.s,l.length,m],v);for(let x=0;x<l.length;x++){let{x:S,z:_,s:b}=l[x];a.set([S,_,b,0],v+4*(x+1))}}return{pixels:i,width:Lo,paths:a,columns:r}}var Io=3,Sg=8;function Iw(t,e,i,r,a){let{x:n,z:o}=t,s=0;for(let c=0;a&&c<a.length;c+=4){let h=a[c]*n+a[c+1]+a[c+2]*o+a[c+3];s=Math.max(s,-Io-ut(h))}t.ends=bg((i-Io)/Sg);let l=ut(e+s*s);return ut(Ln(r,l,t.ends))}function Dw(t,e){return t.ends*bg((e[1]-t.priority)/e[2])}var Mg=`
  ${Pu}
  uniform highp sampler2D uFleet,uLanes;
  uniform vec4 uTraffic,uRoadPlanes[6];
  flat varying float vRoute;
  const float density=${.4};
  const float margin=${Io}.;
  float roadLift(float distance3D,float outside,float room,vec4 limits){
    float ends=smoothstep(margin,margin+${Sg}.,room);
    float rank=distance3D+outside*outside;
    float priority=mix(limits.x,rank,ends);
    return ends*smoothstep(0.,limits.z,limits.y-priority);
  }
  float laneLift(int row,vec4 lane,float s){
    float room=min(s-lane.x,lane.y-s);
    if(room<=margin || uTraffic.y<=0.)return 0.;


    int lo=1, hi=int(lane.z);
    while(hi-lo>1){
      int mid=(lo+hi)/2;
      if(texelFetch(uLanes,ivec2(mid,row),0).z<s)lo=mid;
      else hi=mid;
    }
    vec3 a=texelFetch(uLanes,ivec2(lo,row),0).xyz;
    vec3 b=texelFetch(uLanes,ivec2(hi,row),0).xyz;
    vec2 p=a.xy+(b.xy-a.xy)*((s-a.z)/(b.z-a.z));
    float outside=0.;
    for(int i=0;i<6;i++){
      outside=max(outside,-margin-dot(uRoadPlanes[i],vec4(p.x,1.,p.y,1.)));
    }
    return roadLift(length(vec3(p.x,0.,p.y)-cameraPosition),outside,min(room,uTraffic.w-length(p)),uTraffic);
  }
  vec4 vehicle(float along,float side,float halfWidth,float oneWay,float direction,bool body,out vec2 style){
    float place=mix(abs(side),side+halfWidth,oneWay),lane=floor(place/${3.5});
    float speed=10.+lane*${1.7};
    float travel=uTime*speed;
    float s=along*direction-travel,id=floor(s/27.);
    float y=place-(lane+.5)*${3.5};
    float row=vRoute-1.+mix(lane*2.+step(direction,0.),lane,oneWay);
    style=vec2(0.,-1.);
    if(vRoute>0.){
      int r=min(int(row),textureSize(uLanes,0).y-1);
      vec4 path=texelFetch(uLanes,ivec2(0,r),0);
      if(path.w>0.){
        int offset=${Al}-int(id),period=int(path.w);
        int col=abs(offset)%period;
        if(offset<0 && col!=0)col=period-col;
        float entry=texelFetch(uFleet,ivec2(col,r),0).r;
        if(entry<0.)return vec4(0.,y,1.,0.);
        float h=fract(entry);
        float center=travel+(id+.5)*27.+(h-.5)*16.;
        style=vec2(floor(entry*.25),row);
        float lift=body?laneLift(r,path,center):0.;
        return vec4(along*direction-center,y,h,lift);
      }
    }
    float h=hash21(vec2(id,lane+halfWidth*7.+direction*31.));
    float x=(fract(s/27.)-.5)*27.-(h-.5)*16.;
    return vec4(x,y,h,0.);
  }


  float headlight(float front,float side,float center,float halfWidth){
    float lateral=side-center;
    float curb=halfWidth-abs(center);
    float reach=1.-smoothstep(0.,11.8,front);
    float width=2.55+.075*max(0.,front);

    if(lateral*center>0.)width=min(width,curb);
    float u=clamp(1.-abs(lateral)/width,0.,1.);
    float lo=max(u-.15,0.),hi=max(u-.85,0.);
    float profile=(u*u-lo*lo-hi*hi)/.255;
    return .055*min(1.,curb/2.55)*smoothstep(-2.1,0.,front)*reach*profile;
  }
  float roadLight(vec4 cell,float along,float side,float halfWidth,float oneWay,float direction){


    float center=side-cell.y*mix(direction,1.,oneWay);
    float curb=halfWidth-abs(center);
    float beam=0.;
    if(cell.z<=density && curb>=1.2)beam=headlight(cell.x-2.1,side,center,halfWidth);
    float other=center+(side<center?-${3.5}:${3.5});
    float room=halfWidth-abs(other);
    if(room>=1.2 && abs(side-other)<3.44){
      vec2 unused;
      float heading=mix(sign(other),1.,oneWay);
      vec4 source=vehicle(along,other,halfWidth,oneWay,heading,false,unused);
      if(source.z<=density)beam+=headlight(source.x-2.1,side,other,halfWidth);
    }
    return beam;
  }
  vec3 trafficPaint(vec2 style,float fallback){
    if(style.y<0.)return roofColor(floor(fallback*7.));
    return roofColor(style.x);
  }
`,Ln=(t,e,i)=>t+(e-t)*i,Cl=t=>Math.max(0,Math.min(1,t));function bg(t){return t=Cl(t),t*t*(3-2*t)}function Fw(t,e,i,r,a,n,o){let s=[];function l(c,h,d){s.push({x:ut(Ln(t[2*c],t[2*h],d)*i),z:ut(Ln(t[2*c+1],t[2*h+1],d)*i),s:ut(Ln(e[4*c+3],e[4*h+3],d)*.25*o)})}for(let c=r;c<=a;c+=2)c>r&&l(c-1,c,n),l(c+1,c,n);return o<0&&s.reverse(),s}function wg({streetsPoints:t,streetsMarks:e,streetsIndex:i},r,a){let n=new Uint16Array(t.length/2),o=[];for(let s=0;s<i.length;s+=3){let l=i[s],c=e[l*4],h=e[l*4+2];if(c!==2&&c!==7||h<44)continue;let d=c===7,u=h/10;if(i[s+5]!==l+3||i[s+2]!==l+2||i[s+1]!==l+1)continue;let f=l+2;for(;i[s+6]===f&&i[s+11]===f+3;)f+=2,s+=6;s+=3;let g=f,m=l;for(let x=l;x<f;x+=2){let S=t[x*2],_=t[x*2+1],b=t[x*2+4]-S,w=t[x*2+5]-_,E=Cl(-(S*b+_*w)/(b*b+w*w||1));Math.hypot(S+E*b,_+E*w)*r<a+2*u&&(g=Math.min(g,x),m=x+2)}if(m<=g)continue;n.fill(o.length+1,l,f+2);let v=Math.ceil((d?2:1)*u/3.5);for(let x=0;x<v;x++)for(let S of d?[1]:[1,-1]){let _=(x+.5)*3.5*S-(d?u:0),b=Fw(t,e,r,g,m,.5+_/(2*u),S);o.push({path:b,side:_,direction:S,n:x,half:u,valid:Math.abs(_)<=u-1.2,key:ut(ut(x+ut(ut(u)*7))+S*31),speed:ut(10+ut(x*ut(1.7)))})}}return{routes:n,lanes:o}}function _g(t,e,i){let r=1/0;for(let a of t){if(!a.valid)continue;let n=a.path;for(let o=1;o<n.length;o++){let s=n[o-1],l=n[o],c=l.x-s.x,h=l.z-s.z,d=Cl(((e-s.x)*c+(i-s.z)*h)/(c*c+h*h||1));r=Math.min(r,(e-s.x-c*d)**2+(i-s.z-h*d)**2)}}return r}function Eg(t,e,i,r){for(let a=0;a<e.length;a+=4){let n=e[a]*i,o=e[a+1]*i;if(n*n+o*o>r*r||_g(t,n,o)>1.3**2)continue;let s=1/0;for(let{path:l,side:c,half:h,direction:d,valid:u}of t)if(u)for(let p=1;p<l.length;p++){let f=l[p-1],g=l[p],m=g.x-f.x,v=g.z-f.z,x=Math.hypot(m,v),S=Cl(((n-f.x)*m+(o-f.z)*v)/(x*x));for(let _ of[-h,h]){let b=(c-_)*d/x,w=Math.round((f.x+m*S+v*b)/i),E=Math.round((f.z+v*S-m*b)/i),y=(w*i-n)**2+(E*i-o)**2;y<s&&_g(t,w*i,E*i)>1.3**2&&(s=y,e[a]=w,e[a+1]=E)}}}}function Cu(t,e,i){let r=1;for(;r<t.length-1&&t[r].s<e;)r++;let a=t[r-1],n=t[r],o=(e-a.s)/(n.s-a.s);i.x=ut(Ln(a.x,n.x,o)),i.z=ut(Ln(a.z,n.z,o))}function Tg(t,e,i=1/0){let r=Lw(t),a=new Float32Array(4),n=Array.from({length:e+1},()=>({})),o={},s={},l={};function c(h,d,u,p){let f=ut(d.x),g=ut(d.y),m=ut(d.z);u=ut(u);let v=0;for(let _=0;_<t.length;_++){let b=t[_];if(!b.valid)continue;let w=b.path,E=ut(ut(h)*b.speed),y=w[0].s,M=w[w.length-1].s,A=r.paths[_*r.columns*4+3];if(!A)continue;let T=Math.floor((y-E)/27),P=Math.floor((M-E)/27);for(let z=T;z<=P;z++){let N=((Al-z)%A+A)%A,U=_*Lo+N,H=r.pixels[U];if(H<0)continue;let B=Rl(H),W=ut(E+(z+.5)*27+(B-.5)*16);if(W<=y+Io||W>=M-Io)continue;Cu(w,W,o);let G=ut(Math.hypot(o.x-f,o.z-m,g));if(G>=u)continue;let k=Math.min(W-y,M-W,i-ut(Math.hypot(o.x,o.z))),V=Iw(o,G,k,u,p);if(V>=u)continue;let j=v;for(;j>0&&n[j-1].priority>V;)j--;if(j>e)continue;let q=n[Math.min(v,e)];for(let oe=Math.min(v,e);oe>j;oe--)n[oe]=n[oe-1];n[j]=q,v=Math.min(v+1,e+1),Cu(w,W+1.4,s),Cu(w,W-1.4,l);let se=Math.hypot(s.x-l.x,s.z-l.z);q.x=o.x,q.z=o.z,q.dx=(s.x-l.x)/se,q.dz=(s.z-l.z)/se,q.distance=G,q.row=_,q.id=z,q.s=W,q.kind=H>>2,q.shape=H&3,q.ends=o.ends,q.priority=V}}let x=v>e?ut(Math.max(0,n[e].priority-.01)):u;a[0]=u,a[1]=x,a[2]=Math.max(18,x*.08),a[3]=i;let S=0;for(let _=0;_<Math.min(v,e);_++){let b=n[_];b.lift=Dw(b,a),b.lift>0&&S++}return S}return{limits:a,cars:n,update:c,styles:r}}var Ow={ground:12,streets:13,site:14};function Pl(t,e,i){let r=new ht;r.setAttribute("aPoint",new mt(e[`${t}Points`],2)),r.setAttribute("aMarks",new mt(e[`${t}Marks`],4)),r.setIndex(new mt(e[`${t}Index`],1));let a=new $e(r,i);return a.frustumCulled=!1,a.renderOrder=Ow[t],a}var Nw=`
  uniform float uDetail;
  vec3 paving(vec2 p,float layer,float r,float fine,float px){
    vec2 tile=p/(layer==3.?vec2(.8,.52):vec2(1.2,.8));
    vec2 w=max(fwidth(tile),vec2(.0001));
    vec2 seam=abs(fract(tile+.5)-.5);
    vec2 line=1.-smoothstep(vec2(.005),vec2(.005)+w*.67,seam);
    float joint=max(line.x,line.y)*min(1.,.026/max(w.x,w.y));
    float tint=(hash21(floor(tile))-.5)*(1.-smoothstep(.08,.38,px));
    vec3 stone=layer==3.?vec3(.112,.097,.083)*(1.+.9*exp(-r*.012)):vec3(.15,.126,.106);
    return stone*(.89+.19*fine+.11*tint-.32*joint);
  }
`,Do=(t,e=!1,i=!1)=>new tt({defines:e?{STREETS:1}:{},uniforms:t,side:ft,depthWrite:!1,vertexShader:`
        attribute vec2 aPoint;
        attribute vec4 aMarks;
        ${e?"attribute float aRoute; flat varying float vRoute;":""}
        uniform float uGrid;
        ${i?"uniform float uDetail;":""}
        varying vec3 vWorldPosition;
        varying vec4 vMarks;
        void main(){
          vWorldPosition=vec3(aPoint.x*uGrid,0.,aPoint.y*uGrid);
          vMarks=vec4(aMarks.x,aMarks.y*.01-1.,aMarks.z*.1,aMarks.w*.25);
          ${e?"vRoute=aRoute;":""}
          gl_Position=projectionMatrix*viewMatrix*vec4(vWorldPosition,1.);
          ${i?"if(uDetail<=0.)gl_Position=vec4(2.,2.,2.,1.);":""}
        }
      `,fragmentShader:`
        varying vec3 vWorldPosition;
        varying vec4 vMarks;
        uniform float uHaze,uEdge,uTime;
        ${i?"uniform sampler2D uShade;":""}
        ${e?Cr+"uniform float uStreets;":""}
        ${ar}
        ${Ut}
        ${e||i?Nw:""}
        vec3 courtyard(float mid,float big,float fine){
          return mix(vec3(.046,.043,.043),vec3(.022,.031,.015),smoothstep(.34,.54,mid*.6+big*.4))*(.8+.4*fine);
        }
        float grid(vec2 p,float n){
          vec2 q=abs(fract(p/n)-.5)*n,w=fwidth(p)+.001,l=1.-smoothstep(vec2(.03),vec2(.03)+w,n*.5-q);
          return max(l.x,l.y)*clamp(.10/max(w.x,w.y),0.,1.);
        }
        ${e?Mg:""}
        #ifdef STREETS

        vec4 traffic(vec2 p,vec3 V,float across,float halfWidth,float along,float isOneWay,float px){
          vec2 a=dFdx(p),b=dFdy(p);
          float da=dFdx(along),db=dFdy(along),area=a.x*b.y-a.y*b.x;
          vec2 forward=normalize(vec2(da*b.y-db*a.y,db*a.x-da*b.x)*sign(area)+1e-6);
          float side=across*halfWidth,direction=(isOneWay<.5 && side<0.)?-1.:1.;
          vec2 style;
          vec4 cell=vehicle(along,side,halfWidth,isOneWay,direction,true,style);
          float x=cell.x,y=cell.y;
          float has=step(cell.z,density)*step(abs(side),halfWidth-1.2),towards=step(dot(forward*direction,V.xz),0.),size=max(.30,px*.6);
          float end=x-mix(-2.1,2.1,towards),spread=abs(y)-.62;
          float lamp=exp(-(end*end+spread*spread)/(size*size))*min(1.,.5/size);

          vec3 beam=vec3(1.,.82,.6)*roadLight(cell,along,side,halfWidth,isOneWay,direction);

          float body=has*(1.-smoothstep(2.15,2.15+px,abs(x)))*(1.-smoothstep(.88,.88+px,abs(y)))*(1.-smoothstep(1.,2.6,px));
          float cabin=(1.-smoothstep(1.05,1.25,abs(x+.25)))*step(abs(y),.72);


          float flatBody=body*(1.-smoothstep(0.,.20,cell.w));
          vec3 paint=flatBody>0.?trafficPaint(style,fract(cell.z*41.)):vec3(0.);
          float shadow=0.;
          if(cell.w>0.)shadow=.74*cell.w*(1.-smoothstep(.0,.68,length(max(abs(vec2(x,y))-vec2(1.82,.67),0.))));

          vec3 car=mix(beam,mix(paint,vec3(.012,.014,.02),cabin),flatBody);
          vec3 lights=mix(vec3(1.5,.09,.05),vec3(2.2,1.85,1.4),towards)*lamp*has*(1.-cell.w);
          return vec4(car+lights,flatBody+(1.-flatBody)*shadow);
        }
        #endif
        void main(){
          vec3 V=vWorldPosition-cameraPosition;
          vec2 p=vWorldPosition.xz;
          float layer=floor(vMarks.x+.5),r=length(p),px=fwidth(p.x)+fwidth(p.y);
          float near=clamp(1.-px*.25,0.,1.),fine=mix(.5,valueNoise(p*1.9),near),big=valueNoise(p*.021),mid=valueNoise(p*.09);
          vec3 c;
          if(layer<.5){

            c=courtyard(mid,big,fine);
          }
          else if(layer<1.5)c=vec3(.021,.031,.014)*(.65+.5*fine+.45*mid);
          else if(layer<2.5||layer>6.5){
            float half_=vMarks.z,o=abs(vMarks.y)*half_,aa=fwidth(vMarks.y*half_)+.02;
            c=vec3(.040,.038,.041)*(.86+.24*fine);

            float wide=step(4.4,half_),k=clamp(.16/aa,0.,1.);
            c+=vec3(.17,.16,.145)*k*wide*((1.-smoothstep(.07,.07+aa,abs(o-half_+.5)))*.7+(1.-smoothstep(.07,.07+aa,abs(mod(o,3.5)-1.75+1.75*step(half_,5.)))) *step(.5,fract(vMarks.w/8.))*step(o,half_-1.));

            float s=(fract(vMarks.w/32.)-.5)*32.,pool=mix(3.2*exp(-(s*s*.012+o*o*.02)),1.25,clamp(px/9.,0.,1.));
            c+=c*vec3(1.,.60,.30)*pool*mix(.55,1.4,wide);
            #ifdef STREETS
            if(wide>.5){
              vec4 car=traffic(p,V,vMarks.y,half_,vMarks.w,step(6.5,layer),px);
              c=c*(1.-car.a)+car.rgb;
            }
            #endif
          }
          else if(layer<3.5){
            c=vec3(.112,.097,.083)*(.82+.24*fine);
            c*=1.-.34*grid(p,1.2);
            c*=1.+.9*exp(-r*.012);
            #ifdef STREETS
            if(uDetail>0.){
              float blend=uDetail*(1.-smoothstep(54.,85.,length(V)));
              c=mix(c,paving(p,layer,r,fine,px),blend);
            }
            #endif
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
          ${i?`


          float blend=uDetail*(1.-smoothstep(54.,85.,length(V)));
          vec3 surface=c;
          if(layer==1.){
            float dry=smoothstep(.18,.83,.62*mid+.38*fine);
            float stripe=sin(dot(p,vec2(1.43,.88))+.56*mid);
            float nap=valueNoise(p*vec2(13.,6.))-.5;
            surface=mix(vec3(.021,.036,.012),vec3(.055,.058,.021),dry);
            surface*=.82+.38*fine+.083*stripe*max(0.,1.-px)+.35*nap*(1.-smoothstep(.035,.18,px));
          }else if(layer==3.||layer==5.){
            surface=paving(p,layer,r,fine,px);
          }
          vec2 mask=texture2D(uShade,p/192.+.5).rg;
          c=mix(c,surface*(1.-mask.r),blend);
          if(layer==1. && mask.g>0.){

            float edge=.35+.95*valueNoise(p*.72);
            float lawn=smoothstep(edge,edge+2.7,4.*(1.-mask.g));
            c=mix(c,courtyard(mid,big,fine),uDetail*(1.-lawn));
          }
          `:""}

          float hall=max(length(max(abs(p)-vec2(13.,11.),0.)),0.);
          c+=c*vec3(1.,.62,.34)*5.5*exp(-hall*.15);
          float D=length(V);
          c=applyHaze(c,V,uHaze);
          vec3 d=normalize(vec3(V.x,.015*D,V.z));
          c=mix(c,sampleSky(d,4.)*.74,smoothstep(uEdge*.62,uEdge*.96,r));
          ${e?"revealLayer(uStreets);":""}
          gl_FragColor=vec4(c,1.);
        }
      `});function Rg(t,e){let i=new ra;i.setAttribute("position",new Ue([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("aLamp",new Vi(t,4)),i.instanceCount=t.length/4;let r=new $e(i,new tt({uniforms:e,side:ft,transparent:!0,depthWrite:!1,vertexShader:`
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
        ${Ut}
        void main(){
          float r=length(vLampPoint-vec2(0.,vHeight)),s=max(.16,vPixelSize*.8);
          float core=1.-smoothstep(s*.6,s*1.3,r),glow=exp(-r*r*2.2)*.16;
          float pole=(1.-smoothstep(.05,.05+vPixelSize,abs(vLampPoint.x)))*step(vLampPoint.y,vHeight)*clamp(.10/vPixelSize,0.,1.);
          glow*=1.-.85*pole;
          float a=clamp(core*clamp(.16/s,.30,1.)+glow+pole*.9,0.,1.);
          gl_FragColor=vec4(mix(vec3(.05,.045,.045),vec3(3.2,1.95,.95),clamp((core+glow)/max(a,.001),0.,1.)),a*uStreets*exp(-length(vWorldPosition-cameraPosition)/uHaze));
        }
      `}));return r.frustumCulled=!1,r}var Uw=3e3,zw=[{nose:2.27,tail:2.22,axle:1.39,belt:.86,height:1.44,back:-1.72,rearRoof:-.94,wind:1.05,roof:.29},{nose:2.08,tail:1.99,axle:1.29,belt:.88,height:1.49,back:-1.94,rearRoof:-1.59,wind:1.06,roof:.25},{nose:2.3,tail:2.28,axle:1.43,belt:1.02,height:1.76,back:-2.19,rearRoof:-1.75,wind:1.18,roof:.49},{nose:2.31,tail:2.31,axle:1.45,belt:1.06,height:2.05,back:-2.23,rearRoof:-2.12,wind:1.53,roof:.89}],zt=0,In=1,Oi=2,Wr=3,Fo=4,Bw=5,Ag=6,Lu=7;function Oo(t,e,i=!1,r=!1){let a=!i&&Uw>=3e3,{nose:n,tail:o,axle:s,belt:l,height:c,back:h,rearRoof:d,wind:u,roof:p}=zw[t],f=t===3,g=t>=2,m=g?.37:.32,v=m+.075,x=g?.945:.902,S=[],_=[],b=[],w=[],E=b;function y($,fe){return fe[3+$]===void 0&&(fe[3+$]=_.length,S.push(fe[0],fe[1],fe[2]),_.push($)),fe[3+$]}function M($,fe,ae,ie){E.push(y($,fe),y($,ae),y($,ie))}function A($,fe,ae,ie,pe){M($,fe,ae,pe),M($,ae,ie,pe)}function T($,fe,ae){for(let ie=0;ie<ae.length;ie++)A(ae[ie],$[ie],$[ie+1],fe[ie+1],fe[ie])}function P($,fe,ae,ie,pe,me,Re){let Ce=O=>[[fe-pe,ae-me,O],[fe+pe,ae-me,O],[fe+pe,ae+me,O],[fe-pe,ae+me,O]],Ae=Ce(ie-Re),L=Ce(ie+Re);A($,...Ae.map(O=>O.slice())),A($,...L.map(O=>O.slice())),T([...Ae,Ae[0]],[...L,L[0]],[$,$,$,$])}function z($,fe){let ae=[[1,-.22],[1,-.042],[.9,-.009],[.61,0],[.28,-.022],[0,-.013]],ie,pe,me=a?16:12;for(let Re=0;Re<=me;Re++){let Ce=Math.PI*Re*2/me,Ae=ae.map(([L,O])=>[$+Math.cos(Ce)*L*m,m+Math.sin(Ce)*L*m,fe*(x+O)]);ie&&(T(ie,Ae,[Wr,Wr,Wr,Re%2?Oi:Fo]),M(Fo,ie[4],Ae[4],Ae[5])),r&&Re%2===0&&(pe&&(E=w,T(pe,Ae,[Wr,Wr,Wr,Re===2?Oi:Fo]),M(Fo,pe[4],Ae[4],Ae[5]),E=b),pe=Ae),ie=Ae}}let N=[],U=[];function H($,fe){let ae=a?6:2;for(let ie=0;ie<=ae;ie++){let pe=($<0?ie:ae-ie)*Math.PI/(2*ae),me=.17*(1-Math.sin(pe));N.push([fe-$*.22*(1-Math.cos(pe)),.17+me*.35,me,$*(Math.PI/2-pe)])}}H(-1,-o);let B=a?18:10;for(let $ of[-s,s]){N.push([$-v-.035,.17,0]);for(let fe=0;fe<=B;fe++){let ae=fe/B*Math.PI;N.push([$-v*Math.cos(ae),m+v*Math.sin(ae),0])}N.push([$+v+.035,.17,0])}H(1,n);let W=($,fe)=>l-fe*.43-.083*Math.max(0,($-u)/(n-u))**2,G=a?[Wr,g?Oi:zt,zt,zt,zt,zt,zt]:[Wr,g?Oi:zt,zt,zt,zt];for(let $ of[-1,1]){let fe,ae,ie=0;for(let[me,Re,Ce,Ae=0]of N){let L=x-Ce,O=W(me,Ce),I=[[me,Re,$*(L-.2)],[me,Re,$*(L-.025)],[me,Re+.035,$*L],[me,O-.071,$*(L-.019)],[me,O,$*(L-.065)],[me,O+.035,0]];a&&(I.splice(4,0,[me,O-.023,$*(L-.036)]),I.splice(6,0,[me,O+.023,$*(L-.18)])),fe&&T(fe,I,G),r&&(ie%3===0||Re===.17||ie===N.length-1)&&(E=w,ae&&T(ae,I,G),ae=I,E=b),ie++,U.push({section:I,side:$,turn:Ae,x:me}),fe=I}z(-s,$),z(s,$);let pe=b.length;P(Oi,0,.24,$*(x-.16),s,.093,.023),P(Wr,0,.5,$*(x-.24),s+v,.29,.02),r&&w.push(...b.slice(pe)),P(Oi,u-.29,l+.115,$*x,.084,.04,.122),P(zt,u-.29,l+.147,$*(x+.055),.091,.028,.095),f?P(Oi,-1.16,l-.05,$*(x-.012),.85,.017,.015):g&&P(Oi,(d+p)/2,c+.064,$*.53,.97,.024,.023),P(Oi,0,.196,$*(x-.012),s-v-.035,.039,.014);for(let me of[-s*.69,.03])P(Fo,me,l-.11,$*(x-.013),.083,.011,.012)}let k=b.length;for(let $ of[-1,1]){let fe=$>0?n:-o,ae=x-.17,ie=W(fe,.17),pe=Ce=>[[fe,.23,Ce*(ae-.025)],[fe,.265,Ce*ae],[fe,ie-.071,Ce*(ae-.019)],[fe,ie,Ce*(ae-.065)],[fe,ie+.035,0]],me=pe(-1),Re=pe(1);if(a)for(let[Ce,Ae]of[[-1,me],[1,Re]])Ae.splice(3,0,[fe,ie-.023,Ce*(ae-.036)]),Ae.splice(5,0,[fe,ie+.023,Ce*(ae-.18)]);T(me,Re,a?[Oi,zt,zt,zt,zt]:[Oi,zt,zt]),M(zt,me.at(-2),Re.at(-2),me.at(-1)),P(Oi,fe,.365,0,.018,.069,.57),$>0?P(Oi,fe,ie-.127,0,.018,.077,.37):P(Ag,fe-.01,ie-.1,0,.009,.012,.47);for(let Ce of[-1,1]){let Ae=$===1?Bw:Ag,L=ie-.105,O=(he,ve,C,R)=>[[fe-$*he,L+ve-R,Ce*C],[fe-$*he,L+ve+R,Ce*C]],I=O(-.018,0,ae,.052),K=O(.05,.024,x-.037,.045);T(O(-.018,0,.38,.034),I,[Ae]),T(I,K,[Ae]),T(K,O(.24,.074,x-.005,.019),[Ae])}}function V($,fe){let ae=h+(d-h)*$-.05*Math.sin($*Math.PI),ie=u+(p-u)*$+.052*Math.sin($*Math.PI),pe=l+.012+(c-l-.012)*$,me=(Ae,L)=>[Ae,pe+.05*$**3*Math.sin(Math.PI*(Ae-ae)/(ie-ae)),L*(fe+(f?.119*$:0))],Re=Ae=>[me(ae,Ae*.89),me(ae+.082,Ae),me(-.34,Ae),me(-.225,Ae),me(ie-.081,Ae),me(ie,Ae*.89)],Ce=[...Re(1),...Re(-1).reverse()];return[...Ce,Ce[0]]}let j=[V(0,x-.068),V(.112,x-.095),...a?[V(.47,x-.134),V(.72,x-.174)]:[],V(.85,x-.205),...a?[V(.915,x-.222)]:[],V(.96,x-.252),...a?[V(.989,x-.295)]:[],V(1,x-.36)],q=Array(12).fill(zt);T(j[0],j[1],q);let se=[zt,f?Lu:In,Oi,In,zt,In,zt,In,Oi,f?Lu:In,zt,f?Lu:In];for(let $=1;$<j.length-1;$++)T(j[$],j[$+1],$<=(a?3:1)?se:q);let oe=j.at(-1),Z=[(d+p)/2,c+.074,0];if(a){let $=oe;for(let fe of[.85,.61,.32]){let ae=$.map(([ie,pe,me])=>[Z[0]+(ie-Z[0])*fe,Z[1]+(pe-Z[1])*fe**2,me*fe]);T(oe,ae,q),oe=ae}}for(let $=0;$<12;$++)M(zt,oe[$],oe[$+1],Z);let re=new ra;re.setAttribute("position",new Ue(S,3)),re.setAttribute("aPart",new zs(_,1)),re.setIndex(b),re.computeVertexNormals();let ue=a?[0,.15,.55,1.08,1.46,Math.PI/2]:[0,.21,1.22,Math.PI/2],we=new F;for(let{section:$,side:fe,turn:ae,x:ie}of U){let pe=.166*Math.max(ie-u,0)/(n-u)**2;for(let me=0;me<ue.length;me++){let Re=Math.sin(ue[me]),Ce=Math.cos(ue[me]),Ae=$[me+2][3+zt];we.set(Math.sin(ae)*(Ce+.35*Re)+pe*Re,Re,fe*Math.cos(ae)*Ce).normalize(),re.attributes.normal.setXYZ(Ae,we.x,we.y,we.z)}}r&&(w.push(...b.slice(k)),re.userData.fullCount=b.length,re.setIndex(b.concat(w)),re.setDrawRange(b.length,w.length));let Ie=g&&!f?Oo(3,e,i,r):re;re.setAttribute("aVanPosition",Ie.attributes.position),re.setAttribute("aVanNormal",Ie.attributes.normal),re.setAttribute("aVanPart",Ie.attributes.aPart);for(let[$,fe]of[["aPose",4],["aStyle",3]]){let ae=new Vi(new Float32Array(e*fe),fe);re.setAttribute($,ae.setUsage(Ep))}return re.instanceCount=1,re}function Hw(t){return new tt({uniforms:t,side:ft,vertexShader:`
      attribute vec4 aPose;
      attribute vec3 aStyle;
      attribute vec3 aVanPosition,aVanNormal;
      attribute float aVanPart;
      attribute float aPart;
      varying vec3 vWorld,vNormal,vLocal;
      varying vec2 vStyle;
      flat varying float vPart;
      void main(){
        vec2 axis=aPose.zw;
        mat2 turn=mat2(axis,vec2(-axis.y,axis.x));
        vLocal=mix(position,aVanPosition,aStyle.z);
        vec3 N=mix(normal,aVanNormal,aStyle.z);
        vWorld.xz=aPose.xy+turn*vLocal.xz;
        vWorld.y=vLocal.y*aStyle.y;
        vNormal.xz=turn*N.xz;
        vNormal.y=N.y;
        vStyle=aStyle.xy;
        vPart=mix(aPart,aVanPart,aStyle.z);
        gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
      }
    `,fragmentShader:`
      uniform float uHaze,uStreets;
      varying vec3 vWorld,vNormal,vLocal;
      varying vec2 vStyle;
      flat varying float vPart;
      ${Ut}
      ${Pu}
      ${Cr}
      void main(){
        revealLayer(uStreets);
        vec3 V=vWorld-cameraPosition,d=normalize(V);
        vec3 n=faceforward(normalize(vNormal),d,vNormal);
        vec3 r=reflect(d,n);
        float fresnel=pow(1.-clamp(-dot(n,d),0.,1.),4.);
        vec3 sky=sampleSky(normalize(vec3(r.x,max(.01,r.y),r.z)),vPart==1.?1.:2.);
        sky*=mix(.14,1.,smoothstep(-.14,.12,r.y));
        float k=vStyle.x;
        vec3 paint=enamel[int(k+.5)];
        vec3 sun=normalize(vec3(-.6,.075,.8));
        float up=clamp(n.y,0.,1.);
        vec3 sideLight=vec3(.068,.063,.058)+vec3(.068,.037,.018)*max(0.,dot(n,sun));
        vec3 light=mix(sideLight,roofLight,up);
        vec3 gloss=sky+vec3(1.,.61,.32)*pow(max(0.,dot(r,sun)),100.)*1.6;

        float rim=(1.-up)*(.008+.095*fresnel);
        vec3 c=paint*light+rim*gloss/(1.+gloss);
        if(vPart==1.)c=vec3(.009,.013,.019)+gloss*(.20+.48*fresnel);
        if(vPart==2.)c=vec3(.013,.014,.017)+sky*.018;
        if(vPart==3.)c=vec3(.007,.007,.008)*(.85+.35*n.y);
        if(vPart==4.)c=light*.125+sky*.032;
        c*=smoothstep(-.45,.49,vLocal.y);
        if(vPart==5.)c=vec3(3.9,3.35,2.52);
        if(vPart==6.)c=vec3(2.35,.055,.022);

        vec3 flatColor=roofColor(floor(k+.5));
        if(abs(vLocal.x+.25)<1.15&&abs(vLocal.z)<.72)flatColor=vec3(.012,.014,.02);
        c=mix(flatColor,c,smoothstep(0.,.62,vStyle.y));
        gl_FragColor=vec4(applyHaze(c,V,uHaze),1.);
      }
    `})}var Iu=210;function Cg(t,e,i,r){let a=r?20:40,{routes:n,lanes:o}=wg(t,e,Iu);Eg(o,t.lamps,e,Iu);let s=Tg(o,a,Iu),l=new Kt(s.styles.pixels,s.styles.width,Math.max(1,o.length),Sr,Hi);l.needsUpdate=!0;let c=new Kt(s.styles.paths,s.styles.columns,Math.max(1,o.length),ri,Hi);c.needsUpdate=!0;let h=new Float32Array(24),d=Hw(i),u=[0,1,2].map(x=>{let S=new $e(Oo(x,a,r,!0),d);return S.frustumCulled=!1,S.renderOrder=15,S}),p=new Ze,f=new Di,g=new Float64Array(u.length),m=(r?18e3:65e3)*3;function v(x,S=!1){x.updateWorldMatrix(!0,!1),p.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),f.setFromProjectionMatrix(p);let _=210*x.projectionMatrix.elements[5];g.fill(1/0);for(let E=0;E<f.planes.length;E++){let y=f.planes[E];y.normal.toArray(h,4*E),h[4*E+3]=y.constant}let b=s.update(i.uTime.value,x.position,_,h);for(let E=0;E<u.length;E++)u[E].geometry.instanceCount=0;for(let E=0;E<b;E++){let y=s.cars[E],M=Math.min(y.shape,2);g[M]=Math.min(g[M],y.distance);let A=u[M].geometry,T=A.instanceCount++;A.attributes.aPose.setXYZW(T,y.x,y.z,y.dx,y.dz),A.attributes.aStyle.setXYZ(T,y.kind,y.lift,+(y.shape===3))}let w=m;for(let E=0;E<u.length;E++){let y=u[E],M=y.geometry;if(y.visible=S||M.instanceCount>0,!M.instanceCount)continue;let A=M.userData.fullCount;w-=(M.index.count-A)*M.instanceCount,M.attributes.aPose.needsUpdate=!0,M.attributes.aStyle.needsUpdate=!0}for(let E=0;E<u.length;E++){let y=0;for(let U=1;U<u.length;U++)g[U]<g[y]&&(y=U);if(g[y]===1/0)break;let M=u[y].geometry,A=M.userData.fullCount,T=M.index.count-A,P=M.drawRange.start===0,z=(A-T)*M.instanceCount,N=g[y]<(P?50:42)&&z+(P?0:A-T)<=w;M.setDrawRange(N?0:A,N?A:T),N&&(w-=z),g[y]=1/0}}return{meshes:u,update:v,routes:n,roadUniforms:{...i,uLanes:{value:c},uFleet:{value:l},uTraffic:{value:s.limits},uRoadPlanes:{value:h}}}}var kw=0,Gw=3,Pg=`
  uniform float uHaze,uCity;
  ${Cr}
  const vec3 SUN=normalize(vec3(-.60,.075,.80));
  vec3 lightOutdoors(vec3 color,vec3 n,float y){
    float facing=.5+.5*dot(n.xz,SUN.xz),lit=max(dot(n,SUN),0.)*smoothstep(4.,34.,y);
    vec3 ambient=vec3(.112,.107,.136)+vec3(.085,.052,.030)*facing+vec3(.150,.140,.158)*max(n.y,0.);
    return color*(ambient*mix(.55,1.,smoothstep(0.,14.,y))+vec3(.74,.39,.22)*lit);
  }
`,Vw=`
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
`,Ww=`
  varying vec2 vUv;
  varying vec3 vWorldPosition;
  varying vec3 vNormal,vColor;
  varying vec4 vHouse;
  ${ar}
  ${Ut}
  ${Pg}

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
`,Xw=`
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
`,jw=`
  varying vec3 vWorldPosition;
  varying vec3 vNormal;
  varying vec4 vPaint;
  ${ar}
  ${Ut}
  ${Pg}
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
`,Ll=(t,e,i)=>new Vi(t,e,i);function qw({wallEnds:t,wallHeights:e,wallPaint:i,wallMarks:r},a,n){let o=new ra,s=l=>l.subarray(a*4,(a+n)*4);return o.setAttribute("position",new Ue([0,0,0,1,0,0,1,1,0,0,1,0],3)),o.setIndex([1,0,3,1,3,2]),o.setAttribute("aEnds",Ll(s(t),4)),o.setAttribute("aHeights",Ll(s(e),4)),o.setAttribute("aPaint",Ll(s(i),4,!0)),o.setAttribute("aMarks",Ll(s(r),4)),o.instanceCount=n,o}function Yw(t,e,i,r,a){let n=new ht,o=s=>s.subarray(e*4,(e+i)*4);return n.setAttribute("aPoint",new mt(o(t.solidPoints),4)),n.setAttribute("aPaint",new mt(o(t.solidPaint),4,!0)),n.setAttribute("aNormal",new mt(o(t.solidNormals),4,!0)),n.setIndex(new mt(t.solidIndex.subarray(r,r+a),1)),n}function Zw(t,...e){let i=new ti,r=new F;for(let[a,n,o,s]of e)for(let l=0;l<a.length;l+=4)i.expandByPoint(r.set(a[l+n]*t,o===null?0:a[l+o]*.1-10,a[l+s]*t));return i.isEmpty()?new Wi:(i.max.y=Math.max(i.max.y,400),i.getBoundingSphere(new Wi))}async function Lg(t,e,i,r){let a=[[Vw,Ww],[Xw,jw]].map(([h,d])=>new tt({uniforms:i,vertexShader:h,fragmentShader:d})),n=[],o=[],[s,l,c]=[0,0,0];for(let[h,d]of e.parts.entries()){await r();let u=qw(e,s,d.walls),p=Yw(e,l,d.solidPoints,c,d.solidIndex),f=u.attributes.aEnds.array,g=Zw(t.grid,[f,0,null,1],[p.attributes.aPoint.array,0,1,2]);[u,p].forEach((m,v)=>{m.boundingSphere=g;let x=new $e(m,a[v]);x.renderOrder=Gw,n.push(x),h===kw&&o.push(x)}),s+=d.walls,l+=d.solidPoints,c+=d.solidIndex}return{meshes:n,reflected:o}}function Ig({wallEnds:t,wallHeights:e},i){let r=new Map;for(let a=0;a<t.length;a+=4){let n=e[a+2]>e[a+1]?1:0,o=t[a+2*n]*i,s=t[a+2*n+1]*i,l=e[a+1+n]/10-10,c=Math.floor(o/80)*65536+Math.floor(s/80),h=r.get(c);(!h||h.h<l)&&r.set(c,{point:[o,s,0,0],h:l})}return[...r.values()]}function Dg(t,e,i,r,a,n){let[o,s]=e,c=t([-o*400,-s*400,0,0],0)[1]*a-n;if(!i)return c;for(let{point:h,h:d}of i){let u=-(h[0]*o+h[1]*s);if(u<0)continue;let p=h[0]*s-h[1]*o;if(p<-900||p>u*.55+2600)continue;let[f,g]=t(h,d),m=Math.max(0,Math.abs(f*a-r)-14);c=Math.min(c,g*a-n+m*m/(a*100))}return c}var Ri=95,da=6,Na=t=>t===2||t===7;function No(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Il(t){let e=[];for(let i=0;i<t.length;i+=2){let r=(i+2)%t.length,a=t[r+1]-t[i+1],n=t[i]-t[r];if(!a&&!n)continue;let o=1/0,s=-1/0;for(let l=0;l<t.length;l+=2){let c=a*t[l]+n*t[l+1];o=Math.min(o,c),s=Math.max(s,c)}e.push({x:a,z:n,lo:o,hi:s})}return{points:t,axes:e}}function $w(t,e,i){for(let r of t.axes){let a=e*r.x+i*r.z;if(a<r.lo-1e-7||a>r.hi+1e-7)return!1}return t.axes.length>=3}function Fg({axes:t},{points:e}){for(let{x:i,z:r,lo:a,hi:n}of t){let o=!0,s=!0;for(let l=0;l<e.length;l+=2){let c=i*e[l]+r*e[l+1];c>=a&&(o=!1),c<=n&&(s=!1)}if(o||s)return!0}return!1}function Dl(t,e,i,r,a,n,o){let s=r*n/2,l=a*n/2,c=-a*o/2,h=r*o/2;return{kind:t,x:e,z:i,dx:r,dz:a,length:n,width:o,...Il([e-s-c,i-l-h,e+s-c,i+l-h,e+s+c,i+l+h,e-s+c,i-l+h])}}function Fl(){let t=new Map;function e(o,s){return Math.floor(o/da)*65536+Math.floor(s/da)}function i(o,s=3.1){let{points:l}=o,c=1/0,h=-1/0,d=1/0,u=-1/0;for(let p=0;p<l.length;p+=2)c=Math.min(c,l[p]),h=Math.max(h,l[p]),d=Math.min(d,l[p+1]),u=Math.max(u,l[p+1]);if(!(c-s>Ri||h+s<-Ri||d-s>Ri||u+s<-Ri))for(let p=Math.floor(Math.max(-Ri,c-s)/da);p<=Math.floor(Math.min(Ri,h+s)/da);p++)for(let f=Math.floor(Math.max(-Ri,d-s)/da);f<=Math.floor(Math.min(Ri,u+s)/da);f++){let g=e(p*da,f*da);t.has(g)||t.set(g,[]),t.get(g).push(o)}}let r=[];function a(o,s){return t.get(e(o,s))||r}function n(o,s=!1){for(let l of a(o.x,o.z)){if(l.ring){if(Kw(o.x,o.z,l.points))return!0;continue}if(!(s&&l.layer===3&&o.kind==="stone")&&!Fg(o,l)&&!Fg(l,o))return!0}return!1}return{at:a,add:i,blocked:n}}function Du(t,e,i,r,a,n){return Math.min(t,i,a)<=Ri&&Math.max(t,i,a)>=-Ri&&Math.min(e,r,n)<=Ri&&Math.max(e,r,n)>=-Ri}function Kw(t,e,i){let r=!1;for(let a=0,n=i.length-2;a<i.length;n=a,a+=2){let o=i[a+1],s=i[n+1];o>e!=s>e&&t<i[a]+(i[n]-i[a])*(e-o)/(s-o)&&(r=!r)}return r}async function Jw(t,{wallEnds:e,solidPoints:i,solidIndex:r,parts:a},n,o){let s=0;for(let h=0;h<e.length;h+=4){if(h%32768===0&&await o(),h>0&&(e[h]!==e[h-2]||e[h+1]!==e[h-1])&&(s=h),e[s]===e[h+2]&&e[s+1]===e[h+3]){if(h-s>=8){let g=[];for(let m=s;m<=h;m+=4)g.push(e[m]*t,e[m+1]*t);n.add({points:g,ring:!0},0)}s=h+4}let d=e[h]*t,u=e[h+1]*t,p=e[h+2]*t,f=e[h+3]*t;Du(d,u,p,f,d,u)&&n.add(Il([d,u,p,f]))}let l=0,c=0;for(let h of a){await o();for(let d=c;d<c+h.solidIndex;d+=3){let u=l+r[d]*4,p=l+r[d+1]*4,f=l+r[d+2]*4,g=i[u]*t,m=i[u+2]*t,v=i[p]*t,x=i[p+2]*t,S=i[f]*t,_=i[f+2]*t;Du(g,m,v,x,S,_)&&n.add(Il([g,m,v,x,S,_]))}c+=h.solidIndex,l+=h.solidPoints*4}}async function Qw({grid:t,ground:e},i,r,a){let n=Fl(),o=Fl(),s=[];async function l(h,d){let u=h[d+"Points"],p=h[d+"Marks"],f=h[d+"Index"];if(f)for(let g=0;g<f.length;g+=3){g%24576===0&&await a();let m=f[g]*2,v=f[g+1]*2,x=f[g+2]*2,S=u[m]*t,_=u[m+1]*t,b=u[v]*t,w=u[v+1]*t,E=u[x]*t,y=u[x+1]*t;if(!Du(S,_,b,w,E,y))continue;let M=(b-S)*(y-_)-(w-_)*(E-S);if(Math.abs(M)<1e-6)continue;let A=d==="water"?4:p[m*2],T={layer:A,...Il([S,_,b,w,E,y])};if(n.add(T,0),A!==1&&A!==0&&o.add(T),!(!Na(A)&&A!==3))for(let P=0;P<6;P+=2){let z=(P+2)%6,N=T.points,U=4*f[g+P/2],H=4*f[g+z/2];if(p[U+1]!==p[H+1])continue;let B=N[P],W=N[P+1],G=N[z]-B,k=N[z+1]-W,V=Math.hypot(G,k),j=M>0?-1:1,q=G/V*j,se=k/V*j,oe=((B+N[z])*q+(W+N[z+1])*se)*.5,Z=Math.max(-Ri,oe-V/2),re=Math.min(Ri,oe+V/2);re<=Z||s.push({x:B+(Z-B*q-W*se)*q,z:W+(Z-B*q-W*se)*se,dx:q,dz:se,length:re-Z,k:A})}}}await l(e,"water"),await l(e,"ground"),await l(i,"streets"),await l(e,"site");function c(h,d){let u=n.at(h,d);for(let p=u.length-1;p>=0;p--)if($w(u[p],h,d))return u[p].layer;return-1}o.add(Dl("tower",0,0,1,0,28,24)),await Jw(t,r,o,a);for(let h of[i.lamps,i.trees])for(let d=0;d<h.length;d+=4){let u=h[d]*t,p=h[d+1]*t;if(Math.abs(u)>Ri+10||Math.abs(p)>Ri+10)continue;let f=h===i.trees?Math.max(1.6,h[d+2]*.052):.85;o.add(Dl("plant",u,p,1,0,f,f))}return{edges:s,layer:c,obstacles:o}}async function Og(t,e,i,r,a){let{edges:n,layer:o,obstacles:s}=await Qw(t,e,i,a),l=[],c=[],h=[];await a();let d=No(923),u=r?{car:6,bench:10,bin:10,hedge:21}:{car:14,bench:18,bin:18,hedge:42},p=r?72:89;function f(w,E,y,M,A,T){let{x:P,z,dx:N,dz:U}=w;return Dl(M,P+N*E-U*y,z+U*E+N*y,N,U,A,T)}function g(w){if(!u[w.kind]||Math.hypot(w.x,w.z)>p-3||o(w.x,w.z)!==1||s.blocked(w))return!1;for(let E=0;E<8;E+=2)if(o(w.points[E],w.points[E+1])!==1)return!1;return l.push(w),s.add(w),u[w.kind]--,!0}let m=[],v=Fl();for(let w of n){let E=Math.max(0,Math.min(w.length,-w.x*w.dx-w.z*w.dz));w.distance=Math.hypot(w.x+w.dx*E,w.z+w.dz*E)}n.sort((w,E)=>w.distance-E.distance);for(let[w,E]of n.entries()){w%48===0&&await a();let y=Math.ceil(E.length/1.05),M=E.length/y,A=!1;for(let T=0;T<y;T++){let P=(T+.5)*M;if(M<.08)continue;let z=f(E,P,.105,Na(E.k)?"stone":"rim",M-.012,.196),{x:N,z:U,dx:H,dz:B}=z;if(Math.hypot(N,U)>p||o(N+.15*B,U-.15*H)!==E.k)continue;let W=o(N,U);if(!(Na(E.k)&&Na(o(N-.24*B,U+.24*H)))&&!(W<0||W===4||Na(W)||!Na(E.k)&&(W===3||W===5))&&(!Na(E.k)&&W===1&&(A=!0),!(c.length>=(r?950:2100)||s.blocked(z,!0))))if(v.blocked(z)){let G=f(E,P,.105,z.kind,M*.84,.196);if(v.blocked(G))continue;v.add(G,.6),c.push(G)}else v.add(z,.6),c.push(z)}A&&m.push(E)}for(let w of c)s.add(w);await a();let x=m.map(w=>({edge:w,rank:d()})).sort((w,E)=>w.rank-E.rank);for(let{edge:w}of x)for(let E=Math.min(w.length/2,3);E<w.length;E+=5.65){let y=f(w,E,1.66,"car",5.45,2.64),{x:M,z:A,dx:T,dz:P}=y;o(M+4*P,A-4*T)===2&&g(y)}for(let w of m)for(let E=Math.min(w.length/2,8.5);E<w.length;E+=12+d()*5){let y=f(w,E,.83,"bench",2.24,1.02);l.some(M=>M.kind==="bench"&&Math.hypot(M.x-y.x,M.z-y.z)<11)||g(y)&&(g(f(w,E+1.68,.78,"bin",.72,.72))||g(f(w,E-1.68,.78,"bin",.72,.72)))}for(let w of m)for(let E=Math.min(w.length/2,2.1);E<w.length;E+=4.4+d()*2.2){if(d()<.18)continue;let y=f(w,E,.98,"hedge",3.65+d()*.64,1.28);g(y)||g(f(w,E,.91,"hedge",2.25,1.1))}await a();let S=Fl(),_=r?2900:12500;function b(w,E,y){if(h.length>=_||w*w+E*E>6084||o(w,E)!==1)return;let M=y?.19:.135,A=Dl("tuft",w,E,1,0,M*2,M*2);s.blocked(A)||S.blocked(A)||(S.add(A,.2),A.scale=y?1:.69,h.push(A))}for(let w of m)for(let E=d();E<w.length;E+=.22+d()*.48){let y=.45+d()**2*1.1;b(w.x+w.dx*E-w.dz*y,w.z+w.dz*E+w.dx*y,!0)}for(let w=0;w<_*4&&h.length<_;w++){w%2048===2047&&await a();let E=d()*128-64,y=d()*128-64;b(E,y,d()<.08)}return{items:l,curbs:c,grass:h}}async function Ng({items:t,curbs:e},i,r){let a=[],n=[],o=[],s=[],l=[],c=No(137),h=No(183),d,u=!0;function p(T,P,z,N,U=1){let{x:H,z:B,dx:W,dz:G}=d;a.push(H+W*T-G*z,P,B+G*T+W*z),o.push(H,B);for(let k=0;k<3;k++)n.push(Math.round(Math.min(1,N[k]*U)*255));return n.push(u?96:d.kind==="hedge"?255:0),a.length/3-1}function f(T,P,z,N){s.push(T,P,z,T,z,N)}function g(T,P,z,N,U,H,B){let W=N/2,G=H/2,k=a.length/3;for(let j of[0,U])for(let q of[-W,W])for(let se of[-G,G])p(T+q,P+j,z+se,B,j?1:.52);let V=k;f(V,V+2,V+6,V+4),f(V+1,V+3,V+7,V+5),f(V,V+1,V+5,V+4),f(V+2,V+3,V+7,V+6),f(V+4,V+5,V+7,V+6)}function m(){let T=d.kind==="stone",P=T?.145:.084,z=T?.096:.069,N=d.length*.5,U=.88+c()*.1,H=a.length/3;for(let B of[-N,N])p(B,0,-z,[.17,.145,.12]),p(B,P-.028,-z,[.56,.48,.39],U),p(B,P,-z+.025,[.94,.83,.68],U),p(B,P,z,[.73,.65,.56],U),p(B,0,z,[.24,.21,.18]);for(let B=H;B<H+4;B++)f(B,B+1,B+6,B+5);for(let B of[H,H+5])f(B,B+1,B+3,B+4)}let v=[.19,.175,.16],x=[.68,.34,.15];function S(){for(let T of[-.74,.74]){for(let P of[-.19,.19])g(T,0,P,.074,.4,.075,v);g(T,.34,0,.088,.08,.54,v),g(T,.4,.258,.065,.51,.06,v),g(T,.4,-.17,.05,.22,.05,v),g(T,.6,.02,.067,.045,.45,v)}for(let T=-1;T<=1;T++)g(0,.42,T*.164,1.98,.058,.15,x);for(let T of[.64,.79])g(0,T,.19,1.98,.126,.055,x)}function _(){g(0,0,0,.45,.69,.45,v);for(let T of[-1,1]){for(let P=-2;P<=2;P++)g(P*.09,.1,T*.236,.072,.53,.024,[.44,.24,.14]);g(0,.7,T*.22,.54,.045,.1,v),g(T*.22,.7,0,.1,.045,.34,v)}g(0,.69,0,.34,.02,.34,[.045,.04,.035])}function b(){let T=Math.floor(d.length/.55),P=i?6:9,z=i?3:5,N=.68+.34*c();for(let U=0;U<T;U++){let H=(U+.5-T/2)*(d.length-.94)/(T-1),B=N*(.84+.16*c()),W=.68+.32*c(),G=c()*Math.PI,k=a.length/3;for(let j=0;j<z;j++){let q=j/(z-1)*2.65-1.22;for(let se=0;se<P;se++){let oe=G+se*2*Math.PI/P,Z=Math.pow(Math.cos(q),.64)*(.74+.26*c()),re=(.464+.479*Math.sin(q)+.086*h())*B,ue=Math.cos(oe)*(-.6*d.dx+.8*d.dz)+Math.sin(oe)*(.6*d.dz+.8*d.dx),we=(.31+.69*re/B)*(.69+.44*c()),Ie=Math.max(0,ue)**4*Z;if(p(H+.46*Z*Math.cos(oe),re,.49*Z*Math.sin(oe),[.091+.157*Ie,.164+.064*Ie,.074+.013*Ie],W*we),j){let $=k+j*P+se,fe=k+j*P+(se+1)%P;f($-P,fe-P,fe,$)}}}let V=p(H,B,0,[.116,.177,.084],W);for(let j=0;j<P;j++)s.push(V,V-P+j,V-P+(j+1)%P);for(let j=0;j<(i?7:28);j++){let q=h()*Math.PI*2,se=.392*Math.sqrt(h()),oe=H+se*Math.cos(q),Z=se*Math.sin(q),re=B*(.97-.28*se/.45+.16*h()),ue=[.112,.185,.079],we=W*(.72+.5*h()),Ie=p(oe-.06,re-.11,Z,ue,we*.72);p(oe+.06,re-.12,Z+.06,ue,we*.76),p(oe,re+.066,Z-.03,ue,we),s.push(Ie,Ie+1,Ie+2)}}}let w=[[.74,.68,.57],[.12,.18,.26],[.43,.47,.49],[.49,.12,.08],[.12,.12,.14],[.22,.32,.31]];function E(){g(0,0,0,5.32,.023,2.53,[.31,.29,.26]);for(let q of[-1,1])g(2.51*q,.023,0,.074,.006,2.13,[.59,.52,.45]);let T=[.074,.07,.068],P=[.31,.29,.26],z=a.length/3;for(let[q,se]of[[-1,-1],[1,-1],[1,1],[-1,1]])p(q*2.39,.025,se*1.22,P),p(q*1.92,.025,se*.77,T);for(let q=0;q<8;q+=2){let se=z+q,oe=z+(q+2)%8;f(se,se+1,oe+1,oe)}f(z+1,z+3,z+5,z+7);let N=Math.floor(c()*4),U=l[N]??=Oo(N,1,!0),{position:H,normal:B,aPart:W}=U.attributes,G=w[Math.floor(c()*w.length)],k=c()<.5?1:-1,V=[G,[.158,.205,.26],[.12,.12,.13],[.067,.063,.06],[.58,.55,.49],[.43,.39,.33],[.38,.046,.023],G],j=a.length/3;for(let q=0;q<H.count;q++){let se=B.getX(q)*k,oe=B.getZ(q)*k,Z=(d.dx*se-d.dz*oe)*Mo[0]+(d.dz*se+d.dx*oe)*Mo[2],re=H.getY(q),ue=W.getX(q),we=.56+.37*Math.max(0,B.getY(q))+.31*Math.max(0,Z);p(H.getX(q)*k,re+.028,H.getZ(q)*k,ue===1?[.082+.24*Z*Z*re,.115+.13*re,.16+.12*re]:V[ue],we*Math.min(1,.48+re))}for(let q of U.index.array)s.push(j+q)}for(let[T,P]of e.entries())T%450===449&&await r(),d=P,m();u=!1;let y=s.length,M={car:E,hedge:b,bin:_,bench:S};for(let[T,P]of t.entries())T%6===0&&await r(),d=P,M[P.kind]();let A=new ht;return A.setAttribute("position",new Ue(a,3)),A.setAttribute("aColor",new zs(n,4,!0)),A.setAttribute("aCentre",new Ue(o,2)),A.setIndex(s),A.userData.curbCount=y,A}function Ug(t,e){let i=new ra,r=No(29),a=[],n=[],o=[],s=e?8:11;for(let h=0;h<s;h++){let d=2.4*h,u=.018+.072*r(),p=.014+.01*r(),f=Math.cos(d),g=Math.sin(d);a.push(u*f-p*g,0,u*g+p*f,u*f+p*g,0,u*g-p*f,.155*f,.23-u,.155*g)}let l=[],c=e?4:5;for(let h=0;h<c;h++){let d=h*2*Math.PI/c,u=(h+1)*2*Math.PI/c;l.push(.154*Math.cos(d),0,.154*Math.sin(d),.154*Math.cos(u),0,.154*Math.sin(u),0,.064,0)}l.push(...a.slice(l.length)),i.setAttribute("aSod",new Ue(l,3));for(let h of t){let d=r()*Math.PI*2;n.push(h.x,h.z,Math.cos(d),Math.sin(d)),o.push(h.scale*(.49+.51*r()),r())}return i.setAttribute("position",new Ue(a,3)),i.setAttribute("aPose",new Vi(new Float32Array(n),4)),i.setAttribute("aSize",new Vi(new Float32Array(o),2)),i.instanceCount=t.length,i}function eE({siteIndex:t,sitePoints:e,siteMarks:i},r,a,n){let o=new Map;for(let l=0;l<t.length;l+=3)if(i[t[l]*4]===1)for(let c=0;c<3;c++){let h=t[l+c],d=t[l+(c+1)%3],u=Math.min(h,d)*e.length+Math.max(h,d);o.delete(u)||o.set(u,[h,d])}let s=192/n;for(let[l,c]of o.values()){let h=e[2*l]*r,d=e[2*l+1]*r,u=e[2*c]*r,p=e[2*c+1]*r,f=u-h,g=p-d,m=f*f+g*g;if(!m)continue;let v=b=>Math.max(0,Math.floor((b+96-4)/s)),x=b=>Math.min(n,Math.ceil((b+96+4)/s)),S=x(Math.max(h,u)),_=x(Math.max(d,p));for(let b=v(Math.min(d,p));b<_;b++){let w=(b+.5)*s-96-d;for(let E=v(Math.min(h,u));E<S;E++){let y=(E+.5)*s-96-h,M=Math.max(0,Math.min(1,(y*f+w*g)/m)),A=Math.sqrt((y-f*M)**2+(w-g*M)**2),T=2*(b*n+E)+1;a[T]=Math.max(a[T],255*(1-A/4))}}}}function tE({items:t,curbs:e},i,{grid:r,ground:a}){let o=new Uint8Array(524288);eE(a,r,o,512);function s(c,h,d,u,p,f,g){let m=(p+f)*.5,v=(c+96)*512/192,x=(h+96)*512/192,S=Math.ceil(m*512/192);for(let _=Math.max(0,Math.floor(x)-S);_<=Math.min(511,x+S);_++)for(let b=Math.max(0,Math.floor(v)-S);b<=Math.min(511,v+S);b++){let w=(b+.5-v)*192/512,E=(_+.5-x)*192/512,y=(w*d+E*u)*2/p,M=(E*d-w*u)*2/f,A=Math.max(0,1-y*y-M*M),T=2*(_*512+b);o[T]=Math.max(o[T],g*A*A)}}for(let c of t)s(c.x+.14,c.z-.18,c.dx,c.dz,c.length*1.65,c.width*2.35,190);for(let c of e)s(c.x,c.z,c.dx,c.dz,2,.81,88);for(let c=0;c<i.length;c+=4){let h=i[c]*r,d=i[c+1]*r,u=i[c+2]/10;Math.abs(h)>100||Math.abs(d)>100||!u||(s(h+u*.16,d-u*.22,.6,-.8,u*1.25,u*.83,97),s(h,d,1,0,2.4,2.4,151))}let l=new Kt(o,512,512,Gi);return l.generateMipmaps=!0,l.minFilter=$t,l.magFilter=At,l.needsUpdate=!0,l}function zg(t,e,i){let r=new tt({uniforms:e,side:ft,vertexShader:`
      uniform float uDetail;
      varying vec3 vColor,vWorld;
      ${i?"attribute vec4 aPose; attribute vec2 aSize; attribute vec3 aSod;":"attribute vec4 aColor; attribute vec2 aCentre; varying float vHedge;"}
      void main(){
        ${i?`
        float d=distance(cameraPosition,vec3(aPose.x,0.,aPose.y));
        float k=uDetail*(1.-smoothstep(38.,56.,d));
        vec2 axis=aPose.zw;
        vec3 leaf=aSize.x>.76?aSod:position;
        vWorld.xz=aPose.xy+mat2(axis,vec2(-axis.y,axis.x))*leaf.xz*aSize.x*k;
        vWorld.y=leaf.y*aSize.x*k;
        vColor=mix(vec3(.029,.039,.012),vec3(.076,.097,.032),leaf.y*4.65)*(.75+.46*aSize.y);
        `:`

        bool curb=aColor.a>.25 && aColor.a<.5;
        float d=distance(cameraPosition.xz,aCentre);
        float k=curb?uDetail*(1.-smoothstep(64.,87.,d)):1.;
        vWorld=position;
        vWorld.xz=mix(aCentre,position.xz,smoothstep(0.,.24,k));
        vWorld.y*=k;
        vHedge=aColor.a;
        vColor=aColor.rgb*vec3(.126,.116,.103);
        `}
        gl_Position=k<=0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vWorld,1.);
      }
    `,fragmentShader:`
      uniform float uHaze,uStreets;
      ${Cr}
      varying vec3 vColor,vWorld;
      ${Ut}
      ${i?"":ar+"varying float vHedge;"}
      void main(){
        revealLayer(uStreets);
        vec3 c=vColor;
        ${i?"":`
        if(vHedge>.5){
          vec2 uv=vWorld.xz+vWorld.y*vec2(.73,-.84);
          float detail=1.-smoothstep(.028,.12,length(fwidth(uv)));
          float buds=valueNoise(uv*16.)-.5;
          float shade=valueNoise(uv*5.)-.5;
          c*=1.+shade*.42+detail*buds*vec3(.75,.56,.27);
        }
        `}
        gl_FragColor=vec4(applyHaze(c,vWorld-cameraPosition,uHaze),1.);
      }
    `}),a=new $e(t,r);return a.frustumCulled=!1,a.renderOrder=15,a}async function Bg(t,e,i,r,a,n,o){let s=performance.now();async function l(){performance.now()-s<4||(await o(),s=performance.now())}let c=await Og(t,e,i,n,l),h=a.uDetail??{value:0},d={...a,uDetail:h,uShade:{value:tE(c,e.trees,t)}};await o();let u=new $e(r.geometry,Do(d,!1,!0));u.renderOrder=r.renderOrder,u.frustumCulled=!1;let p=zg(await Ng(c,n,l),d,!1);await o();let f=Ug(c.grass,n),g=(n?6e4:25e4)*3-p.geometry.index.count;f.instanceCount=Math.min(f.instanceCount,Math.max(0,Math.floor(g/f.attributes.position.count)));let m=zg(f,d,!0),v=f.instanceCount;f.instanceCount=Math.min(1,v);let x=[u,p,m],S=Tt(15);function _(w,E){let y=w.x*w.x+w.z*w.z,M=E&&w.y<S&&y<1600;r.visible=!M,u.visible=M;let A=p.geometry,T=M?0:A.userData.curbCount;A.setDrawRange(T,A.index.count-T),p.visible=A.drawRange.count>0,f.instanceCount=M?v:0,m.visible=f.instanceCount>0,h.value=M?Math.min(1,(S-w.y)/10,(40-Math.sqrt(y))/11):0}let{curbCount:b}=p.geometry.userData;return p.geometry.setDrawRange(b,p.geometry.index.count-b),{meshes:x,update:_}}function Hg({ground:{waterPoints:t,waterIndex:e},grid:i,waterLevel:r}){let a=new Di,n=new Float64Array(t.length/2),o=new Float64Array(n.length);for(let u=0;u<n.length;u++)n[u]=t[u*2]*i,o[u]=t[u*2+1]*i;let s=new Float64Array(18),l=new Float64Array(18),c=new Uint8Array(n.length),h=.01,d=new Uint8Array(n.length);for(let u of e)d[u]=1;return u=>{let{planes:p}=a.setFromProjectionMatrix(u),f=63;for(let g=0;g<n.length;g++){let m=0;for(let v=0;v<6;v++){let{normal:x,constant:S}=p[v];x.x*n[g]+x.y*r+x.z*o[g]+S<-h&&(m|=1<<v)}if(!m&&d[g])return!0;c[g]=m,f&=m}if(f)return!1;for(let g=0;g<e.length;g+=3){let m=e[g],v=e[g+1],x=e[g+2];if(c[m]&c[v]&c[x])continue;s[0]=n[m],s[1]=o[m],s[2]=n[v],s[3]=o[v],s[4]=n[x],s[5]=o[x];let S=6;for(let{normal:_,constant:b}of p){let w=_.y*r+b+h,E=0,y=s[S-2],M=s[S-1],A=_.x*y+_.z*M+w;for(let P=0;P<S;P+=2){let z=s[P],N=s[P+1],U=_.x*z+_.z*N+w;if(A<0!=U<0){let H=A/(A-U);l[E++]=y+(z-y)*H,l[E++]=M+(N-M)*H}U>=0&&(l[E++]=z,l[E++]=N),y=z,M=N,A=U}if(!E){S=0;break}S=E;let T=s;s=l,l=T}if(S)return!0}return!1}}var iE=lt?[512,256]:[1024,512];function kg(t,e){let{waterPoints:i,waterIndex:r}=t.ground,a=new ht;a.setAttribute("aPoint",new mt(i,2)),a.setIndex(new mt(r,1));let n=new Ct(...iE,{samples:4,type:Gt,generateMipmaps:!0,minFilter:$t}),o=new Ze;Object.assign(e,{uMirror:{value:n.texture},uMirrorMatrix:{value:o}});let s=new $e(a,new tt({uniforms:e,side:ft,depthWrite:!1,vertexShader:`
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
        ${ar}
        ${Ut}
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
      `}));return s.frustumCulled=!1,s.renderOrder=11,{mesh:s,updateMirror:rE(t,n,o,e.uPixelSize)}}function rE(t,e,i,r){let{waterLevel:a}=t,n=Hg(t),o=new ta,s=new Er,l=new Ze,c=new Ze,h=!1,d=0,u=new it;return{add(...p){for(let{geometry:f,material:g}of p){let m=new $e(f,g);m.frustumCulled=!1,o.add(m)}h=!1},render(p,f){if(f.updateMatrixWorld(),l.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),h&&l.equals(c)&&r.value===d||!n(l))return;let g=r.value;s.aim(f,a,i);let m=p.getRenderTarget(),v=p.getClearAlpha();p.getClearColor(u);let{autoClear:x}=p;h=!1;try{p.setClearColor(0,0),p.setRenderTarget(e),p.autoClear=!0,r.value=2*Math.tan(f.fov*Math.PI/360)/e.height,p.render(o,s.camera),c.copy(l),d=g,h=!0}finally{r.value=g,p.autoClear=x,p.setRenderTarget(m),p.setClearColor(u,v)}}}}function aE({grid:t},{trees:e},i){let r=[];for(let n=0;n<e.length;n+=4){let[o,s,l,c]=e.subarray(n,n+4),h=l/10,d=Math.abs(o*31+s*17)%97/97;r.push([o*t,-.1,s*t,h*.95,h,c,d,0])}let{mesh:a}=Ru(r,i,!0);return a.renderOrder=4,a}function Gg(t,e){Object.assign(e,{uDetail:{value:0},uGrid:{value:t.grid},uHaze:{value:t.haze},uEdge:{value:t.edge},uWaterLevel:{value:t.waterLevel}});let i=new Ht,r=kg(t,e),a,n=!1,o,s,l,c=Do(e),h=Pl("site",t.ground,c);return i.add(Pl("ground",t.ground,c),h,r.mesh),{group:i,async createStreets(d,u){let p=await t.readStreets(d);if(!p)return null;await d(),s=p;let f=Cg(p,t.grid,e,u),g=Pl("streets",p,Do(f.roadUniforms,!0));return g.geometry.setAttribute("aRoute",new mt(f.routes,1)),await d(),{roads:g,cars:f.meshes,startTraffic(m){a=f,n=m},lamps:Rg(p.lamps,e),trees:aE(t,p,e)}},reflect:(...d)=>r.updateMirror.add(...d),async createBuildings(d){let u=await t.readBuildings(d);return l=u,u&&(t.roofs=Ig(u,t.grid)),u&&Lg(t,u,e,d)},async createCourtyard(d,u){let p=s,f=l;if(s=l=null,!p||!f)return null;let g=await Bg(t,p,f,h,e,u,d);return{meshes:g.meshes,start(m){if(!m)o=g;else{let v=g.meshes[0];v.onAfterRender=()=>{o=g,v.onAfterRender=()=>{}}}}}},beforeDraw(d,u,p){a?.update(u,n),n=!1,o?.update(u.position,p),r.updateMirror.render(d,u)}}}function Vg(t,e,i){let r=new Ct(e,e/2,{...cr(t),generateMipmaps:!0,minFilter:$t,magFilter:At,wrapS:ki,depthBuffer:!1}),a=new $e(new Yi(2,2),new tt({vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",uniforms:{uPhotoSunset:{value:i&&i[0]},uPhotoEast:{value:i&&i[1]}},fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uPhotoSunset,uPhotoEast;
        ${Rm}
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
      `,depthTest:!1,toneMapped:!1}));a.frustumCulled=!1;let n=new ta;n.add(a);let o=t.getRenderTarget();return t.setRenderTarget(r),t.render(n,new Ta),t.setRenderTarget(o),r.texture.colorSpace=pn,r.texture.mapping=eo,r.texture}function Wg(t){let e=new $e(new Yh(1,48,16,0,2*Math.PI,0,1.63),new tt({uniforms:{uSkyMap:{value:t}},side:Mi,depthWrite:!1,vertexShader:`
        varying vec3 vDirection;
        void main(){
          vDirection=position;
          vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);
          gl_Position=p.xyww;
        }
      `,fragmentShader:`
        varying vec3 vDirection;
        ${Ut}
        void main(){
          vec3 d=normalize(vDirection);
          d.y=max(d.y,.004);
          gl_FragColor=vec4(sampleSky(d,0.),1.);
        }
      `}));return e.frustumCulled=!1,e.renderOrder=10,e}function Xg(t,e,i){let r=i?120:176,a=new Ei(.15,1,.46),n=new fo(a,new tt({uniforms:e,vertexShader:`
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
          ${Ut}
          void main(){
            vec3 N=normalize(vNormal);
            float s=max(dot(N,normalize(vec3(-.6,.075,.8))),0.);
            vec3 c=vec3(.045,.045,.075)+vec3(.55,.24,.13)*s+vec3(1.,.52,.22)*1.5*exp(-vHalfHeight*3.2);
            gl_FragColor=vec4(applyHaze(c,vWorldPosition-cameraPosition,5200.),1.);
          }
        `}),r),o=new Fi;for(let s=0;s<r;s++){let l=s/r*Qe,[c,h,d,u]=hr(l),p=l/Qe*2*Math.PI,f=6.2+3*Math.sin(2*p+9)+1.1*Math.sin(3*p-4.6),g=Dt(l,37)*.55;o.position.set(c+d*g,am-.05+f/2,h+u*g),o.rotation.y=Math.atan2(d,u),o.scale.set(1,f,1),o.updateMatrix(),n.setMatrixAt(s,o.matrix)}t.add(n)}function jg(t,e,i){let r=[],a=[],n=[],o=[],s=[],l=i?72:104;for(let h=1;h<=36;h++){let d=Tt(h)-.04,u=h===1?6.3:3.28,p=null,f=[];for(let g=0;g<=l;g++)f.push(g/l*Qe);f.push(20),f.sort((g,m)=>g-m);for(let g of f){let[m,v,x,S]=hr(Math.min(g,Qe-1e-4)),_=r.length/3;r.push(m,d,v,m,d+u,v),a.push(x,0,S,x,0,S),n.push(g,0,g,u),o.push(h,h),p!==null&&s.push(p,_,p+1,_,_+1,p+1),p=_}}let c=sa(r,null,s,{aFloor:[o,1],aGlassCoords:[n,2]});c.setAttribute("normal",new Ue(a,3)),t.add(new $e(c,new tt({uniforms:e,vertexShader:`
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
            ${ar}
            ${Ut}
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
          `})))}function qg(t,e,i){let r=i?120:208,a=[1,.6,.3],n=[],o=[],s=[],l=[],c=(f,g,m,v,x)=>(n.push(f,g,m),o.push(...v),s.push(x),n.length/3-1),h={positions:[],floors:[],indices:[],sides:[]},d={positions:[],floors:[],indices:[],sides:[],stations:[]};for(let f=2;f<=37;f++){let g=Tt(f)-.04,m=g-.3,v=f===37,x=null,S=null,_=null;for(let b=0;b<=r;b++){let w=b/r*Qe,[E,y,M,A]=hr(w),T=Dt(w,f)*(v?1.12:1),P=V=>E+M*V,z=V=>y+A*V,N=[.8,.76,.72],U=Zs(M,0,A).map((V,j)=>V*N[j]),H=V=>a.map(j=>j*.62*Math.exp(-V/2.1)),B=V=>Zs(0,1,0).map((j,q)=>(j*.8+H(V)[q]*.4)*N[q]*.75),W=V=>Zs(M*.3,-1,A*.3).map((j,q)=>(j*.3+H(V)[q]*.55)*N[q]),G=[c(P(v?-12:-.4),g,z(v?-12:-.4),B(0),f),c(P(T*.45),g,z(T*.45),B(T*.45),f),c(P(T-.07),g,z(T-.07),B(T),f),c(P(T),g-.07,z(T),U,f),c(P(T),m+.09,z(T),U,f),c(P(T-.1),m,z(T-.1),W(T),f),c(P(T*.5),m,z(T*.5),W(T*.5),f),c(P(-.4),m,z(-.4),W(0),f)];if(x)for(let V=0;V<7;V++)l.push(x[V],x[V+1],G[V],G[V],x[V+1],G[V+1]);x=G;let k=h.positions.length/3;if(h.positions.push(P(T+.012),m+.08,z(T+.012),P(T+.012),m+.08,z(T+.012)),h.floors.push(f,f),h.sides.push(1,-1),S!==null&&h.indices.push(S,S+1,k,k,S+1,k+1),S=k,!v){let V=d.positions.length/3;d.positions.push(P(T-.12),g,z(T-.12),P(T-.12),g+1.05,z(T-.12)),d.floors.push(f,f),d.sides.push(0,1),d.stations.push(w,w),_!==null&&d.indices.push(_,V,_+1,V,V+1,_+1),_=V}}}let u=`
      varying vec3 vColor;
      varying float vFloor;
      varying vec3 vWorldPosition;
      uniform float uHotFloor,uSelected;
      ${Ut}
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
    `;t.add(new $e(sa(n,o,l,{aFloor:[s,1]}),new tt({uniforms:e,vertexColors:!0,vertexShader:p,fragmentShader:u,side:ft}))),t.add(new $e(sa(h.positions,null,h.indices,{aFloor:[h.floors,1],aSide:[h.sides,1]}),new tt({uniforms:e,side:ft,transparent:!0,depthWrite:!1,vertexShader:`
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
          `}))),t.add(new $e(sa(d.positions,null,d.indices,{aFloor:[d.floors,1],aSide:[d.sides,1],aStation:[d.stations,1]}),new tt({uniforms:e,side:ft,transparent:!0,depthWrite:!1,vertexShader:`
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
            ${Ut}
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
          `})))}var qt=t=>Number(t).toFixed(4);function Yg(t,e){let i=rr.floor,[r,a,n]=rr.cutout,[o,s]=rr.doubleHeight,l=1.5*Math.PI,c=Tt(i+1),h=rr.openDepths.map(G=>l+G-3);e.uPenthouseFloor={value:i},e.uUpperOpen={value:0};let d=`uniform float uPenthouseFloor,uUpperOpen;float ownFloor(float f,float u){return max(1.-step(.5,abs(f-u)),(1.-step(.5,abs(u-uPenthouseFloor)))*(1.-step(.5,abs(f-u-1.))));}
`;e.uOpenSpan={value:new Te},e.uChosenSpan={value:new Te(0,Qe)};let u=`uniform vec2 uChosenSpan;
    float selected(float s){
      if(s>uChosenSpan.y&&uChosenSpan.x<0.)s-=${qt(Qe)};
      return step(uChosenSpan.x,s)*step(s,uChosenSpan.y);
    }
`,p=[],f=(G,k,V,j)=>{if(!G[k].includes(V)){p.push(V.slice(0,60));return}G[k]=G[k].split(V).join(j)},g=(G,k)=>{G[k]=d+G[k]},m=null,v=null,x={};t.traverse(G=>{let k=G.material;if(!k||!k.isShaderMaterial)return;let V=G.geometry.attributes;if(V.aFloor&&V.color&&!G.isInstancedMesh)m=k,x.slabs=1,g(k,"fragmentShader"),f(k,"fragmentShader","max(1.-step(.5,abs(vFloor-uHotFloor)),1.-step(.5,abs(vFloor-uHotFloor-1.)))","max(ownFloor(vFloor,uHotFloor),ownFloor(vFloor-1.,uHotFloor))"),f(k,"fragmentShader","void main(){",`
          void main(){
            if(abs(vFloor-uPenthouseFloor-1.)<.5&&vWorldPosition.x>${qt(r-10)}&&vWorldPosition.x<${qt(a-10)}&&vWorldPosition.z>${qt(11-.5)}){
              float t=(vWorldPosition.x+10.)/${qt(Qe)}*6.2831853,wd=2.5+2.9*pow(.5+.5*sin(2.*t+${qt(i+1)}*.235+.4),1.25)+1.1*(.5+.5*sin(3.*t-${qt(i+1)}*.16+1.2));
              if(vWorldPosition.z<${qt(11-n)}+wd)discard;
            }
        `);else if(V.aSide&&V.aStation)v=k,x.railing=1,f(k,"fragmentShader","void main(){",`
          void main(){
            if(vWorldPosition.y>${qt(c-.2)}&&vWorldPosition.y<${qt(c+1.2)}&&vStation>${qt(r)}&&vStation<${qt(a)})discard;
        `);else if(V.aSide&&V.aFloor)x.lightLine=1,g(k,"fragmentShader"),f(k,"fragmentShader","max(1.-step(.5,abs(vFloor-uHotFloor)),1.-step(.5,abs(vFloor-uHotFloor-1.)))","max(ownFloor(vFloor,uHotFloor),ownFloor(vFloor-1.,uHotFloor))");else if(V.aGlassCoords){x.glass=1,g(k,"fragmentShader"),f(k,"fragmentShader","if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;",`if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;if(abs(uOpenFloor-uPenthouseFloor)<.5){float sv=vUv.x>${qt(Qe/2)}?vUv.x-${qt(Qe)}:vUv.x;if(abs(fl-uPenthouseFloor)<.5&&sv>${qt(-h[0])}&&sv<${qt(20+h[0])})discard;if(abs(fl-uPenthouseFloor-1.)<.5&&(sv>${qt(o)}&&sv<${qt(s)}||uUpperOpen>.5&&sv>${qt(-h[1])}&&sv<${qt(20+h[1])}))discard;}`),k.fragmentShader=`uniform vec2 uOpenSpan;
`+k.fragmentShader;let j="if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;",q=`if(abs(fl-uOpenFloor)<.5){
        float s=uOpenSpan.x<0.&&vUv.x>${qt(Qe/2)}?vUv.x-${qt(Qe)}:vUv.x;
        if(abs(uOpenFloor-uPenthouseFloor)<.5){if(vUv.x>.0&&vUv.x<20.)discard;}
        else if(s>uOpenSpan.x&&s<uOpenSpan.y)discard;
      }`;f(k,"fragmentShader",j,q),f(k,"fragmentShader","float hot=1.-step(.5,abs(fl-uHotFloor));","float hot=ownFloor(fl,uHotFloor)*selected(vUv.x);")}else V.aTree?(x.shrubs=1,g(k,"vertexShader"),f(k,"vertexShader","abs(aTree.z-uOpenFloor)<.5","ownFloor(aTree.z,uOpenFloor)>.5&&abs(uOpenFloor-uPenthouseFloor)<.5")):V.aFloor&&G.isInstancedMesh&&(x.planters=1,g(k,"vertexShader"),f(k,"vertexShader","abs(aFloor-uOpenFloor)<.5?0.:1.","ownFloor(aFloor,uOpenFloor)>.5&&abs(uOpenFloor-uPenthouseFloor)<.5?0.:1."))}),t.traverse(G=>{let k=G.material;if(!k?.isShaderMaterial)return;let V=G.geometry.attributes;if(V.aGlassCoords&&(k.fragmentShader=u+k.fragmentShader),k!==m&&(!V.aSide||!V.aFloor||V.aStation))return;let j=V.position.count,q=k===m?8:2,se=j/(q*36),oe=Float32Array.from({length:j},(re,ue)=>Math.floor(ue/q)%se*Qe/(se-1));G.geometry.setAttribute("station",new mt(oe,1)),k.vertexShader=`attribute float station;varying float vStation;
`+k.vertexShader,f(k,"vertexShader","void main(){","void main(){vStation=station;"),k.fragmentShader=u+`varying float vStation;
`+k.fragmentShader;let Z="max(ownFloor(vFloor,uHotFloor),ownFloor(vFloor-1.,uHotFloor))";f(k,"fragmentShader",Z,Z+"*selected(vStation)")});for(let G of["slabs","railing","lightLine","glass","shrubs","planters"])x[G]||p.push("нет слоя "+G);p.length;let S=[],_=[],b=[],w=[],E=c-.34,y=c-.04,M=[.3,.215,.165],A=[.36,.27,.215],T=(G,k)=>{G.forEach(([V,j],q)=>{let se=S.length/3;S.push(V,E,j,V,y,j),_.push(...k.map(oe=>oe*.8),...k),b.push(i+1,i+1),q&&w.push(se-2,se,se-1,se,se+1,se-1)})},P=G=>Dt(G,i+1),z=r-10,N=a-10,U=[];for(let G=0;G<=48;G++){let k=r+(a-r)*G/48;U.push([k-10,11+P(k)-n])}T([[z,11-.4],[z,11+P(r)-n]],M),T(U,A),T([[N,11+P(a)-n],[N,11-.4]],M);let H=(G,k,V)=>{let j=new ht;j.setAttribute("position",new Ue(G,3));for(let q in k)j.setAttribute(q,new Ue(k[q][0],k[q][1]));return j.setIndex(V),j},B=G=>{let k=Object.create(G);k.uniforms={};let V=new tt().copy(k);return V.uniforms=e,V};if(m&&t.add(new $e(H(S,{color:[_,3],aFloor:[b.map(()=>-9),1]},w),B(m))),v){let G=[],k=[],V=[],j=[],q=[];for(let[se,oe]of[[z,r],[N,a]]){let Z=P(oe)-.12,re=G.length/3;for(let[ue,we]of[[11,0],[11+Z,Z]])G.push(se,y,ue,se,y+1.05,ue),k.push(i+1,i+1),V.push(0,1),j.push(200+we,200+we);q.push(re,re+2,re+1,re+2,re+3,re+1)}t.add(new $e(H(G,{aFloor:[k,1],aSide:[V,1],aStation:[j,1]},q),B(v)))}let W=new $e(new Yi(N-z,.4),new tt({uniforms:e,vertexShader:"uniform float uOpenFloor,uPenthouseFloor;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position*(abs(uOpenFloor-uPenthouseFloor)<.5?0.:1.),1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.030,.027,.030,1.);}"}));W.position.set((z+N)/2,c-.19,11+.012),t.add(W)}var Uo=56;function nE(){let t=[],e=[];for(let i=2;i<=36;i++){let r=Tt(i)-.34,a=t.length/3;for(let n=0;n<=Uo;n++){let[o,s,l,c]=hr(n/Uo*Qe-1e-4*(n===Uo)),h=Dt(n/Uo*Qe,i);if(t.push(o,r,s,o+l*h,r,s+c*h,o+l*h,r+1.45,s+c*h,o,r+1.45,s,o,r+3.6,s),n)for(let d=0;d<4;d++){let u=a+(n-1)*5+d,p=u+5;e.push(u,p,u+1,p,p+1,u+1)}}}return new $e(sa(t,null,e,{}),new wi({side:ft}))}function Zg(t,e){let i=new Ht,r={uSkyMap:{value:t},uOpenFloor:{value:-1},uHotFloor:{value:-1},uSelected:{value:-1},uTime:{value:0},uGlowPower:{value:1},uPixelSize:{value:.001},uPlantAtlas:{value:null}};return qg(i,r,e),jg(i,r,e),Xg(i,r,e),vg(i,r,e),i.children.forEach(a=>{!a.renderOrder&&!a.material.transparent&&(a.renderOrder=a===i.userData.plants?2:1)}),Yg(i,r),{root:i,uniforms:r,pickMesh:nE(),floorOfFace:a=>2+Math.floor(a/(Uo*8))}}var $g=7e3,Ou=t=>En(`assets/42127434de/environment/${t}.webp`).then(e=>(e.colorSpace=ci,e.anisotropy=8,e),()=>null);function Ol(...t){let e=new Set;for(let i of t)i.traverse(({material:r})=>r?.isShaderMaterial&&e.add(r));for(let i of e){i.uniforms.uCompress=pi;let r=i.fragmentShader.replace(/\}\s*$/,"");i.fragmentShader=`uniform float uCompress;
${r}
if(any(isnan(gl_FragColor))||any(isinf(gl_FragColor)))gl_FragColor=vec4(0.,0.,0.,1.);
gl_FragColor.rgb=clamp(gl_FragColor.rgb,0.,40.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}}function oE(t){t.frustumCulled&&(t.frustumCulled=!1,t.onAfterRender=()=>{t.frustumCulled=!0,t.onAfterRender=()=>{}})}async function Kg(t,e,i,r){let{renderer:a,scene:n}=t,[o,s,l]=await Promise.all([r.track("sunset",bn(Ou("sky-sunset"),$g)),r.track("east",bn(Ou("sky-east"),$g)),r.track("sections",gg(dg,r))]),c=Vg(a,lt?2048:4096,o&&s&&[o,s]);r.done("sky"),await t.nextStep();let h=Zg(c,lt);r.done("tower"),await t.nextStep();let d=fg(h.uniforms,i,Et),u=Gg(l,h.uniforms);h.root.add(u.group),r.done("surroundings"),h.place=l,h.metersAboveWater=E=>Math.max(0,Math.round(E-l.waterLevel)),h.beforeDraw=E=>{d.beforeDraw(),h.root.userData.sortPlants(E.position);let y=t.app.mode;u.beforeDraw(a,E,y==="apartment"||y==="flight")},o?.dispose(),s?.dispose();let p=async(E,y)=>{e()?await t.drawBeforeShow(E):E.forEach(oE);for(let M of E)M.visible=!0;y?d.show(y):i()},f=()=>e()?t.nextStep():Aa(0),g=async(E,y)=>{for(let M of E)M.visible=!1;u.group.add(...E),await p(E,y)},m=async()=>{let E=await u.createStreets(f,lt);if(!E)return null;let{roads:y,lamps:M,trees:A,cars:T}=E;Ol(y,M,A,...T);let P=!e();return await g([y,M,...T],"streets"),E.startTraffic(P),u.reflect(M),r.done("streets"),A},v=async E=>{await l.cityFiles;let y=await Ou("plants");if(!y)return;e()&&(await t.nextStep(),await Pn(a,lt).upload(y,t.nextStep)),h.uniforms.uPlantAtlas.value=y,await p([h.root.userData.plants],"plants");let M=await E;M&&(await g([M],"trees"),r.done("trees"))},x=async()=>{let E=await u.createBuildings(f);E&&(Ol(...E.meshes),await g(E.meshes,"buildings"),u.reflect(...E.reflected),r.done("buildings"))};n.add(Wg(c),h.root),n.environment=null,Ol(n),r.done("scene");let S=m(),_=async()=>{let E=await u.createCourtyard(f,lt);if(E){Ol(...E.meshes);let y=!e();await g(E.meshes),E.start(y)}},b=pg(x(),S).then(async E=>{if(E.every(y=>y.status==="fulfilled"))try{await _()}catch{}return E}),w=Promise.allSettled([b,v(S)]);return{building:h,lateImages:w,nearCity:b,city:d}}var ot=(t,e,i)=>Math.min(i,Math.max(e,t)),wt=(t,e,i)=>t+(e-t)*i,Pr=t=>t*t*t*(t*(t*6-15)+10),Nl=(t,e)=>(t<e?t*t/(2*e):t-e/2)/(1-e/2),$i=t=>(t=ot(t,0,1),t*t*t*t*(35+t*(-84+t*(70-20*t)))),vi=(t,e)=>{let i=(e-t)%(2*Math.PI);return i>Math.PI&&(i-=2*Math.PI),i<-Math.PI&&(i+=2*Math.PI),i},Ni=(t,e,i,r,a,n,o)=>{let s=2/a,l=Math.exp(-s*o),c=ot(t[e]-r,-n*a,n*a),h=t[e]-c,d=(t[i]+s*c)*o;t[i]=(t[i]-s*d)*l,t[e]=h+(c+d)*l},Nu=(t,e,i,r)=>{let a=ot(r/i,0,1);return t*Pr(a)+e*i*a*(1-a*a*(6-a*(8-3*a)))};var Jg,Ki=(t,e=5200)=>{let i=be("#hint");i.textContent=t,i.classList.add("active"),clearTimeout(Jg),Jg=setTimeout(Ji,e)},Ji=()=>be("#hint").classList.remove("active");function Qg(t,e,i,r,a=!1){let o=[oi(0,0,0)],s=Math.acos(ot(e.dot(i),-1,1)),l=e.clone().cross(i).normalize(),c=u=>u<.06?u*u/.12:u-.03;for(let u=0;u<96;u++){let p=u/95,f=a?p<.5?c(p)/.94:1-c(1-p)/.94:p*p*(3-2*p);o.push(o[u].clone().add(e.clone().applyAxisAngle(l,s*f)))}let h=e.clone().add(i).length()*r/o[96].length(),d=t.clone().addScaledVector(e,-r);for(let u of o)u.multiplyScalar(h).add(d);return o.unshift(d.clone().addScaledVector(e,-h)),o.push(o[97].clone().addScaledVector(i,h)),{len:96*h,at:u=>{let p=ot(u/h,0,96),f=Math.min(95,Math.floor(p)),g=p-f,m=1-g;return o[f].clone().multiplyScalar(m*m*m/6).addScaledVector(o[f+1],(4-6*g*g+3*g*g*g)/6).addScaledVector(o[f+2],(4-6*m*m+3*m*m*m)/6).addScaledVector(o[f+3],g*g*g/6)}}}function Ul(t,e){let i=t.viewpoints.currentEntrance(),r=i.facing,a=r<0?Math.PI:0,n=_e=>oi(r*_e.x,_e.y,r*_e.z),o=_e=>{let Se=t.orbit.getView({..._e,azimuth:_e.azimuth+a});return{...Se,position:n(Se.position),target:n(Se.target)}},s=e?Math.abs(t.orbit.azimuthSpeed):0,l=vi(a,t.orbit.azimuth),c=e&&(s||t.orbit.elevationSpeed||t.orbit.zoomSpeed)?Math.min(.45,1.15/s):0,h=Math.min(c,.01/Math.abs(t.orbit.zoomSpeed)),d=vi(0,l+c*t.orbit.azimuthSpeed),u=ot(t.orbit.elevation+h*t.orbit.elevationSpeed,t.orbit.lowestElevation,.34),p=ot(t.orbit.zoom+h*t.orbit.zoomSpeed,.42,1),f=o({...t.orbit,azimuth:l}),g=c?o({...t.orbit,azimuth:d,elevation:u,zoom:p}):f,m=t.viewpoints.landingView(),v=n(t.viewpoints.toWorld(...m.position,m.eyeHeight??1.55)),x=Co(v,n(t.viewpoints.toWorld(...m.lookAt))),S=oi(v.x,v.y,11+Dt(i.station,t.selectedFloor)-.12),_=g.position.clone().sub(S),b=_.y;_.y=0;let w=Math.atan2(_.x,_.z),E=Pr(ot((Math.abs(d)-.9)/.67,0,1)),y=Pr(ot((Math.abs(d)-1.57)/1.57,0,1)),M=Math.sign(w),A=Pr(ot((1-p)/.55,0,1)),T=1.35*y*A;S.z+=T,_.z-=T;let P=Math.min(Math.abs(w),.94);for(let _e of la(t.selectedFloor)){let Se=_e-(r<0?Qe/2:0);if(Se<0||Se>20)continue;let[je,ke,vt]=Tr(_e,t.selectedFloor,.36),dt=je*r,Bt=ke*r,si=M*(dt-S.x),Ai=Bt-S.z;if(!(si<0))for(;P>0&&si*Math.cos(P)-Ai*Math.sin(P)-1.1*Math.abs(Math.cos(vt-M*P))-.6*Math.abs(Math.sin(vt-M*P))<1.34;)P-=.01}let z=M*Math.max(P,.7*y),N=oi(Math.sin(z),0,Math.cos(z)),U=43-21*y,H=_.clone().addScaledVector(N,-U),B=oi(0,0,0),W=Math.min(40,H.length()*.45),G=Math.max(y,E*A),k=W;if(G)for(let _e=0;_e<12;_e++){B.copy(H).addScaledVector(N,-k).normalize();let Se=Math.acos(ot(N.dot(B),-1,1));k=wt(W,25*(Math.tan(Se/2)+Se*.038),G)}let V=U+k,j=S.clone().addScaledVector(N,V);H.addScaledVector(N,-k),B.copy(H).normalize();let q=Qg(j,N,B,k,!0),se=U+q.len+H.length()-k,oe=b/se,Z=Math.hypot(1,oe),re=N.clone().setY(oe).normalize(),ue=oi(0,0,1),we=2.25,Ie=Qg(S,ue,re,we),$=S.z-v.z-we,fe=$+Ie.len+se*Z-we,ae=7+E*9,ie=Math.log1p(fe/ae),pe=e?3:(e?3.1:2.7)+E*(e?.8:.65)+y*(e?.9:.8),me=_e=>{if(_e<$)return v.clone().addScaledVector(ue,_e);if(_e-=$,_e<Ie.len)return Ie.at(_e);let Se=(_e-Ie.len+we)/Z,je=Se-V+k;return(je<0?S.clone().addScaledVector(N,Se):je<q.len?q.at(je):j.clone().addScaledVector(B,k+je-q.len)).setY(S.y+oe*Se)},Re=(_e,Se)=>_e<=0?0:_e>=Se?_e-Se/2:Se*(_e/Se)**3*(1-_e/Se/2),Ce=(_e,Se)=>(Re(_e,Se)-Re(_e-1+Se,Se))/(1-Se),Ae=new Ii().setFromQuaternion(Co(f.position,f.target),"YXZ"),L=new Ii().setFromQuaternion(x,"YXZ"),O=wt(z,M*.94,y),I=d+vi(d,O),K=vi(d,Ae.y),he=1e-6,ve=c?o({...t.orbit,azimuth:d,elevation:t.orbit.elevation+he*t.orbit.elevationSpeed,zoom:t.orbit.zoom+he*t.orbit.zoomSpeed}):f,C=f.position.clone().applyAxisAngle(Ao,-K).sub(g.position),R=ve.position.clone().sub(g.position).sub(C).multiplyScalar(h/he).add(C),X=c?(new Ii().setFromQuaternion(Co(ve.position,ve.target),"YXZ").x-Ae.x)/he:0,te=.36+.07*Math.log(_.length()/280),ce=oi(v.x,v.y,6),ge=n(t.viewpoints.windowPoint()),Me=oi(0,0,0),Y=new ei,Ee=m.lens?t.viewpoints.lensToFov(m.lens):t.walker.interiorFov(),De=(_e,Se,je)=>(Me.subVectors(ge,_e).applyQuaternion(Y.copy(Se).invert()),Me.multiplyScalar(-t.stage.height/(2*Me.z*Math.tan(je*Math.PI/360)))),He=De(f.position,Co(f.position,f.target),f.fov).y+f.offsetY,xe=-Math.atan(oe),Fe=new Ii(0,0,0,"YXZ"),We=.58-.12*E-.03*y+.025*(1-E)*Pr(ot((Math.abs(z)-.55)/.3,0,1)),et=ot(1.5-s,0,1),pt=2+Pr(ot((s-1.5)/1.8,0,1)),J=pt*c,ye=_e=>_e>=1?0:(1-_e)**3*(1+(3-pt)*_e+2*_e*_e*et),Pe=.32-.08*E,Ve=.52+(.06+.06*(1-p))*y,Xe=_e=>{let Se=_e*pe,je=Ce(_e,Pe),ke=ae*Math.expm1(ie*(1-je)),vt=me(ke),dt=Se<J?ye(Se/J):0,Bt=K*dt;if(dt){let jr=h===c?dt:ye(Se/(pt*h));vt.addScaledVector(C,jr).addScaledVector(R,jr*(1-jr)).applyAxisAngle(Ao,Bt)}if(s&&Se<.9){let jr=1-.02*(K*(1-dt))**2*(1-Pr(Se/.9));vt.x*=jr,vt.z*=jr}let si=Ce(ot(_e/.4,0,1),.38),Ai=Ce(ot((_e-te)/Ve+.5,0,1),.29-.025*y),yi=Ce(ot(1-(1-_e)/We,0,1),.35-.04*y),Ci=Math.atan2(ce.y-vt.y,Math.hypot(ce.x-vt.x,ce.z-vt.z)),ui=wt(d,I,wt(si,Ai,E))+(L.y-O)*yi+Bt,fr=X?Ae.x+X*(_e*pe-Re(_e*pe,.32)):Ae.x,Xr=wt(wt(fr,wt(Ci,xe,.33*y),si),L.x,yi),Ui=new ei().setFromEuler(Fe.set(Xr,ui,0)),zn=$i((je-.12*(1-y))/(.8-.33*y)),fa=wt(f.fov,Ee,zn),Ha=$i((ke-4)/11),Bn=Ha?De(vt,Ui,fa):Me.set(0,0,0),tc=f.offsetX*(1-si)+(.25+.36*y)*E*si*Ha*Bn.x,ic=(He*(1-si)-Bn.y)*Ha;return r<0&&(vt.x=-vt.x,vt.z=-vt.z,Ui.premultiply(new ei().setFromAxisAngle(Ao,a))),{position:vt,rotation:Ui,interiorWeight:zn,view:{fov:fa,offsetX:tc,offsetY:ic}}},Le=t.stage.camera.position.clone(),Be=t.stage.camera.quaternion.clone(),ee=Xe(e?0:1);return{release:J,pose:Xe,finalAzimuth:d+a,finalElevation:u,finalZoom:p,progress:0,duration:Et?.01:pe,isInward:e,positionOffset:Le.sub(ee.position),rotationOffset:Be.multiply(ee.rotation.clone().invert()),startAzimuth:t.orbit.azimuth}}var sE=.7,e0=1.2,zl=class{constructor(e){this.stage=e,this.picture=document.createElement("canvas"),this.picture.id="last-frame"}capture(){let{picture:e,stage:i}=this,{camera:r,canvas:a}=i;if(this.fading?.cancel(),e.width=a.width,e.height=a.height,!Et){let{elements:n}=r.projectionMatrix;for(let o of[0,1,4,5,8,9,12,13])n[o]/=e0;r.projectionMatrixInverse.copy(r.projectionMatrix).invert()}i.drawFrame(),e.getContext("2d",{alpha:!1}).drawImage(a,0,0),r.updateProjectionMatrix(),this.show(0),document.body.append(e),Et&&(this.fading=e.animate([{opacity:1},{opacity:0}],{duration:500,fill:"both"}),this.fading.onfinish=()=>this.remove())}show(e){if(!this.picture.width)return;let i=e/sE;if(i>=1){this.remove();return}let r=i*i*(3-2*i);this.picture.style.opacity=1-(i+r)/2,Et||(this.picture.style.transform=`scale(${e0**(1-Nl(i,.4))})`)}remove(){this.picture.remove(),this.picture.width=this.picture.height=0}};function t0(t){let e=null,i=new ei,r=new ei,a=()=>{let n=t.view;return n&&n.enabled?[n.offsetX/n.fullWidth,n.offsetY/n.fullHeight]:[0,0]};return{reset(){e=null},keep(){let[n,o]=a();e={position:t.position.clone(),rotation:t.quaternion.clone(),fov:t.fov,x:n,y:o,elapsed:0,duration:0}},apply(n,o,s,l){if(!e)return;let[c,h]=a();e.duration||(e.position.sub(t.position),e.rotation.multiply(t.quaternion.clone().invert()),e.fov-=t.fov,e.x-=c,e.y-=h,e.duration=Math.max(.05,Math.min(.7,o))),e.elapsed+=n;let d=1-Pr(Math.min(1,e.elapsed/e.duration));if(d<=0){e=null;return}t.position.addScaledVector(e.position,d),t.quaternion.premultiply(r.copy(i).slerp(e.rotation,d)),t.fov+=e.fov*d,t.setViewOffset(s,l,(c+e.x*d)*s,(h+e.y*d)*l,s,l)}}}var lE=6,cE=2.8,hE=.3,Bl=class{constructor(e){this.app=e,this.waiting=null,this.lastFrame=new zl(e.stage),this.veil=new $e(new Yi(20,3.24),new tt({uniforms:{uCompress:pi,uOpacity:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=vec2(uv.x*20.,uv.y*3.24);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
    `})),this.veil.renderOrder=6,this.veil.visible=!1,e.stage.scene.add(this.veil),this.scratchRotation=new ei,this.facing=new Ze,this.levelAngles=new Ii(0,0,0,"YXZ"),this.rotationSmoother=t0(e.stage.camera),addEventListener("resize",()=>{if(e.mode!=="flight"||!e.flight)return;e.orbit.measureLayout(),e.viewpoints.updateRoomViews(),this.rotationSmoother.keep();let{pose:i,release:r,finalAzimuth:a,finalElevation:n,finalZoom:o}=Ul(e,e.flight.isInward);Object.assign(e.flight,{pose:i,release:r,finalAzimuth:a,finalElevation:n,finalZoom:o})})}get isHolding(){return this.isWaiting&&Math.abs(this.app.orbit.azimuthSpeed)<.004}async enter(){let{app:e}=this,{loader:i,card:r}=e;if(e.mode!=="tower"||this.isWaiting||r.shownFloor!==e.selectedFloor)return;let{visit:a}=e.selection;if(clearTimeout(i.preloadTimer),!i.isReady(a)){let n=this.waiting={elapsed:0};e.orbit.isTurning=!1,i.state={...a,hasFailed:!1},r.updateEnterButton(),e.pageControls.syncHistory();let o=await i.request(a);if(this.waiting!==n)return;if(!o||e.mode!=="tower"||!i.isReady(a)){this.cancelWaiting();return}this.waiting=null}this.takeOff()}get isWaiting(){return!!this.waiting}cancelWaiting(){this.waiting&&(this.waiting=null,this.app.card.updateEnterButton(),this.app.pageControls.syncHistory())}stepWaiting(e){let{loader:i,selection:r,card:a}=this.app,{visit:n}=r;!this.waiting||i.cache.get(n.layoutId)?.isDownloading||(this.waiting.elapsed+=e,!(this.waiting.elapsed<15)&&(i.giveUp(n),this.cancelWaiting(),a.updateEnterButton()))}takeOff(){let{app:e}=this;e.floors.hover(-1),e.building.uniforms.uHotFloor.value=-1,e.viewpoints.updateRoomViews(),e.walker.path=null,e.walker.isSettling=!1,e.walker.onArrival=null,e.isLeaving=!1,e.orbit.apply(),e.orbit.isTurning=!1,e.flight=Ul(e,!0),Object.assign(e.flight,{elapsed:0,glow:0,pace:1}),e.setMode("flight"),be("#apartment-card").classList.remove("active")}setVeilGlow(e){let{app:i}=this,r=i.viewpoints.currentEntrance(),[a,n]=r.span,o=Math.max(0,a-(r.facing<0?Qe/2:0)),s=Math.min(20,n-(r.facing<0?Qe/2:0));this.veil.scale.x=(s-o)/20,this.veil.rotation.y=r.facing<0?Math.PI:0,this.veil.visible=e>.003,this.veil.material.uniforms.uOpacity.value=e,this.veil.position.copy(i.viewpoints.toWorld(r.facing*((o+s)/2-10),r.y-.28*r.facing,1.6))}reveal(){let{app:e}=this;e.building.uniforms.uOpenSpan.value.set(...e.viewpoints.currentEntrance().span),e.building.uniforms.uOpenFloor.value=e.selectedFloor,e.apartment.root.visible=!0}turnBack(){if(this.isWaiting)return this.cancelWaiting(),!0;let{flight:e}=this.app;return e?.isInward?(e.isReturning=!0,e.pace=Math.min(0,e.pace),!0):!1}advanceEntry(e,i){if(e.elapsed+=i,e.isReturning){let r=-Math.min(1,(e.progress+.004)/.09),a=e.progress<.12?.12:.45;e.pace+=(r-e.pace)*(1-Math.exp(-i/a))}return this.advanceVeil(e,i),i/e.duration*e.pace}advanceVeil(e,i){e.isReturning?e.glow*=Math.exp(-i/.25):e.isRevealed?e.glow=Math.max(0,e.glow-i/.8):(e.glow=Et?0:Math.min(1,e.glow+i/.32),(Et||e.glow===1)&&(e.isRevealed=!0,this.reveal())),this.setVeilGlow(e.isRevealed?e.glow*e.glow*(3-2*e.glow):e.glow)}leave(e){let{app:i}=this,{walker:r,navigation:a,orbit:n}=i;if(i.mode!=="apartment"||i.isLeaving)return;r.stopWalk(),i.input.pressedKeys.clear(),i.input.cancelGesture(),Ji(),r.apply(),this.lastFrame.capture(),a.isTwoLevel&&(a.currentZone=0),r.land(i.viewpoints.landingView()),r.cancelWelcome(),r.apply(),n.targetZoom=n.zoom,n.targetAzimuth=n.azimuth,n.targetElevation=n.elevation,n.azimuthSpeed=n.elevationSpeed=n.zoomSpeed=0;let o=i.flight=Ul(i,!1),s=i.viewpoints.windowPoint();for(;o.progress<.6&&o.pose(1-o.progress).position.distanceTo(s)<lE;)o.progress+=.005;o.positionOffset.set(0,0,0),Object.assign(o,{start:o.progress,elapsed:0,onFinish:typeof e=="function"?e:null}),i.setMode("flight")}departure(e,i){if(Et)return 1;e.elapsed+=i,this.lastFrame.show(e.elapsed);let r=Math.min(1,e.elapsed/cE);return wt(e.start,1,Nl(r,hE))}step(e){let{app:i}=this,r=i.flight;r.progress=r.isInward?ot(r.progress+this.advanceEntry(r,e),0,1):this.departure(r,e);let a=r.pose(r.isInward?r.progress:1-r.progress),n=r.isInward?1-$i(r.progress/.4):1-$i((r.progress-r.start)/.2);if(i.stage.camera.position.copy(a.position).addScaledVector(r.positionOffset,n),i.stage.camera.quaternion.copy(a.rotation),r.isInward)n&&Math.abs(r.rotationOffset.w)<1-1e-12&&(this.levelAngles.setFromQuaternion(i.stage.camera.quaternion.premultiply(this.scratchRotation.identity().slerp(r.rotationOffset,n))),this.levelAngles.z=0,i.stage.camera.quaternion.setFromEuler(this.levelAngles));else{let{position:l,up:c,quaternion:h}=i.stage.camera;this.facing.lookAt(l,i.viewpoints.windowPoint(),c),h.slerp(this.scratchRotation.setFromRotationMatrix(this.facing),n)}let o=i.stage.camera.position.distanceTo(i.viewpoints.windowPoint(1.5));i.stage.camera.near=ot(o*.06,.06,4);let s=a.interiorWeight;if(i.stage.camera.fov=a.view.fov,i.stage.camera.setViewOffset(i.stage.width,i.stage.height,a.view.offsetX,a.view.offsetY,i.stage.width,i.stage.height),i.stage.setInteriorExposure(s),r.isNearWindow=o<34,be("#altitude b").textContent=i.building.metersAboveWater(i.stage.camera.position.y-1.55*s),i.framesToDraw=2,r.isReturning&&r.progress<.0025){i.flight=null,this.setVeilGlow(0),i.orbit.azimuthSpeed=i.orbit.elevationSpeed=i.orbit.zoomSpeed=0,i.orbit.targetAzimuth=i.orbit.azimuth,i.orbit.targetElevation=i.orbit.elevation,i.orbit.targetZoom=i.orbit.zoom,i.orbit.idleTime=0,i.stage.setInteriorExposure(0),i.setMode("tower"),i.building.uniforms.uHotFloor.value=i.selectedFloor,i.card.show(i.selectedFloor);return}if(r.progress>=1)if(i.flight=null,this.setVeilGlow(0),r.isInward){i.orbit.azimuth=i.orbit.targetAzimuth=r.finalAzimuth,i.orbit.elevation=r.finalElevation,i.orbit.zoom=r.finalZoom,i.orbit.azimuthSpeed=i.orbit.elevationSpeed=i.orbit.zoomSpeed=0,i.orbit.targetElevation=i.orbit.elevation,i.orbit.targetZoom=i.orbit.zoom,i.stage.camera.clearViewOffset();let l=i.viewpoints.landingView();if(i.walker.land(l),i.setMode("apartment"),i.panel.showRoom(i.viewpoints.currentEntrance().room??i.navigation.roomAt(i.walker.x,i.walker.y)),!kr&&!Mn()){let c=i.apartment,h=i.navigation.roomAt?.(...i.viewpoints.welcomeView().position);setTimeout(()=>c.sharpen(i.stage.nextStep,()=>i.apartment===c&&i.mode==="apartment",h),700)}this.isWalkExplained||Ki(Sn?"Ведите пальцем, чтобы осмотреться. Нажмите на пол, чтобы подойти":"Тяните мышью, чтобы осмотреться. Нажмите на пол, чтобы подойти"),this.isWalkExplained=!0}else i.building.uniforms.uOpenFloor.value=-1,i.apartment.root.visible=!1,i.orbit.azimuth=i.orbit.targetAzimuth,i.setMode("tower"),i.floors.select(i.selectedFloor),r.onFinish&&r.onFinish()}};function Uu(t,e){let i=t/e;return i<.8?.54075:i<1.25?.42:.63}function i0({position:t,target:e,fov:i}){let r=t.x-e.x,a=t.z-e.z,n=t.y-e.y,o=Math.hypot(r,a),s=Math.hypot(o,n),l=1600/Math.tan(i*Math.PI/360);return([c,h,d,u],p,f=0)=>{let g=c+d*f-e.x,m=h+u*f-e.z,v=(g*r+m*a)/o,x=l/(s-(v*o+(p-e.y)*n)/s);return[Math.round(x*(g*a-m*r)/o),Math.round(1600-x*((p-e.y)*o-v*n)/s)]}}var Hl=class{constructor(e){this.app=e;let i=Uu(e.stage.width,e.stage.height),r=e.building.place.orbitElevation;if(this.lowestElevation=r-.03,Object.assign(this,{azimuth:i,elevation:r,targetAzimuth:i,targetElevation:r,zoom:1,targetZoom:1,idleTime:1,azimuthSpeed:0,elevationSpeed:0,zoomSpeed:0,direction:1,isTurning:!1}),this.upVector=oi(0,0,0),this.forwardVector=oi(0,0,0),this.scratchPoint=oi(0,0,0),this.cardTop=1e9,this.titleBottom=0,this.floorSpeed=0,window.ResizeObserver){let a=new ResizeObserver(()=>this.measureLayout());a.observe(be("#apartment-card")),a.observe(be("#intro"))}addEventListener("resize",()=>this.measureLayout()),this.measureLayout(),this.SPIN_SPEED=.105}orbitPoint(e,i,r,a){return oi(Math.sin(e)*Math.cos(i)*r,Math.max(4,a+Math.sin(i)*r),Math.cos(e)*Math.cos(i)*r)}projectTowerEnds(e,i,r,a,n=[0,142]){return this.forwardVector.copy(i).sub(e).normalize(),this.upVector.set(0,1,0).addScaledVector(this.forwardVector,-this.forwardVector.y).normalize(),n.map(o=>(this.scratchPoint.set(Math.sin(a)*12,o,Math.cos(a)*12).sub(e),this.scratchPoint.dot(this.upVector)/this.scratchPoint.dot(this.forwardVector)/r))}measureLayout(){let{app:e}=this,i=be("#intro");this.cardTop=be("#apartment-card").offsetTop-26,this.titleBottom=i.offsetTop+i.offsetHeight+12,e.framesToDraw=2}getView(e=this){let{app:i}=this,r=i.stage.width/i.stage.height<.8,a=iu.matches,n=Math.tan((r?36:35)*Math.PI/360),o=r?.54:i.stage.width/i.stage.height<1.25?.74:.85,s=ot((1-e.zoom)*1.5,0,1),l=wt(13,Tt(i.selectedFloor)+2,s),c=142/(2*n*o),h=oi(0,13,0),d=()=>{let[_,b]=this.projectTowerEnds(this.orbitPoint(e.azimuth,e.elevation,c,13),h,n,e.azimuth);return(b-_)/2/o};for(let _=0;_<3;_++)c*=d();let{orbitRadius:u=1/0}=i.building.place;if(c>u){c=u;for(let _=0;_<3;_++)n*=d()}let p=this.orbitPoint(e.azimuth,e.elevation,c*e.zoom,l),f=oi(0,l,0),[g,m]=this.projectTowerEnds(p,f,n,e.azimuth),v=-(g+m)/2*(1-s)*i.stage.height/2,x=this.projectTowerEnds(p,f,n,e.azimuth,[Tt(2)+(e.floor-2)*3.6])[0],S=a?Math.max(v+i.stage.height*.005,(1-x)*i.stage.height/2-this.cardTop):v-i.stage.height*.012*(1-s);return{position:p,target:f,fov:Math.atan(n)*360/Math.PI,offsetX:a?0:ru.matches?i.stage.width*.065:-i.stage.width*.05,offsetY:S,crownY:(1-m)*i.stage.height/2-S}}apply(){let{app:e}=this;e.opening&&(this.azimuth=this.targetAzimuth=Uu(e.stage.width,e.stage.height),this.floor=e.selectedFloor);let i=this.getView();(e.mode==="tower"||e.opening)&&e.floors?.scale.update(i,e.stage.width,e.stage.height),e.opening&&startupGuard.loader?.setView(i,e.stage.width,e.stage.height),document.body.classList.toggle("close-up",iu.matches?i.crownY<this.titleBottom:ru.matches&&this.zoom<.85),e.stage.camera.position.copy(i.position),e.stage.camera.fov=i.fov,e.stage.camera.near=4,e.stage.camera.setViewOffset(e.stage.width,e.stage.height,i.offsetX,i.offsetY,e.stage.width,e.stage.height),e.stage.camera.lookAt(i.target)}turn(e){let{app:i}=this;this.targetAzimuth=(this.isTurning?this.targetAzimuth:this.azimuth)+e*Math.PI/4,this.isTurning=!0,this.idleTime=0,this.direction=e,i.framesToDraw=2}step(e){let{app:i}=this;if(this.idleTime+=e,this.isHeld)Ni(this,"azimuth","azimuthSpeed",this.targetAzimuth,.07,14,e);else if(this.isTurning)Ni(this,"azimuth","azimuthSpeed",this.targetAzimuth,.45,9,e),Math.abs(this.targetAzimuth-this.azimuth)<.002&&Math.abs(this.azimuthSpeed)<.004&&(this.isTurning=!1);else{let a=lt?1-$i((this.idleTime-120)/4):1,n=Et||i.input.drag||i.flights.isWaiting?0:this.direction*this.SPIN_SPEED*$i((this.idleTime+.25)/1.1)*a,o=i.flights.isWaiting?.12:.8,s=Math.exp(-e/o);this.azimuth+=n*e+(this.azimuthSpeed-n)*o*(1-s),this.azimuthSpeed=n+(this.azimuthSpeed-n)*s,lt&&i.flights.isHolding&&!i.input.drag&&(this.azimuthSpeed=0),this.targetAzimuth=this.azimuth}let r=this.isHeld?.07:.3;return Ni(this,"elevation","elevationSpeed",this.targetElevation,r,9,e),Ni(this,"zoom","zoomSpeed",this.targetZoom,.28,9,e),Et?this.floor=i.selectedFloor:Ni(this,"floor","floorSpeed",i.selectedFloor,.2,99,e),Math.abs(this.azimuthSpeed)+Math.abs(this.elevationSpeed)+Math.abs(this.zoomSpeed)+Math.abs(this.floorSpeed)>4e-4}start(){this.floor=this.app.selectedFloor,this.idleTime=2,this.azimuthSpeed=0}};var Fn=Math.PI/3,za=59*Math.PI/180,zo=10*Math.PI/180,l0=.8,zu=[1.45,1.6],uE=7.6,dE=290*Math.PI/180,Bu=.48,r0=.05,Dn=1/120,pE=1,a0=.7,fE=.37,xi=120,Ua=2*Math.PI/xi,n0=20,pa={turn:.3,hurry:.03,slow:.1,side:.1,stand:1.5,stair:1.6,back:1},c0=t=>$i((t-zu[0])/(zu[1]-zu[0])),kl=(t,e,i)=>{let r=1;for(;r<t.length-1&&e[r]<i;)r++;let a=ot((i-e[r-1])/Math.max(1e-9,e[r]-e[r-1]),0,1);return[wt(t[r-1][0],t[r][0],a),wt(t[r-1][1],t[r][1],a),r]};function mE(t,e,i){let r=[0];for(let l=1;l<t.length;l++){let[c,h]=[t[l-1],t[l]];r.push(r[l-1]+Math.hypot(h[0]-c[0],h[1]-c[1]))}let a=r.at(-1),n=Math.max(1,Math.ceil((a-i)/fE)),o=(a-i)/n,s=[];for(let l=0;l<n;l++){let c=i+l*o,h=kl(t,r,c-.2),d=kl(t,r,c+o+.2),u=kl(t,r,c+o),p=e[u[2]];for(let f=kl(t,r,c)[2];f<u[2];f++)p=Math.min(p,e[f]);s.push({length:o,speed:p,end:c+o,point:u,isStair:t[u[2]][2]===2,heading:Math.atan2(d[0]-h[0],d[1]-h[1])})}return{sections:s,total:a}}function gE(t,e,i){let r=t.length,a=new Int8Array((r+1)*xi),n=(pa.turn+(1+pa.stand)/za)*Ua,o=new Float64Array(xi).fill(1/0);o[0]=0;let s=new Float64Array(xi),l=new Float64Array(xi*2),c=new Float64Array(xi*2);t.forEach(({length:p,speed:f,heading:g,isStair:m},v)=>{s.fill(1/0);let x=vi(e,g)/Ua;for(let _=0;_<xi*2;_++){let b=Math.abs(vi(0,(_/2-x)*Ua)),w=c0(b);l[_]=p/wt(f,Math.min(f,l0),w),c[_]=(m?pa.stair:pa.side)*b*b,c[_]=c[_]*l[_]+pa.back*p*w}for(let _=-n0;_<=n0;_++){let b=Math.abs(_)*Ua,w=b/za,E=pa.turn*b,y=pa.hurry*b*b/(za*za);for(let M=0;M<xi;M++){let A=(2*M-_+2*xi)%(2*xi),T=Math.max(l[A],w),P=o[(M-_+xi)%xi]+T+E+y/T+pa.slow*T*T/p+c[A];P<s[M]&&(s[M]=P,a[(v+1)*xi+M]=_)}}let S=o;o=s,s=S});let h=0,d=1/0;for(let p=0;p<xi;p++){let f=i===void 0?0:Math.abs(vi(e+p*Ua,i))/Ua;o[p]+f*n<d&&(d=o[p]+f*n,h=p)}let u=[];for(let p=r;p>0;p--){let f=a[p*xi+h];u.unshift(f*Ua),h=(h-f+xi)%xi}return u}function vE(t,e,i){let r=e;return t.map(({length:a,speed:n,heading:o},s)=>{let l=Math.abs(vi(r+i[s]/2,o));r+=i[s];let c=wt(n,Math.min(n,l0),c0(l));return Math.max(a/c,Math.abs(i[s])/za)})}function xE(t,e,i){let r=[i,...t.map((n,o)=>e[o].length/n)],a=[0,...t];for(let n=2;n<r.length;n++){let o=r[n-1],s=a[n-1];for(let l=n-2;l>=0&&s<pE;l--)o<a0*Math.min(r[l],r[n])&&(r[n]=o/a0,a[n]=e[n-1].length/r[n]),o=Math.min(o,r[l]),s+=a[l]}return a.slice(1)}function yE(t,e,i,r){let a=[e];for(let n=1;n<t.length;n++){let o=zo*(t[n].time-t[n-1].time);a.push(ot(i[n],a[n-1]-o,a[n-1]+o))}a[a.length-1]=r;for(let n=t.length-2;n>0;n--){let o=zo*(t[n+1].time-t[n].time);a[n]=ot(a[n],a[n+1]-o,a[n+1]+o)}return a}function o0(t,e){let i=Math.round(e/Dn/2),r=[0];for(let n of t)r.push(r.at(-1)+n);let a=t.length-1;return t.map((n,o)=>{let s=o-i,l=o+i,c=r[Math.min(a,l)+1]-r[Math.max(0,s)];for(let h=s;h<0;h++)c+=t[0]+(t[1]-t[0])*h;return l>a&&(c+=t[a]*(l-a)),c/(2*i+1)})}function h0(t){let e=s0(t,Bu);return e.window<.9*Bu?s0(t,e.window):e}function s0({points:t,limits:e,pitches:i,start:r,end:a,aims:n},o){let s=(o+r0)/2,l=t.reduce((y,M,A)=>A?y+Math.hypot(M[0]-t[A-1][0],M[1]-t[A-1][1]):0,0),c=Math.min(r.speed*s,l*.98),{sections:h,total:d}=mE(t,e,c),u=r.yaw+r.yawSpeed*s,p=r.pitch+ot(r.pitchSpeed,-zo,zo)*s,f=[{time:0,s:0,yaw:r.yaw},{time:s,s:c,yaw:u}],g=[r.pitch,p],m=(y,M,A,T)=>{f.push({time:f.at(-1).time+y,s:M,yaw:A}),g.push(T)};if(n){let y=n(t[0]);for(let{length:M,speed:A,end:T,point:P}of h){let z=n(P),N=Math.hypot(vi(y[0],z[0]),z[1]-y[1]);m(Math.max(M/A,N/za),T,u,p),y=z}}else{let y=gE(h,u,a?.[0]),M=vE(h,u,y);xE(M,h,r.speed).forEach((U,H)=>{let{end:B,point:W}=h[H];m(U,B,f.at(-1).yaw+y[H],i[W[2]])});let{yaw:A,s:T}=f.at(-1),P=a?vi(A,a[0]):0,z=a?.[1]??g.at(-1),N=Math.abs(z-p)/zo-(f.at(-1).time-s);m(Math.max(Math.abs(P)/za,N,Dn),T,A+P,z)}let v=yE(f,r.pitch,g,g.at(-1)),x=f.at(-1).time+s,S={s:[],yaw:[],pitch:[]};for(let y=0,M=1;y*Dn<x+Dn;y++){let A=y*Dn;for(;M<f.length-1&&f[M].time<A;)M++;let[T,P]=[f[M-1],f[M]],z=ot((A-T.time)/Math.max(1e-9,P.time-T.time),0,1);S.s.push(wt(T.s,P.s,z)),S.yaw.push(wt(T.yaw,P.yaw,z)),S.pitch.push(wt(v[M-1],v[M],z))}for(let y of Object.keys(S))S[y]=o0(o0(S[y],o),r0);let[_,b,w]=[r.speed,0,0];for(let y=1;y<f.length;y++){let M=Math.max(1e-9,f[y].time-f[y-1].time);_=Math.max(_,(f[y].s-f[y-1].s)/M),b=Math.min(b,(f[y].yaw-f[y-1].yaw)/M),w=Math.max(w,(f[y].yaw-f[y-1].yaw)/M)}let E=Math.max(_/uE,(w-b)/dE);return{window:Math.min(Bu,E),duration:x,length:d,yaw:f.at(-1).yaw,pitch:v.at(-1),at(y,M){let A=S[M],T=ot(y/Dn,0,A.length-1),P=Math.min(A.length-2,Math.floor(T));return wt(A[P],A[P+1],T-P)}}}var u0=(t,e,i)=>{for(let r=e-1;r<=e&&r+1<t.length;r++)if(!i(t[r],t[r+1],t[r][2]))return!1;for(let r=2;r<=3;r++)for(let a=Math.max(0,e-r);a<=e&&a+r<t.length;a++){let[n,o]=[t[a],t[a+r]];if(n[2]===o[2]&&!i(n,o,n[2]))return!1}return!0};function d0(t,e){if(t.length<2)return t.slice();let i=[t[0].slice()];for(let a=1;a<t.length;a++){let n=t[a-1],o=t[a],s=Math.ceil(Math.hypot(o[0]-n[0],o[1]-n[1])/.06);if(n[2]===o[2])for(let l=1;l<s;l++){let c=n.slice();c[0]+=(o[0]-n[0])*l/s,c[1]+=(o[1]-n[1])*l/s,i.push(c)}i.push(o.slice())}let r=new Uint8Array(i.length);for(let a=1;a<=36;a++){let n=!1;for(let o=1;o<i.length-1;o++){if(r[o-1]<a-1&&r[o+1]<a-1)continue;let s=i[o-1],l=i[o],c=i[o+1];if(s[2]!==l[2])continue;let h=c[2]!==l[2]?i[o+1]:null,d=h?i[o+2]??c:c,u=(s[0]+d[0])/2,p=h?l[1]:(s[1]+c[1])/2;Math.abs(u-l[0])+Math.abs(p-l[1])<1e-4||(i[o]=[u,p,...l.slice(2)],h&&(i[o+1]=[u,h[1],h[2]]),u0(i,o,e)&&(!h||u0(i,o+1,e))?(r[o]=a,h&&(r[o+1]=a),n=!0):(i[o]=l,h&&(i[o+1]=h)))}if(!n)break}return i}function Bo(t,e,i){let r=0;for(let a of i)r+=Math.hypot(a[0]-t,a[1]-e),[t,e]=a;return r}var Hu=3.6-1e-10,_E=1.9,SE=2.1,p0=.32,ME=5,f0=.4,m0=1.1,bE=3.2,wE=2.45,ku=.12,On=.3,EE=Math.PI/2,TE=.12,RE=.65,AE=.35,Gl=class{constructor(e){this.app=e,Object.assign(this,{x:1.5,y:.7,uprightness:0,uprightTarget:0,uprightSpeed:0,lensWeight:1,eyeOffset:0,eyeLift:0,yaw:0,pitch:0,targetYaw:0,targetPitch:0,path:null,lookTarget:null,yawSpeed:0,pitchSpeed:0,isSettling:!1,cameraX:1.5,cameraY:.7,cameraSpeedX:0,cameraSpeedY:0,speedUpX:0,speedUpY:0,wheelSpeed:0,turnSpeed:0,turnChange:0,nudge:0,coast:null,followTime:On,carriedYaw:0,carriedPitch:0});for(let i of["pointerdown","mousedown","wheel","keydown","touchstart"])addEventListener(i,()=>this.cancelWelcome(),{capture:!0,passive:!0})}land(e){this.moveTo(...e.position),this.eyeOffset=this.eyeLift=0,this[this.heightKey]=(e.eyeHeight??1.55)-1.55,this.lens=e.lens,this.lensWeight=this.lens?1:0,this.uprightTarget=this.uprightness=this.uprightSpeed=0,[this.yaw,this.pitch]=this.lookAngles(e.position,e.lookAt,e.eyeHeight),this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.welcoming=!Et,this.welcomeDelay=.8}refreshWelcome(){if(!(!this.welcoming||this.welcomeDelay>0)&&(this.view=this.app.viewpoints.welcomeView(),this.lookTarget=this.view.lookAt,!this.path)){let[e,i]=this.lookAngles([this.x,this.y],this.lookTarget,this.view.eyeHeight);this.targetYaw=this.yaw+vi(this.yaw,e),this.targetPitch=i}}cancelWelcome(){this.welcoming&&(this.welcoming=!1,!(this.welcomeDelay>0)&&this.stopWalk())}coastLook(e=0){let[i,r]=e?[this.targetYaw-this.yaw,this.targetPitch-this.pitch]:[0,0],a=On/2-e;this.targetYaw=this.yaw+i+this.yawSpeed*a,this.targetPitch=ot(this.pitch+r+this.pitchSpeed*a,-.9,.8),this.coast={elapsed:0,yaw:[this.targetYaw-this.yaw,this.yawSpeed],pitch:[this.targetPitch-this.pitch,this.pitchSpeed]}}stepCoast(e){let{coast:i}=this,{elapsed:r}=i;i.elapsed+=e;for(let[a,n]of[["yaw","yawSpeed"],["pitch","pitchSpeed"]]){let o=Nu(...i[a],On,i.elapsed)-Nu(...i[a],On,r);this[a]+=o,this[n]=o/e}i.elapsed<On||(this.yawSpeed=this.pitchSpeed=0,this.coast=null)}stopWalk(){this.welcoming=!1,this.path=this.plan=this.onArrival=this.view=this.lookTarget=null,this.isSettling=!1,this.uprightTarget=this.uprightness,this.uprightSpeed=0,this.isLookingFreely||this.coastLook(),this.app.framesToDraw=2}freeLook(){this.isLookingFreely||this.coastLook(),this.isLookingFreely=!0,this.isSettling=!1,this.uprightTarget=0}drag(e,i,r){this.followTime=r,this.isDragging||(this.freeLook(),this.carriedYaw=this.yawSpeed,this.carriedPitch=this.pitchSpeed,this.yawSpeed=this.pitchSpeed=0,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.coast=null,this.isDragging=!0),this.targetYaw+=e,this.targetPitch=ot(this.targetPitch+i,-.9,.8)}release(){this.isDragging=!1,this.isLookingFreely&&this.coastLook(this.followTime)}fadeCarried(e){if(!this.carriedYaw&&!this.carriedPitch)return;let i=Math.exp(-e/ku),r=this.carriedYaw*ku*(1-i),a=this.carriedPitch*ku*(1-i);this.yaw+=r,this.targetYaw+=r,this.pitch+=a,this.targetPitch+=a,this.carriedYaw=Math.abs(this.carriedYaw)>.002?this.carriedYaw*i:0,this.carriedPitch=Math.abs(this.carriedPitch)>.002?this.carriedPitch*i:0}pressTurn(e){this.freeLook(),this.nudge=e*TE}lookAngles(e,i,r=1.55){return[Math.atan2(i[0]-e[0],i[1]-e[1]),Math.atan2(i[2]-r,Math.hypot(i[0]-e[0],i[1]-e[1]))]}interiorFov(){let{app:e}=this;return e.stage.width/e.stage.height<.8?74:e.stage.width/e.stage.height<1.3?66:58}apply(){let{app:e}=this,{camera:i,width:r,height:a}=e.stage;i.position.copy(e.viewpoints.toWorld(this.cameraX,this.cameraY,1.55+this.eyeOffset+this.eyeLift)),i.fov=this.lens?wt(this.interiorFov(),e.viewpoints.lensToFov(this.lens),this.lensWeight):this.interiorFov(),i.near=.06;let n=ot(this.pitch,-.25,.25)*this.uprightness,o=this.pitch-n,s=Math.cos(o);if(i.lookAt(i.position.x+Math.sin(this.yaw)*s,i.position.y+Math.sin(o),i.position.z-Math.cos(this.yaw)*s),n){let l=a/2*Math.tan(n)/Math.tan(i.fov*Math.PI/360);i.setViewOffset(r,a,0,-l,r,a)}else i.clearViewOffset()}moveTo(e,i){this.placeAt(e,i),this.path=this.plan=this.coast=this.onArrival=this.view=this.lookTarget=null,this.isSettling=this.isLookingFreely=this.isDragging=this.welcoming=!1,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.uprightTarget=this.uprightness,this.yawSpeed=this.pitchSpeed=this.uprightSpeed=this.nudge=0}placeAt(e,i){this.waitingForDoor=!1,this.x=this.cameraX=e,this.y=this.cameraY=i,this.cameraZone=this.app.navigation.currentZone,this.cameraSpeedX=this.cameraSpeedY=0,this.speedUpX=this.speedUpY=this.wheelSpeed=this.turnSpeed=this.turnChange=0,this.carriedYaw=this.carriedPitch=0}canReach(e,i){let r=this.app.navigation;return r.crossesClosedDoor?.(e,i)?!1:(r.clearStep??r.isClear)(e,i,e[2])}drift(e){let i=this.app.navigation,r=this.app.input.pressedKeys,a=Number(r.has("d"))-Number(r.has("a")),n=Number(r.has("w"))-Number(r.has("s")),o=(this.cameraZone===2?wE:bE)/Math.max(1,Math.hypot(a,n));this.wheelSpeed*=Math.exp(-e/p0);let s=n*o+this.wheelSpeed,[l,c]=[Math.sin(this.yaw),Math.cos(this.yaw)],h=[l*s+c*a*o,c*s-l*a*o],d=[this.x,this.y,this.cameraZone];for(let[u,p,f]of[[0,"cameraSpeedX","speedUpX"],[1,"cameraSpeedY","speedUpY"]]){Ni(this,p,f,h[u],p0,1/0,e),this[p]+=ot(h[u]-this[p],-f0*e,f0*e);let g=this.roomAhead(d,u,Math.sign(this[p]));Math.abs(this[p])>g&&(this[p]=Math.sign(this[p])*g,this[f]=0);let m=[this.x,this.y];m[u]+=this[p]*e;let v=[...m,i.zoneOf?.(...m,this.cameraZone)];i.isFree(...m)&&this.canReach([this.x,this.y,this.cameraZone],v)&&this.canReach(d,v)?([this.x,this.y]=m,this.cameraZone=i.updateZone?.(...m)):this[p]=this[f]=0}return this.cameraX=this.x,this.cameraY=this.y,Math.hypot(this.cameraSpeedX,this.cameraSpeedY)>.002||!!a||!!n}roomAhead(e,i,r){if(!r)return 1/0;let a=this.app.navigation,n=l=>{let c=[e[0],e[1]];return c[i]+=r*l,this.canReach(e,[...c,a.zoneOf?.(...c,e[2])])};if(n(m0))return 1/0;let[o,s]=[0,m0];for(let l=0;l<6;l++){let c=(o+s)/2;n(c)?o=c:s=c}return Math.min(Math.sqrt(2*ME*o),o/.14)}walkTo(e,i,r,a){let{app:n}=this;a||this.cancelWelcome(),this.cameraZone??=n.navigation.currentZone;let o=n.navigation.findPath([this.cameraX,this.cameraY,this.cameraZone],e);if(!o){this.stopWalk();return}if(n.navigation.isTwoLevel&&(n.navigation.currentZone=this.cameraZone),this.isSettling=!1,this.view=a??(r&&Object.values(n.roomViews).find(s=>s.lookAt===r)),r&&(this.uprightTarget=1),this.view&&(this.lens??=this.view.lens,this.lensSpeed=this.weightSpeed=this.heightSpeed=0,this.viewTime=ot(.35+Bo(this.x,this.y,o)/10,.35,1.2)),this.onArrival=i,this.lookTarget=r||null,this.isLookingFreely=!1,this.coast=null,n.framesToDraw=2,Et&&(!n.navigation.isTwoLevel||n.navigation.isUpperOpen)){if(n.navigation.isTwoLevel&&o.length){let[s,l,c]=o.at(-1);n.navigation.currentZone=c,this.eyeOffset=n.navigation.floorHeightAt(s,l,c),this.eyeOffsetSpeed=0}this.placeAt(...o.at(-1)||[this.x,this.y]),this.path=[]}else this.path=d0(o,n.navigation.clearStep??n.navigation.isClear),this.path.shift(),this.joinRoad(),this.planRoad()}get heightKey(){return this.app.navigation.isTwoLevel?"eyeLift":"eyeOffset"}frameView(e){Et&&(this.uprightness=this.uprightTarget),Ni(this,"uprightness","uprightSpeed",this.uprightTarget,.6,3,e);let i=Math.abs(this.uprightness-this.uprightTarget)>1e-4;if(i||(this.uprightness=this.uprightTarget,this.uprightSpeed=0),!this.view)return i;let r=(a,n,o)=>{Et||Ni(this,a,n,o,this.viewTime,1/0,e),Et||Math.abs(this[a]-o)<1e-4?(this[a]=o,this[n]=0):i=!0};return this.view.lens&&r("lens","lensSpeed",this.view.lens),r("lensWeight","weightSpeed",this.view.lens?1:0),!this.lensWeight&&!this.view.lens&&(this.lens=void 0),r(this.heightKey,"heightSpeed",(this.view.eyeHeight??1.55)-1.55),i}joinRoad(){let e=Math.hypot(this.cameraSpeedX,this.cameraSpeedY);if(e<.05||this.path.length<2)return;let i=[this.x,this.y,this.cameraZone],r=Math.min(1.3,e*.4,Bo(this.x,this.y,this.path));for(let a=r;a>.12;a*=.5){let n=[],o=0,s=i,l=i;for(let c of this.path){if(o+=Math.hypot(c[0]-s[0],c[1]-s[1]),c[2]!==i[2])break;let h=c.slice(),d=$i(o/a);if(h[0]=wt(this.x+o*this.cameraSpeedX/e,c[0],d),h[1]=wt(this.y+o*this.cameraSpeedY/e,c[1],d),!this.canReach(l,h))break;if(d===1){this.path.splice(0,n.length,...n);return}n.push(h),l=h,s=c}}}planRoad(){let e=this.app.navigation,i=[[this.x,this.y,this.cameraZone]];this.stop=0;for(let l of this.path){if(!e.isUpperOpen&&e.crossesClosedDoor?.(i.at(-1),l)){let[c,h]=i.at(-1);this.stop=Bo(c,h,this.path.slice(i.length-1));break}i.push(l)}for(let l=AE;this.stop&&i.length>1&&l>0;){let c=i.pop(),h=Math.hypot(c[0]-i.at(-1)[0],c[1]-i.at(-1)[1]);this.stop+=h,l-=h}if(this.plan=null,i.length<2)return;let r=new Uint8Array(i.length);for(let l=1;l<i.length-1;l++){let c=i[l-1],h=i[l+1];c[2]===h[2]&&!this.canReach(c,h)&&r.fill(1,Math.max(0,l-3),l+4)}let a=i.map((l,c)=>{let[h,d]=[i[c-1],i[c+1]],u=this.welcoming?_E:l[2]===2?SE:Hu;if(!h||!d)return u;let p=vi(Math.atan2(l[0]-h[0],l[1]-h[1]),Math.atan2(d[0]-l[0],d[1]-l[1])),f=Math.abs(p)/Math.max(.01,Math.hypot(d[0]-l[0],d[1]-l[1]));return(r[c]?RE:1)*(u/(1+.022*Math.min(f,9)))}),n=new Array(i.length),o;for(let l=i.length-1;l>=0;l--){let c=i[l];c[2]!==2&&(o=c),n[l]=this.app.twoLevel.stairPitch(c,o,i.at(-1))}let s=l=>this.lookAngles(l,this.lookTarget,this.view?.eyeHeight);this.plan=h0({points:i,limits:a,pitches:n,start:{speed:Math.min(Hu,Math.hypot(this.cameraSpeedX,this.cameraSpeedY)),yaw:this.yaw,yawSpeed:ot(this.yawSpeed,-Fn,Fn),pitch:this.pitch,pitchSpeed:this.pitchSpeed},end:this.lookTarget&&!this.stop?s(i.at(-1)):void 0,aims:this.welcoming?s:void 0}),this.planTime=0}advanceRoad(e,i){let r=[this.x,this.y,this.cameraZone],a=this.app.navigation,n=o=>this.canReach(r,o);for(;e>0&&this.path.length;){let[o]=this.path,{x:s,y:l}=this,c=Math.hypot(o[0]-s,o[1]-l),h=x=>{let[S,_]=[wt(s,o[0],x),wt(l,o[1],x)];return[S,_,a.zoneOf?.(S,_,this.cameraZone)]},[d,u]=[s-r[0],l-r[1]],p=((o[0]-s)*d+(o[1]-l)*u)/Math.max(c,1e-9),f=Math.sqrt(Math.max(0,e**2-d**2-u**2+p**2))-p,g=c>f?Math.max(0,f)/c:1,m=g===1?o:h(g),v=(r[0]!==s||r[1]!==l)&&!n(m);if(v){let x=0;for(let S=g,_=0;_<6;_++){let b=(x+S)/2;n(h(b))?x=b:S=b}m=h(x)}if([this.x,this.y]=m,v||g<1)break;this.path.shift()}this.cameraZone=a.updateZone?.(this.x,this.y),this.cameraSpeedX=(this.x-r[0])/i,this.cameraSpeedY=(this.y-r[1])/i,this.cameraX=this.x,this.cameraY=this.y}stepRoad(e){let i=this.app.navigation;if(!this.path.length||e<=0)return;this.stop&&i.isUpperOpen&&this.planRoad();let{plan:r}=this,a=!r||this.planTime+e>=r.duration;if(this.waitingForDoor=a&&!!this.stop,this.waitingForDoor){this.cameraSpeedX=this.cameraSpeedY=0,this.app.twoLevel.warnClosedDoor();return}if(a&&!r){this.path.length=0;return}let n=Bo(this.x,this.y,this.path)-this.stop,o=r.at(this.planTime,"s"),s=r.at(this.planTime+e,"s")-o,l=r.length-n-o,c=s-l*(1-Math.exp(-e/.1));if(this.advanceRoad(a?n:ot(c,0,Hu*e),e),a&&n<.001&&(this.path.length=0),this.welcoming){let h=[this.x,this.y],[d,u]=this.lookAngles(h,this.lookTarget,this.view?.eyeHeight);this.targetYaw=this.yaw+vi(this.yaw,d),this.targetPitch=u}}lookAlongPlan(e){let i=this.plan.at(this.planTime,"yaw"),r=this.plan.at(this.planTime,"pitch");this.yawSpeed=(i-this.yaw)/e,this.pitchSpeed=(r-this.pitch)/e,this.yaw=i,this.pitch=r,this.targetYaw=this.plan.yaw,this.targetPitch=this.plan.pitch}turnByKeys(e){let i=this.app.input.pressedKeys,a=Number(i.has("right"))-Number(i.has("left"))||Math.sign(this.nudge);return this.nudge=Math.sign(this.nudge)*Math.max(0,Math.abs(this.nudge)-e),!a&&Math.abs(this.turnSpeed)<.001?(this.turnSpeed=this.turnChange=0,!1):(Ni(this,"turnSpeed","turnChange",a*EE,.3,1/0,e),this.yaw+=this.turnSpeed*e,this.targetYaw+=this.turnSpeed*e,!0)}step(e){if(!Number.isFinite(e)||e<.001)return!1;let{app:i}=this;if(this.welcoming&&globalThis.document?.hidden)return!1;if(this.welcoming&&this.welcomeDelay>0){if(this.welcomeDelay-=e,this.welcomeDelay>0)return!0;let d=i.viewpoints.welcomeView();this.walkTo(d.position,()=>{this.welcoming=!1},d.lookAt,d)}let r=i.input.pressedKeys;["w","a","s","d"].some(d=>r.has(d))&&(this.path||this.isSettling)&&this.stopWalk();let n=this.frameView(e);if(this.cameraZone??=i.navigation.currentZone,this.path){if(this.stepRoad(e),!this.path)return!0;if(this.waitingForDoor||(n=!0),!this.path.length&&(this.cameraSpeedX=this.cameraSpeedY=0,this.path=null,this.isSettling=!this.isLookingFreely,this.lookTarget&&!this.isLookingFreely&&(this.welcoming||!this.plan))){let[d,u]=this.lookAngles([this.x,this.y],this.lookTarget,this.view?.eyeHeight);this.targetYaw=this.yaw+vi(this.yaw,d),this.targetPitch=u}}if(this.isSettling&&!this.path){let d=Math.abs(this.targetYaw-this.yaw)+Math.abs(this.targetPitch-this.pitch);if(this.welcoming?d<25e-5:d<.03&&Math.hypot(this.yawSpeed,this.pitchSpeed)<.045){this.isSettling=!1;let u=this.onArrival;if(this.onArrival=null,u)return u(),!0}}if(!this.path&&e>0&&this.drift(e)&&(n=!0),n&&i.mode==="apartment"){let d=i.navigation.isTwoLevel?i.navigation.levelRoomAt(this.cameraX,this.cameraY,this.cameraZone):i.navigation.roomAt(this.cameraX,this.cameraY);d!==i.currentRoom&&i.panel.showRoom(d)}i.navigation.isTwoLevel&&i.twoLevel.updateEyeHeight(e)&&(n=!0);let o=this.yaw,s=this.pitch,l=!this.isLookingFreely,c=l&&(this.path||this.isSettling)?.34:this.isDragging?this.followTime:On,h=l?Fn:14;if(this.fadeCarried(e),this.turnByKeys(e)&&(n=!0),this.plan&&l&&!this.welcoming&&e>0?(this.planTime=Math.min(this.planTime+e,this.plan.duration),this.lookAlongPlan(e),!this.path&&this.planTime>=this.plan.duration&&(this.plan=null)):(this.plan&&(this.planTime+=e),this.path||(this.plan=null),this.coast&&e>0?this.stepCoast(e):(Ni(this,"yaw","yawSpeed",this.targetYaw,c,h,e),Ni(this,"pitch","pitchSpeed",this.targetPitch,c,h,e))),l&&e>0){let d=Math.hypot(this.yaw-o,this.pitch-s);if(d>Fn*e){let u=Fn*e/d;this.yaw=wt(o,this.yaw,u),this.pitch=wt(s,this.pitch,u),this.yawSpeed*=u,this.pitchSpeed*=u}}return Math.abs(this.yaw-o)+Math.abs(this.pitch-s)>5e-5&&(n=!0),n}};var CE=.0012,g0=.05;function v0(){let t=.016666666666666666,e=0;return i=>{let r=ot(i,.001,g0),a=Math.max(1,Math.round(r/t)),n=r-a*t;return Math.abs(n)<CE?(e=0,t+=.05*n/a,Math.min(g0,a*t)):(++e>8&&r<.03&&(t=r),r)}}function x0(){let t=0,e=1,i=0,r=0,a=()=>{let n=r/i;i>30&&n>.0185&&!(n>.031&&n<.036)&&(e=Math.max(.65,e*.85)),i=r=0};return(n,o,s,l)=>n==="flight"?(t=0,l<.05&&(i++,r+=l),1.15*e):(i&&a(),t=o?0:t+s,t>.6?9:n==="apartment"?1.3*e:1.4)}function y0(){let t=null;return(e,i,r)=>{if(!i||!e){for(let[a,n]of t??[])a.layers.mask=n;t=null;return}t||(t=[],e.root.traverse(a=>{let n=a.userData.part||"";!a.isMesh||!e.isHiddenInFlight(n,r)||(t.push([a,a.layers.mask]),a.layers.set(31))}))}}var _0={time:6,pixels:1e6,steps:5};function Gu({waitFrame:t,isPaused:e,isCovered:i,getInterval:r,getPortion:a}){let n=[],o=0,s=performance.now(),l=0,c=0,h=0;function d(){if(s=performance.now(),c=0,h=0,e()){t().then(d);return}++o>=r()&&(o=0,l=3,n.shift()()),n.length&&t().then(d)}let u=()=>{let{time:v,pixels:x,steps:S=1/0}=a();return performance.now()-s<v&&c<x&&h<S},p=(v=0,x=!1)=>(h++,c+=v,!x&&i()&&!e()&&u()?Promise.resolve():new Promise(S=>{n.push(S),n.length===1&&t().then(d)}));return{nextStep:p,nextPortion:()=>p(0,!0),isBusy:()=>n.length>0||performance.now()-s<250,extraTime:()=>i()?a().time:0,isAfterStep:()=>l>0&&l-- >0}}function S0(){let a={},n=null,o=0,s=0,l=0,c=[],h=!0,d=0,u=0,p=()=>{o=s=l=0,d=u=0,c=[]},f=v=>v>=.02,g=v=>{let x=c.map(S=>!f(S)||S<=v.mean*.92);return x.every(S=>S===x[0])?x[0]:null};return{judge:(v,x,S,_=!1)=>{let b=a[S]??={ratio:x,trial:null,isSettled:!1};if(b!==n)return n=b,p(),b.ratio;if(b.ratio=x,l+=v,!_)d=u=0;else if(h&&l>=.5&&(d+=v,u++,d>=2)){if(f(d/u))return h=!1,p(),x;d=u=0}if(b.isSettled||l<.5||(o++,s+=v,s<2)||(c=[...c,s/o].slice(-2),o=s=0,c.length<2))return x;if(b.trial){let w=g(b.trial);if(w===null)return x;if(!w)return b.isSettled=!0,b.ratio=b.trial.ratio;b.trial=null}return!c.every(f)||x<=.85?x:(b.trial={mean:c.reduce((w,E)=>w+E)/c.length,ratio:x},p(),b.ratio=Math.max(.8,x*.82))},restart:p,get mirrorsEnabled(){return h}}}var M0=60,Vl=class{constructor(e){this.app=e,this.walkIdleTime=0;for(let i of["pointerdown","pointermove","wheel","keydown","resize","visibilitychange"])addEventListener(i,()=>this.wake(),{passive:!0});this.isOddFrame=!1,this.smoothedDelta=1/60,this.lastFrameTime=performance.now(),this.ratioGuard=S0(),this.frameClock=v0()}wake(){this.walkIdleTime=0}step(e){let{app:i}=this,r=(e-this.lastFrameTime)/1e3;this.lastFrameTime=e,this.smoothedDelta=r>.06?Math.min(r,.05):this.smoothedDelta*.8+r*.2;let a=this.smoothedDelta;if(startupGuard.isStopped)return;if(be("#request-dialog").open){this.keepFrame();return}i.stage.needsResize&&(i.stage.needsResize=!1,i.stage.resize()),i.stage.isBusyFrame=i.mode==="flight";let{hasMoved:n,needsCamera:o}=this.move(e,a,r);if(i.stage.isBusyFrame||=i.mode==="flight",lt&&this.limitPhoneLoad(n,a,r),lt&&i.mode==="tower"&&i.flights.isHolding&&!n&&i.stage.hasFrame&&i.stage.findFrameWork(!1)<0){this.ratioGuard.restart(),i.stage.doFrameWork(!0);return}let s=this.updateApartment(o,a),l=this.checkCalm(r);this.updateIdleTime(s,a);let c=this.isSleeping();if(!this.shouldDraw(e,s,c))return;let h=!c&&(s||i.mode==="tower");i.building.uniforms.uTime.value+=Math.min(.05,h?a:a*2),i.stage.drawFrame(),i.onHouseFrame&&i.mode==="tower"&&i.onHouseFrame(),i.framesToDraw=Math.max(0,i.framesToDraw-1),s&&l&&this.adjustSharpness(r)}keepFrame(){let{app:e}=this;e.stage.hasFrame||(e.mode==="apartment"?e.walker.apply():e.mode==="tower"&&e.orbit.apply(),e.stage.drawFrame())}move(e,i,r){let{app:a}=this;if(a.mode==="flight"){a.flights.step(i);let{flight:s,flights:l,stage:c}=a;if(s){let h=(s.isReturning?s.progress:1-s.progress)*s.duration;l.rotationSmoother.apply(i,h,c.width,c.height)}else l.rotationSmoother.reset();return{hasMoved:!1,needsCamera:!0}}if(a.mode==="tower"){if(a.opening)return(a.framesToDraw||!a.stage.hasFrame)&&a.orbit.apply(),{hasMoved:!1,needsCamera:!a.stage.hasFrame};a.selection.updateNearestApartment(e),a.flights.stepWaiting(i);let s=a.orbit.step(i);return!s&&!a.framesToDraw?{hasMoved:!1,needsCamera:!1}:(a.orbit.apply(),{hasMoved:s,needsCamera:!0})}if(a.mode!=="apartment")return{hasMoved:!1,needsCamera:!1};let n=this.frameClock(r),o=a.walker.step(n);return a.input.updateMarker(o),!o&&!a.framesToDraw?{hasMoved:o,needsCamera:!1}:(a.walker.apply(),a.panel.moveMarker(a.walker),{hasMoved:o,needsCamera:!0})}limitPhoneLoad(e,i,r){let{app:a}=this,{stage:n,flight:o,apartment:s}=a,l=n.getRatioCap(a.mode,e,i,r);l!==n.ratioCap&&(n.ratioCap=l,n.needsResize=!0);let c=a.mode==="flight",h=c&&(o.isInward&&!o.isReturning||!o.isNearWindow);n.cullFlight(s,h,a.viewpoints.currentEntrance().room),c&&(a.building.uniforms.uUpperOpen.value=h||!s.upperLevelReady?0:1)}updateApartment(e,i){let{app:r}=this,{apartment:a}=r,n=r.mode==="apartment";if(a?.fire?.step(i,r.stage.camera,n?r.navigation.isVisible:null),a&&a.tick(i))return!0;if(a?.reflections?.pending&&a.isComplete){let o=r.mode==="tower"&&!r.input.drag&&a.floor===r.selectedFloor;(n?!e:o)&&r.loader.captureReflections(a)&&(r.framesToDraw=2,this.ratioGuard.restart())}return e}updateIdleTime(e,i){let{app:r}=this,a=r.mode==="apartment"&&!e&&!r.framesToDraw&&!r.input.pressedKeys.size&&(!r.walker.path||r.walker.waitingForDoor);this.isOddFrame=!this.isOddFrame,this.walkIdleTime=a?this.walkIdleTime+i:0}isApartmentIdle(){return this.walkIdleTime>=M0&&!this.app.apartment?.fire?.inView}isSleeping(){let{app:e}=this;return e.mode==="tower"&&!lt&&e.orbit.idleTime>M0||this.isApartmentIdle()}shouldDraw(e,i,r){let{app:a}=this;return!a.stage.hasFrame||a.stage.hasFrameWork?!0:r&&this.isOddFrame?!1:i||a.framesToDraw>0?!0:a.onHouseFrame?!1:!lt&&!Et&&(a.mode==="tower"||this.isApartmentIdle()||this.isOddFrame)?!0:(lt||Et)&&a.mode==="apartment"&&a.apartment.fire&&a.apartment.fire.needsDraw(e,a.stage.camera,a.navigation.isVisible)}checkCalm(e){let{app:i}=this,r=e<.2&&i.mode!=="flight"&&!i.loader.currentLoad&&!i.stage.isPreparing();return r||this.ratioGuard.restart(),!i.stage.isAfterQuietStep()&&r}adjustSharpness(e){let{app:i}=this,r=this.ratioGuard.judge(e,i.stage.pixelRatio,i.mode,i.apartment?.mirrors?.active);r!==i.stage.pixelRatio&&(i.stage.pixelRatio=r,i.stage.needsResize=!0)}start(){let e=i=>{requestAnimationFrame(e),this.step(i)};requestAnimationFrame(e)}};var Vu=null,b0=new Set,PE=new ii,Wu={},w0=t=>{if(!Wu[t]){let e=Wu[t]=new Kt(new Uint8Array([255,255,255,255]),1,1);e.channel=t,e.needsUpdate=!0}return Wu[t]},Wl=async(t,e,i=20,r=()=>!1)=>{let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),n=0;t.flush();do await e();while(++n<i&&!r()&&t.clientWaitSync(a,0,0)===t.TIMEOUT_EXPIRED);return t.deleteSync(a),n};async function E0(t,e,i){Vu??=[Pa(t,!1),new Ct(4,4,cr(t)),new Ct(4,4,{type:Gt})];let r=t.getContext();await Wl(r,i);let a=performance.now(),n=0,o=1;for(let s of e){let l=s.material,c=s.geometry;if(!l||Array.isArray(l))continue;let h=t.properties.get(l).currentProgram;if(!h)continue;let d=[h.id,l.side,l.transparent,l.depthWrite,l.depthTest,l.blending,...Object.entries(c.attributes).map(([u,p])=>u+p.itemSize+p.array.constructor.name+p.normalized)].join();if(!b0.has(d)){b0.add(d);for(let u of s.layers.isEnabled(So)?Vu:Vu.slice(0,2)){let p=t.getRenderTarget(),f=s.frustumCulled,g=s.visible,m=[];for(let v of["map","normalMap","lightMap"])l[v]&&(m.push([l,v,l[v]]),l[v]=w0(l[v].channel));if(l.uniforms)for(let v of["uColorMap","uNormalMap","uRoughnessMap","uLightmap"])l.uniforms[v]&&(m.push([l.uniforms[v],"value",l.uniforms[v].value]),l.uniforms[v].value=w0(0));s.frustumCulled=!1,s.visible=!0,t.setRenderTarget(u),t.render(s,PE),t.setRenderTarget(p),s.frustumCulled=f,s.visible=g;for(let[v,x,S]of m)v[x]=S;if(++n>=o){let v=await Wl(r,i),x=performance.now();o=v<2&&x-a<24?Math.min(4,o+1):1,a=x,n=0}}}}}var LE=new yt,A0=new Set,C0=new WeakMap,IE=t=>{let e=[];return t.traverse(i=>{(i.isMesh||i.isPoints)&&e.push(i)}),e},P0=({geometry:t})=>[t.index,...Object.values(t.attributes)].reduce((e,i)=>`${e},${i?.version??i?.data?.version??""}`,t.id);function DE(t,e,i){let r=t.getRenderTarget(),{autoClear:a}=t,{frustumCulled:n,visible:o}=e,s=t.getScissorTest(),l=t.getScissor(LE);try{e.frustumCulled=!1,e.visible=!0,t.autoClear=!1,t.setRenderTarget(null),t.setScissorTest(!0),t.setScissor(0,0,1,1),t.render(e,i)}finally{t.setScissor(l),t.setScissorTest(s),t.setRenderTarget(r),t.autoClear=a,e.frustumCulled=n,e.visible=o}}var T0=null;function R0(t,e,i,r){let a=t.getRenderTarget(),{frustumCulled:n,visible:o}=e;e.frustumCulled=!1,e.visible=!0,t.setRenderTarget(r),t.render(e,i),t.setRenderTarget(a),e.frustumCulled=n,e.visible=o}function FE(t,e){let i=new Map;for(let r of e)for(let a of[].concat(r.material)){let{programs:n}=t.properties.get(a);if(!n)continue;let o=[...n.values()].map(s=>s.id).sort().join();!A0.has(o)&&!i.has(o)&&i.set(o,r)}return i}var OE=t=>t.filter(e=>C0.get(e)!==P0(e));async function Xu(t,e,{countLimit:i,timeLimit:r,nextStep:a,runPortion:n,isStale:o,opening:s,cold:l}){let c=0;for(;c<t.length;){if(await a(),o())return;await n(h=>{s&&(h=0);let d=performance.now(),u=0;for(;c<t.length&&!o();){let p=l?.has(t[c]);if(p&&u||(e(t[c++]),p||s&&u>=5))return;let f=performance.now()-d;if(f>Math.max(r,h)||++u>=i&&f>=h)return}})}}async function L0({renderer:t,roots:e,camera:i,isPhone:r,opening:a,nextStep:n,inFrame:o,afterFrame:s,isStale:l=()=>!1}){let c=e.flatMap(IE),h={nextStep:n,isStale:l,opening:a},d=()=>{let g=OE(c);if(a){let m=new Map;for(let v of g)for(let x of[].concat(v.material))!m.has(x)&&!t.properties.get(x).programs?.size&&m.set(x,v);h.cold=new Set(m.values())}return g},u=new ii,p=g=>m=>{g(m),C0.set(m,P0(m))};if(r){if(await Xu([...FE(t,c)],([g,m])=>{T0??=Pa(t,!0),R0(t,m,i,T0),A0.add(g)},{...h,runPortion:s,countLimit:1,timeLimit:0}),l())return;await Xu(d(),p(g=>DE(t,g,u)),{...h,runPortion:o,countLimit:28,timeLimit:6});return}if(await E0(t,c,n),l())return;let f=new Ct(4,4,cr(t));await Xu(d(),p(g=>R0(t,g,u,f)),{...h,runPortion:g=>g(0),countLimit:28,timeLimit:6}),f.dispose()}var NE=600,UE={time:lt?8:12,pixels:12e5},zE={time:lt?30:12,pixels:1/0},BE=6,Xl=class{constructor(e){this.app=e,this.canvas=be("#scene");try{this.renderer=new Ff({canvas:this.canvas,antialias:lt,powerPreference:"high-performance"})}catch(n){throw document.body.dataset.mode="no-webgl",startupGuard.stop(),n}this.renderer.toneMapping=Fs,this.renderer.toneMappingExposure=1.12,this.renderer.debug.checkShaderErrors=!1,this.canvas.addEventListener("webglcontextlost",n=>{n.preventDefault();let o;try{e.mode!=="loading"&&(o=e.selectedFloor)}catch{}startupGuard.handleContextLoss(o)}),this.scene=new ta,this.camera=new ii(30,1,1,9e3),this.postProcessing=lt?null:jf(this.renderer),this.width=0,this.height=0,this.pixelRatio=Math.min(devicePixelRatio||1,lt?1.5:kr?1.25:1.5),startupGuard.isReduced&&(this.pixelRatio=Math.min(this.pixelRatio,1)),this.ratioCap=9,this.getRatioCap=x0(),this.cullFlight=y0(),addEventListener("resize",()=>this.resize()),this.frameWork=[],this.isBusyFrame=!1,this.hasFrame=!1,this.resize();let i=()=>e.mode==="flight"||this.isBusyFrame,r=Gu({waitFrame:lt?()=>new Promise(requestAnimationFrame):na,isPaused:i,isCovered:()=>e.opening||lt&&!window.READY||e.flights?.isHolding,getInterval:()=>lt&&window.READY&&e.mode==="tower"&&!e.flights.isHolding?4:1,getPortion:()=>e.opening?_0:window.READY?UE:zE});this.isOccupied=()=>document.hidden||startupGuard.isStopped||i()||e.mode!=="tower"||!!e.loader.currentLoad||!!e.input.drag||r.isBusy(),this.untilQuiet=async()=>{for(;this.isOccupied();)await na()};let a=Gu({waitFrame:lt?()=>new Promise(requestAnimationFrame):na,isPaused:this.isOccupied,isCovered:()=>!1,getInterval:()=>BE});this.nextQuietStep=a.nextStep,this.isAfterQuietStep=a.isAfterStep,this.nextStep=r.nextStep,this.nextPortion=r.nextPortion,this.isPreparing=r.isBusy,this.extraTime=r.extraTime,this.needsResize=!1}currentRatio(){return Math.min(this.pixelRatio,this.ratioCap)}resize(){let{app:e}=this;this.renderer.setPixelRatio(this.currentRatio()),(this.width!==innerWidth||this.height!==innerHeight)&&(this.width=innerWidth,this.height=innerHeight,this.renderer.setSize(this.width,this.height,!1)),this.hasFrame=!1,this.postProcessing&&this.postProcessing.size(Math.floor(this.width*this.pixelRatio),Math.floor(this.height*this.pixelRatio)),e.apartment&&this.prepareReflections(e.apartment),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),e.framesToDraw=2}async compileForScreen(e,i){let r=new Map;e.traverse(n=>{n.material&&r.set(n.material,n)}),await i();let a=performance.now();for(let n of r.values()){let o=this.renderer.info.programs.length;this.renderer.compile(n,this.camera,this.scene),(this.renderer.info.programs.length!==o||performance.now()-a>3)&&(await i(),a=performance.now())}await bn(this.renderer.compileAsync(e,this.camera,this.scene),15e3)}async compileShaders(e=this.scene,{isQuiet:i=!1}={}){let r=i?this.nextQuietStep:this.nextStep;if(lt&&e!==this.scene&&window.READY)return this.compileForScreen(e,r);let a=this.postProcessing?this.postProcessing.target:null;if(e!==this.scene&&window.READY){let o=new Map;e.traverse(c=>{c.material&&o.set(c.material,c)}),await r();let s=this.renderer.info.programs.length,l=performance.now();for(let c of o.values())this.renderer.setRenderTarget(a),this.renderer.compile(c,this.camera,this.scene),this.renderer.setRenderTarget(null),(this.renderer.info.programs.length>s||performance.now()-l>3)&&(await r(),s=this.renderer.info.programs.length,l=performance.now())}this.renderer.setRenderTarget(a);let n=this.renderer.compileAsync(e,this.camera,this.scene);this.renderer.setRenderTarget(null),await bn(n,15e3)}drawBeforeShow(e,i,{isQuiet:r=!1}={}){return L0({renderer:this.renderer,roots:e,camera:this.camera,isPhone:lt,opening:this.app.opening,nextStep:r?this.nextQuietStep:this.app.opening&&!lt?this.nextPortion:this.nextStep,inFrame:a=>this.inFrame(a,r),afterFrame:a=>this.afterFrame(a,r),isStale:i})}finishGpuWork(e){return Wl(this.renderer.getContext(),na,NE,e)}prepareReflections(e){e.mirrors?.resize(this.width*this.pixelRatio,this.height*this.pixelRatio),e.resizeReflections(this.width*this.pixelRatio,this.height*this.pixelRatio)}setInteriorExposure(e){this.renderer.toneMappingExposure=wt(1.12,.86,e),this.postProcessing&&(this.postProcessing.strength=wt(.34,.13,e))}inFrame(e,i=!1){return this.addFrameWork({work:e,isQuiet:i,isLate:!1})}afterFrame(e,i=!1){return this.addFrameWork({work:e,isQuiet:i,isLate:!0})}addFrameWork(e){return this.app.framesToDraw=Math.max(this.app.framesToDraw,1),new Promise((i,r)=>{this.frameWork.push({...e,resolve:i,reject:r})})}findFrameWork(...e){return this.frameWork.findIndex(({isQuiet:i,isLate:r})=>e.includes(r)&&(!i||!this.isOccupied()))}get hasFrameWork(){return!this.isBusyFrame&&this.findFrameWork(!1,!0)>=0}doFrameWork(e){if(!this.frameWork.length||this.isBusyFrame||this.app.mode==="flight")return!1;let i=this.findFrameWork(e);if(i<0)return!1;let[{work:r,resolve:a,reject:n}]=this.frameWork.splice(i,1);try{a(r(this.extraTime()))}catch(o){n(o)}return this.frameWork.length&&(this.app.framesToDraw=Math.max(this.app.framesToDraw,2)),!0}drawFrame(){let{app:e}=this,i=this.doFrameWork(!1);e.apartment&&e.apartment.fire&&e.apartment.root.visible&&e.apartment.fire.prepareDraw(this.renderer,this.camera,e.mode==="apartment"?e.navigation.isVisible:null),e.building.uniforms.uPixelSize.value=2*Math.tan(this.camera.fov*Math.PI/360)/(this.height*this.currentRatio()),e.building.beforeDraw(this.camera),!lt&&e.apartment&&e.apartment.root.visible&&(e.mode==="apartment"||e.mode==="flight"&&e.flight&&e.flight.isNearWindow)&&e.apartment.reflect(this.scene,this.camera,e.building.root,this.width*this.pixelRatio,this.height*this.pixelRatio);let r=e.apartment?.mirrors;if(r){let a=e.mode==="apartment"&&e.apartment.root.visible&&(!lt||e.loop.ratioGuard.mirrorsEnabled),n=this.currentRatio();r.render(this.scene,this.camera,e.apartment.root,e.navigation?.isVisible,this.width*n,this.height*n,a)&&(e.framesToDraw=Math.max(e.framesToDraw,2))}try{this.postProcessing?this.postProcessing.render(this.scene,this.camera):this.renderer.render(this.scene,this.camera)}finally{r?.reset()}this.hasFrame=!0,!i&&this.findFrameWork(!0)>=0&&Aa(0).then(()=>this.doFrameWork(!0))}};function I0(t){let e=document.querySelector("#apartment-card"),i=e.querySelector("#card-summary"),[r,a]=i.querySelectorAll("b,span"),n=document.createElement("span");r.append(n,i.querySelector("svg"));let o=h=>{e.classList.toggle("open",h),i.setAttribute("aria-expanded",h)};i.addEventListener("click",()=>o(!e.classList.contains("open"))),t.addEventListener("pointerdown",()=>o(!1)),addEventListener("keydown",h=>{h.key==="Escape"&&o(!1)}),new MutationObserver(()=>{document.body.dataset.mode!=="tower"&&o(!1)}).observe(document.body,{attributes:!0,attributeFilter:["data-mode"]}),e.setAttribute("aria-live","off");let s=document.createElement("span");s.id="choice-status",s.setAttribute("role","status"),document.body.append(s);let l=document.createElement("span");l.className="availability";let c=document.createElement("strong");return i.append(l,c),(h,d,u,p,f)=>{n.textContent="«"+d.name+"»",a.textContent=d.area+" м² · "+u,l.textContent=h===35?"":f,i.setAttribute("aria-label",[h===35?"35–36":h,d.name,a.textContent,l.textContent,p].filter(Boolean).join(", ")),c.textContent=p}}var jl=class{constructor(e){this.app=e,this.shownFloor=0,this.updatePhoneCard=I0(e.stage.canvas)}show(e){let{app:i}=this;this.shownFloor=e;let r=i.selection.layoutOf(e),a=Nt[r],n=i.selection.unitOn(e),o=i.building.metersAboveWater(Tt(e)),s=n.isAvailable?r==="penthouse"?"Свободен":"Свободна":r==="penthouse"?"Продан":"Продана",l=i.loader.details[r]?bl(e,i.selection.terraceAreaOn(e),r):n.area+" м²",c=cg(e);be("#card-floor").textContent=Oa(e)+", "+o+" "+hg(o,"метр","метра","метров")+" над водой",be("#card-availability").textContent=c,be("#card-layout").textContent="«"+a.name+"», "+a.summary.replace(/^./,d=>d.toLocaleLowerCase("ru"));let h=n.isAvailable?i.selection.priceOn(e):"";be("#card-price").textContent=l+`
`+[s,h].filter(Boolean).join(" · "),this.updatePhoneCard(e,a,s,h,c),i.building.uniforms.uChosenSpan.value.set(...r==="penthouse"?[0,Qe]:hi[r].span),be("#apartment-card").classList.add("active"),this.updateEnterButton()}updateEnterButton(){let{app:e}=this,i=be("#enter-button"),r=e.selection.layoutOf(e.selectedFloor),a=e.flights.isWaiting;i.disabled=this.shownFloor!==e.selectedFloor,i.setAttribute("aria-busy",a&&!i.disabled),i.textContent=i.disabled?"Выбрать этаж":a?"Готовим квартиру":e.loader.state.hasFailed&&e.loader.state.floor===e.selectedFloor&&e.loader.state.layoutId===r?"Повторить":"Зайти в квартиру"}};function D0(t,e,i,r){t.replaceChildren(),t.setAttribute("viewBox",e.facesCity?e.entry.position[0]>0?"-4 -29.3 24 17.5":"-20 -29.3 24 15":e.entry.position[0]>0?"-4 -14.3 24 21.6":"-20 -18.4 18 25.6");let a=(l,c)=>{let h=document.createElementNS(t.namespaceURI,l);for(let[d,u]of Object.entries(c))h.setAttribute(d,u);return t.append(h),h},n=([l,c,h,d],u)=>a("rect",{x:l,y:-d,width:c-l,height:d-h,fill:"#fff4ea",opacity:u}),o=i.outline.map(([l,c])=>[l,-c].join(",")).join(" ");a("polygon",{points:o,fill:"#ffc9b8",opacity:.21});for(let l of Object.values(e.rooms)){for(let h of l.bounds)n(h,.11);let c=a("title",{});c.textContent=l.name+" · "+l.description,t.lastChild.previousSibling.append(c)}for(let l of[...e.obstacles,...i.planters])n(l,.34);for(let l of e.walls)n(l,1);for(let[l,c,h,d]of e.glass)a("line",{x1:l,y1:-c,x2:h,y2:-d,stroke:"#ffc9b8","stroke-width":.12});t.onclick=l=>{let c=new DOMPoint(l.clientX,l.clientY).matrixTransform(t.getScreenCTM().inverse());r(i.nearestFree(c.x,-c.y))};let s=a("g",{});return s.innerHTML='<path d="M0 0L-1-2Q0-2.5 1-2Z" fill="#ffc9b8"/><circle r=".42" fill="#fff"/>',s}var ql=class{constructor(e){this.app=e,this.finishIndex=0,this.connectRoomScroll(),new ResizeObserver(([i])=>{let r=i.contentRect.height;document.body.style.setProperty("--caption-height",Math.ceil(r)+"px")}).observe(be("#room-caption")),new ResizeObserver(([i])=>{let r=i.borderBoxSize?.[0]?.blockSize||i.target.offsetHeight;document.body.style.setProperty("--map-height",Math.ceil(r)+"px")}).observe(be("#floor-plan")),this.roomTextTimer=null,Rr.forEach((i,r)=>{let a=document.createElement("button");a.innerHTML=`<i style="background:conic-gradient(${i.swatches[0]} 0 33%,${i.swatches[1]} 0 66%,${i.swatches[2]} 0)"></i><span>${i.name}</span>`,a.setAttribute("aria-label","Отделка: "+i.name),a.title=i.name,a.onclick=()=>{e.mode!=="apartment"||e.isLeaving||e.apartment.details.grid||(this.finishIndex=e.selection.chosenFinishes[e.selection.paletteOf(e.apartment.layoutId)]=r,e.apartment.finish(r),this.markFinish(),getComputedStyle(a.lastChild).display==="none"&&Ki(`Отделка «${this.finishName(r)}»`,2e3),e.framesToDraw=2)},be("#finish-buttons").append(a)}),this.planMarker=null}connectRoomScroll(){let e=be("#room-buttons"),i=be("#room-bar"),r=be("#rooms-previous"),a=be("#rooms-next"),n=()=>{let o=e.scrollWidth-e.clientWidth;r.disabled=e.scrollLeft<1,a.disabled=e.scrollLeft>=o-1,i.classList.toggle("scrolling",o>1)};for(let[o,s]of[[r,-1],[a,1]])o.onclick=()=>e.scrollBy({left:s*e.clientWidth*.8,behavior:Et?"instant":"smooth"});e.addEventListener("scroll",n,{passive:!0}),new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{childList:!0}),document.fonts.ready.then(n)}showRoom(e){let{app:i}=this;i.currentRoom=e,i.apartment?.stream?.setFocus(e);let r=i.roomViews[e],a=()=>{be("#room-address").textContent=`${Oa(i.selectedFloor)}, «${Nt[i.apartment.layoutId].name}», ${i.selection.unitOn(i.selectedFloor).area} м²`,be("#room-address").dataset.floor=i.selectedFloor,be("#room-name").textContent=r.name,be("#room-description").textContent=r.description,be("#room-caption").classList.remove("switching")};clearTimeout(this.roomTextTimer),!Et&&i.mode==="apartment"&&be("#room-address").dataset.floor===String(i.selectedFloor)&&be("#room-name").textContent&&be("#room-name").textContent!==r.name?(be("#room-caption").classList.add("switching"),this.roomTextTimer=setTimeout(a,240)):a(),document.querySelectorAll("#room-buttons button").forEach(n=>{let o=n.dataset.room===e;n.classList.toggle("active",o),n.setAttribute("aria-pressed",o),o&&be("#room-buttons").scrollWidth>be("#room-buttons").clientWidth&&be("#room-buttons").scrollTo({left:n.offsetLeft-(be("#room-buttons").clientWidth-n.offsetWidth)/2,behavior:Et?"instant":"smooth"})}),this.updateOffer()}roomPriority(e){let{app:i}=this;if(e==="terrace")return 3;let r=i.roomViews[e].name;return r==="Гостиная"?0:r.startsWith("Кухня")?1:2}renderRoomButtons(){let{app:e}=this;if(e.apartment.details.levels)return e.twoLevel.openRoomButtons();e.twoLevel.clear();let i=be("#room-buttons");i.innerHTML="";let r=Object.keys(e.roomViews).filter(a=>!/коридор|холл|прихожая|гардероб/i.test(e.roomViews[a].name)).sort((a,n)=>this.roomPriority(a)-this.roomPriority(n));for(let a of r){if(!e.roomViews[a])continue;let n=document.createElement("button");n.textContent=e.roomViews[a].name,n.dataset.room=a,n.onclick=()=>{e.isLeaving||(e.walker.walkTo(e.roomViews[a].position,null,e.roomViews[a].lookAt),Ji())},i.append(n)}}labelFinishes(){let{app:e}=this;return[...be("#finish-buttons").children].forEach((i,r)=>{let a=e.apartment.details.interior?.finishes?.[r]||Rr[r];i.lastChild.textContent=a.name,i.title=a.name,i.setAttribute("aria-label","Отделка: "+a.name),i.firstChild.style.background=`conic-gradient(${a.swatches[0]} 0 33%,${a.swatches[1]} 0 66%,${a.swatches[2]} 0)`})}finishName(e){let{app:i}=this;return(i.apartment.details.interior?.finishes?.[e]||Rr[e]).name}markFinish(){return[...be("#finish-buttons").children].forEach((e,i)=>{e.classList.toggle("active",this.finishIndex===i),e.setAttribute("aria-pressed",this.finishIndex===i)})}updateOffer(){let{app:e}=this,i=!e.selection.unitOn(e.selectedFloor).isAvailable,r=i?e.selection.nearestAvailableFloor():0,a=be("#request-button");e.pageControls.priceLine.textContent=i?"Продана":e.selection.priceOn(e.selectedFloor),a.disabled=i&&!r,r?a.innerHTML=`<b>Посмотреть на ${r}-м этаже</b> <small>${e.selection.priceOn(r)}</small>`:a.textContent=i?"Нет свободных квартир":"Хочу эту квартиру"}moveToFloor(e){let{app:i}=this;!e||i.mode!=="apartment"||i.isLeaving||(i.isLeaving=!0,i.input.pressedKeys.clear(),i.input.cancelGesture(),Ji(),i.pageControls.fadeThrough(()=>{i.isLeaving=!1,i.mode==="apartment"&&(i.floors.buttons[i.selectedFloor].classList.remove("active"),i.selectedFloor=i.orbit.floor=e,i.floors.buttons[e].classList.add("active"),be("#floor-slider").value=e,be("#floor-slider").setAttribute("aria-valuetext",Oa(e)),be("#floor-display").textContent=e,i.selection.chosenFinishes[i.selection.paletteOf(i.apartment.layoutId)]??=this.finishIndex,i.useApartment(i.apartment),i.building.uniforms.uOpenFloor.value=e,i.walker.moveTo(...i.navigation.nearestFree(i.walker.x,i.walker.y)),this.showRoom(i.viewpoints.roomAt(i.walker.x,i.walker.y)),i.framesToDraw=3,Ki(`Вы на ${e}-м этаже`,2600))}))}drawPlan(){let{app:e}=this;if(e.apartment.details.levels){this.planMarker=e.twoLevel.openPlan();return}this.planMarker=D0(be("#floor-plan svg"),e.apartment.details,e.navigation,i=>{e.isLeaving||(e.walker.walkTo(i),Ji())})}moveMarker({cameraX:e,cameraY:i,yaw:r}){let a=(r*180/Math.PI).toFixed(1);this.planMarker?.setAttribute("transform",`translate(${e.toFixed(2)} ${(-i).toFixed(2)}) rotate(${a})`)}};var Yl=class{constructor(e){this.mask=document.createElement("div"),this.mask.id="city-mask",this.mask.setAttribute("aria-hidden","true"),this.layer=document.createElement("div"),this.layer.id="city-marks",this.marks={};for(let i of e.children){let r=document.createElement("span");r.textContent=i.textContent,r.className=i.className,this.marks[i.textContent]=r,this.layer.append(r)}this.mask.append(this.layer),e.after(this.mask),new MutationObserver(i=>{for(let{target:r}of i)this.marks[r.textContent].className=r.className}).observe(e,{subtree:!0,attributes:!0,attributeFilter:["class"]})}move(e,i){let r=Math.round(i)-12;r===this.edge&&e===this.left||(this.mask.style.transform="translate("+e+"px,"+r+"px)",this.layer.style.transform="translateY("+-r+"px)",this.edge=r,this.left=e)}};var Zl=class{constructor(e,i,r,a,n){this.ink=a,this.place=n,this.column=e,this.buttons=i,this.slider=r,this.rows=[]}update(e,i,r){let{position:a,target:n,fov:o,offsetX:s,offsetY:l}=e,c=[i,r,a.x,a.y,a.z,n.x,n.y,n.z,o,s,l,this.place?.roofs];if(this.key&&c.every((_,b)=>_===this.key[b]))return;this.key=c;let h=i0(e),d=Math.hypot(a.x-n.x,a.z-n.z),u=[12*(a.x-n.x)/d,12*(a.z-n.z)/d,0,0],p=i/r,f=Math.round(Math.min(i-(i<=760?106:102),i/2-s+r*(p<.8?.1:p<1.25?.14:.16)));f!==this.left&&(this.column.style.transform="translateX("+f+"px)"),this.left=f;let g=r/3200,m=[r,o,l,a.y,n.y,n.x,n.z],v=this.profile&&m.every((_,b)=>_===this.profile[b])&&n.x===0&&n.z===0&&Math.abs(d-this.radius)<1e-9;if(this.ink){let _=f-i/2+s+18,b=this.place.roofs;(!v||this.roofs!==b||_!==this.columnX||Math.hypot(u[0]-this.front[0],u[1]-this.front[1])>.04)&&(this.roofs=b,this.columnX=_,this.front=u,this.edge=Dg(h,u,b,_,g,l)),this.ink.move(f,this.edge)}if(!v){this.radius=d,this.profile=m;for(let _=2;_<=36;_++){let b=h(u,Tt(_))[1]*g-l;if(this.rows[_]===b)continue;this.rows[_]=b;let w="translateY("+b+"px) translateY(-50%)";this.buttons[_].style.transform=w,this.ink&&(this.ink.marks[_].style.transform=w)}}let x=this.rows[36]-12,S="translate("+(f-10)+"px,"+x+"px) scaleY("+(this.rows[2]+12-x)/r+")";this.range!==S&&(this.slider.style.transform=S),this.range=S}nearest(e){let i=2;for(let r=3;r<=36;r++)Math.abs(e-this.rows[r])<Math.abs(e-this.rows[i])&&(i=r);return i}};var $l=class{constructor(e){this.app=e,this.hoveredFloor=-1;let i=matchMedia("(max-width:760px),(max-height:500px),(pointer:coarse)");this.buttons={};{let o=be("#floor-buttons");for(let s=36;s>=2;s--){let l=document.createElement("button");l.textContent=s,l.setAttribute("aria-label",Sl(s)==="penthouse"?`Этаж ${s}, единый пентхаус на ${Ml(s)} этажах`:`Этаж ${s}`),Vr[s].freeCount||(l.className="sold"),l.onpointermove=()=>{!i.matches&&!this.gridOpen&&this.hover(s)},l.onmouseleave=()=>this.hover(-1),l.onclick=()=>{this.select(s),this.gridOpen&&this.setGrid(!1,!0)},o.append(l),this.buttons[s]=l}}let r=be("#floor-slider"),a=be("#floor-buttons");this.scale=new Zl(a,this.buttons,r,new Yl(a),e.building.place);let n=be("#floor-toggle");i.addEventListener("change",()=>{this.gridOpen&&this.setGrid(!1)}),this.setGrid=(o,s=!1)=>{this.gridOpen=o,be("#floor-panel").classList.toggle("open",o),n.setAttribute("aria-expanded",o),s&&(o?this.buttons[e.selectedFloor]:n).focus({preventScroll:!0})},n.onclick=()=>this.setGrid(!this.gridOpen,!0),addEventListener("keydown",o=>{o.key==="Escape"&&this.gridOpen&&(o.stopImmediatePropagation(),this.setGrid(!1,!0))},!0),addEventListener("pointerdown",o=>{this.gridOpen&&!be("#floor-panel").contains(o.target)&&this.setGrid(!1)},!0),new MutationObserver(()=>{this.gridOpen&&e.mode!=="tower"&&this.setGrid(!1)}).observe(document.body,{attributes:!0,attributeFilter:["data-mode"]}),r.max=ua(36),r.oninput=o=>this.select(+o.target.value),be("#floor-up").onclick=()=>this.select(e.selectedFloor+1),be("#floor-down").onclick=()=>this.select(e.selectedFloor-1)}hover(e){let{app:i}=this;e=e>0?ua(e):e,e!==this.hoveredFloor&&(this.buttons[this.hoveredFloor]&&this.buttons[this.hoveredFloor].classList.remove("hovered"),this.hoveredFloor=e,this.buttons[e]&&this.buttons[e].classList.add("hovered"),i.building.uniforms.uHotFloor.value=e>0?e:i.selectedFloor,be("#floor-display").textContent=i.twoLevel.floorText(e>0?e:i.selectedFloor),i.twoLevel.highlightButtons(this.buttons,i.selectedFloor),lt||i.card.show(e>0?e:i.selectedFloor),i.framesToDraw=2)}select(e){let{app:i}=this;if(i.mode==="flight"||i.mode==="apartment"){be("#floor-slider").value=i.selectedFloor;return}e=ua(ot(e,2,36)),i.twoLevel.highlightButtons(this.buttons,e),this.buttons[i.selectedFloor]&&this.buttons[i.selectedFloor].classList.remove("active"),e!==i.selectedFloor&&i.flights.cancelWaiting(),i.selectedFloor=e,i.selection.updateDoor(),this.buttons[e].classList.add("active"),be("#floor-slider").value=e,be("#floor-slider").setAttribute("aria-valuetext",Oa(e)),be("#floor-display").textContent=i.twoLevel.floorText(e),i.building.uniforms.uHotFloor.value=e,i.card.show(e),i.orbit.idleTime=Math.max(i.orbit.idleTime,0),i.orbit.isTurning=!1,i.loader.schedulePreload(),i.framesToDraw=2}};var Ba=t=>{let e=/^#\d+$/.test(location.hash)?+location.hash.slice(1):0;return e>=2&&e<=t?e:0},F0=(t,e)=>Ba(t)||e;function O0({floorButtons:t,topFloor:e,reducedMotion:i,getFloor:r,getMode:a,getFlight:n,isLeaving:o,isWaiting:s,leaveApartment:l,enterApartment:c,turnBack:h,selectFloor:d,closeFacade:u}){let p=be("#request-dialog"),f=()=>!!history.state?.isApartment,g=()=>document.body.classList.toggle("leaving",a()==="apartment"&&o()),m=()=>{l(),g()},v=()=>{if(Ba(e)!==r())try{history.replaceState(history.state,"","#"+r())}catch{}},x=()=>{v();try{history.pushState({isApartment:1},"","#"+r())}catch{}},S=Ba(e),_=f(),b=!1,w=!1,E=()=>s()||a()==="apartment"||a()==="flight"&&n()?.isInward&&!n().isReturning;_&&history.back();let y=()=>{w||_||(E()?f()||x():f()&&(w=!0,history.back()))};addEventListener("popstate",()=>{if(_){if(_=!1,S)try{history.replaceState(null,"","#"+S)}catch{}return}if(w){w=!1,E()&&!f()?x():a()==="tower"&&v();return}let U=a();if(p.open){p.close(),!f()&&U==="apartment"&&x();return}if(f())U==="tower"&&(Ba(e)&&d(Ba(e)),c());else if(U==="apartment")o()?b=!0:m();else{h();let H=Ba(e);U==="tower"&&H&&H!==r()&&d(H)}});let M=U=>be(U).focus({preventScroll:!0});new MutationObserver(U=>{let H=a(),B=U[0].oldValue;g(),!(H==="loading"||H==="no-webgl"||H===B)&&(y(),H==="tower"&&(u(),b=!1,B==="flight"&&(v(),requestAnimationFrame(()=>{a()==="tower"&&M("#enter-button")}))),H==="apartment"&&M("#room-name"))}).observe(document.body,{attributes:!0,attributeFilter:["data-mode"],attributeOldValue:!0});let A=be("#floor-buttons");for(let U in t)t[U].classList.contains("sold")&&t[U].setAttribute("aria-label",`Этаж ${U}, продано`);let T,P=()=>{for(let U in t){let H=t[U].classList.contains("active");t[U].getAttribute("aria-pressed")!==String(H)&&t[U].setAttribute("aria-pressed",H),t[U].tabIndex=H&&+U===r()?0:-1}clearTimeout(T),a()==="apartment"?v():T=setTimeout(()=>{a()==="tower"&&(Ba(e)||r()!==aa)&&v()},400)};new MutationObserver(P).observe(A,{subtree:!0,attributes:!0,attributeFilter:["class"]}),P(),A.addEventListener("keydown",U=>{let H=A.parentElement.classList.contains("open")?7:1,B={ArrowUp:H,ArrowDown:-H,ArrowLeft:1,ArrowRight:-1}[U.key];if(!B||a()!=="tower")return;U.preventDefault(),U.stopPropagation();let W=Math.min(e,Math.max(2,Number(U.target.textContent)+B));d(W),t[W].focus()}),addEventListener("keydown",U=>{U.key!=="Escape"||p.open||(h(),g())}),be("#exit-button").addEventListener("click",g),be(".logo").addEventListener("click",U=>{if(!(U.metaKey||U.ctrlKey||U.shiftKey)){if(a()==="apartment")m();else if(!h())return;U.preventDefault()}}),be("#room-name").tabIndex=be("#request-dialog .success-message").tabIndex=-1;let z=document.createElement("p");z.id="room-price",be("#room-address").after(z);let N=document.createElement("div");return N.id="shade",document.body.append(N),{priceLine:z,syncHistory:y,fadeThrough(U){let H=()=>{U(),b?(b=!1,m()):a()==="apartment"&&M("#room-name")};if(i){H();return}N.classList.add("active"),setTimeout(()=>{H(),setTimeout(()=>N.classList.remove("active"),90)},260)}}}var Kl=class{constructor(e){this.app=e;let i=be("#phone-input"),r=a=>{i.setCustomValidity(a),i.ariaInvalid=String(!!a),be("#phone-error").textContent=a};be("#request-button").onclick=()=>{if(!(e.mode!=="apartment"||e.isLeaving)){if(!e.selection.unitOn(e.selectedFloor).isAvailable){e.panel.moveToFloor(e.selection.nearestAvailableFloor());return}be("#request-summary").innerHTML="";for(let[a,n]of[[Nt[e.apartment.layoutId].floors?"Этажи":"Этаж",Ml(e.selectedFloor)],["Планировка",`${Nt[e.apartment.layoutId].name}, ${Nt[e.apartment.layoutId].summary}`],["Площадь",bl(e.selectedFloor,e.selection.terraceAreaOn(e.selectedFloor),e.apartment.layoutId)],...e.apartment.details.interior?.finishes?.length>1?[["Отделка",e.panel.finishName(e.panel.finishIndex)]]:[],["Цена",e.selection.priceOn(e.selectedFloor)]]){let o=document.createElement("dt"),s=document.createElement("dd");o.textContent=a,s.textContent=n,be("#request-summary").append(o,s)}be("#request-dialog form").reset(),r(""),e.input.pressedKeys.clear(),be("#request-dialog").classList.remove("sent"),be("#request-dialog").showModal()}},be("#request-dialog").addEventListener("close",()=>{be("#phone-input").value="",e.framesToDraw=2}),be("#request-dialog .close-button").onclick=()=>be("#request-dialog").close(),i.oninput=()=>r(""),be("#request-dialog form").onsubmit=a=>{a.preventDefault();let n=i.value.replace(/\D/g,"");if(n.length<10||n.length>15||!/^\s*\+?[\d\s()–-]+$/.test(i.value)){r("Введите номер полностью, от 10 до 15 цифр"),i.focus();return}i.value="",be("#request-dialog").classList.add("sent"),be("#request-dialog .success-message").focus()}}};var Jl=96,ju=new WeakMap,qu=new Ze,Nn=new ir,N0=new Wi;function HE({attributes:{position:t},index:e}){let{array:i,itemSize:r}=t,a=e?e.array:Uint32Array.from({length:t.count},(o,s)=>s),n=new Float32Array(Math.ceil(a.length/(3*Jl))*6);for(let o=0;o<n.length;o+=6)n.fill(1/0,o,o+3),n.fill(-1/0,o+3,o+6);for(let o=0;o<a.length;o++){let s=Math.floor(o/(3*Jl))*6,l=a[o]*r;for(let c=0;c<3;c++){let h=i[l+c];h<n[s+c]&&(n[s+c]=h),h>n[s+3+c]&&(n[s+3+c]=h)}}return{indices:a,packs:n}}function kE(t,e,i){let{array:r,itemSize:a}=e.attributes.position;ju.has(e)||ju.set(e,HE(e));let{indices:n,packs:o}=ju.get(e),{x:s,y:l,z:c}=Nn.origin,{x:h,y:d,z:u}=Nn.direction,[p,f,g]=[1/h,1/d,1/u],m=t.material.side===ft,v=null;for(let x=0,S=0;x<o.length;x+=6,S+=3*Jl){let _=(o[x]-s)*p,b=(o[x+3]-s)*p,w=(o[x+1]-l)*f,E=(o[x+4]-l)*f,y=(o[x+2]-c)*g,M=(o[x+5]-c)*g,A=Math.max(Math.min(_,b),Math.min(w,E),Math.min(y,M),0),T=Math.min(Math.max(_,b),Math.max(w,E),Math.max(y,M),i);if(A>T)continue;let P=Math.min(S+3*Jl,n.length);for(let z=S;z<P;z+=3){let N=n[z]*a,U=n[z+1]*a,H=n[z+2]*a,[B,W,G]=[r[N],r[N+1],r[N+2]],k=r[U]-B,V=r[U+1]-W,j=r[U+2]-G,q=r[H]-B,se=r[H+1]-W,oe=r[H+2]-G,Z=V*oe-j*se,re=j*q-k*oe,ue=k*se-V*q,we=-(h*Z+d*re+u*ue);if(m?we===0:we<=0)continue;let Ie=s-B,$=l-W,fe=c-G,ae=(Ie*Z+$*re+fe*ue)/we;if(ae<0||ae>=i)continue;let ie=$*u-fe*d,pe=fe*h-Ie*u,me=Ie*d-$*h,Re=(q*ie+se*pe+oe*me)/we,Ce=-(k*ie+V*pe+j*me)/we;Re<0||Ce<0||Re+Ce>1||(i=ae,v={distance:ae,normal:[Z,re,ue]})}}return v}function Ho(t,e){let i=null,r=a=>{if(!a.visible)return;let{geometry:n,material:o}=a;if(a.isMesh&&!o.transparent&&(n.boundingSphere||n.computeBoundingSphere(),N0.copy(n.boundingSphere).applyMatrix4(a.matrixWorld),t.intersectsSphere(N0))){qu.copy(a.matrixWorld).invert(),Nn.origin.copy(t.origin).applyMatrix4(qu),Nn.direction.copy(t.origin).add(t.direction).applyMatrix4(qu),Nn.direction.sub(Nn.origin);let s=kE(a,n,i?.distance??1/0);s&&(i={...s,object:a})}for(let s of a.children)r(s)};return r(e),i?{object:i.object,distance:i.distance,point:t.at(i.distance,new F),normal:new F(...i.normal).transformDirection(i.object.matrixWorld)}:null}var GE={turn:1.25,follow:.072},VE={turn:1.5,follow:.03},WE=new F(0,-1,0),Ql=6,U0=10,Yu=8,XE=.75,z0=1.55,jE=.3,ec=class{constructor(e){this.app=e,this.pressedKeys=new Set,this.WALK_KEYS={KeyW:"w",ArrowUp:"w",KeyS:"s",ArrowDown:"s",KeyA:"a",KeyD:"d"},this.TURN_KEYS={ArrowLeft:"left",ArrowRight:"right"},addEventListener("keydown",a=>{if(e.opening||be("#request-dialog").open||a.metaKey||a.ctrlKey)return;let n=a.target===be("#floor-slider");if(e.mode==="apartment"){if(e.isLeaving)return;this.WALK_KEYS[a.code]&&(this.pressedKeys.add(this.WALK_KEYS[a.code]),a.preventDefault());let o=this.TURN_KEYS[a.code];o&&!a.repeat&&(this.pressedKeys.add(o),e.walker.pressTurn(o==="left"?-1:1)),a.code==="Escape"&&e.flights.leave(),e.framesToDraw=2}else e.mode==="tower"&&!n&&(a.code==="ArrowUp"&&e.floors.select(e.selectedFloor+1),a.code==="ArrowDown"&&e.floors.select(e.selectedFloor-1),a.code==="ArrowLeft"&&e.orbit.turn(-1),a.code==="ArrowRight"&&e.orbit.turn(1),a.code==="Enter"&&a.target===document.body&&(e.floors.hoveredFloor>0&&e.floors.hoveredFloor!==e.selectedFloor&&e.floors.select(e.floors.hoveredFloor),e.flights.enter()))}),addEventListener("keyup",a=>this.pressedKeys.delete(this.WALK_KEYS[a.code]??this.TURN_KEYS[a.code])),addEventListener("blur",()=>this.pressedKeys.clear()),this.raycaster=new Ef,this.pointerPosition=new Te,this.floorMarker=new $e(new qh(.13,.165,48),new wi({color:new it(2,1.6,1.4),transparent:!0,opacity:.85,depthWrite:!1})),this.floorMarker.rotation.x=-Math.PI/2,this.floorMarker.visible=!1,this.floorMarker.renderOrder=6,e.stage.scene.add(this.floorMarker),e.building.pickMesh.updateMatrixWorld(),this.drag=null,this.pointers=new Map,this.pinchDistance=0,this.hover=null,this.isMarkerStale=!1;let{canvas:i}=e.stage,r=be("#floor-slider");r.addEventListener("touchstart",a=>a.preventDefault(),{passive:!1});for(let a of[i,r]){a.addEventListener("pointerdown",n=>{n.button||(a===r&&n.preventDefault(),a.setPointerCapture(n.pointerId),this.beginDrag(n,a===r))}),a.addEventListener("pointermove",n=>{this.pointers.has(n.pointerId)&&this.drag?this.moveGesture(n):a===i&&!Sn&&!this.drag&&this.moveHover(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(n,o=>this.endDrag(o))}i.addEventListener("pointerleave",()=>{e.mode==="tower"&&!this.drag&&e.floors.hover(-1),this.hover=null,this.showMarker(null)}),e.stage.canvas.addEventListener("wheel",a=>{a.preventDefault(),e.mode==="tower"?(e.orbit.targetZoom=ot(e.orbit.targetZoom*(1+a.deltaY*.0011),.42,1),e.orbit.idleTime=0):e.mode==="apartment"&&!e.isLeaving&&((e.walker.path||e.walker.isSettling)&&e.walker.stopWalk(),e.walker.wheelSpeed=ot(e.walker.wheelSpeed-a.deltaY*.012,-2.1,2.1)),e.framesToDraw=2},{passive:!1})}beginDrag(e,i=!1){this.drag?.axis!=="floor"&&(this.pointers.set(e.pointerId,e),this.app.stage.canvas.classList.add("dragging"),this.app.mode==="apartment"&&Ji(),this.drag??={owner:e.pointerId,movement:0,axis:i?"pending":"scene"},this.pointers.size!==1&&(this.drag.axis="scene",this.drag.movement=Math.max(this.drag.movement,Ql),this.pinchDistance=this.spread()))}scrub(e){let{app:i}=this;if(i.mode!=="tower")return;let r=ua(i.floors.scale.nearest(e));r!==i.selectedFloor&&i.floors.select(r)}spread(){let[e,i]=[...this.pointers.values()];return Math.hypot(e.clientX-i.clientX,e.clientY-i.clientY)}moveGesture(e){let{app:i,drag:r}=this,a=this.pointers.get(e.pointerId),n=e.clientX-a.clientX,o=e.clientY-a.clientY;if(r.axis==="pending"){if(Math.hypot(n,o)<Ql)return;r.axis=Math.abs(n)>=Math.abs(o)?"scene":"floor"}if(this.pointers.set(e.pointerId,e),r.axis==="floor"){this.scrub(e.clientY);return}if(this.pointers.size>1&&i.mode==="tower"){let s=this.spread();s>0&&this.pinchDistance>0&&(i.orbit.targetZoom=ot(i.orbit.targetZoom*this.pinchDistance/s,.42,1)),this.pinchDistance=s,i.framesToDraw=2;return}if(e.pointerId===r.owner&&(r.movement+=Math.abs(n)+Math.abs(o),!(r.movement<Ql))){if(i.mode==="tower"){let{orbit:s}=i;s.targetAzimuth=ot(s.targetAzimuth-n*Math.max(.0046,4.6/i.stage.width),s.azimuth-1.1,s.azimuth+1.1),s.targetElevation=ot(s.targetElevation+o*.0022,s.lowestElevation,.34),s.idleTime=0,s.isHeld=!0,s.isTurning=!1}else if(i.mode==="apartment"&&!i.isLeaving){let{turn:s,follow:l}=e.pointerType==="touch"?VE:GE,c=i.stage.camera.fov/i.stage.height*Math.PI*s/180;i.walker.drag(-n*c,o*c,l)}i.framesToDraw=2}}moveHover(e){let{app:i}=this;if(i.mode==="tower"){let r=this.floorUnderPointer(e);i.floors.hover(r),i.stage.canvas.classList.toggle("clickable",r>0)}else i.mode==="apartment"&&(this.hover=e,this.isMarkerStale||this.showMarker(this.spotUnderPointer(e)))}showMarker(e){let{app:i,floorMarker:r}=this;if(e)this.placeMarker(e);else if(!r.visible)return;r.visible=!!e,i.stage.canvas.classList.toggle("clickable",!!e),i.framesToDraw=2}updateMarker(e){e?(this.isMarkerStale=!0,this.showMarker(null)):this.isMarkerStale&&(this.isMarkerStale=!1,this.hover&&!this.drag&&this.showMarker(this.spotUnderPointer(this.hover)))}castRay(e){let{app:i}=this;this.pointerPosition.set(e.clientX/i.stage.width*2-1,1-e.clientY/i.stage.height*2),i.stage.camera.updateMatrixWorld(),this.raycaster.setFromCamera(this.pointerPosition,i.stage.camera)}floorUnderPointer(e){let{app:i}=this;this.castRay(e);let r=this.raycaster.intersectObject(i.building.pickMesh)[0];return r?ua(i.building.floorOfFace(r.faceIndex)):-1}spotUnderPointer(e){let{app:i}=this;this.castRay(e);let r=Ho(this.raycaster.ray,i.apartment.root);if(!r)return null;let{navigation:a}=i,{x:n,y:o,z:s}=r.point,l=[n,11-s,o-Tt(i.selectedFloor)];return(r.normal.y<.7?null:a.standAt(...l))??a.stairSpot?.(...l)??null}canSee([e,i,,r=0],a){let{app:n}=this,o=n.viewpoints.toWorld(e,i,r+z0),s=o.distanceTo(a),l=new ir(o,a.clone().sub(o).normalize()),c=Ho(l,n.apartment.root);return!c||c.distance>s-jE}approach(e){let{app:i}=this,{walker:r}=i;this.castRay(e);let a=Ho(this.raycaster.ray,i.apartment.root);if(!a||a.normal.y<-.7&&a.point.y>i.stage.camera.position.y)return;let n=a.point.x,o=11-a.point.z,s=a.point.y-Tt(i.selectedFloor),l=[r.cameraX,r.cameraY,r.cameraZone],c=i.navigation.placeNear(l,n,o,s,u=>this.canSee(u,a.point));if(!c)return;let[,,,h=0]=c,d=z0-XE*Math.hypot(c[0]-n,c[1]-o);r.walkTo(c.slice(0,3),null,[n,o,Math.max(s-h,d)])}spotUnderFinger(e){let i=this.spotUnderPointer(e);if(i)return i;let{cameraX:r,cameraY:a}=this.app.walker,n=[];for(let s=0;s<Yu;s++){let l=s/Yu*Math.PI*2,c=this.spotUnderPointer({clientX:e.clientX+U0*Math.cos(l),clientY:e.clientY+U0*Math.sin(l)});c&&n.push(c)}if(n.length<=Yu/2)return null;let o=([s,l])=>Math.hypot(s-r,l-a);return n.sort((s,l)=>o(s)-o(l))[n.length>>1]}placeMarker([e,i,,r=0]){let{app:a}=this,n=a.viewpoints.toWorld(e,i,r+.4),o=Ho(new ir(n,WE),a.apartment.root),s=o?.4-o.distance:0;this.floorMarker.position.copy(n),this.floorMarker.position.y+=(Math.abs(s)<.2?s:0)-.37}cancelGesture(){let{app:e}=this;this.pointers.clear(),this.finishDrag(),e.walker.isDragging=!1,this.hover=null,this.showMarker(null),e.stage.canvas.classList.remove("clickable")}finishDrag(){let{orbit:e,stage:i}=this.app;this.drag=null,i.canvas.classList.remove("dragging"),e.isHeld&&(e.isHeld=!1,e.idleTime=0,Math.abs(e.azimuthSpeed)>.15&&(e.direction=Math.sign(e.azimuthSpeed)))}endDrag(e){let{app:i,drag:r}=this;if(!(!this.pointers.delete(e.pointerId)||!r)){if(!Sn&&i.mode==="apartment"&&(this.hover=e),this.pointers.size){e.pointerId===r.owner&&([r.owner]=this.pointers.keys()),this.pointers.size>1&&(this.pinchDistance=this.spread());return}if(this.finishDrag(),r.axis==="floor"||r.axis==="pending"){e.type==="pointerup"&&this.scrub(e.clientY);return}if(r.movement>=Ql){i.mode==="apartment"&&i.walker.release();return}e.type==="pointerup"&&this.tap(e)}}tap(e){let{app:i}=this;if(i.mode==="tower"){let r=this.floorUnderPointer(e);r>0&&(ua(r)===i.selectedFloor?i.flights.enter():i.floors.select(r))}else if(i.mode==="apartment"&&!i.isLeaving){let a=e.pointerType==="touch"?this.spotUnderFinger(e):this.spotUnderPointer(e);a?i.walker.walkTo(a.slice(0,3)):this.approach(e),Ji()}}};var qE="http://www.w3.org/2000/svg",Un=1.5*Math.PI;function B0(t,e,i,r){let a=e.levels[i],n=a.floor,o=S=>S.toFixed(2);t.innerHTML="",t.setAttribute("viewBox","-20 -12.4 40 19.2");let s=(S,_)=>{let b=document.createElementNS(qE,S);for(let w in _)b.setAttribute(w,_[w]);return t.append(b),b},l=(S,_,b,w,E,y=1,M=0)=>s("rect",{x:S,y:-w,width:_-S,height:w-b,fill:E,opacity:y,rx:M}),c=(S,_)=>{let b="",w=-Un-(_-3),E=20+Un+(_-3);for(let y=0;y<=120;y++){let M=w+(E-w)*y/120,[A,T]=YE(M,typeof S=="function"?S(M):S);b+=(y?"L":"M")+o(A)+" "+o(-T)}return b+"Z"};if(s("path",{d:c(S=>Dt((S+Qe)%Qe,n)-.1,a.innerDepth),fill:"#ffc9b8",opacity:.17}),s("path",{d:c(0,a.innerDepth),fill:"#fff4ea",opacity:.1}),a.void){let[S,_,b,w]=a.void,[E,y,M]=a.cutout,A=`M${E-10} 0`;for(let T=0;T<=16;T++){let P=E+(y-E)*T/16;A+=`L${o(P-10)} ${o(Dt(P,n)-M)}`}s("path",{d:A+`L${y-10} 0Z`,fill:"#1d1720",opacity:.75}),l(S,_,b,w,"#1d1720",.75),s("path",{d:`M${S} ${-w}L${_} ${-b}M${_} ${-w}L${S} ${-b}`,stroke:"#fff4ea","stroke-width":.07,opacity:.35})}for(let S of e.obstacles)(S[4]||1)===i+1&&l(S[0],S[1],S[2],S[3],"#fff4ea",.26,.12);for(let[S,_,b]of r)s("rect",{x:-.85,y:-.3,width:1.7,height:.6,rx:.12,fill:"#fff4ea",opacity:.3,transform:`translate(${o(S)} ${o(-_)}) rotate(${o(-b*180/Math.PI)})`});let h=e.stair,[d,u]=h.x,[p,f]=h.y;l(d,u,p,f,"#ffc9b8",.22);let g="";for(let S=1;S<h.profile.length;S++){let[_,b]=h.profile[S-1],[w,E]=h.profile[S];if(E>b)for(let y=0;y<=9;y+=1.5)g+=`M${d} ${o(-(_+(w-_)*y/9))}H${u}`}s("path",{d:g,stroke:"#fff4ea","stroke-width":.07,opacity:.6});let m=(d+u)/2;s("path",{d:`M${m} ${-p-.4}V${-f+.5}m-.4 .55l.4 -.55l.4 .55`,fill:"none",stroke:"#ffc9b8","stroke-width":.16});for(let S of e.walls.concat(e.lockedDoorways??[]))(S[4]||1)===i+1&&l(S[0],S[1],S[2],S[3],"#fff4ea",.95);for(let{start:S,end:_,y:b}of An(a))l(Math.min(S,_),Math.max(S,_),b-.1,b+.1,"#fff4ea");let v="";for(let S of e.glass)S[6]===i+1&&S[4]<=a.height+1&&(v+=`M${o(S[0])} ${o(-S[1])}L${o(S[2])} ${o(-S[3])}`);s("path",{d:v,stroke:"#ffc9b8","stroke-width":.16,"stroke-linecap":"round"});let x=s("g",{});return x.innerHTML='<path d="M0 0L-2.1-3.8A4.3 4.3 0 0 1 2.1-3.8Z" fill="#ffc9b8" opacity=".55"/><circle r=".62" fill="#ffc9b8"/>',x}var YE=(t,e)=>{if(t<0){if(t<=-Un)return[-13-e,3+(-Un-t)];let a=-t/3;return[-10-Math.sin(a)*(3+e),3-Math.cos(a)*(3+e)]}if(t<=20)return[t-10,-e];if(t>=20+Un)return[13+e,3+t-20-Un];let r=(t-20)/3;return[10+Math.sin(r)*(3+e),3-Math.cos(r)*(3+e)]};function H0(t){let e=t.walker,i=()=>t.stage.nextStep(),r=y=>t.stage.compileShaders(y),a=0,n=0,o=null,s=null;e.eyeOffset=e.eyeOffsetSpeed=0;let l=()=>t.navigation,c=()=>l()&&l().isTwoLevel,h=()=>{let y=document.createElement("div");return y.className="level-switch",y.setAttribute("role","group"),y.setAttribute("aria-label","Этаж квартиры"),t.apartment.details.levels.forEach((M,A)=>{let T=document.createElement("button");if(T.type="button",!Number.isSafeInteger(M.floor))throw new TypeError("Неверный номер этажа");let P=document.createElement("b");P.textContent=String(M.floor);let z=document.createElement("span");z.textContent=" этаж",T.append(P,z),T.setAttribute("aria-label",M.name),T.dataset.level=A,T.onclick=N=>{N.stopPropagation(),d(A)},y.append(T)}),y};function d(y){a=y,p(),g(),t.framesToDraw=2}let u=()=>document.querySelectorAll(".level-switch button").forEach(y=>{let M=+y.dataset.level===a;y.classList.toggle("active",M),y.setAttribute("aria-pressed",M),y.classList.toggle("current",+y.dataset.level===n)});function p(){let y=be("#room-buttons");y.innerHTML="";for(let[M,A]of Object.entries(t.roomViews)){if(!A.shortName||A.level-1!==a)continue;let T=document.createElement("button");T.textContent=A.shortName,T.dataset.room=M;let P=M===t.currentRoom;T.classList.toggle("active",P),T.setAttribute("aria-pressed",P),T.onclick=()=>{if(!t.isLeaving){if(x===t.apartment&&A.level===2){Ki(_);return}e.walkTo(t.roomViews[M].position,null,t.roomViews[M].lookAt),Ji()}},y.append(T)}y.scrollLeft=0,u()}function f(){be("#room-bar .level-switch")||be("#room-bar").prepend(h()),a=n=l().currentZone===1?1:0,p()}function g(){let y=be("#floor-plan svg"),M=t.apartment.details,A=M.levels[a];o=B0(y,M,a,l().planters[a]),o.style.display=a===n?"":"none",y.onclick=T=>{if(t.isLeaving)return;let P=y.getScreenCTM().inverse(),z=new DOMPoint(T.clientX,T.clientY).matrixTransform(P);if(x===t.apartment&&a===1){Ki(_);return}if(A.void){let[H,B,W,G]=A.void;if(z.x>H&&z.x<B&&-z.y>W&&-z.y<G){Ki("Здесь второй свет над гостиной",2600);return}}if(Fa(A,z.x,-z.y))return;if(l().doorAt(z.x,-z.y,a)){Ki("Помещение закрыто для осмотра",2600);return}let U=l().nearestFree(z.x,-z.y,a);if(!U||Math.hypot(z.x-U[0],-z.y-U[1])>1.4){Ki("Нажмите на свободное место внутри плана",2600);return}e.walkTo(U),Ji()},u()}function m(){return s===null&&(s=be("#floor-plan svg").getAttribute("viewBox")),be("#floor-plan .level-switch")||be("#floor-plan").append(h()),g(),{setAttribute:(y,M)=>o&&o.setAttribute(y,M)}}function v(){document.querySelectorAll(".level-switch").forEach(y=>y.remove()),s!==null&&be("#floor-plan svg").setAttribute("viewBox",s)}let x=null,S=0,_="Верхний этаж не загрузился. Выйдите к дому и зайдите снова.",b=y=>{if(t.building.uniforms.uUpperOpen.value=y.upperLevelReady?1:0,c()){let M=l(),A=M.isUpperOpen&&!y.upperLevelReady;M.isUpperOpen=!!y.upperLevelReady,A&&M.currentZone!==0&&t.mode==="apartment"&&(M.currentZone=0,e.moveTo(...t.viewpoints.landingView().position),e.eyeOffset=e.eyeOffsetSpeed=0)}t.framesToDraw=2};async function w(){let y=t.apartment;if(!y||!y.loadUpperLevel)return;y.stream&&(y.stream.limitSharpness(kr),y.stream.redraw=()=>{t.apartment===y&&(t.framesToDraw=2)});let M=S,A=()=>S===M&&t.apartment===y&&t.mode==="apartment";for(let T=0;T<3&&!y.upperLevelReady;T++){try{await y.loadUpperLevel(i,r)}catch{if(!A())return;T<2&&await new Promise(z=>setTimeout(z,1500*(T+1)))}if(!A())return}if(A()){if(b(y),!y.upperLevelReady){x=y,!t.isLeaving&&e.path&&e.path.some(T=>T[2]===1)&&e.stopWalk(),Ki(_);return}(y.stream||!kr)&&await y.sharpen(i,A).catch(T=>{})}}let E;return{openRoomButtons:f,openPlan:m,clear:v,showLevel:d,loadRest:w,get shownLevel(){return a},getRoomViews(y,M){let A={};for(let[T,P]of Object.entries(y.rooms))l()?.lockedRooms?.has(T)||(A[T]={...P,position:Object.assign([...P.position],{level:P.level}),lookAt:M?P.lookAtPortrait:P.lookAt});return A},highlightButtons(y,M){let A=y[rr.floor+1];A&&A.classList.toggle("active",M===rr.floor)},floorText(y){return be("#floor-display").classList.toggle("wide",y===rr.floor),y===rr.floor?`${rr.floor}–${rr.floor+1}`:y},onModeChange(y){if(++S,x=null,clearTimeout(E),y==="tower"){t.apartment?.stream&&t.apartment.soften(),e.eyeOffset=e.eyeOffsetSpeed=0,t.apartment&&(t.apartment.reflectionHeight=0);return}!t.apartment||!t.apartment.details.levels||(b(t.apartment),y==="apartment"&&(e.cameraZone=l().currentZone=0,e.eyeOffset=e.eyeOffsetSpeed=0,n=a=0,p(),g(),E=setTimeout(w,0)))},warnClosedDoor(){Ki(x===t.apartment?_:"Открываем верхний этаж…")},stairPitch(y,M,A){return y[2]!==2?-.05:(M?M[2]===1:A[1]>y[1])?.1:-.34},updateEyeHeight(y){let M=l(),A=e.eyeOffset;Ni(e,"eyeOffset","eyeOffsetSpeed",M.cameraFloorHeightAt(e.cameraX,e.cameraY,e.cameraZone??M.currentZone),.092,6,y);let T=M.currentZone===2?e.eyeOffset>1.8?1:0:M.currentZone;return T!==n&&(n=a=T,p(),g()),t.apartment.reflectionHeight=M.currentZone===1?M.details.levels[1].height:0,Math.abs(e.eyeOffset-A)>5e-5}}}if(!startupGuard.loader)throw new Error("Не удалось запустить показ дома");var{progress:pr}=startupGuard;pr.done("modules");var Ne=new Tl;Ne.opening=!0;Ne.stage=new Xl(Ne);pr.done("renderer");Ne.loader=new xl(Ne);var Zu=()=>{Ne.framesToDraw=2},{building:G0,lateImages:ZE,nearCity:V0,city:W0}=await Kg(Ne.stage,()=>Ne.mode!=="loading",Zu,pr);Ne.building=G0;Ne.loader.nearCity=V0;startupGuard.cancel=()=>{W0.stop(),pr.stop()};Ne.orbit=new Hl(Ne);Ne.selection=new wl(Ne);Ne.viewpoints=new El(Ne);Ne.walker=new Gl(Ne);Ne.twoLevel=H0(Ne);Ne.floors=new $l(Ne);Ne.card=new jl(Ne);Ne.panel=new ql(Ne);Ne.flights=new Bl(Ne);Ne.input=new ec(Ne);Ne.form=new Kl(Ne);Ne.pageControls=O0({floorButtons:Ne.floors.buttons,topFloor:36,reducedMotion:Et,getFloor:()=>Ne.selectedFloor,getMode:()=>Ne.mode,getFlight:()=>Ne.flight,isLeaving:()=>Ne.isLeaving,isWaiting:()=>Ne.flights.isWaiting,leaveApartment:()=>Ne.flights.leave(),enterApartment:()=>Ne.flights.enter(),turnBack:()=>Ne.flights.turnBack(),selectFloor:t=>Ne.floors.select(t),closeFacade(){G0.uniforms.uOpenFloor.value=-1,Ne.apartment&&(Ne.apartment.root.visible=!1)}});be("#turn-left").onclick=()=>Ne.orbit.turn(-1);be("#turn-right").onclick=()=>Ne.orbit.turn(1);be("#enter-button").onclick=()=>Ne.flights.enter();be("#exit-button").onclick=()=>Ne.flights.leave();Ne.rehearsal=new yl(Ne);Ne.loop=new Vl(Ne);pr.done("controls");lt?(Fm(Ne.stage.renderer),pr.done("reflections")):await pr.track("post",Ne.stage.postProcessing.warm());await pr.track("shaders",Ne.stage.compileShaders());Ne.floors.select(F0(36,aa));Ne.setMode("tower");Ne.orbit.apply();pr.done("camera");var k0=!0;Ne.onHouseFrame=()=>{startupGuard.isStopped||(k0&&(k0=!1,pr.done("frame"),V0.then(()=>{startupGuard.isStopped||(KE(),Ne.loader.loadAllDetails())})),W0.afterDraw($E))};function $E(){if(Ne.onHouseFrame=null,startupGuard.isStopped)return;let t=pr.finish();startupGuard.present(),t.then(()=>{startupGuard.isStopped||(Ne.opening=!1,Ne.orbit.start(),startupGuard.release(),Zu())})}Ne.loop.start();lt||ZE.then(()=>Ne.loader.refreshReflections());async function KE(){let{visit:t}=Ne.selection,e=Ne.loader.isReady(t)||await Ne.loader.request(t);Ne.card.show(Ne.card.shownFloor||Ne.selectedFloor),Zu(),window.READY=e?1:2,Ne.rehearsal.start();let{state:i}=Ne.loader,r=i.hasFailed&&i.floor===Ne.selectedFloor;!Ne.loader.isReady(Ne.selection.visit)&&!r&&Ne.loader.schedulePreload()}addEventListener("resize",()=>{Ne.loader.details[Ne.selection.layoutOf(Ne.selectedFloor)]&&(Ne.viewpoints.updateRoomViews(),Ne.walker.refreshWelcome())});
