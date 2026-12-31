var V0=0,Ku=1,W0=2;var fs=1,X0=2,$n=3,zr=0,Mi=1,pt=2,Nr=0,Qn=1,Ju=2,Qu=3,ed=4,Ch=5;var Qr=100,j0=101,q0=102,Y0=103,Z0=104,$0=200,Ph=201,K0=202,J0=203,up=204,Ps=205,Q0=206,ev=207,tv=208,iv=209,rv=210,av=211,nv=212,ov=213,sv=214,Uc=0,zc=1,Bc=2,ro=3,Hc=4,kc=5,Gc=6,Vc=7,dp=0,lv=1,cv=2,yr=0,pp=1,fp=2,mp=3,Ls=4,gp=5,vp=6,xp=7;var yp=300,ba=301,dn=302,eo=303,ec=304,Is=306,zi=1e3,Ui=1001,ao=1002,di=1003,hv=1004;var zo=1005;var At=1006,tc=1007;var $t=1008;var tr=1009,_p=1010,Sp=1011,no=1012,Lh=1013,_r=1014,ji=1015,Gt=1016,Ih=1017,Dh=1018,oo=1020,Mp=35902,Ds=35899,bp=1021,Fs=1022,ri=1023,Br=1026,Sa=1027,Sr=1028,Fh=1029,Bi=1030,Oh=1031;var Nh=1033,ms=33776,gs=33777,vs=33778,xs=33779,Wc=35840,Xc=35841,jc=35842,qc=35843,Yc=36196,Zc=37492,$c=37496,Kc=37488,Jc=37489,bs=37490,Qc=37491,eh=37808,th=37809,ih=37810,rh=37811,ah=37812,nh=37813,oh=37814,sh=37815,lh=37816,ch=37817,hh=37818,uh=37819,dh=37820,ph=37821,fh=36492,mh=36494,gh=36495,vh=36283,xh=36284,ws=36285,yh=36286;var Es=2300,_h=2301,ic=2302,td=2303,id=2400,rd=2401,ad=2402;var uv=3200;var Sh=0,dv=1,ci="",Zt="srgb",pn="srgb-linear",Ts="linear",Rt="srgb";var rc=7680;var pv=519,fv=512,mv=513,gv=514,Uh=515,vv=516,xv=517,zh=518,yv=519,_v=35044,wp=35048;var nd="300 es",lr=2e3,Rs=2001;function Sv(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Mv(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function so(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function bv(){let t=so("canvas");return t.style.display="block",t}var od={},fn=null;function sd(...t){let e="THREE."+t.shift();fn&&fn("log",e,...t)}function Ep(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let i=t[1];i&&i.isStackTrace?t[0]+=" "+i.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function at(...t){t=Ep(t);let e="THREE."+t.shift();if(fn)fn("warn",e,...t);else{let i=t[0];i&&i.isStackTrace}}function nt(...t){t=Ep(t);let e="THREE."+t.shift();if(fn)fn("error",e,...t);else{let i=t[0];i&&i.isStackTrace}}function hn(...t){let e=t.join(" ");e in od||(od[e]=!0,at(...t))}function wv(t,e,i){return new Promise(function(r,a){function n(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var Ev={[Uc]:zc,[Bc]:Gc,[Hc]:Vc,[ro]:kc,[zc]:Uc,[Gc]:Bc,[Vc]:Hc,[kc]:ro},Ea=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,t);t.target=null}}},_i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ys=Math.PI/180,Mh=180/Math.PI;function vn(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(_i[t&255]+_i[t>>8&255]+_i[t>>16&255]+_i[t>>24&255]+"-"+_i[e&255]+_i[e>>8&255]+"-"+_i[e>>16&15|64]+_i[e>>24&255]+"-"+_i[i&63|128]+_i[i>>8&255]+"-"+_i[i>>16&255]+_i[i>>24&255]+_i[r&255]+_i[r>>8&255]+_i[r>>16&255]+_i[r>>24&255]).toLowerCase()}function vt(t,e,i){return Math.max(e,Math.min(i,t))}function Tv(t,e){return(t%e+e)%e}function ac(t,e,i){return(1-i)*t+i*e}function kn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:case Uint8ClampedArray:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ni(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Tp=class{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let i=this.x,r=this.y,a=e.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=vt(this.x,e.x,i.x),this.y=vt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=vt(this.x,e,i),this.y=vt(this.y,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(e)/i;return Math.acos(vt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-e.x,o=this.y-e.y;return this.x=n*r-o*a+e.x,this.y=n*a+o*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tp.prototype.isVector2=!0;var Ee=Tp,ei=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,n,o){let s=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],d=a[n+0],u=a[n+1],p=a[n+2],f=a[n+3];if(h!==f||s!==d||l!==u||c!==p){let v=s*d+l*u+c*p+h*f;v<0&&(d=-d,u=-u,p=-p,f=-f,v=-v);let g=1-o;if(v<.9995){let m=Math.acos(v),y=Math.sin(m);g=Math.sin(g*m)/y,o=Math.sin(o*m)/y,s=s*g+d*o,l=l*g+u*o,c=c*g+p*o,h=h*g+f*o}else{s=s*g+d*o,l=l*g+u*o,c=c*g+p*o,h=h*g+f*o;let m=1/Math.sqrt(s*s+l*l+c*c+h*h);s*=m,l*=m,c*=m,h*=m}}t[e]=s,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,a,n){let o=i[r],s=i[r+1],l=i[r+2],c=i[r+3],h=a[n],d=a[n+1],u=a[n+2],p=a[n+3];return t[e]=o*p+c*h+s*u-l*d,t[e+1]=s*p+c*d+l*h-o*u,t[e+2]=l*p+c*u+o*d-s*h,t[e+3]=c*p-o*h-s*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,a=t._z,n=t._order,o=Math.cos,s=Math.sin,l=o(i/2),c=o(r/2),h=o(a/2),d=s(i/2),u=s(r/2),p=s(a/2);switch(n){case"XYZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"YXZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"ZXY":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"ZYX":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"YZX":this._x=d*c*h+l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h-d*u*p;break;case"XZY":this._x=d*c*h-l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h+d*u*p;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],a=e[8],n=e[1],o=e[5],s=e[9],l=e[2],c=e[6],h=e[10],d=i+o+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-s)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>o&&i>h){let u=2*Math.sqrt(1+i-o-h);this._w=(c-s)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-i-h);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(s+c)/u}else{let u=2*Math.sqrt(1+h-i-o);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(s+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,a=t._z,n=t._w,o=e._x,s=e._y,l=e._z,c=e._w;return this._x=i*c+n*o+r*l-a*s,this._y=r*c+n*s+a*o-i*l,this._z=a*c+n*l+i*s-r*o,this._w=n*c-i*o-r*s-a*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,a=t._z,n=t._w,o=this.dot(t);o<0&&(i=-i,r=-r,a=-a,n=-n,o=-o);let s=1-e;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);s=Math.sin(s*l)/c,e=Math.sin(e*l)/c,this._x=this._x*s+i*e,this._y=this._y*s+r*e,this._z=this._z*s+a*e,this._w=this._w*s+n*e,this._onChangeCallback()}else this._x=this._x*s+i*e,this._y=this._y*s+r*e,this._z=this._z*s+a*e,this._w=this._w*s+n*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rp=class{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(ld.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(ld.setFromAxisAngle(e,i))}applyMatrix3(e){let i=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let i=this.x,r=this.y,a=this.z,n=e.elements,o=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*o,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*o,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*o,this}applyQuaternion(e){let i=this.x,r=this.y,a=this.z,n=e.x,o=e.y,s=e.z,l=e.w,c=2*(o*a-s*r),h=2*(s*i-n*a),d=2*(n*r-o*i);return this.x=i+l*c+o*d-s*h,this.y=r+l*h+s*c-n*d,this.z=a+l*d+n*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let i=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=vt(this.x,e.x,i.x),this.y=vt(this.y,e.y,i.y),this.z=vt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=vt(this.x,e,i),this.y=vt(this.y,e,i),this.z=vt(this.z,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){let r=e.x,a=e.y,n=e.z,o=i.x,s=i.y,l=i.z;return this.x=a*l-n*s,this.y=n*o-r*l,this.z=r*s-a*o,this}projectOnVector(e){let i=e.lengthSq();if(i===0)return this.set(0,0,0);let r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return nc.copy(this).projectOnVector(e),this.sub(nc)}reflect(e){return this.sub(nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(e)/i;return Math.acos(vt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return i*i+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){let a=Math.sin(i)*e;return this.x=a*Math.sin(r),this.y=Math.cos(i)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){let i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rp.prototype.isVector3=!0;var O=Rp,nc=new O,ld=new ei,Ap=class{constructor(e,i,r,a,n,o,s,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,a,n,o,s,l,c)}set(e,i,r,a,n,o,s,l,c){let h=this.elements;return h[0]=e,h[1]=a,h[2]=s,h[3]=i,h[4]=n,h[5]=l,h[6]=r,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let r=e.elements,a=i.elements,n=this.elements,o=r[0],s=r[3],l=r[6],c=r[1],h=r[4],d=r[7],u=r[2],p=r[5],f=r[8],v=a[0],g=a[3],m=a[6],y=a[1],M=a[4],_=a[7],b=a[2],w=a[5],E=a[8];return n[0]=o*v+s*y+l*b,n[3]=o*g+s*M+l*w,n[6]=o*m+s*_+l*E,n[1]=c*v+h*y+d*b,n[4]=c*g+h*M+d*w,n[7]=c*m+h*_+d*E,n[2]=u*v+p*y+f*b,n[5]=u*g+p*M+f*w,n[8]=u*m+p*_+f*E,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],o=e[4],s=e[5],l=e[6],c=e[7],h=e[8];return i*o*h-i*s*c-r*n*h+r*s*l+a*n*c-a*o*l}invert(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],o=e[4],s=e[5],l=e[6],c=e[7],h=e[8],d=h*o-s*c,u=s*l-h*n,p=c*n-o*l,f=i*d+r*u+a*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=d*v,e[1]=(a*c-h*r)*v,e[2]=(s*r-a*o)*v,e[3]=u*v,e[4]=(h*i-a*l)*v,e[5]=(a*n-s*i)*v,e[6]=p*v,e[7]=(r*l-c*i)*v,e[8]=(o*i-r*n)*v,this}transpose(){let e,i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,a,n,o,s){let l=Math.cos(n),c=Math.sin(n);return this.set(r*l,r*c,-r*(l*o+c*s)+o+e,-a*c,a*l,-a*(-c*o+l*s)+s+i,0,0,1),this}scale(e,i){return hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oc.makeScale(e,i)),this}rotate(e){return hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oc.makeRotation(-e)),this}translate(e,i){return hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oc.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){let i=this.elements,r=e.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){let r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ap.prototype.isMatrix3=!0;var mt=Ap,oc=new mt,cd=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rv(){let t={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(a,n,o){return this.enabled===!1||n===o||!n||!o||(this.spaces[n].transfer===Rt&&(a.r=Ur(a.r),a.g=Ur(a.g),a.b=Ur(a.b)),this.spaces[n].primaries!==this.spaces[o].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(a.r=un(a.r),a.g=un(a.g),a.b=un(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ci?Ts:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,o){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return hn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return hn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(a,n)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return t.define({[pn]:{primaries:e,whitePoint:r,transfer:Ts,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:r,transfer:Rt,toXYZ:cd,fromXYZ:hd,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),t}var _t=Rv();function Ur(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function un(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Va,Av=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Va===void 0&&(Va=so("canvas")),Va.width=t.width,Va.height=t.height;let r=Va.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Va}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=so("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Ur(a[n]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ur(e[i]/255)*255):e[i]=Ur(e[i]);return{data:e,width:t.width,height:t.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cv=0,Bh=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,o=r.length;n<o;n++)r[n].isDataTexture?a.push(sc(r[n].image)):a.push(sc(r[n]))}else a=sc(r);i.url=a}return e||(t.images[this.uuid]=i),i}};function sc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Av.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var Pv=0,lc=new O,bi=class _s extends Ea{constructor(e=_s.DEFAULT_IMAGE,i=_s.DEFAULT_MAPPING,r=Ui,a=Ui,n=At,o=$t,s=ri,l=tr,c=_s.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=vn(),this.name="",this.source=new Bh(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=o,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let i in e){let r=e[i];if(r===void 0){at(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){at(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(e){let i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case ao:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case ao:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=yp;bi.DEFAULT_ANISOTROPY=1;var Cp=class{constructor(e=0,i=0,r=0,a=1){this.x=e,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,a){return this.x=e,this.y=i,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let i=this.x,r=this.y,a=this.z,n=this.w,o=e.elements;return this.x=o[0]*i+o[4]*r+o[8]*a+o[12]*n,this.y=o[1]*i+o[5]*r+o[9]*a+o[13]*n,this.z=o[2]*i+o[6]*r+o[10]*a+o[14]*n,this.w=o[3]*i+o[7]*r+o[11]*a+o[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,a,n,o=e.elements,s=o[0],l=o[4],c=o[8],h=o[1],d=o[5],u=o[9],p=o[2],f=o[6],v=o[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(u-f)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(u+f)<.1&&Math.abs(s+d+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let m=(s+1)/2,y=(d+1)/2,M=(v+1)/2,_=(l+h)/4,b=(c+p)/4,w=(u+f)/4;return m>y&&m>M?m<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(m),a=_/r,n=b/r):y>M?y<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(y),r=_/a,n=w/a):M<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(M),r=b/n,a=w/n),this.set(r,a,n,i),this}let g=Math.sqrt((f-u)*(f-u)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(g)<.001&&(g=1),this.x=(f-u)/g,this.y=(c-p)/g,this.z=(h-l)/g,this.w=Math.acos((s+d+v-1)/2),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=vt(this.x,e.x,i.x),this.y=vt(this.y,e.y,i.y),this.z=vt(this.z,e.z,i.z),this.w=vt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=vt(this.x,e,i),this.y=vt(this.y,e,i),this.z=vt(this.z,e,i),this.w=vt(this.w,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cp.prototype.isVector4=!0;var xt=Cp,Lv=class extends Ea{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xt(0,0,t,e),this.scissorTest=!1,this.viewport=new xt(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:i.depth},a=new bi(r),n=i.count;for(let o=0;o<n;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:At,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Bh(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ct=class extends Lv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Pp=class extends bi{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=di,this.minFilter=di,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var po=class extends bi{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=di,this.minFilter=di,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Lp=class Ip{constructor(e,i,r,a,n,o,s,l,c,h,d,u,p,f,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,a,n,o,s,l,c,h,d,u,p,f,v,g)}set(e,i,r,a,n,o,s,l,c,h,d,u,p,f,v,g){let m=this.elements;return m[0]=e,m[4]=i,m[8]=r,m[12]=a,m[1]=n,m[5]=o,m[9]=s,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=f,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ip().fromArray(this.elements)}copy(e){let i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){let i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){let i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let i=this.elements,r=e.elements,a=1/Wa.setFromMatrixColumn(e,0).length(),n=1/Wa.setFromMatrixColumn(e,1).length(),o=1/Wa.setFromMatrixColumn(e,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*o,i[9]=r[9]*o,i[10]=r[10]*o,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){let i=this.elements,r=e.x,a=e.y,n=e.z,o=Math.cos(r),s=Math.sin(r),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){let u=o*h,p=o*d,f=s*h,v=s*d;i[0]=l*h,i[4]=-l*d,i[8]=c,i[1]=p+f*c,i[5]=u-v*c,i[9]=-s*l,i[2]=v-u*c,i[6]=f+p*c,i[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,f=c*h,v=c*d;i[0]=u+v*s,i[4]=f*s-p,i[8]=o*c,i[1]=o*d,i[5]=o*h,i[9]=-s,i[2]=p*s-f,i[6]=v+u*s,i[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,f=c*h,v=c*d;i[0]=u-v*s,i[4]=-o*d,i[8]=f+p*s,i[1]=p+f*s,i[5]=o*h,i[9]=v-u*s,i[2]=-o*c,i[6]=s,i[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*d,f=s*h,v=s*d;i[0]=l*h,i[4]=f*c-p,i[8]=u*c+v,i[1]=l*d,i[5]=v*c+u,i[9]=p*c-f,i[2]=-c,i[6]=s*l,i[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,f=s*l,v=s*c;i[0]=l*h,i[4]=v-u*d,i[8]=f*d+p,i[1]=d,i[5]=o*h,i[9]=-s*h,i[2]=-c*h,i[6]=p*d+f,i[10]=u-v*d}else if(e.order==="XZY"){let u=o*l,p=o*c,f=s*l,v=s*c;i[0]=l*h,i[4]=-d,i[8]=c*h,i[1]=u*d+v,i[5]=o*h,i[9]=p*d-f,i[2]=f*d-p,i[6]=s*h,i[10]=v*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Iv,e,Dv)}lookAt(e,i,r){let a=this.elements;return Vi.subVectors(e,i),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),Yr.crossVectors(r,Vi),Yr.lengthSq()===0&&(Math.abs(r.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),Yr.crossVectors(r,Vi)),Yr.normalize(),Bo.crossVectors(Vi,Yr),a[0]=Yr.x,a[4]=Bo.x,a[8]=Vi.x,a[1]=Yr.y,a[5]=Bo.y,a[9]=Vi.y,a[2]=Yr.z,a[6]=Bo.z,a[10]=Vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let r=e.elements,a=i.elements,n=this.elements,o=r[0],s=r[4],l=r[8],c=r[12],h=r[1],d=r[5],u=r[9],p=r[13],f=r[2],v=r[6],g=r[10],m=r[14],y=r[3],M=r[7],_=r[11],b=r[15],w=a[0],E=a[4],x=a[8],S=a[12],A=a[1],R=a[5],D=a[9],B=a[13],N=a[2],F=a[6],G=a[10],W=a[14],X=a[3],k=a[7],H=a[11],V=a[15];return n[0]=o*w+s*A+l*N+c*X,n[4]=o*E+s*R+l*F+c*k,n[8]=o*x+s*D+l*G+c*H,n[12]=o*S+s*B+l*W+c*V,n[1]=h*w+d*A+u*N+p*X,n[5]=h*E+d*R+u*F+p*k,n[9]=h*x+d*D+u*G+p*H,n[13]=h*S+d*B+u*W+p*V,n[2]=f*w+v*A+g*N+m*X,n[6]=f*E+v*R+g*F+m*k,n[10]=f*x+v*D+g*G+m*H,n[14]=f*S+v*B+g*W+m*V,n[3]=y*w+M*A+_*N+b*X,n[7]=y*E+M*R+_*F+b*k,n[11]=y*x+M*D+_*G+b*H,n[15]=y*S+M*B+_*W+b*V,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){let e=this.elements,i=e[0],r=e[4],a=e[8],n=e[12],o=e[1],s=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],f=e[3],v=e[7],g=e[11],m=e[15],y=l*p-c*u,M=s*p-c*d,_=s*u-l*d,b=o*p-c*h,w=o*u-l*h,E=o*d-s*h;return i*(v*y-g*M+m*_)-r*(f*y-g*b+m*w)+a*(f*M-v*b+m*E)-n*(f*_-v*w+g*E)}determinantAffine(){let e=this.elements,i=e[0],r=e[4],a=e[8],n=e[1],o=e[5],s=e[9],l=e[2],c=e[6],h=e[10];return i*(o*h-s*c)-r*(n*h-s*l)+a*(n*c-o*l)}transpose(){let e=this.elements,i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=i,a[14]=r),this}invert(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],o=e[4],s=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],f=e[12],v=e[13],g=e[14],m=e[15],y=i*s-r*o,M=i*l-a*o,_=i*c-n*o,b=r*l-a*s,w=r*c-n*s,E=a*c-n*l,x=h*v-d*f,S=h*g-u*f,A=h*m-p*f,R=d*g-u*v,D=d*m-p*v,B=u*m-p*g,N=y*B-M*D+_*R+b*A-w*S+E*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return e[0]=(s*B-l*D+c*R)*F,e[1]=(a*D-r*B-n*R)*F,e[2]=(v*E-g*w+m*b)*F,e[3]=(u*w-d*E-p*b)*F,e[4]=(l*A-o*B-c*S)*F,e[5]=(i*B-a*A+n*S)*F,e[6]=(g*_-f*E-m*M)*F,e[7]=(h*E-u*_+p*M)*F,e[8]=(o*D-s*A+c*x)*F,e[9]=(r*A-i*D-n*x)*F,e[10]=(f*w-v*_+m*y)*F,e[11]=(d*_-h*w-p*y)*F,e[12]=(s*S-o*R-l*x)*F,e[13]=(i*R-r*S+a*x)*F,e[14]=(v*M-f*b-g*y)*F,e[15]=(h*b-d*M+u*y)*F,this}scale(e){let i=this.elements,r=e.x,a=e.y,n=e.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){let i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,o=e.x,s=e.y,l=e.z,c=n*o,h=n*s;return this.set(c*o+r,c*s-a*l,c*l+a*s,0,c*s+a*l,h*s+r,h*l-a*o,0,c*l-a*s,h*l+a*o,n*l*l+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,a,n,o){return this.set(1,r,n,0,e,1,o,0,i,a,1,0,0,0,0,1),this}compose(e,i,r){let a=this.elements,n=i._x,o=i._y,s=i._z,l=i._w,c=n+n,h=o+o,d=s+s,u=n*c,p=n*h,f=n*d,v=o*h,g=o*d,m=s*d,y=l*c,M=l*h,_=l*d,b=r.x,w=r.y,E=r.z;return a[0]=(1-(v+m))*b,a[1]=(p+_)*b,a[2]=(f-M)*b,a[3]=0,a[4]=(p-_)*w,a[5]=(1-(u+m))*w,a[6]=(g+y)*w,a[7]=0,a[8]=(f+M)*E,a[9]=(g-y)*E,a[10]=(1-(u+v))*E,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,i,r){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let o=Wa.set(a[0],a[1],a[2]).length(),s=Wa.set(a[4],a[5],a[6]).length(),l=Wa.set(a[8],a[9],a[10]).length();n<0&&(o=-o),nr.copy(this);let c=1/o,h=1/s,d=1/l;return nr.elements[0]*=c,nr.elements[1]*=c,nr.elements[2]*=c,nr.elements[4]*=h,nr.elements[5]*=h,nr.elements[6]*=h,nr.elements[8]*=d,nr.elements[9]*=d,nr.elements[10]*=d,i.setFromRotationMatrix(nr),r.x=o,r.y=s,r.z=l,this}makePerspective(e,i,r,a,n,o,s=lr,l=!1){let c=this.elements,h=2*n/(i-e),d=2*n/(r-a),u=(i+e)/(i-e),p=(r+a)/(r-a),f,v;if(l)f=n/(o-n),v=o*n/(o-n);else if(s===lr)f=-(o+n)/(o-n),v=-2*o*n/(o-n);else if(s===Rs)f=-o/(o-n),v=-o*n/(o-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,i,r,a,n,o,s=lr,l=!1){let c=this.elements,h=2/(i-e),d=2/(r-a),u=-(i+e)/(i-e),p=-(r+a)/(r-a),f,v;if(l)f=1/(o-n),v=o/(o-n);else if(s===lr)f=-2/(o-n),v=-(o+n)/(o-n);else if(s===Rs)f=-1/(o-n),v=-n/(o-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let i=this.elements,r=e.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){let r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};Lp.prototype.isMatrix4=!0;var Ke=Lp,Wa=new O,nr=new Ke,Iv=new O(0,0,0),Dv=new O(1,1,1),Yr=new O,Bo=new O,Vi=new O,ud=new Ke,dd=new ei,Ii=class Dp{constructor(e=0,i=0,r=0,a=Dp.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,a=this._order){return this._x=e,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){let a=e.elements,n=a[0],o=a[4],s=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(vt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(s,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(s,p));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(s,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return dd.setFromEuler(this),this.setFromQuaternion(dd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Hh=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fv=0,pd=new O,Xa=new ei,Pr=new Ke,Ho=new O,Gn=new O,Ov=new O,Nv=new ei,fd=new O(1,0,0),md=new O(0,1,0),gd=new O(0,0,1),vd={type:"added"},Uv={type:"removed"},ja={type:"childadded",child:null},cc={type:"childremoved",child:null},Di=class Ss extends Ea{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fv++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ss.DEFAULT_UP.clone();let e=new O,i=new Ii,r=new ei,a=new O(1,1,1);function n(){r.setFromEuler(i,!1)}function o(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ke},normalMatrix:{value:new mt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Ss.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ss.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Xa.setFromAxisAngle(e,i),this.quaternion.multiply(Xa),this}rotateOnWorldAxis(e,i){return Xa.setFromAxisAngle(e,i),this.quaternion.premultiply(Xa),this}rotateX(e){return this.rotateOnAxis(fd,e)}rotateY(e){return this.rotateOnAxis(md,e)}rotateZ(e){return this.rotateOnAxis(gd,e)}translateOnAxis(e,i){return pd.copy(e).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(fd,e)}translateY(e){return this.translateOnAxis(md,e)}translateZ(e){return this.translateOnAxis(gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pr.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Ho.copy(e):Ho.set(e,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Gn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pr.lookAt(Gn,Ho,this.up):Pr.lookAt(Ho,Gn,this.up),this.quaternion.setFromRotationMatrix(Pr),a&&(Pr.extractRotation(a.matrixWorld),Xa.setFromRotationMatrix(Pr),this.quaternion.premultiply(Xa.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vd),ja.child=e,this.dispatchEvent(ja),ja.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Uv),cc.child=e,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vd),ja.child=e,this.dispatchEvent(ja),ja.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(e,i);if(n!==void 0)return n}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);let a=this.children;for(let n=0,o=a.length;n<o;n++)a[n].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gn,e,Ov),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gn,Nv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(e)}traverseAncestors(e){let i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let i=e.x,r=e.y,a=e.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let o=0,s=n.length;o<s;o++)n[o].updateWorldMatrix(!1,!0,r)}}toJSON(e){let i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(s=>({...s,boundingBox:s.boundingBox?s.boundingBox.toJSON():void 0,boundingSphere:s.boundingSphere?s.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(s=>({...s})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];n(e.shapes,d)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(n(e.materials,this.material[l]));a.material=s}else a.material=n(e.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];a.animations.push(n(e.animations,l))}}if(i){let s=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),f=o(e.nodes);s.length>0&&(r.geometries=s),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),p.length>0&&(r.animations=p),f.length>0&&(r.nodes=f)}return r.object=a,r;function o(s){let l=[];for(let c in s){let h=s[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){let a=e.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Di.DEFAULT_UP=new O(0,1,0);Di.DEFAULT_MATRIX_AUTO_UPDATE=!0;Di.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends Di{constructor(){super(),this.isGroup=!0,this.type="Group"}},zv={type:"move"},hc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,n=null,o=this._targetRay,s=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){n=!0;for(let f of t.hand.values()){let v=e.getJointPose(f,i),g=this._getHandJoint(l,f);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else s!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zv)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zr={h:0,s:0,l:0},ko={h:0,s:0,l:0};function uc(t,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?t+(e-t)*6*i:i<1/2?e:i<2/3?t+(e-t)*6*(2/3-i):t}var it=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Zt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_t.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=_t.workingColorSpace){return this.r=t,this.g=e,this.b=i,_t.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=_t.workingColorSpace){if(t=Tv(t,1),e=vt(e,0,1),i=vt(i,0,1),e===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+e):i+e-i*e,n=2*i-a;this.r=uc(n,a,t+1/3),this.g=uc(n,a,t),this.b=uc(n,a,t-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(t,e=Zt){function i(a){a!==void 0&&parseFloat(a)<1&&at("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,n=r[1],o=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:at("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(n===6)return this.setHex(parseInt(a,16),e);at("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Zt){let i=Fp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):at("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}copyLinearToSRGB(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zt){return _t.workingToColorSpace(Si.copy(this),t),Math.round(vt(Si.r*255,0,255))*65536+Math.round(vt(Si.g*255,0,255))*256+Math.round(vt(Si.b*255,0,255))}getHexString(t=Zt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_t.workingColorSpace){_t.workingToColorSpace(Si.copy(this),e);let i=Si.r,r=Si.g,a=Si.b,n=Math.max(i,r,a),o=Math.min(i,r,a),s,l,c=(o+n)/2;if(o===n)s=0,l=0;else{let h=n-o;switch(l=c<=.5?h/(n+o):h/(2-n-o),n){case i:s=(r-a)/h+(r<a?6:0);break;case r:s=(a-i)/h+2;break;case a:s=(i-r)/h+4;break}s/=6}return t.h=s,t.s=l,t.l=c,t}getRGB(t,e=_t.workingColorSpace){return _t.workingToColorSpace(Si.copy(this),e),t.r=Si.r,t.g=Si.g,t.b=Si.b,t}getStyle(t=Zt){_t.workingToColorSpace(Si.copy(this),t);let e=Si.r,i=Si.g,r=Si.b;return t!==Zt?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Zr),this.setHSL(Zr.h+t,Zr.s+e,Zr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Zr),t.getHSL(ko);let i=ac(Zr.h,ko.h,e),r=ac(Zr.s,ko.s,e),a=ac(Zr.l,ko.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new it;it.NAMES=Fp;var ea=class extends Di{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},or=new O,Lr=new O,dc=new O,Ir=new O,qa=new O,Ya=new O,xd=new O,pc=new O,fc=new O,mc=new O,gc=new xt,vc=new xt,xc=new xt,on=class sn{constructor(e=new O,i=new O,r=new O){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,a){a.subVectors(r,i),or.subVectors(e,i),a.cross(or);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(e,i,r,a,n){or.subVectors(a,i),Lr.subVectors(r,i),dc.subVectors(e,i);let o=or.dot(or),s=or.dot(Lr),l=or.dot(dc),c=Lr.dot(Lr),h=Lr.dot(dc),d=o*c-s*s;if(d===0)return n.set(0,0,0),null;let u=1/d,p=(c*l-s*h)*u,f=(o*h-s*l)*u;return n.set(1-p-f,f,p)}static containsPoint(e,i,r,a){return this.getBarycoord(e,i,r,a,Ir)===null?!1:Ir.x>=0&&Ir.y>=0&&Ir.x+Ir.y<=1}static getInterpolation(e,i,r,a,n,o,s,l){return this.getBarycoord(e,i,r,a,Ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ir.x),l.addScaledVector(o,Ir.y),l.addScaledVector(s,Ir.z),l)}static getInterpolatedAttribute(e,i,r,a,n,o){return gc.setScalar(0),vc.setScalar(0),xc.setScalar(0),gc.fromBufferAttribute(e,i),vc.fromBufferAttribute(e,r),xc.fromBufferAttribute(e,a),o.setScalar(0),o.addScaledVector(gc,n.x),o.addScaledVector(vc,n.y),o.addScaledVector(xc,n.z),o}static isFrontFacing(e,i,r,a){return or.subVectors(r,i),Lr.subVectors(e,i),or.cross(Lr).dot(a)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,a){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,i,r,a){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return or.subVectors(this.c,this.b),Lr.subVectors(this.a,this.b),or.cross(Lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return sn.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,a,n){return sn.getInterpolation(e,this.a,this.b,this.c,i,r,a,n)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){let r=this.a,a=this.b,n=this.c,o,s;qa.subVectors(a,r),Ya.subVectors(n,r),pc.subVectors(e,r);let l=qa.dot(pc),c=Ya.dot(pc);if(l<=0&&c<=0)return i.copy(r);fc.subVectors(e,a);let h=qa.dot(fc),d=Ya.dot(fc);if(h>=0&&d<=h)return i.copy(a);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),i.copy(r).addScaledVector(qa,o);mc.subVectors(e,n);let p=qa.dot(mc),f=Ya.dot(mc);if(f>=0&&p<=f)return i.copy(n);let v=p*c-l*f;if(v<=0&&c>=0&&f<=0)return s=c/(c-f),i.copy(r).addScaledVector(Ya,s);let g=h*f-p*d;if(g<=0&&d-h>=0&&p-f>=0)return xd.subVectors(n,a),s=(d-h)/(d-h+(p-f)),i.copy(a).addScaledVector(xd,s);let m=1/(g+v+u);return o=v*m,s=u*m,i.copy(r).addScaledVector(qa,o).addScaledVector(Ya,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(sr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(sr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=sr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let n=0,o=a.count;n<o;n++)t.isMesh===!0?t.getVertexPosition(n,sr):sr.fromBufferAttribute(a,n),sr.applyMatrix4(t.matrixWorld),this.expandByPoint(sr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Go.copy(i.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}let r=t.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,sr),sr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vn),Vo.subVectors(this.max,Vn),Za.subVectors(t.a,Vn),$a.subVectors(t.b,Vn),Ka.subVectors(t.c,Vn),$r.subVectors($a,Za),Kr.subVectors(Ka,$a),ga.subVectors(Za,Ka);let e=[0,-$r.z,$r.y,0,-Kr.z,Kr.y,0,-ga.z,ga.y,$r.z,0,-$r.x,Kr.z,0,-Kr.x,ga.z,0,-ga.x,-$r.y,$r.x,0,-Kr.y,Kr.x,0,-ga.y,ga.x,0];return!yc(e,Za,$a,Ka,Vo)||(e=[1,0,0,0,1,0,0,0,1],!yc(e,Za,$a,Ka,Vo))?!1:(Wo.crossVectors($r,Kr),e=[Wo.x,Wo.y,Wo.z],yc(e,Za,$a,Ka,Vo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,sr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(sr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Dr=[new O,new O,new O,new O,new O,new O,new O,new O],sr=new O,Go=new ti,Za=new O,$a=new O,Ka=new O,$r=new O,Kr=new O,ga=new O,Vn=new O,Vo=new O,Wo=new O,va=new O;function yc(t,e,i,r,a){for(let n=0,o=t.length-3;n<=o;n+=3){va.fromArray(t,n);let s=a.x*Math.abs(va.x)+a.y*Math.abs(va.y)+a.z*Math.abs(va.z),l=e.dot(va),c=i.dot(va),h=r.dot(va);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>s)return!1}return!0}var Or=Bv();function Bv(){let t=new ArrayBuffer(4),e=new Float32Array(t),i=new Uint32Array(t),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(r[l]=1024>>-c-14,r[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(r[l]=c+15<<10,r[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,n[l]=c|h}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(s[l]=1024);return{floatView:e,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:o,offsetTable:s}}function Hv(t){Math.abs(t)>65504&&at("DataUtils.toHalfFloat(): Value out of range."),t=vt(t,-65504,65504),Or.floatView[0]=t;let e=Or.uint32View[0],i=e>>23&511;return Or.baseTable[i]+((e&8388607)>>Or.shiftTable[i])}function kv(t){let e=t>>10;return Or.uint32View[0]=Or.mantissaTable[Or.offsetTable[e]+(t&1023)]+Or.exponentTable[e],Or.floatView[0]}var Op=class{static toHalfFloat(t){return Hv(t)}static fromHalfFloat(t){return kv(t)}},Qt=new O,Xo=new Ee,Gv=0,ft=class extends Ea{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_v,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xo.fromBufferAttribute(this,e),Xo.applyMatrix3(t),this.setXY(e,Xo.x,Xo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qt.fromBufferAttribute(this,e),Qt.applyMatrix3(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qt.fromBufferAttribute(this,e),Qt.applyMatrix4(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qt.fromBufferAttribute(this,e),Qt.applyNormalMatrix(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qt.fromBufferAttribute(this,e),Qt.transformDirection(t),this.setXYZ(e,Qt.x,Qt.y,Qt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=kn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ni(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ni(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ni(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ni(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ni(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ni(e,this.array),i=Ni(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Ni(e,this.array),i=Ni(i,this.array),r=Ni(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=Ni(e,this.array),i=Ni(i,this.array),r=Ni(r,this.array),a=Ni(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Os=class extends ft{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var Np=class extends ft{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Up=class extends ft{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ne=class extends ft{constructor(t,e,i){super(new Float32Array(t),e,i)}},Vv=new ti,Wn=new O,_c=new O,ki=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Vv.setFromPoints(t).getCenter(i);let r=0;for(let a=0,n=t.length;a<n;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wn.subVectors(t,this.center);let e=Wn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Wn,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_c.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wn.copy(t.center).add(_c)),this.expandByPoint(Wn.copy(t.center).sub(_c))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wv=0,er=new Ke,Sc=new Di,Ja=new O,Wi=new ti,Xn=new ti,li=new O,ht=class zp extends Ea{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sv(e)?Up:Np)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new mt().getNormalMatrix(e);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return er.makeRotationFromQuaternion(e),this.applyMatrix4(er),this}rotateX(e){return er.makeRotationX(e),this.applyMatrix4(er),this}rotateY(e){return er.makeRotationY(e),this.applyMatrix4(er),this}rotateZ(e){return er.makeRotationZ(e),this.applyMatrix4(er),this}translate(e,i,r){return er.makeTranslation(e,i,r),this.applyMatrix4(er),this}scale(e,i,r){return er.makeScale(e,i,r),this.applyMatrix4(er),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ja).negate(),this.translate(Ja.x,Ja.y,Ja.z),this}setFromPoints(e){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=e.length;a<n;a++){let o=e[a];r.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(r,3))}else{let r=Math.min(e.length,i.count);for(let a=0;a<r;a++){let n=e[a];i.setXYZ(a,n.x,n.y,n.z||0)}e.length>i.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Wi.setFromBufferAttribute(n),this.morphTargetsRelative?(li.addVectors(this.boundingBox.min,Wi.min),this.boundingBox.expandByPoint(li),li.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(li)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let r=this.boundingSphere.center;if(Wi.setFromBufferAttribute(e),i)for(let n=0,o=i.length;n<o;n++){let s=i[n];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(li.addVectors(Wi.min,Xn.min),Wi.expandByPoint(li),li.addVectors(Wi.max,Xn.max),Wi.expandByPoint(li)):(Wi.expandByPoint(Xn.min),Wi.expandByPoint(Xn.max))}Wi.getCenter(r);let a=0;for(let n=0,o=e.count;n<o;n++)li.fromBufferAttribute(e,n),a=Math.max(a,r.distanceToSquared(li));if(i)for(let n=0,o=i.length;n<o;n++){let s=i[n],l=this.morphTargetsRelative;for(let c=0,h=s.count;c<h;c++)li.fromBufferAttribute(s,c),l&&(Ja.fromBufferAttribute(e,c),li.add(Ja)),a=Math.max(a,r.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==r.count)&&(o=new ft(new Float32Array(4*r.count),4),this.setAttribute("tangent",o));let s=[],l=[];for(let x=0;x<r.count;x++)s[x]=new O,l[x]=new O;let c=new O,h=new O,d=new O,u=new Ee,p=new Ee,f=new Ee,v=new O,g=new O;function m(x,S,A){c.fromBufferAttribute(r,x),h.fromBufferAttribute(r,S),d.fromBufferAttribute(r,A),u.fromBufferAttribute(n,x),p.fromBufferAttribute(n,S),f.fromBufferAttribute(n,A),h.sub(c),d.sub(c),p.sub(u),f.sub(u);let R=1/(p.x*f.y-f.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(f.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(R),s[x].add(v),s[S].add(v),s[A].add(v),l[x].add(g),l[S].add(g),l[A].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let x=0,S=y.length;x<S;++x){let A=y[x],R=A.start,D=A.count;for(let B=R,N=R+D;B<N;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new O,_=new O,b=new O,w=new O;function E(x){b.fromBufferAttribute(a,x),w.copy(b);let S=s[x];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(w,S);let A=_.dot(l[x])<0?-1:1;o.setXYZW(x,M.x,M.y,M.z,A)}for(let x=0,S=y.length;x<S;++x){let A=y[x],R=A.start,D=A.count;for(let B=R,N=R+D;B<N;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new ft(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,p=r.count;u<p;u++)r.setXYZ(u,0,0,0);let a=new O,n=new O,o=new O,s=new O,l=new O,c=new O,h=new O,d=new O;if(e)for(let u=0,p=e.count;u<p;u+=3){let f=e.getX(u+0),v=e.getX(u+1),g=e.getX(u+2);a.fromBufferAttribute(i,f),n.fromBufferAttribute(i,v),o.fromBufferAttribute(i,g),h.subVectors(o,n),d.subVectors(a,n),h.cross(d),s.fromBufferAttribute(r,f),l.fromBufferAttribute(r,v),c.fromBufferAttribute(r,g),s.add(h),l.add(h),c.add(h),r.setXYZ(f,s.x,s.y,s.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=i.count;u<p;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),o.fromBufferAttribute(i,u+2),h.subVectors(o,n),d.subVectors(a,n),h.cross(d),r.setXYZ(u+0,h.x,h.y,h.z),r.setXYZ(u+1,h.x,h.y,h.z),r.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)li.fromBufferAttribute(e,i),li.normalize(),e.setXYZ(i,li.x,li.y,li.z)}toNonIndexed(){function e(s,l){let c=s.array,h=s.itemSize,d=s.normalized,u=new c.constructor(l.length*h),p=0,f=0;for(let v=0,g=l.length;v<g;v++){s.isInterleavedBufferAttribute?p=l[v]*s.data.stride+s.offset:p=l[v]*h;for(let m=0;m<h;m++)u[f++]=c[p++]}return new ft(u,h,d)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new zp,r=this.index.array,a=this.attributes;for(let s in a){let l=a[s],c=e(l,r);i.setAttribute(s,c)}let n=this.morphAttributes;for(let s in n){let l=[],c=n[s];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,r);l.push(p)}i.morphAttributes[s]=l}i.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,l=o.length;s<l;s++){let c=o[s];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(a[l]=h,n=!0)}n&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere=s.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let a=e.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(i))}let n=e.morphAttributes;for(let c in n){let h=[],d=n[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var KE=new O;var Mc=new O,Xv=new O,jv=new mt,Xi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Mc.subVectors(i,e).cross(Xv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Mc),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let n=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:e.copy(t.start).addScaledVector(r,n)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jv.getNormalMatrix(t),r=this.coplanarPoint(Mc).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qv=0,ta=class extends Ea{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=Qn,this.side=zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=up,this.blendDst=Ps,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){at(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){at(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let o in a){let s=a[o];delete s.metadata,n.push(s)}return n}if(e){let a=r(t.textures),n=r(t.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new it().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var JE=new O,QE=new O,eT=new O,tT=new Ee,iT=new Ee,rT=new Ke,aT=new O,nT=new O,oT=new O,sT=new Ee,lT=new Ee,cT=new Ee;var hT=new O,uT=new O;var Fr=new O,bc=new O,jo=new O,qo=new O,ir=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fr.copy(this.origin).addScaledVector(this.direction,e),Fr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){bc.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),qo.copy(this.origin).sub(bc);let a=t.distanceTo(e)*.5,n=-this.direction.dot(jo),o=qo.dot(this.direction),s=-qo.dot(jo),l=qo.lengthSq(),c=Math.abs(1-n*n),h,d,u,p;if(c>0)if(h=n*s-o,d=n*o-s,p=a*c,h>=0)if(d>=-p)if(d<=p){let f=1/c;h*=f,d*=f,u=h*(h+n*d+2*o)+d*(n*h+d+2*s)+l}else d=a,h=Math.max(0,-(n*d+o)),u=-h*h+d*(d+2*s)+l;else d=-a,h=Math.max(0,-(n*d+o)),u=-h*h+d*(d+2*s)+l;else d<=-p?(h=Math.max(0,-(-n*a+o)),d=h>0?-a:Math.min(Math.max(-a,-s),a),u=-h*h+d*(d+2*s)+l):d<=p?(h=0,d=Math.min(Math.max(-a,-s),a),u=d*(d+2*s)+l):(h=Math.max(0,-(n*a+o)),d=h>0?a:Math.min(Math.max(-a,-s),a),u=-h*h+d*(d+2*s)+l);else d=n>0?-a:a,h=Math.max(0,-(n*d+o)),u=-h*h+d*(d+2*s)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(bc).addScaledVector(jo,d),u}intersectSphere(t,e){if(t.radius<0)return null;Fr.subVectors(t.center,this.origin);let i=Fr.dot(this.direction),r=Fr.dot(Fr)-i*i,a=t.radius*t.radius;if(r>a)return null;let n=Math.sqrt(a-r),o=i-n,s=i+n;return s<0?null:o<0?this.at(s,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,n,o,s,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),c>=0?(a=(t.min.y-d.y)*c,n=(t.max.y-d.y)*c):(a=(t.max.y-d.y)*c,n=(t.min.y-d.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(o=(t.min.z-d.z)*h,s=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,s=(t.min.z-d.z)*h),i>s||o>r)||((o>i||i!==i)&&(i=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Fr)!==null}intersectTriangle(t,e,i,r,a){let n=this.origin,o=this.direction,s=o.x,l=o.y,c=o.z,h=t.x-n.x,d=t.y-n.y,u=t.z-n.z,p=e.x-n.x,f=e.y-n.y,v=e.z-n.z,g=i.x-n.x,m=i.y-n.y,y=i.z-n.z,M=Math.abs(s),_=Math.abs(l),b=Math.abs(c),w,E,x,S,A,R,D,B,N,F,G,W;if(M>=_&&M>=b?(x=s,R=h,N=p,W=g,s>=0?(w=l,E=c,S=d,A=u,D=f,B=v,F=m,G=y):(w=c,E=l,S=u,A=d,D=v,B=f,F=y,G=m)):_>=b?(x=l,R=d,N=f,W=m,l>=0?(w=c,E=s,S=u,A=h,D=v,B=p,F=y,G=g):(w=s,E=c,S=h,A=u,D=p,B=v,F=g,G=y)):(x=c,R=u,N=v,W=y,c>=0?(w=s,E=l,S=h,A=d,D=p,B=f,F=g,G=m):(w=l,E=s,S=d,A=h,D=f,B=p,F=m,G=g)),x===0)return null;let X=w/x,k=E/x,H=1/x,V=S-X*R,q=A-k*R,J=D-X*N,he=B-k*N,ce=F-X*W,z=G-k*W,Z=ce*he-z*J,K=V*z-q*ce,de=J*q-he*V;if(r){if(Z<0||K<0||de<0)return null}else if((Z<0||K<0||de<0)&&(Z>0||K>0||de>0))return null;let be=Z+K+de;if(be===0)return null;let le=H*(Z*R+K*N+de*W);return(be>0?le<0:le>0)?null:this.at(le/be,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends ta{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=dp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yd=new Ke,xa=new ir,Yo=new ki,_d=new O,Zo=new O,$o=new O,Ko=new O,wc=new O,Jo=new O,Sd=new O,Qo=new O,Ze=class extends Di{constructor(t=new ht,e=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Jo.set(0,0,0);for(let s=0,l=a.length;s<l;s++){let c=o[s],h=a[s];c!==0&&(wc.fromBufferAttribute(h,t),n?Jo.addScaledVector(wc,c):Jo.addScaledVector(wc.sub(e),c))}e.add(Jo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(a),xa.copy(t.ray).recast(t.near),!(Yo.containsPoint(xa.origin)===!1&&(xa.intersectSphere(Yo,_d)===null||xa.origin.distanceToSquared(_d)>(t.far-t.near)**2))&&(yd.copy(a).invert(),xa.copy(t.ray).applyMatrix4(yd),!(i.boundingBox!==null&&xa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,xa)))}_computeIntersections(t,e,i){let r,a=this.geometry,n=this.material,o=a.index,s=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,d=a.groups,u=a.drawRange;if(o!==null)if(Array.isArray(n))for(let p=0,f=d.length;p<f;p++){let v=d[p],g=n[v.materialIndex],m=Math.max(v.start,u.start),y=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let M=m,_=y;M<_;M+=3){let b=o.getX(M),w=o.getX(M+1),E=o.getX(M+2);r=es(this,g,t,i,l,c,h,b,w,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),f=Math.min(o.count,u.start+u.count);for(let v=p,g=f;v<g;v+=3){let m=o.getX(v),y=o.getX(v+1),M=o.getX(v+2);r=es(this,n,t,i,l,c,h,m,y,M),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(s!==void 0)if(Array.isArray(n))for(let p=0,f=d.length;p<f;p++){let v=d[p],g=n[v.materialIndex],m=Math.max(v.start,u.start),y=Math.min(s.count,Math.min(v.start+v.count,u.start+u.count));for(let M=m,_=y;M<_;M+=3){let b=M,w=M+1,E=M+2;r=es(this,g,t,i,l,c,h,b,w,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),f=Math.min(s.count,u.start+u.count);for(let v=p,g=f;v<g;v+=3){let m=v,y=v+1,M=v+2;r=es(this,n,t,i,l,c,h,m,y,M),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}};function Yv(t,e,i,r,a,n,o,s){let l;if(e.side===Mi?l=r.intersectTriangle(o,n,a,!0,s):l=r.intersectTriangle(a,n,o,e.side===zr,s),l===null)return null;Qo.copy(s),Qo.applyMatrix4(t.matrixWorld);let c=i.ray.origin.distanceTo(Qo);return c<i.near||c>i.far?null:{distance:c,point:Qo.clone(),object:t}}function es(t,e,i,r,a,n,o,s,l,c){t.getVertexPosition(s,Zo),t.getVertexPosition(l,$o),t.getVertexPosition(c,Ko);let h=Yv(t,e,i,r,Zo,$o,Ko,Sd);if(h){let d=new O;on.getBarycoord(Sd,Zo,$o,Ko,d),a&&(h.uv=on.getInterpolatedAttribute(a,s,l,c,d,new Ee)),n&&(h.uv1=on.getInterpolatedAttribute(n,s,l,c,d,new Ee)),o&&(h.normal=on.getInterpolatedAttribute(o,s,l,c,d,new O),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let u={a:s,b:l,c,normal:new O,materialIndex:0};on.getNormal(Zo,$o,Ko,u.normal),h.face=u,h.barycoord=d}return h}var dT=new xt,pT=new xt,fT=new xt,mT=new xt,gT=new Ke,vT=new O,xT=new ki,yT=new Ke,_T=new ir;var Kt=class extends bi{constructor(t=null,e=1,i=1,r,a,n,o,s,l=di,c=di,h,d){super(null,n,o,s,l,c,r,a,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ST=new Ke,MT=new Ke;var Hi=class extends ft{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qa=new Ke,Md=new Ke,ts=[],bd=new ti,Zv=new Ke,jn=new Ze,qn=new ki,fo=class extends Ze{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Zv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qa),bd.copy(t.boundingBox).applyMatrix4(Qa),this.boundingBox.union(bd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Qa),qn.copy(t.boundingSphere).applyMatrix4(Qa),this.boundingSphere.union(qn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=t*a+1;for(let o=0;o<i.length;o++)i[o]=r[n+o]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(jn.geometry=this.geometry,jn.material=this.material,jn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qn.copy(this.boundingSphere),qn.applyMatrix4(i),t.ray.intersectsSphere(qn)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Qa),Md.multiplyMatrices(i,Qa),jn.matrixWorld=Md,jn.raycast(t,ts);for(let n=0,o=ts.length;n<o;n++){let s=ts[n];s.instanceId=a,s.object=this,e.push(s)}ts.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kt(new Float32Array(r*this.count),r,this.count,Sr,ji));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let o=this.geometry.morphTargetsRelative?1:1-n,s=r*t;return a[s]=o,a.set(i,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ya=new ki,$v=new Ee(.5,.5),is=new O,qi=class{constructor(t=new Xi,e=new Xi,i=new Xi,r=new Xi,a=new Xi,n=new Xi){this.planes=[t,e,i,r,a,n]}set(t,e,i,r,a,n){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(n),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=lr,i=!1){let r=this.planes,a=t.elements,n=a[0],o=a[1],s=a[2],l=a[3],c=a[4],h=a[5],d=a[6],u=a[7],p=a[8],f=a[9],v=a[10],g=a[11],m=a[12],y=a[13],M=a[14],_=a[15];if(r[0].setComponents(l-n,u-c,g-p,_-m).normalize(),r[1].setComponents(l+n,u+c,g+p,_+m).normalize(),r[2].setComponents(l+o,u+h,g+f,_+y).normalize(),r[3].setComponents(l-o,u-h,g-f,_-y).normalize(),i)r[4].setComponents(s,d,v,M).normalize(),r[5].setComponents(l-s,u-d,g-v,_-M).normalize();else if(r[4].setComponents(l-s,u-d,g-v,_-M).normalize(),e===lr)r[5].setComponents(l+s,u+d,g+v,_+M).normalize();else if(e===Rs)r[5].setComponents(s,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ya.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ya.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ya)}intersectsSprite(t){ya.center.set(0,0,0);let e=$v.distanceTo(t.center);return ya.radius=.7071067811865476+e,ya.applyMatrix4(t.matrixWorld),this.intersectsSphere(ya)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(is.x=r.normal.x>0?t.max.x:t.min.x,is.y=r.normal.y>0?t.max.y:t.min.y,is.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(is)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wd=new Ke,Kv=class Bp{constructor(){this.coordinateSystem=lr,this._frustums=[],this._count=0}setFromArrayCamera(e){let i=e.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];wd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new qi),r[a].setFromProjectionMatrix(wd,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}intersectsObject(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let i=this._frustums,r=e._frustums;for(let a=0;a<e._count;a++)i[a]===void 0&&(i[a]=new qi),i[a].copy(r[a]);return this._count=e._count,this}clone(){return new Bp().copy(this)}};var Jv=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let o=a[this.index];n.push(o),this.index++,o.start=t,o.count=e,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},bT=new Ke,wT=new it(1,1,1),ET=new qi,TT=new Kv,RT=new ti,AT=new ki,CT=new O,PT=new O,LT=new O,IT=new Jv,DT=new Ze;var FT=new O,OT=new O,NT=new Ke,UT=new ir,zT=new ki,BT=new O,HT=new O;var kT=new O,GT=new O;var Qv=class extends ta{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ed=new Ke,bh=new ir,rs=new ki,as=new O,Hp=class extends Di{constructor(t=new ht,e=new Qv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,a=t.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rs.copy(i.boundingSphere),rs.applyMatrix4(r),rs.radius+=a,t.ray.intersectsSphere(rs)===!1)return;Ed.copy(r).invert(),bh.copy(t.ray).applyMatrix4(Ed);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,l=i.index,c=i.attributes.position;if(l!==null){let h=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=h,p=d;u<p;u++){let f=l.getX(u);as.fromBufferAttribute(c,f),Td(as,f,s,r,t,e,this)}}else{let h=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let u=h,p=d;u<p;u++)as.fromBufferAttribute(c,u),Td(as,u,s,r,t,e,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function Td(t,e,i,r,a,n,o){let s=bh.distanceSqToPoint(t);if(s<i){let l=new O;bh.closestPointToPoint(t,l),l.applyMatrix4(r);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;n.push({distance:c,distanceToRay:Math.sqrt(s),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xn=class extends bi{constructor(t=[],e=ba,i,r,a,n,o,s,l,c){super(t,e,i,r,a,n,o,s,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var lo=class extends bi{constructor(t,e,i=_r,r,a,n,o=di,s=di,l,c=Br,h=1){if(c!==Br&&c!==Sa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,r,a,n,o,s,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},e1=class extends lo{constructor(t,e=_r,i=ba,r,a,n=di,o=di,s,l=Br){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,r,a,n,o,s,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kp=class extends bi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ei=class Gp extends ht{constructor(e=1,i=1,r=1,a=1,n=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:o};let s=this;a=Math.floor(a),n=Math.floor(n),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;f("z","y","x",-1,-1,r,i,e,o,n,0),f("z","y","x",1,-1,r,i,-e,o,n,1),f("x","z","y",1,1,e,r,i,a,o,2),f("x","z","y",1,-1,e,r,-i,a,o,3),f("x","y","z",1,-1,e,i,r,a,n,4),f("x","y","z",-1,-1,e,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function f(v,g,m,y,M,_,b,w,E,x,S){let A=_/E,R=b/x,D=_/2,B=b/2,N=w/2,F=E+1,G=x+1,W=0,X=0,k=new O;for(let H=0;H<G;H++){let V=H*R-B;for(let q=0;q<F;q++){let J=q*A-D;k[v]=J*y,k[g]=V*M,k[m]=N,c.push(k.x,k.y,k.z),k[v]=0,k[g]=0,k[m]=w>0?1:-1,h.push(k.x,k.y,k.z),d.push(q/E),d.push(1-H/x),W+=1}}for(let H=0;H<x;H++)for(let V=0;V<E;V++){let q=u+V+F*H,J=u+V+F*(H+1),he=u+(V+1)+F*(H+1),ce=u+(V+1)+F*H;l.push(q,J,ce),l.push(J,he,ce),X+=6}s.addGroup(p,X,S),p+=X,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gp(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},t1=class Vp extends ht{constructor(e=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let o=[],s=[],l=[],c=[],h=i/2,d=Math.PI/2*e,u=i,p=2*d+u,f=r*2+n,v=a+1,g=new O,m=new O;for(let y=0;y<=f;y++){let M=0,_=0,b=0,w=0;if(y<=r){let S=y/r,A=S*Math.PI/2;_=-h-e*Math.cos(A),b=e*Math.sin(A),w=-e*Math.cos(A),M=S*d}else if(y<=r+n){let S=(y-r)/n;_=-h+S*i,b=e,w=0,M=d+S*u}else{let S=(y-r-n)/r,A=S*Math.PI/2;_=h+e*Math.sin(A),b=e*Math.cos(A),w=e*Math.sin(A),M=d+u+S*d}let E=Math.max(0,Math.min(1,M/p)),x=0;y===0?x=.5/a:y===f&&(x=-.5/a);for(let S=0;S<=a;S++){let A=S/a,R=A*Math.PI*2,D=Math.sin(R),B=Math.cos(R);m.x=-b*B,m.y=_,m.z=b*D,s.push(m.x,m.y,m.z),g.set(-b*B,w,b*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+x,E)}if(y>0){let S=(y-1)*v;for(let A=0;A<a;A++){let R=S+A,D=S+A+1,B=y*v+A,N=y*v+A+1;o.push(R,D,B),o.push(D,N,B)}}}this.setIndex(o),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vp(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},i1=class Wp extends ht{constructor(e=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],o=[],s=[],l=[],c=new O,h=new Ee;o.push(0,0,0),s.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=i;d++,u+=3){let p=r+d/i*a;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),s.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(s,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wp(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ns=class Xp extends ht{constructor(e=1,i=1,r=1,a=32,n=1,o=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:o,thetaStart:s,thetaLength:l};let c=this;a=Math.floor(a),n=Math.floor(n);let h=[],d=[],u=[],p=[],f=0,v=[],g=r/2,m=0;y(),o===!1&&(e>0&&M(!0),i>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(p,2));function y(){let _=new O,b=new O,w=0,E=(i-e)/r;for(let x=0;x<=n;x++){let S=[],A=x/n,R=A*(i-e)+e;for(let D=0;D<=a;D++){let B=D/a,N=B*l+s,F=Math.sin(N),G=Math.cos(N);b.x=R*F,b.y=-A*r+g,b.z=R*G,d.push(b.x,b.y,b.z),_.set(F,E,G).normalize(),u.push(_.x,_.y,_.z),p.push(B,1-A),S.push(f++)}v.push(S)}for(let x=0;x<a;x++)for(let S=0;S<n;S++){let A=v[S][x],R=v[S+1][x],D=v[S+1][x+1],B=v[S][x+1];(e>0||S!==0)&&(h.push(A,R,B),w+=3),(i>0||S!==n-1)&&(h.push(R,D,B),w+=3)}c.addGroup(m,w,0),m+=w}function M(_){let b=f,w=new Ee,E=new O,x=0,S=_===!0?e:i,A=_===!0?1:-1;for(let D=1;D<=a;D++)d.push(0,g*A,0),u.push(0,A,0),p.push(.5,.5),f++;let R=f;for(let D=0;D<=a;D++){let B=D/a*l+s,N=Math.cos(B),F=Math.sin(B);E.x=S*F,E.y=g*A,E.z=S*N,d.push(E.x,E.y,E.z),u.push(0,A,0),w.x=N*.5+.5,w.y=F*.5*A+.5,p.push(w.x,w.y),f++}for(let D=0;D<a;D++){let B=b+D,N=R+D;_===!0?h.push(N,N+1,B):h.push(N+1,N,B),x+=3}c.addGroup(m,x,_===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},r1=class jp extends Ns{constructor(e=1,i=1,r=32,a=1,n=!1,o=0,s=Math.PI*2){super(0,e,i,r,a,n,o,s),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:o,thetaLength:s}}static fromJSON(e){return new jp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mo=class qp extends ht{constructor(e=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:r,detail:a};let n=[],o=[];s(a),c(r),h(),this.setAttribute("position",new Ne(n,3)),this.setAttribute("normal",new Ne(n.slice(),3)),this.setAttribute("uv",new Ne(o,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function s(y){let M=new O,_=new O,b=new O;for(let w=0;w<i.length;w+=3)p(i[w+0],M),p(i[w+1],_),p(i[w+2],b),l(M,_,b,y)}function l(y,M,_,b){let w=b+1,E=[];for(let x=0;x<=w;x++){E[x]=[];let S=y.clone().lerp(_,x/w),A=M.clone().lerp(_,x/w),R=w-x;for(let D=0;D<=R;D++)D===0&&x===w?E[x][D]=S:E[x][D]=S.clone().lerp(A,D/R)}for(let x=0;x<w;x++)for(let S=0;S<2*(w-x)-1;S++){let A=Math.floor(S/2);S%2===0?(u(E[x][A+1]),u(E[x+1][A]),u(E[x][A])):(u(E[x][A+1]),u(E[x+1][A+1]),u(E[x+1][A]))}}function c(y){let M=new O;for(let _=0;_<n.length;_+=3)M.x=n[_+0],M.y=n[_+1],M.z=n[_+2],M.normalize().multiplyScalar(y),n[_+0]=M.x,n[_+1]=M.y,n[_+2]=M.z}function h(){let y=new O;for(let M=0;M<n.length;M+=3){y.x=n[M+0],y.y=n[M+1],y.z=n[M+2];let _=g(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;o.push(_,1-b)}f(),d()}function d(){for(let y=0;y<o.length;y+=6){let M=o[y+0],_=o[y+2],b=o[y+4],w=Math.max(M,_,b),E=Math.min(M,_,b);w>.9&&E<.1&&(M<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function u(y){n.push(y.x,y.y,y.z)}function p(y,M){let _=y*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function f(){let y=new O,M=new O,_=new O,b=new O,w=new Ee,E=new Ee,x=new Ee;for(let S=0,A=0;S<n.length;S+=9,A+=6){y.set(n[S+0],n[S+1],n[S+2]),M.set(n[S+3],n[S+4],n[S+5]),_.set(n[S+6],n[S+7],n[S+8]),w.set(o[A+0],o[A+1]),E.set(o[A+2],o[A+3]),x.set(o[A+4],o[A+5]),b.copy(y).add(M).add(_).divideScalar(3);let R=g(b);v(w,A+0,y,R),v(E,A+2,M,R),v(x,A+4,_,R)}}function v(y,M,_,b){b<0&&y.x===1&&(o[M]=y.x-1),_.x===0&&_.z===0&&(o[M]=b/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qp(e.vertices,e.indices,e.radius,e.detail)}},a1=class Yp extends mo{constructor(e=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,o,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Yp(e.radius,e.detail)}},ns=new O,os=new O,Ec=new O,ss=new on,n1=class extends ht{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(ys*e),a=t.getIndex(),n=t.getAttribute("position"),o=a?a.count:n.count,s=[0,0,0],l=["a","b","c"],c=new Array(3),h={},d=[];for(let u=0;u<o;u+=3){a?(s[0]=a.getX(u),s[1]=a.getX(u+1),s[2]=a.getX(u+2)):(s[0]=u,s[1]=u+1,s[2]=u+2);let{a:p,b:f,c:v}=ss;if(p.fromBufferAttribute(n,s[0]),f.fromBufferAttribute(n,s[1]),v.fromBufferAttribute(n,s[2]),ss.getNormal(Ec),c[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,c[1]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,c[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let g=0;g<3;g++){let m=(g+1)%3,y=c[g],M=c[m],_=ss[l[g]],b=ss[l[m]],w=`${y}_${M}`,E=`${M}_${y}`;E in h&&h[E]?(Ec.dot(h[E].normal)<=r&&(d.push(_.x,_.y,_.z),d.push(b.x,b.y,b.z)),h[E]=null):w in h||(h[w]={index0:s[g],index1:s[m],normal:Ec.clone()})}}for(let u in h)if(h[u]){let{index0:p,index1:f}=h[u];ns.fromBufferAttribute(n,p),os.fromBufferAttribute(n,f),d.push(ns.x,ns.y,ns.z),d.push(os.x,os.y,os.z)}this.setAttribute("position",new Ne(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Mr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),a=0;e.push(0);for(let n=1;n<=t;n++)i=this.getPoint(n/t),a+=i.distanceTo(r),e.push(a),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,a=i.length,n;e?n=e:n=t*i[a-1];let o=0,s=a-1,l;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),l=i[r]-n,l<0)o=r+1;else if(l>0)s=r-1;else{s=r;break}if(r=s,i[r]===n)return r/(a-1);let c=i[r],h=i[r+1]-c,d=(n-c)/h;return(r+d)/(a-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),o=e||(a.isVector2?new Ee:new O);return o.copy(n).sub(a).normalize(),o}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new O,r=[],a=[],n=[],o=new O,s=new Ke;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new O)}a[0]=new O,n[0]=new O;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),n[0].crossVectors(r[0],a[0]);for(let u=1;u<=t;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(vt(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(s.makeRotationAxis(o,p))}n[u].crossVectors(r[u],a[u])}if(e===!0){let u=Math.acos(vt(a[0].dot(a[t]),-1,1));u/=t,r[0].dot(o.crossVectors(a[0],a[t]))>0&&(u=-u);for(let p=1;p<=t;p++)a[p].applyMatrix4(s.makeRotationAxis(r[p],u*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},kh=class extends Mr{constructor(t=0,e=0,i=1,r=1,a=0,n=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=o,this.aRotation=s}getPoint(t,e=new Ee){let i=e,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let o=this.aStartAngle+t*a,s=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=s-this.aX,u=l-this.aY;s=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return i.set(s,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},o1=class extends kh{constructor(t,e,i,r,a,n){super(t,e,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Gh(){let t=0,e=0,i=0,r=0;function a(n,o,s,l){t=n,e=s,i=-3*n+3*o-2*s-l,r=2*n-2*o+s+l}return{initCatmullRom:function(n,o,s,l,c){a(o,s,c*(s-n),c*(l-o))},initNonuniformCatmullRom:function(n,o,s,l,c,h,d){let u=(o-n)/c-(s-n)/(c+h)+(s-o)/h,p=(s-o)/h-(l-o)/(h+d)+(l-s)/d;u*=h,p*=h,a(o,s,u,p)},calc:function(n){let o=n*n,s=o*n;return t+e*n+i*o+r*s}}}var Rd=new O,Ad=new O,Tc=new Gh,Rc=new Gh,Ac=new Gh,s1=class extends Mr{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new O){let i=e,r=this.points,a=r.length,n=(a-(this.closed?0:1))*t,o=Math.floor(n),s=n-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:s===0&&o===a-1&&(o=a-2,s=1);let l,c;this.closed||o>0?l=r[(o-1)%a]:(Ad.subVectors(r[0],r[1]).add(r[0]),l=Ad);let h=r[o%a],d=r[(o+1)%a];if(this.closed||o+2<a?c=r[(o+2)%a]:(Rd.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=Rd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),u),f=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(c),u);f<1e-4&&(f=1),p<1e-4&&(p=f),v<1e-4&&(v=f),Tc.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,p,f,v),Rc.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,p,f,v),Ac.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,p,f,v)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),Rc.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),Ac.initCatmullRom(l.z,h.z,d.z,c.z,this.tension));return i.set(Tc.calc(s),Rc.calc(s),Ac.calc(s)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new O().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cd(t,e,i,r,a){let n=(r-e)*.5,o=(a-i)*.5,s=t*t,l=t*s;return(2*i-2*r+n+o)*l+(-3*i+3*r-2*n-o)*s+n*t+i}function l1(t,e){let i=1-t;return i*i*e}function c1(t,e){return 2*(1-t)*t*e}function h1(t,e){return t*t*e}function to(t,e,i,r){return l1(t,e)+c1(t,i)+h1(t,r)}function u1(t,e){let i=1-t;return i*i*i*e}function d1(t,e){let i=1-t;return 3*i*i*t*e}function p1(t,e){return 3*(1-t)*t*t*e}function f1(t,e){return t*t*t*e}function io(t,e,i,r,a){return u1(t,e)+d1(t,i)+p1(t,r)+f1(t,a)}var Zp=class extends Mr{constructor(t=new Ee,e=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Ee){let i=e,r=this.v0,a=this.v1,n=this.v2,o=this.v3;return i.set(io(t,r.x,a.x,n.x,o.x),io(t,r.y,a.y,n.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},m1=class extends Mr{constructor(t=new O,e=new O,i=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new O){let i=e,r=this.v0,a=this.v1,n=this.v2,o=this.v3;return i.set(io(t,r.x,a.x,n.x,o.x),io(t,r.y,a.y,n.y,o.y),io(t,r.z,a.z,n.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$p=class extends Mr{constructor(t=new Ee,e=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ee){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ee){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},g1=class extends Mr{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kp=class extends Mr{constructor(t=new Ee,e=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ee){let i=e,r=this.v0,a=this.v1,n=this.v2;return i.set(to(t,r.x,a.x,n.x),to(t,r.y,a.y,n.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jp=class extends Mr{constructor(t=new O,e=new O,i=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new O){let i=e,r=this.v0,a=this.v1,n=this.v2;return i.set(to(t,r.x,a.x,n.x),to(t,r.y,a.y,n.y),to(t,r.z,a.z,n.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qp=class extends Mr{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ee){let i=e,r=this.points,a=(r.length-1)*t,n=Math.floor(a),o=a-n,s=r[n===0?n:n-1],l=r[n],c=r[n>r.length-2?r.length-1:n+1],h=r[n>r.length-3?r.length-1:n+2];return i.set(Cd(o,s.x,l.x,c.x,h.x),Cd(o,s.y,l.y,c.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Ee().fromArray(r))}return this}},As=Object.freeze({__proto__:null,ArcCurve:o1,CatmullRomCurve3:s1,CubicBezierCurve:Zp,CubicBezierCurve3:m1,EllipseCurve:kh,LineCurve:$p,LineCurve3:g1,QuadraticBezierCurve:Kp,QuadraticBezierCurve3:Jp,SplineCurve:Qp}),v1=class extends Mr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new As[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,o=this.curves[a],s=o.getLength(),l=s===0?0:1-n/s;return o.getPointAt(l,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],o=n.isEllipseCurve?t*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?t*n.points.length:t,s=n.getPoints(o);for(let l=0;l<s.length;l++){let c=s[l];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new As[r.type]().fromJSON(r))}return this}},Pd=class extends v1{constructor(t){super(),this.type="Path",this.currentPoint=new Ee,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new $p(this.currentPoint.clone(),new Ee(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let a=new Kp(this.currentPoint.clone(),new Ee(t,e),new Ee(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,a,n){let o=new Zp(this.currentPoint.clone(),new Ee(t,e),new Ee(i,r),new Ee(a,n));return this.curves.push(o),this.currentPoint.set(a,n),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Qp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,a,n){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(t+o,e+s,i,r,a,n),this}absarc(t,e,i,r,a,n){return this.absellipse(t,e,i,i,r,a,n),this}ellipse(t,e,i,r,a,n,o,s){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,i,r,a,n,o,s),this}absellipse(t,e,i,r,a,n,o,s){let l=new kh(t,e,i,r,a,n,o,s);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ef=class extends Pd{constructor(t){super(t),this.uuid=vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Pd().fromJSON(r))}return this}};function x1(t,e,i=2){let r=e&&e.length,a=r?e[0]*i:t.length,n=tf(t,0,a,i,!0),o=[];if(!n||n.next===n.prev)return o;let s,l,c;if(r&&(n=b1(t,e,n,i)),t.length>80*i){s=t[0],l=t[1];let h=s,d=l;for(let u=i;u<a;u+=i){let p=t[u],f=t[u+1];p<s&&(s=p),f<l&&(l=f),p>h&&(h=p),f>d&&(d=f)}c=Math.max(h-s,d-l),c=c!==0?32767/c:0}return co(n,o,i,s,l,c,0),o}function tf(t,e,i,r,a){let n;if(a===F1(t,e,i,r)>0)for(let o=e;o<i;o+=r)n=Ld(o/r|0,t[o],t[o+1],n);else for(let o=i-r;o>=e;o-=r)n=Ld(o/r|0,t[o],t[o+1],n);return n&&mn(n,n.next)&&(uo(n),n=n.next),n}function wa(t,e){if(!t)return t;e||(e=t);let i=t,r;do if(r=!1,!i.steiner&&(mn(i,i.next)||kt(i.prev,i,i.next)===0)){if(uo(i),i=e=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==e);return e}function co(t,e,i,r,a,n,o){if(!t)return;!o&&n&&A1(t,r,a,n);let s=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(n?_1(t,r,a,n):y1(t)){e.push(l.i,t.i,c.i),uo(t),t=c.next,s=c.next;continue}if(t=c,t===s){o?o===1?(t=S1(wa(t),e),co(t,e,i,r,a,n,2)):o===2&&M1(t,e,i,r,a,n):co(wa(t),e,i,r,a,n,1);break}}}function y1(t){let e=t.prev,i=t,r=t.next;if(kt(e,i,r)>=0)return!1;let a=e.x,n=i.x,o=r.x,s=e.y,l=i.y,c=r.y,h=Math.min(a,n,o),d=Math.min(s,l,c),u=Math.max(a,n,o),p=Math.max(s,l,c),f=r.next;for(;f!==e;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=p&&Kn(a,s,n,l,o,c,f.x,f.y)&&kt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function _1(t,e,i,r){let a=t.prev,n=t,o=t.next;if(kt(a,n,o)>=0)return!1;let s=a.x,l=n.x,c=o.x,h=a.y,d=n.y,u=o.y,p=Math.min(s,l,c),f=Math.min(h,d,u),v=Math.max(s,l,c),g=Math.max(h,d,u),m=wh(p,f,e,i,r),y=wh(v,g,e,i,r),M=t.prevZ,_=t.nextZ;for(;M&&M.z>=m&&_&&_.z<=y;){if(M.x>=p&&M.x<=v&&M.y>=f&&M.y<=g&&M!==a&&M!==o&&Kn(s,h,l,d,c,u,M.x,M.y)&&kt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=v&&_.y>=f&&_.y<=g&&_!==a&&_!==o&&Kn(s,h,l,d,c,u,_.x,_.y)&&kt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=v&&M.y>=f&&M.y<=g&&M!==a&&M!==o&&Kn(s,h,l,d,c,u,M.x,M.y)&&kt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=v&&_.y>=f&&_.y<=g&&_!==a&&_!==o&&Kn(s,h,l,d,c,u,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function S1(t,e){let i=t;do{let r=i.prev,a=i.next.next;!mn(r,a)&&af(r,i,i.next,a)&&ho(r,a)&&ho(a,r)&&(e.push(r.i,i.i,a.i),uo(i),uo(i.next),i=t=a),i=i.next}while(i!==t);return wa(i)}function M1(t,e,i,r,a,n){let o=t;do{let s=o.next.next;for(;s!==o.prev;){if(o.i!==s.i&&L1(o,s)){let l=nf(o,s);o=wa(o,o.next),l=wa(l,l.next),co(o,e,i,r,a,n,0),co(l,e,i,r,a,n,0);return}s=s.next}o=o.next}while(o!==t)}function b1(t,e,i,r){let a=[];for(let n=0,o=e.length;n<o;n++){let s=e[n]*r,l=n<o-1?e[n+1]*r:t.length,c=tf(t,s,l,r,!1);c===c.next&&(c.steiner=!0),a.push(P1(c))}a.sort(w1);for(let n=0;n<a.length;n++)i=E1(a[n],i);return i}function w1(t,e){let i=t.x-e.x;if(i===0&&(i=t.y-e.y,i===0)){let r=(t.next.y-t.y)/(t.next.x-t.x),a=(e.next.y-e.y)/(e.next.x-e.x);i=r-a}return i}function E1(t,e){let i=T1(t,e);if(!i)return e;let r=nf(i,t);return wa(r,r.next),wa(i,i.next)}function T1(t,e){let i=e,r=t.x,a=t.y,n=-1/0,o;if(mn(t,i))return i;do{if(mn(t,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,o=i.x<i.next.x?i:i.next,d===r))return o}i=i.next}while(i!==e);if(!o)return null;let s=o,l=o.x,c=o.y,h=1/0;i=o;do{if(r>=i.x&&i.x>=l&&r!==i.x&&rf(a<c?r:n,a,l,c,a<c?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);ho(i,t)&&(d<h||d===h&&(i.x>o.x||i.x===o.x&&R1(o,i)))&&(o=i,h=d)}i=i.next}while(i!==s);return o}function R1(t,e){return kt(t.prev,t,e.prev)<0&&kt(e.next,t,t.next)<0}function A1(t,e,i,r){let a=t;do a.z===0&&(a.z=wh(a.x,a.y,e,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,C1(a)}function C1(t){let e,i=1;do{let r=t,a;t=null;let n=null;for(e=0;r;){e++;let o=r,s=0;for(let c=0;c<i&&(s++,o=o.nextZ,!!o);c++);let l=i;for(;s>0||l>0&&o;)s!==0&&(l===0||!o||r.z<=o.z)?(a=r,r=r.nextZ,s--):(a=o,o=o.nextZ,l--),n?n.nextZ=a:t=a,a.prevZ=n,n=a;r=o}n.nextZ=null,i*=2}while(e>1);return t}function wh(t,e,i,r,a){return t=(t-i)*a|0,e=(e-r)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function P1(t){let e=t,i=t;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==t);return i}function rf(t,e,i,r,a,n,o,s){return(a-o)*(e-s)>=(t-o)*(n-s)&&(t-o)*(r-s)>=(i-o)*(e-s)&&(i-o)*(n-s)>=(a-o)*(r-s)}function Kn(t,e,i,r,a,n,o,s){return!(t===o&&e===s)&&rf(t,e,i,r,a,n,o,s)}function L1(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!I1(t,e)&&(ho(t,e)&&ho(e,t)&&D1(t,e)&&(kt(t.prev,t,e.prev)||kt(t,e.prev,e))||mn(t,e)&&kt(t.prev,t,t.next)>0&&kt(e.prev,e,e.next)>0)}function kt(t,e,i){return(e.y-t.y)*(i.x-e.x)-(e.x-t.x)*(i.y-e.y)}function mn(t,e){return t.x===e.x&&t.y===e.y}function af(t,e,i,r){let a=cs(kt(t,e,i)),n=cs(kt(t,e,r)),o=cs(kt(i,r,t)),s=cs(kt(i,r,e));return!!(a!==n&&o!==s||a===0&&ls(t,i,e)||n===0&&ls(t,r,e)||o===0&&ls(i,t,r)||s===0&&ls(i,e,r))}function ls(t,e,i){return e.x<=Math.max(t.x,i.x)&&e.x>=Math.min(t.x,i.x)&&e.y<=Math.max(t.y,i.y)&&e.y>=Math.min(t.y,i.y)}function cs(t){return t>0?1:t<0?-1:0}function I1(t,e){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==e.i&&i.next.i!==e.i&&af(i,i.next,t,e))return!0;i=i.next}while(i!==t);return!1}function ho(t,e){return kt(t.prev,t,t.next)<0?kt(t,e,t.next)>=0&&kt(t,t.prev,e)>=0:kt(t,e,t.prev)<0||kt(t,t.next,e)<0}function D1(t,e){let i=t,r=!1,a=(t.x+e.x)/2,n=(t.y+e.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r}function nf(t,e){let i=Eh(t.i,t.x,t.y),r=Eh(e.i,e.x,e.y),a=t.next,n=e.prev;return t.next=e,e.prev=t,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Ld(t,e,i,r){let a=Eh(t,e,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function uo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Eh(t,e,i){return{i:t,x:e,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function F1(t,e,i,r){let a=0;for(let n=e,o=i-r;n<i;n+=r)a+=(t[o]-t[n])*(t[n+1]+t[o+1]),o=n;return a}var O1=class{static triangulate(t,e,i=2){return x1(t,e,i)}},Ma=class of{static area(e){let i=e.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=e[a].x*e[n].y-e[n].x*e[a].y;return r*.5}static isClockWise(e){return of.area(e)<0}static triangulateShape(e,i){let r=[],a=[],n=[];Id(e),Dd(r,e);let o=e.length;i.forEach(Id);for(let l=0;l<i.length;l++)a.push(o),o+=i[l].length,Dd(r,i[l]);let s=O1.triangulate(r,a);for(let l=0;l<s.length;l+=3)n.push(s.slice(l,l+3));return n}};function Id(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Dd(t,e){for(let i=0;i<e.length;i++)t.push(e[i].x),t.push(e[i].y)}var N1=class sf extends ht{constructor(e=new ef([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:i},e=Array.isArray(e)?e:[e];let r=this,a=[],n=[];for(let s=0,l=e.length;s<l;s++){let c=e[s];o(c)}this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(n,2)),this.computeVertexNormals();function o(s){let l=[],c=i.curveSegments!==void 0?i.curveSegments:12,h=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,u=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,f=i.bevelSize!==void 0?i.bevelSize:p-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,g=i.bevelSegments!==void 0?i.bevelSegments:3,m=i.extrudePath,y=i.UVGenerator!==void 0?i.UVGenerator:U1,M,_=!1,b,w,E,x;if(m){M=m.getSpacedPoints(h),_=!0,u=!1;let oe=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,oe),w=new O,E=new O,x=new O}u||(g=0,p=0,f=0,v=0);let S=s.extractPoints(c),A=S.shape,R=S.holes;if(!Ma.isClockWise(A)){A=A.reverse();for(let oe=0,ae=R.length;oe<ae;oe++){let me=R[oe];Ma.isClockWise(me)&&(R[oe]=me.reverse())}}function D(oe){let ae=10000000000000001e-36,me=oe[0];for(let Ce=1;Ce<=oe.length;Ce++){let Le=Ce%oe.length,De=oe[Le],Ue=De.x-me.x,L=De.y-me.y,U=Ue*Ue+L*L,P=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(me.x),Math.abs(me.y)),Q=ae*P*P;if(U<=Q){oe.splice(Le,1),Ce--;continue}me=De}}D(A),R.forEach(D);let B=R.length,N=A;for(let oe=0;oe<B;oe++){let ae=R[oe];A=A.concat(ae)}function F(oe,ae,me){return ae||nt("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ae,me)}let G=A.length;function W(oe,ae,me){let Ce,Le,De,Ue=oe.x-ae.x,L=oe.y-ae.y,U=me.x-oe.x,P=me.y-oe.y,Q=Ue*Ue+L*L,ue=Ue*P-L*U;if(Math.abs(ue)>Number.EPSILON){let _e=Math.sqrt(Q),C=Math.sqrt(U*U+P*P),T=ae.x-L/_e,j=ae.y+Ue/_e,ie=me.x-P/C,se=me.y+U/C,fe=((ie-T)*P-(se-j)*U)/(Ue*P-L*U);Ce=T+Ue*fe-oe.x,Le=j+L*fe-oe.y;let Se=Ce*Ce+Le*Le;if(Se<=2)return new Ee(Ce,Le);De=Math.sqrt(Se/2)}else{let _e=!1;Ue>Number.EPSILON?U>Number.EPSILON&&(_e=!0):Ue<-Number.EPSILON?U<-Number.EPSILON&&(_e=!0):Math.sign(L)===Math.sign(P)&&(_e=!0),_e?(Ce=-L,Le=Ue,De=Math.sqrt(Q)):(Ce=Ue,Le=L,De=Math.sqrt(Q/2))}return new Ee(Ce/De,Le/De)}let X=[];for(let oe=0,ae=N.length,me=ae-1,Ce=oe+1;oe<ae;oe++,me++,Ce++)me===ae&&(me=0),Ce===ae&&(Ce=0),X[oe]=W(N[oe],N[me],N[Ce]);let k=[],H,V=X.concat();for(let oe=0,ae=B;oe<ae;oe++){let me=R[oe];H=[];for(let Ce=0,Le=me.length,De=Le-1,Ue=Ce+1;Ce<Le;Ce++,De++,Ue++)De===Le&&(De=0),Ue===Le&&(Ue=0),H[Ce]=W(me[Ce],me[De],me[Ue]);k.push(H),V=V.concat(H)}let q;if(g===0)q=Ma.triangulateShape(N,R);else{let oe=[],ae=[];for(let me=0;me<g;me++){let Ce=me/g,Le=p*Math.cos(Ce*Math.PI/2),De=f*Math.sin(Ce*Math.PI/2)+v;for(let Ue=0,L=N.length;Ue<L;Ue++){let U=F(N[Ue],X[Ue],De);K(U.x,U.y,-Le),Ce===0&&oe.push(U)}for(let Ue=0,L=B;Ue<L;Ue++){let U=R[Ue];H=k[Ue];let P=[];for(let Q=0,ue=U.length;Q<ue;Q++){let _e=F(U[Q],H[Q],De);K(_e.x,_e.y,-Le),Ce===0&&P.push(_e)}Ce===0&&ae.push(P)}}q=Ma.triangulateShape(oe,ae)}let J=q.length,he=f+v;for(let oe=0;oe<G;oe++){let ae=u?F(A[oe],V[oe],he):A[oe];_?(E.copy(b.normals[0]).multiplyScalar(ae.x),w.copy(b.binormals[0]).multiplyScalar(ae.y),x.copy(M[0]).add(E).add(w),K(x.x,x.y,x.z)):K(ae.x,ae.y,0)}for(let oe=1;oe<=h;oe++)for(let ae=0;ae<G;ae++){let me=u?F(A[ae],V[ae],he):A[ae];_?(E.copy(b.normals[oe]).multiplyScalar(me.x),w.copy(b.binormals[oe]).multiplyScalar(me.y),x.copy(M[oe]).add(E).add(w),K(x.x,x.y,x.z)):K(me.x,me.y,d/h*oe)}for(let oe=g-1;oe>=0;oe--){let ae=oe/g,me=p*Math.cos(ae*Math.PI/2),Ce=f*Math.sin(ae*Math.PI/2)+v;for(let Le=0,De=N.length;Le<De;Le++){let Ue=F(N[Le],X[Le],Ce);K(Ue.x,Ue.y,d+me)}for(let Le=0,De=R.length;Le<De;Le++){let Ue=R[Le];H=k[Le];for(let L=0,U=Ue.length;L<U;L++){let P=F(Ue[L],H[L],Ce);_?K(P.x,P.y+M[h-1].y,M[h-1].x+me):K(P.x,P.y,d+me)}}}ce(),z();function ce(){let oe=a.length/3;if(u){let ae=0,me=G*ae;for(let Ce=0;Ce<J;Ce++){let Le=q[Ce];de(Le[2]+me,Le[1]+me,Le[0]+me)}ae=h+g*2,me=G*ae;for(let Ce=0;Ce<J;Ce++){let Le=q[Ce];de(Le[0]+me,Le[1]+me,Le[2]+me)}}else{for(let ae=0;ae<J;ae++){let me=q[ae];de(me[2],me[1],me[0])}for(let ae=0;ae<J;ae++){let me=q[ae];de(me[0]+G*h,me[1]+G*h,me[2]+G*h)}}r.addGroup(oe,a.length/3-oe,0)}function z(){let oe=a.length/3,ae=0;Z(N,ae),ae+=N.length;for(let me=0,Ce=R.length;me<Ce;me++){let Le=R[me];Z(Le,ae),ae+=Le.length}r.addGroup(oe,a.length/3-oe,1)}function Z(oe,ae){let me=oe.length;for(;--me>=0;){let Ce=me,Le=me-1;Le<0&&(Le=oe.length-1);for(let De=0,Ue=h+g*2;De<Ue;De++){let L=G*De,U=G*(De+1),P=ae+Ce+L,Q=ae+Le+L,ue=ae+Le+U,_e=ae+Ce+U;be(P,Q,ue,_e)}}}function K(oe,ae,me){l.push(oe),l.push(ae),l.push(me)}function de(oe,ae,me){le(oe),le(ae),le(me);let Ce=a.length/3,Le=y.generateTopUV(r,a,Ce-3,Ce-2,Ce-1);Ae(Le[0]),Ae(Le[1]),Ae(Le[2])}function be(oe,ae,me,Ce){le(oe),le(ae),le(Ce),le(ae),le(me),le(Ce);let Le=a.length/3,De=y.generateSideWallUV(r,a,Le-6,Le-3,Le-2,Le-1);Ae(De[0]),Ae(De[1]),Ae(De[3]),Ae(De[1]),Ae(De[2]),Ae(De[3])}function le(oe){a.push(l[oe*3+0]),a.push(l[oe*3+1]),a.push(l[oe*3+2])}function Ae(oe){n.push(oe.x),n.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return z1(i,r,e)}static fromJSON(e,i){let r=[];for(let n=0,o=e.shapes.length;n<o;n++){let s=i[e.shapes[n]];r.push(s)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new As[a.type]().fromJSON(a)),new sf(r,e.options)}},U1={generateTopUV:function(t,e,i,r,a){let n=e[i*3],o=e[i*3+1],s=e[r*3],l=e[r*3+1],c=e[a*3],h=e[a*3+1];return[new Ee(n,o),new Ee(s,l),new Ee(c,h)]},generateSideWallUV:function(t,e,i,r,a,n){let o=e[i*3],s=e[i*3+1],l=e[i*3+2],c=e[r*3],h=e[r*3+1],d=e[r*3+2],u=e[a*3],p=e[a*3+1],f=e[a*3+2],v=e[n*3],g=e[n*3+1],m=e[n*3+2];return Math.abs(s-h)<Math.abs(o-c)?[new Ee(o,1-l),new Ee(c,1-d),new Ee(u,1-f),new Ee(v,1-m)]:[new Ee(s,1-l),new Ee(h,1-d),new Ee(p,1-f),new Ee(g,1-m)]}};function z1(t,e,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let n=t[r];i.shapes.push(n.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},e),e.extrudePath!==void 0&&(i.options.extrudePath=e.extrudePath.toJSON()),i}var Vh=class lf extends mo{constructor(e=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new lf(e.radius,e.detail)}},B1=class cf extends ht{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=vt(a,0,Math.PI*2);let n=[],o=[],s=[],l=[],c=[],h=1/i,d=new O,u=new Ee,p=new O,f=new O,v=new O,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-g,p.z=m*0,f.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(f)}for(let y=0;y<=i;y++){let M=r+y*h*a,_=Math.sin(M),b=Math.cos(M);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*_,d.y=e[w].y,d.z=e[w].x*b,o.push(d.x,d.y,d.z),u.x=y/i,u.y=w/(e.length-1),s.push(u.x,u.y);let E=l[3*w+0]*_,x=l[3*w+1],S=l[3*w+0]*b;c.push(E,x,S)}}for(let y=0;y<i;y++)for(let M=0;M<e.length-1;M++){let _=M+y*e.length,b=_,w=_+e.length,E=_+e.length+1,x=_+1;n.push(b,w,x),n.push(E,x,w)}this.setIndex(n),this.setAttribute("position",new Ne(o,3)),this.setAttribute("uv",new Ne(s,2)),this.setAttribute("normal",new Ne(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cf(e.points,e.segments,e.phiStart,e.phiLength)}},H1=class hf extends mo{constructor(e=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new hf(e.radius,e.detail)}},Yi=class uf extends ht{constructor(e=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:a};let n=e/2,o=i/2,s=Math.floor(r),l=Math.floor(a),c=s+1,h=l+1,d=e/s,u=i/l,p=[],f=[],v=[],g=[];for(let m=0;m<h;m++){let y=m*u-o;for(let M=0;M<c;M++){let _=M*d-n;f.push(_,-y,0),v.push(0,0,1),g.push(M/s),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<s;y++){let M=y+c*m,_=y+c*(m+1),b=y+1+c*(m+1),w=y+1+c*m;p.push(M,_,w),p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uf(e.width,e.height,e.widthSegments,e.heightSegments)}},Wh=class df extends ht{constructor(e=.5,i=1,r=32,a=1,n=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:o},r=Math.max(3,r),a=Math.max(1,a);let s=[],l=[],c=[],h=[],d=e,u=(i-e)/a,p=new O,f=new Ee;for(let v=0;v<=a;v++){for(let g=0;g<=r;g++){let m=n+g/r*o;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/i+1)/2,f.y=(p.y/i+1)/2,h.push(f.x,f.y)}d+=u}for(let v=0;v<a;v++){let g=v*(r+1);for(let m=0;m<r;m++){let y=m+g,M=y,_=y+r+1,b=y+r+2,w=y+1;s.push(M,_,w),s.push(_,b,w)}}this.setIndex(s),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new df(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},k1=class pf extends ht{constructor(e=new ef([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:i};let r=[],a=[],n=[],o=[],s=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(s,l,h),s+=l,l=0;this.setIndex(r),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(n,3)),this.setAttribute("uv",new Ne(o,2));function c(h){let d=a.length/3,u=h.extractPoints(i),p=u.shape,f=u.holes;Ma.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=f.length;g<m;g++){let y=f[g];Ma.isClockWise(y)===!0&&(f[g]=y.reverse())}let v=Ma.triangulateShape(p,f);for(let g=0,m=f.length;g<m;g++){let y=f[g];p=p.concat(y)}for(let g=0,m=p.length;g<m;g++){let y=p[g];a.push(y.x,y.y,0),n.push(0,0,1),o.push(y.x,y.y)}for(let g=0,m=v.length;g<m;g++){let y=v[g],M=y[0]+d,_=y[1]+d,b=y[2]+d;r.push(M,_,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes;return G1(i,e)}static fromJSON(e,i){let r=[];for(let a=0,n=e.shapes.length;a<n;a++){let o=i[e.shapes[a]];r.push(o)}return new pf(r,e.curveSegments)}};function G1(t,e){if(e.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];e.shapes.push(a.uuid)}else e.shapes.push(t.uuid);return e}var Xh=class ff extends ht{constructor(e=1,i=32,r=16,a=0,n=Math.PI*2,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:o,thetaLength:s},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(o+s,Math.PI),c=0,h=[],d=new O,u=new O,p=[],f=[],v=[],g=[];for(let m=0;m<=r;m++){let y=[],M=m/r,_=o+M*s,b=e*Math.cos(_),w=Math.sqrt(e*e-b*b),E=0;m===0&&o===0?E=.5/i:m===r&&l===Math.PI&&(E=-.5/i);for(let x=0;x<=i;x++){let S=x/i,A=a+S*n;d.x=-w*Math.cos(A),d.y=b,d.z=w*Math.sin(A),f.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),g.push(S+E,1-M),y.push(c++)}h.push(y)}for(let m=0;m<r;m++)for(let y=0;y<i;y++){let M=h[m][y+1],_=h[m][y],b=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&p.push(M,_,w),(m!==r-1||l<Math.PI)&&p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new Ne(f,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ff(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},V1=class mf extends mo{constructor(e=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,e,i),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new mf(e.radius,e.detail)}},W1=class gf extends ht{constructor(e=1,i=.4,r=12,a=48,n=Math.PI*2,o=0,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:o,thetaLength:s},r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=new O,p=new O,f=new O;for(let v=0;v<=r;v++){let g=o+v/r*s;for(let m=0;m<=a;m++){let y=m/a*n;p.x=(e+i*Math.cos(g))*Math.cos(y),p.y=(e+i*Math.cos(g))*Math.sin(y),p.z=i*Math.sin(g),c.push(p.x,p.y,p.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(p,u).normalize(),h.push(f.x,f.y,f.z),d.push(m/a),d.push(v/r)}}for(let v=1;v<=r;v++)for(let g=1;g<=a;g++){let m=(a+1)*v+g-1,y=(a+1)*(v-1)+g-1,M=(a+1)*(v-1)+g,_=(a+1)*v+g;l.push(m,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gf(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},X1=class vf extends ht{constructor(e=1,i=.4,r=64,a=8,n=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:i,tubularSegments:r,radialSegments:a,p:n,q:o},r=Math.floor(r),a=Math.floor(a);let s=[],l=[],c=[],h=[],d=new O,u=new O,p=new O,f=new O,v=new O,g=new O,m=new O;for(let M=0;M<=r;++M){let _=M/r*n*Math.PI*2;y(_,n,o,e,p),y(_+.01,n,o,e,f),g.subVectors(f,p),m.addVectors(f,p),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let b=0;b<=a;++b){let w=b/a*Math.PI*2,E=-i*Math.cos(w),x=i*Math.sin(w);d.x=p.x+(E*m.x+x*v.x),d.y=p.y+(E*m.y+x*v.y),d.z=p.z+(E*m.z+x*v.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(M/r),h.push(b/a)}}for(let M=1;M<=r;M++)for(let _=1;_<=a;_++){let b=(a+1)*(M-1)+(_-1),w=(a+1)*M+(_-1),E=(a+1)*M+_,x=(a+1)*(M-1)+_;s.push(b,w,x),s.push(w,E,x)}this.setIndex(s),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2));function y(M,_,b,w,E){let x=Math.cos(M),S=Math.sin(M),A=b/_*M,R=Math.cos(A);E.x=w*(2+R)*.5*x,E.y=w*(2+R)*S*.5,E.z=w*Math.sin(A)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vf(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},j1=class xf extends ht{constructor(e=new Jp(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:r,radialSegments:a,closed:n};let o=e.computeFrenetFrames(i,n);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let s=new O,l=new O,c=new Ee,h=new O,d=[],u=[],p=[],f=[];v(),this.setIndex(f),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(p,2));function v(){for(let M=0;M<i;M++)g(M);g(n===!1?i:0),y(),m()}function g(M){h=e.getPointAt(M/i,h);let _=o.normals[M],b=o.binormals[M];for(let w=0;w<=a;w++){let E=w/a*Math.PI*2,x=Math.sin(E),S=-Math.cos(E);l.x=S*_.x+x*b.x,l.y=S*_.y+x*b.y,l.z=S*_.z+x*b.z,l.normalize(),u.push(l.x,l.y,l.z),s.x=h.x+r*l.x,s.y=h.y+r*l.y,s.z=h.z+r*l.z,d.push(s.x,s.y,s.z)}}function m(){for(let M=1;M<=i;M++)for(let _=1;_<=a;_++){let b=(a+1)*(M-1)+(_-1),w=(a+1)*M+(_-1),E=(a+1)*M+_,x=(a+1)*(M-1)+_;f.push(b,w,x),f.push(w,E,x)}}function y(){for(let M=0;M<=i;M++)for(let _=0;_<=a;_++)c.x=M/i,c.y=_/a,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new xf(new As[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},q1=class extends ht{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,r=new O,a=new O;if(t.index!==null){let n=t.attributes.position,o=t.index,s=t.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=s.length;l<c;++l){let h=s[l],d=h.start,u=h.count;for(let p=d,f=d+u;p<f;p+=3)for(let v=0;v<3;v++){let g=o.getX(p+v),m=o.getX(p+(v+1)%3);r.fromBufferAttribute(n,g),a.fromBufferAttribute(n,m),Fd(r,a,i)===!0&&(e.push(r.x,r.y,r.z),e.push(a.x,a.y,a.z))}}}else{let n=t.attributes.position;for(let o=0,s=n.count/3;o<s;o++)for(let l=0;l<3;l++){let c=3*o+l,h=3*o+(l+1)%3;r.fromBufferAttribute(n,c),a.fromBufferAttribute(n,h),Fd(r,a,i)===!0&&(e.push(r.x,r.y,r.z),e.push(a.x,a.y,a.z))}}this.setAttribute("position",new Ne(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Fd(t,e,i){let r=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,a=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var VT=Object.freeze({__proto__:null,BoxGeometry:Ei,CapsuleGeometry:t1,CircleGeometry:i1,ConeGeometry:r1,CylinderGeometry:Ns,DodecahedronGeometry:a1,EdgesGeometry:n1,ExtrudeGeometry:N1,IcosahedronGeometry:Vh,LatheGeometry:B1,OctahedronGeometry:H1,PlaneGeometry:Yi,PolyhedronGeometry:mo,RingGeometry:Wh,ShapeGeometry:k1,SphereGeometry:Xh,TetrahedronGeometry:V1,TorusGeometry:W1,TorusKnotGeometry:X1,TubeGeometry:j1,WireframeGeometry:q1});function gn(t){let e={};for(let i in t){e[i]={};for(let r in t[i]){let a=t[i][r];if(Od(a))a.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=a.clone();else if(Array.isArray(a))if(Od(a[0])){let n=[];for(let o=0,s=a.length;o<s;o++)n[o]=a[o].clone();e[i][r]=n}else e[i][r]=a.slice();else e[i][r]=a}}return e}function Li(t){let e={};for(let i=0;i<t.length;i++){let r=gn(t[i]);for(let a in r)e[a]=r[a]}return e}function Od(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Y1(t){let e=[];for(let i=0;i<t.length;i++)e.push(t[i].clone());return e}function yf(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Z1={clone:gn,merge:Li},$1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tt=class extends ta{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$1,this.fragmentShader=K1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gn(t.uniforms),this.uniformsGroups=Y1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new it().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new xt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new mt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ke().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},J1=class extends tt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},br=class extends ta{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Q1=class extends ta{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ex=class extends ta{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function en(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Cc(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var go=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],a=e[i-1];i:{e:{let n;t:{r:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<a)break r;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=e[++i],t<r)break e}n=e.length;break t}if(!(t>=a)){let o=e[1];t<o&&(i=2,a=o);for(let s=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===s)break;if(r=a,a=e[--i-1],t>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let o=i+n>>>1;t<e[o]?n=o:i=o+1}if(r=e[i],a=e[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=t*r;for(let n=0;n!==r;++n)e[n]=i[a+n];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tx=class extends go{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:id,endingEnd:id}}intervalChanged_(t,e,i){let r=this.parameterPositions,a=t-2,n=t+1,o=r[a],s=r[n];if(o===void 0)switch(this.getSettings_().endingStart){case rd:a=t,o=2*e-i;break;case ad:a=r.length-2,o=e+r[a]-r[a+1];break;default:a=t,o=i}if(s===void 0)switch(this.getSettings_().endingEnd){case rd:n=t,s=2*i-e;break;case ad:n=1,s=i+r[1]-r[0];break;default:n=t-1,s=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(s-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=t*o,l=s-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(r-e),f=p*p,v=f*p,g=-d*v+2*d*f-d*p,m=(1+d)*v+(-1.5-2*d)*f+(-.5+d)*p+1,y=(-1-u)*v+(1.5+u)*f+.5*p,M=u*v-u*f;for(let _=0;_!==o;++_)a[_]=g*n[c+_]+m*n[l+_]+y*n[s+_]+M*n[h+_];return a}},ix=class extends go{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=t*o,l=s-o,c=(i-e)/(r-e),h=1-c;for(let d=0;d!==o;++d)a[d]=n[l+d]*h+n[s+d]*c;return a}},rx=class extends go{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ax=class extends go{interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=t*o,l=s-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(i-e)/(r-e),f=1-p;for(let v=0;v!==o;++v)a[v]=n[l+v]*f+n[s+v]*p;return a}let d=o*2,u=t-1;for(let p=0;p!==o;++p){let f=n[l+p],v=n[s+p],g=u*d+p*2,m=h[g],y=h[g+1],M=t*d+p*2,_=c[M],b=c[M+1],w=ox(i,e,m,_,r);a[p]=_f(w,f,y,b,v)}return a}};function _f(t,e,i,r,a){let n=1-t;return n*n*n*e+3*n*n*t*i+3*n*t*t*r+t*t*t*a}function nx(t,e,i,r,a){let n=1-t;return 3*n*n*(i-e)+6*n*t*(r-i)+3*t*t*(a-r)}function ox(t,e,i,r,a){let n=(t-e)/(a-e);for(let o=0;o<8;o++){let s=_f(n,e,i,r,a)-t;if(Math.abs(s)<1e-10)break;let l=nx(n,e,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-s/l))}return n}var wr=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=en(e,this.TimeBufferType),this.values=en(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:en(t.times,Array),values:en(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),Cc(t.settings)&&(i.settings={inTangents:en(t.settings.inTangents,Array),outTangents:en(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ix(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ax(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Es:e=this.InterpolantFactoryMethodDiscrete;break;case _h:e=this.InterpolantFactoryMethodLinear;break;case ic:e=this.InterpolantFactoryMethodSmooth;break;case td:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return at("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return _h;case this.InterpolantFactoryMethodSmooth:return ic;case this.InterpolantFactoryMethodBezier:return td}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;Cc(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<t;)++a;for(;n!==-1&&i[n]>e;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let o=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*o,n*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,a=i.length;a===0&&(nt("KeyframeTrack: Track is empty.",this),t=!1);let n=null;for(let o=0;o!==a;o++){let s=i[o];if(typeof s=="number"&&isNaN(s)){nt("KeyframeTrack: Time is not a valid number.",this,o,s),t=!1;break}if(n!==null&&n>s){nt("KeyframeTrack: Out of order keys.",this,o,s,n),t=!1;break}n=s}if(r!==void 0&&Mv(r))for(let o=0,s=r.length;o!==s;++o){let l=r[o];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ic,a=t.length-1,n=1;for(let o=1;o<a;++o){let s=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(r)s=!0;else{let h=o*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let f=e[h+p];if(f!==e[d+p]||f!==e[u+p]){s=!0;break}}}if(s){if(o!==n){t[n]=t[o];let h=o*i,d=n*i;for(let u=0;u!==i;++u)e[d+u]=e[h+u]}++n}}if(a>0){t[n]=t[a];for(let o=a*i,s=n*i,l=0;l!==i;++l)e[s+l]=e[o+l];++n}return n!==t.length?(this.times=t.slice(0,n),this.values=e.slice(0,n*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,Cc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Nd(t,e){for(let i=0,r=t.length;i!==r;i+=2)t[i]*=e}wr.prototype.ValueTypeName="";wr.prototype.TimeBufferType=Float32Array;wr.prototype.ValueBufferType=Float32Array;wr.prototype.DefaultInterpolation=_h;var vo=class extends wr{constructor(t,e,i){super(t,e,i)}};vo.prototype.ValueTypeName="bool";vo.prototype.ValueBufferType=Array;vo.prototype.DefaultInterpolation=Es;vo.prototype.InterpolantFactoryMethodLinear=void 0;vo.prototype.InterpolantFactoryMethodSmooth=void 0;var sx=class extends wr{constructor(t,e,i,r){super(t,e,i,r)}};sx.prototype.ValueTypeName="color";var lx=class extends wr{constructor(t,e,i,r){super(t,e,i,r)}};lx.prototype.ValueTypeName="number";var cx=class extends go{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,o=this.valueSize,s=(i-e)/(r-e),l=t*o;for(let c=l+o;l!==c;l+=4)ei.slerpFlat(a,0,n,l-o,n,l,s);return a}},Sf=class extends wr{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new cx(this.times,this.values,this.getValueSize(),t)}};Sf.prototype.ValueTypeName="quaternion";Sf.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends wr{constructor(t,e,i){super(t,e,i)}};xo.prototype.ValueTypeName="string";xo.prototype.ValueBufferType=Array;xo.prototype.DefaultInterpolation=Es;xo.prototype.InterpolantFactoryMethodLinear=void 0;xo.prototype.InterpolantFactoryMethodSmooth=void 0;var hx=class extends wr{constructor(t,e,i,r){super(t,e,i,r)}};hx.prototype.ValueTypeName="vector";var Pc={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(Ud(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!Ud(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function Ud(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ux=class{constructor(t,e,i){let r=this,a=!1,n=0,o=0,s,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,o),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,o),n===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),s?s(c):c},this.setURLModifier=function(c){return s=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],p=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dx=new ux,jh=class{constructor(t){this.manager=t!==void 0?t:dx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,a){i.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};jh.DEFAULT_MATERIAL_NAME="__DEFAULT";var tn=new WeakMap,px=class extends jh{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=this,n=Pc.get(`image:${t}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(t),setTimeout(function(){e&&e(n),a.manager.itemEnd(t)},0);else{let h=tn.get(n);h===void 0&&(h=[],tn.set(n,h)),h.push({onLoad:e,onError:r})}return n}let o=so("img");function s(){c(),e&&e(this);let h=tn.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];u.onLoad&&u.onLoad(this)}tn.delete(this),a.manager.itemEnd(t)}function l(h){c(),r&&r(h),Pc.remove(`image:${t}`);let d=tn.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onError&&p.onError(h)}tn.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function c(){o.removeEventListener("load",s,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",s,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pc.add(`image:${t}`,o),a.manager.itemStart(t),o.src=t,o}};var Mf=class extends jh{constructor(t){super(t)}load(t,e,i,r){let a=new bi,n=new px(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},i,r),a}};var WT=new Ke,XT=new O,jT=new O;var hs=new O,us=new ei,gr=new O,Ta=class extends Di{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=lr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(hs,us,gr),gr.x===1&&gr.y===1&&gr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hs,us,gr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(hs,us,gr),gr.x===1&&gr.y===1&&gr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hs,us,gr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Jr=new O,zd=new Ee,Bd=new Ee,ii=class extends Ta{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mh*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jr.x,Jr.y).multiplyScalar(-t/Jr.z),Jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jr.x,Jr.y).multiplyScalar(-t/Jr.z)}getViewSize(t,e){return this.getViewBounds(t,zd,Bd),e.subVectors(Bd,zd)}setViewOffset(t,e,i,r,a,n){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ys*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let s=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/s,e-=n.offsetY*i/l,r*=n.width/s,i*=n.height/l}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bf=class extends Ta{constructor(t=-1,e=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-t,n=i+t,o=r+e,s=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,o-=c*this.view.offsetY,s=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ia=class extends ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var qT=new Ke,YT=new Ke,ZT=new Ke;var rn=-90,an=1,qh=class extends Di{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ii(rn,an,t,e);r.layers=this.layers,this.add(r);let a=new ii(rn,an,t,e);a.layers=this.layers,this.add(a);let n=new ii(rn,an,t,e);n.layers=this.layers,this.add(n);let o=new ii(rn,an,t,e);o.layers=this.layers,this.add(o);let s=new ii(rn,an,t,e);s.layers=this.layers,this.add(s);let l=new ii(rn,an,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,a,n,o,s]=e;for(let l of e)this.remove(l);if(t===lr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(t===Rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,n,o,s,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let f=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,n),t.setRenderTarget(i,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=f,t.setRenderTarget(i,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},fx=class extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $T=new O,KT=new ei,JT=new O,QT=new O,e2=new O;var t2=new O,i2=new ei,r2=new O,a2=new O;var Yh="\\[\\]\\.:\\/",mx=new RegExp("["+Yh+"]","g"),Zh="[^"+Yh+"]",gx="[^"+Yh.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",Zh),xx=/(WCOD+)?/.source.replace("WCOD",gx),yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),_x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),Sx=new RegExp("^"+vx+xx+yx+_x+"$"),Mx=["material","materials","bones","map"],bx=class{constructor(t,e,i){let r=i||Xt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xt=class ln{constructor(e,i,r){this.path=i,this.parsedPath=r||ln.parseTrackName(i),this.node=ln.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,i,r){return e&&e.isAnimationObjectGroup?new ln.Composite(e,i,r):new ln(e,i,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(mx,"")}static parseTrackName(e){let i=Sx.exec(e);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Mx.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,i){if(i===void 0||i===""||i==="."||i===-1||i===e.name||i===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(i);if(r!==void 0)return r}if(e.children){let r=function(n){for(let o=0;o<n.length;o++){let s=n[o];if(s.name===i||s.uuid===i)return s;let l=r(s.children);if(l)return l}return null},a=r(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,i){e[i]=this.targetObject[this.propertyName]}_getValue_array(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)e[i++]=r[a]}_getValue_arrayElement(e,i){e[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,i){this.resolvedProperty.toArray(e,i)}_setValue_direct(e,i){this.targetObject[this.propertyName]=e[i]}_setValue_direct_setNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++]}_setValue_array_setNeedsUpdate(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,i){this.resolvedProperty[this.propertyIndex]=e[i]}_setValue_arrayElement_setNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,i){this.resolvedProperty.fromArray(e,i)}_setValue_fromArray_setNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,i){this.bind(),this.getValue(e,i)}_setValue_unbound(e,i){this.bind(),this.setValue(e,i)}bind(){let e=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(e||(e=ln.findNode(this.rootNode,i.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[a];if(o===void 0){let c=i.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?s=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=n}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=bx;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n2=new Float32Array(1);var Hd=new Ke,wf=class{constructor(t,e,i=0,r=1/0){this.ray=new ir(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Hh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):nt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hd),this}intersectObject(t,e=!0,i=[]){return Th(t,this,i,e),i.sort(kd),i}intersectObjects(t,e=!0,i=[]){for(let r=0,a=t.length;r<a;r++)Th(t[r],this,i,e);return i.sort(kd),i}};function kd(t,e){return t.distance-e.distance}function Th(t,e,i,r){let a=!0;if(t.layers.test(e.layers)&&t.raycast(e,i)===!1&&(a=!1),a===!0&&r===!0){let n=t.children;for(let o=0,s=n.length;o<s;o++)Th(n[o],e,i,!0)}}var wx=class{constructor(e,i,r,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let r=0;r<4;r++)this.elements[r]=e[r+i];return this}set(e,i,r,a){let n=this.elements;return n[0]=e,n[2]=i,n[1]=r,n[3]=a,this}};wx.prototype.isMatrix2=!0;var Gd=new Ee,Ef=class{constructor(t=new Ee(1/0,1/0),e=new Ee(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Gd.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gd).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},s2=new O,l2=new O,c2=new O,h2=new O,u2=new O,d2=new O,p2=new O;var f2=new O;var m2=new O,g2=new Ke,v2=new Ke;var x2=new O,y2=new it,_2=new it;var S2=new O,M2=new O,b2=new O;var w2=new O,E2=new Ta;var T2=new ti;var R2=new O;function Vd(t,e,i,r){let a=Ex(r);switch(i){case bp:return t*e;case Sr:return t*e/a.components*a.byteLength;case Fh:return t*e/a.components*a.byteLength;case Bi:return t*e*2/a.components*a.byteLength;case Oh:return t*e*2/a.components*a.byteLength;case Fs:return t*e*3/a.components*a.byteLength;case ri:return t*e*4/a.components*a.byteLength;case Nh:return t*e*4/a.components*a.byteLength;case ms:case gs:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case vs:case xs:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Xc:case qc:return Math.max(t,16)*Math.max(e,8)/4;case Wc:case jc:return Math.max(t,8)*Math.max(e,8)/2;case Yc:case Zc:case Kc:case Jc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case $c:case bs:case Qc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case ih:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case rh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case ah:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case nh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case oh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case sh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case lh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case ch:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case hh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case uh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case dh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ph:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case fh:case mh:case gh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case vh:case xh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case ws:case yh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Ex(t){switch(t){case tr:case _p:return{byteLength:1,components:1};case no:case Sp:case Gt:return{byteLength:2,components:1};case Ih:case Dh:return{byteLength:2,components:4};case _r:case Lh:case ji:return{byteLength:4,components:1};case Mp:case Ds:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Tf(){let t=null,e=!1,i=null,r=null;function a(n,o){r=t.requestAnimationFrame(a),i(n,o)}return{start:function(){e!==!0&&i!==null&&t!==null&&(r=t.requestAnimationFrame(a),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(n){i=n},setContext:function(n){t=n}}}function Tx(t){let e=new WeakMap;function i(s,l){let c=s.array,h=s.usage,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,h),s.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:d}}function r(s,l,c){let h=l.array,d=l.updateRanges;if(t.bindBuffer(c,s),d.length===0)t.bufferSubData(c,0,h);else{d.sort((p,f)=>p.start-f.start);let u=0;for(let p=1;p<d.length;p++){let f=d[u],v=d[p];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,f=d.length;p<f;p++){let v=d[p];t.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function n(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=e.get(s);l&&(t.deleteBuffer(l.buffer),e.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let h=e.get(s);(!h||h.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=e.get(s);if(c===void 0)e.set(s,i(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,s,l),c.version=s.version}}return{get:a,remove:n,update:o}}var Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ax=`#ifdef USE_ALPHAHASH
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
#endif`,Cx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Px=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dx=`#ifdef USE_AOMAP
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
#endif`,Fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ox=`#ifdef USE_BATCHING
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
#endif`,Nx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hx=`#ifdef USE_IRIDESCENCE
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
#endif`,kx=`#ifdef USE_BUMPMAP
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$x=`#define PI 3.141592653589793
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
} // validated`,Kx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jx=`vec3 transformedNormal = objectNormal;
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
#endif`,Qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",ay=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ny=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,hy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fy=`#ifdef USE_GRADIENTMAP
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
}`,my=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yy=`#ifdef USE_ENVMAP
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
#endif`,_y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,My=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wy=`PhysicalMaterial material;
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
#endif`,Ey=`uniform sampler2D dfgLUT;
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
}`,Ty=`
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
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ay=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cy=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ny=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uy=`#if defined( USE_POINTS_UV )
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
#endif`,zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,By=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ky=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vy=`#ifdef USE_MORPHTARGETS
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
#endif`,Wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$y=`#ifdef USE_NORMALMAP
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
#endif`,Ky=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,a_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,d_=`float getShadowMask() {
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
}`,p_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,m_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g_=`#ifdef USE_SKINNING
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
#endif`,v_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#ifdef USE_TRANSMISSION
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A_=`uniform sampler2D t2D;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D_=`#include <common>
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
}`,F_=`#if DEPTH_PACKING == 3200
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
}`,O_=`#define DISTANCE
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
}`,N_=`#define DISTANCE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`uniform float scale;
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
}`,H_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,G_=`uniform vec3 diffuse;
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
}`,V_=`#define LAMBERT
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
}`,W_=`#define LAMBERT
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
}`,X_=`#define MATCAP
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
}`,j_=`#define MATCAP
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define NORMAL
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
}`,Z_=`#define PHONG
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
}`,$_=`#define PHONG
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
}`,K_=`#define STANDARD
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
}`,J_=`#define STANDARD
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
}`,Q_=`#define TOON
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
}`,eS=`#define TOON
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
}`,tS=`uniform float size;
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
}`,iS=`uniform vec3 diffuse;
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
}`,rS=`#include <common>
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
}`,aS=`uniform vec3 color;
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
}`,nS=`uniform float rotation;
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
}`,oS=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Rx,alphahash_pars_fragment:Ax,alphamap_fragment:Cx,alphamap_pars_fragment:Px,alphatest_fragment:Lx,alphatest_pars_fragment:Ix,aomap_fragment:Dx,aomap_pars_fragment:Fx,batching_pars_vertex:Ox,batching_vertex:Nx,begin_vertex:Ux,beginnormal_vertex:zx,bsdfs:Bx,iridescence_fragment:Hx,bumpmap_pars_fragment:kx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Vx,clipping_planes_pars_vertex:Wx,clipping_planes_vertex:Xx,color_fragment:jx,color_pars_fragment:qx,color_pars_vertex:Yx,color_vertex:Zx,common:$x,cube_uv_reflection_fragment:Kx,defaultnormal_vertex:Jx,displacementmap_pars_vertex:Qx,displacementmap_vertex:ey,emissivemap_fragment:ty,emissivemap_pars_fragment:iy,colorspace_fragment:ry,colorspace_pars_fragment:ay,envmap_fragment:ny,envmap_common_pars_fragment:oy,envmap_pars_fragment:sy,envmap_pars_vertex:ly,envmap_physical_pars_fragment:yy,envmap_vertex:cy,fog_vertex:hy,fog_pars_vertex:uy,fog_fragment:dy,fog_pars_fragment:py,gradientmap_pars_fragment:fy,lightmap_pars_fragment:my,lights_lambert_fragment:gy,lights_lambert_pars_fragment:vy,lights_pars_begin:xy,lights_toon_fragment:_y,lights_toon_pars_fragment:Sy,lights_phong_fragment:My,lights_phong_pars_fragment:by,lights_physical_fragment:wy,lights_physical_pars_fragment:Ey,lights_fragment_begin:Ty,lights_fragment_maps:Ry,lights_fragment_end:Ay,lightprobes_pars_fragment:Cy,logdepthbuf_fragment:Py,logdepthbuf_pars_fragment:Ly,logdepthbuf_pars_vertex:Iy,logdepthbuf_vertex:Dy,map_fragment:Fy,map_pars_fragment:Oy,map_particle_fragment:Ny,map_particle_pars_fragment:Uy,metalnessmap_fragment:zy,metalnessmap_pars_fragment:By,morphinstance_vertex:Hy,morphcolor_vertex:ky,morphnormal_vertex:Gy,morphtarget_pars_vertex:Vy,morphtarget_vertex:Wy,normal_fragment_begin:Xy,normal_fragment_maps:jy,normal_pars_fragment:qy,normal_pars_vertex:Yy,normal_vertex:Zy,normalmap_pars_fragment:$y,clearcoat_normal_fragment_begin:Ky,clearcoat_normal_fragment_maps:Jy,clearcoat_pars_fragment:Qy,iridescence_pars_fragment:e_,opaque_fragment:t_,packing:i_,premultiplied_alpha_fragment:r_,project_vertex:a_,dithering_fragment:n_,dithering_pars_fragment:o_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:l_,shadowmap_pars_fragment:c_,shadowmap_pars_vertex:h_,shadowmap_vertex:u_,shadowmask_pars_fragment:d_,skinbase_vertex:p_,skinning_pars_vertex:f_,skinning_vertex:m_,skinnormal_vertex:g_,specularmap_fragment:v_,specularmap_pars_fragment:x_,tonemapping_fragment:y_,tonemapping_pars_fragment:__,transmission_fragment:S_,transmission_pars_fragment:M_,uv_pars_fragment:b_,uv_pars_vertex:w_,uv_vertex:E_,worldpos_vertex:T_,background_vert:R_,background_frag:A_,backgroundCube_vert:C_,backgroundCube_frag:P_,cube_vert:L_,cube_frag:I_,depth_vert:D_,depth_frag:F_,distance_vert:O_,distance_frag:N_,equirect_vert:U_,equirect_frag:z_,linedashed_vert:B_,linedashed_frag:H_,meshbasic_vert:k_,meshbasic_frag:G_,meshlambert_vert:V_,meshlambert_frag:W_,meshmatcap_vert:X_,meshmatcap_frag:j_,meshnormal_vert:q_,meshnormal_frag:Y_,meshphong_vert:Z_,meshphong_frag:$_,meshphysical_vert:K_,meshphysical_frag:J_,meshtoon_vert:Q_,meshtoon_frag:eS,points_vert:tS,points_frag:iS,shadow_vert:rS,shadow_frag:aS,sprite_vert:nS,sprite_frag:oS},ze={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},xr={basic:{uniforms:Li([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Li([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Li([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Li([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Li([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new it(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Li([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Li([ze.points,ze.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Li([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Li([ze.common,ze.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Li([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Li([ze.sprite,ze.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Li([ze.common,ze.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Li([ze.lights,ze.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};xr.physical={uniforms:Li([xr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var ds={r:0,b:0,g:0},sS=new Ke,Rf=new mt;Rf.set(-1,0,0,0,1,0,0,0,1);function lS(t,e,i,r,a,n){let o=new it(0),s=a===!0?0:1,l,c,h=null,d=0,u=null;function p(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=y.backgroundBlurriness>0;M=e.get(M,_)}return M}function f(y){let M=!1,_=p(y);_===null?g(o,s):_&&_.isColor&&(g(_,1),M=!0);let b=t.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,n):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(t.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(y,M){let _=p(M);_&&(_.isCubeTexture||_.mapping===Is)?(c===void 0&&(c=new Ze(new Ei(1,1,1),new tt({name:"BackgroundCubeMaterial",uniforms:gn(xr.backgroundCube.uniforms),vertexShader:xr.backgroundCube.vertexShader,fragmentShader:xr.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sS.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rf),c.material.toneMapped=_t.getTransfer(_.colorSpace)!==Rt,(h!==_||d!==_.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=t.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ze(new Yi(2,2),new tt({name:"BackgroundMaterial",uniforms:gn(xr.background.uniforms),vertexShader:xr.background.vertexShader,fragmentShader:xr.background.fragmentShader,side:zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==Rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=t.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,M){y.getRGB(ds,yf(t)),i.buffers.color.setClear(ds.r,ds.g,ds.b,M,n)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),s=M,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(y){s=y,g(o,s)},render:f,addToRenderList:v,dispose:m}}function cS(t,e){let i=t.getParameter(t.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,o=!1;function s(R,D,B,N,F){let G=!1,W=d(R,N,B,D);n!==W&&(n=W,c(n.object)),G=p(R,N,B,F),G&&f(R,N,B,F),F!==null&&e.update(F,t.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(R,D,B,N),F!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return t.createVertexArray()}function c(R){return t.bindVertexArray(R)}function h(R){return t.deleteVertexArray(R)}function d(R,D,B,N){let F=N.wireframe===!0,G=r[D.id];G===void 0&&(G={},r[D.id]=G);let W=R.isInstancedMesh===!0?R.id:0,X=G[W];X===void 0&&(X={},G[W]=X);let k=X[B.id];k===void 0&&(k={},X[B.id]=k);let H=k[F];return H===void 0&&(H=u(l()),k[F]=H),H}function u(R){let D=[],B=[],N=[];for(let F=0;F<i;F++)D[F]=0,B[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:N,object:R,attributes:{},index:null}}function p(R,D,B,N){let F=n.attributes,G=D.attributes,W=0,X=B.getAttributes();for(let k in X)if(X[k].location>=0){let H=F[k],V=G[k];if(V===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(V=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(V=R.instanceColor)),H===void 0||H.attribute!==V||V&&H.data!==V.data)return!0;W++}return n.attributesNum!==W||n.index!==N}function f(R,D,B,N){let F={},G=D.attributes,W=0,X=B.getAttributes();for(let k in X)if(X[k].location>=0){let H=G[k];H===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(H=R.instanceColor));let V={};V.attribute=H,H&&H.data&&(V.data=H.data),F[k]=V,W++}n.attributes=F,n.attributesNum=W,n.index=N}function v(){let R=n.newAttributes;for(let D=0,B=R.length;D<B;D++)R[D]=0}function g(R){m(R,0)}function m(R,D){let B=n.newAttributes,N=n.enabledAttributes,F=n.attributeDivisors;B[R]=1,N[R]===0&&(t.enableVertexAttribArray(R),N[R]=1),F[R]!==D&&(t.vertexAttribDivisor(R,D),F[R]=D)}function y(){let R=n.newAttributes,D=n.enabledAttributes;for(let B=0,N=D.length;B<N;B++)D[B]!==R[B]&&(t.disableVertexAttribArray(B),D[B]=0)}function M(R,D,B,N,F,G,W){W===!0?t.vertexAttribIPointer(R,D,B,F,G):t.vertexAttribPointer(R,D,B,N,F,G)}function _(R,D,B,N){v();let F=N.attributes,G=B.getAttributes(),W=D.defaultAttributeValues;for(let X in G){let k=G[X];if(k.location>=0){let H=F[X];if(H===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),H!==void 0){let V=H.normalized,q=H.itemSize,J=e.get(H);if(J===void 0)continue;let he=J.buffer,ce=J.type,z=J.bytesPerElement,Z=ce===t.INT||ce===t.UNSIGNED_INT||H.gpuType===Lh;if(H.isInterleavedBufferAttribute){let K=H.data,de=K.stride,be=H.offset;if(K.isInstancedInterleavedBuffer){for(let le=0;le<k.locationSize;le++)m(k.location+le,K.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let le=0;le<k.locationSize;le++)g(k.location+le);t.bindBuffer(t.ARRAY_BUFFER,he);for(let le=0;le<k.locationSize;le++)M(k.location+le,q/k.locationSize,ce,V,de*z,(be+q/k.locationSize*le)*z,Z)}else{if(H.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)m(k.location+K,H.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let K=0;K<k.locationSize;K++)g(k.location+K);t.bindBuffer(t.ARRAY_BUFFER,he);for(let K=0;K<k.locationSize;K++)M(k.location+K,q/k.locationSize,ce,V,q*z,q/k.locationSize*K*z,Z)}}else if(W!==void 0){let V=W[X];if(V!==void 0)switch(V.length){case 2:t.vertexAttrib2fv(k.location,V);break;case 3:t.vertexAttrib3fv(k.location,V);break;case 4:t.vertexAttrib4fv(k.location,V);break;default:t.vertexAttrib1fv(k.location,V)}}}}y()}function b(){S();for(let R in r){let D=r[R];for(let B in D){let N=D[B];for(let F in N){let G=N[F];for(let W in G)h(G[W].object),delete G[W];delete N[F]}}delete r[R]}}function w(R){if(r[R.id]===void 0)return;let D=r[R.id];for(let B in D){let N=D[B];for(let F in N){let G=N[F];for(let W in G)h(G[W].object),delete G[W];delete N[F]}}delete r[R.id]}function E(R){for(let D in r){let B=r[D];for(let N in B){let F=B[N];if(F[R.id]===void 0)continue;let G=F[R.id];for(let W in G)h(G[W].object),delete G[W];delete F[R.id]}}}function x(R){for(let D in r){let B=r[D],N=R.isInstancedMesh===!0?R.id:0,F=B[N];if(F!==void 0){for(let G in F){let W=F[G];for(let X in W)h(W[X].object),delete W[X];delete F[G]}delete B[N],Object.keys(B).length===0&&delete r[D]}}}function S(){A(),o=!0,n!==a&&(n=a,c(n.object))}function A(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:S,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:x,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function hS(t,e,i){let r;function a(l){r=l}function n(l,c){t.drawArrays(r,l,c),i.update(c,r,1)}function o(l,c,h){h!==0&&(t.drawArraysInstanced(r,l,c,h),i.update(c,r,h))}function s(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=o,this.renderMultiDraw=s}function uS(t,e,i,r){let a;function n(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(E){return!(E!==ri&&r.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(E){let x=E===Gt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==tr&&E!==ji&&!x&&r.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(at("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=i.logarithmicDepthBuffer===!0,u=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&u===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),f=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:w}}function dS(t){let e=this,i=null,r=0,a=!1,n=!1,o=new Xi,s=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||r!==0||a;return a=u,r=d.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=h(d,u,0)},this.setState=function(d,u,p){let f=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,m=t.get(d);if(!a||f===null||f.length===0||n&&!g)n?h(null):c();else{let y=n?0:r,M=y*4,_=m.clippingState||null;l.value=_,_=h(f,u,M,p);for(let b=0;b!==M;++b)_[b]=i[b];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function h(d,u,p,f){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,f!==!0||g===null){let m=p+v*4,y=u.matrixWorldInverse;s.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,_=p;M!==v;++M,_+=4)o.copy(d[M]).applyMatrix4(y,s),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var cn=4,pS=6,fS=20,mS=256,Yn=new bf,Wd=new it,Lc=null,Ic=0,Dc=0,Fc=!1,gS=new O,_a=new O,Cs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,r=100,a={}){let{size:n=256,position:o=gS}=a;Lc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s,o),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Lc,Ic,Dc),this._renderer.xr.enabled=Fc,t.scissorTest=!1,nn(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ba||t.mapping===dn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Lc=this._renderer.getRenderTarget(),Ic=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:At,minFilter:At,generateMipmaps:!1,type:Gt,format:ri,colorSpace:pn,depthBuffer:!1},r=Xd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xd(t,e,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=vS(a)),this._blurMaterial=yS(a,t,e),this._ggxMaterial=xS(a,t,e)}return r}_compileMaterial(t){let e=new Ze(new ht,t);this._renderer.compile(e,Yn)}_sceneToCubeUV(t,e,i,r,a){let n=new ii(90,1,e,i),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Wd),l.toneMapping=yr,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ze(new Ei,new wi({name:"PMREM.Background",side:Mi,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,u=d.material,p=!1,f=t.background;f?f.isColor&&(u.color.copy(f),t.background=null,p=!0):(u.color.copy(Wd),p=!0);for(let v=0;v<6;v++){let g=v%3;g===0?(n.up.set(0,o[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+s[v],a.y,a.z)):g===1?(n.up.set(0,0,o[v]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+s[v],a.z)):(n.up.set(0,o[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+s[v]));let m=this._cubeSize;nn(r,g*m,v>2?m:0,m,m),l.setRenderTarget(r),p&&l.render(d,n),l.render(t,n)}l.toneMapping=h,l.autoClear=c,t.background=f}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===ba||t.mapping===dn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());let a=r?this._cubemapMaterial:this._equirectMaterial,n=this._lodMeshes[0];n.material=a;let o=a.uniforms;o.envMap.value=t;let s=this._cubeSize;nn(e,0,0,3*s,2*s),i.setRenderTarget(e),i.render(n,Yn)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=i}_applyGGXFilter(t,e,i){let r=this._renderer,a=this._pingPongRenderTarget,n=this._ggxMaterial,o=this._lodMeshes[i];o.material=n;let s=n.uniforms,l=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),h=Math.sqrt(l*l-c*c),d=l*1.25,u=h*d,{_lodMax:p}=this,f=this._sizeLods[i],v=3*f*(i>p-cn?i-p+cn:0),g=4*(this._cubeSize-f);s.envMap.value=t.texture,s.roughness.value=u,s.mipInt.value=p-e,nn(a,v,g,3*f,2*f),r.setRenderTarget(a),r.render(o,Yn),s.envMap.value=a.texture,s.roughness.value=0,s.mipInt.value=p-i,nn(t,v,g,3*f,2*f),r.setRenderTarget(t),r.render(o,Yn)}_blur(t,e,i,r){let a=this._pingPongRenderTarget,n=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,i,n),this._blurPass(a,t,i,i,n)}_blurPass(t,e,i,r,a){let n=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let l=o.uniforms;l.envMap.value=t.texture,l.sigma.value=a,l.mipInt.value=this._lodMax-i;let c=this._sizeLods[r],h=3*c*(r>this._lodMax-cn?r-this._lodMax+cn:0),d=4*(this._cubeSize-c);nn(e,h,d,3*c,2*c),n.setRenderTarget(e),n.render(s,Yn)}};function vS(t){let e=[],i=[],r=t,a=t-cn+1+pS;for(let n=0;n<a;n++){let o=Math.pow(2,r);e.push(o);let s=1/(o-2),l=-s,c=1+s,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,p=3,f=new Float32Array(p*u*d),v=new Float32Array(p*u*d);for(let m=0;m<d;m++){let y=m%3*2/3-1,M=m>2?0:-1,_=[y,M,0,y+2/3,M,0,y+2/3,M+1,0,y,M,0,y+2/3,M+1,0,y,M+1,0];f.set(_,p*u*m);for(let b=0;b<u;b++){let w=h[b*2]*2-1,E=h[b*2+1]*2-1;m===0?_a.set(1,E,w):m===1?_a.set(-w,1,-E):m===2?_a.set(-w,E,1):m===3?_a.set(-1,E,-w):m===4?_a.set(-w,-1,E):_a.set(w,E,-1),_a.toArray(v,(m*u+b)*p)}}let g=new ht;g.setAttribute("position",new ft(f,p)),g.setAttribute("outputDirection",new ft(v,p)),i.push(new Ze(g,null)),r>cn&&r--}return{lodMeshes:i,sizeLods:e}}function Xd(t,e,i){let r=new Ct(t,e,i);return r.texture.mapping=Is,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function nn(t,e,i,r,a){t.viewport.set(e,i,r,a),t.scissor.set(e,i,r,a)}function xS(t,e,i){return new tt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:mS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Us(),fragmentShader:`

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
		`,blending:Nr,depthTest:!1,depthWrite:!1})}function yS(t,e,i){return new tt({name:"SphericalGaussianBlur",defines:{SAMPLES:fS,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Us(),fragmentShader:`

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
		`,blending:Nr,depthTest:!1,depthWrite:!1})}function jd(){return new tt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Us(),fragmentShader:`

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
		`,blending:Nr,depthTest:!1,depthWrite:!1})}function qd(){return new tt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Us(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nr,depthTest:!1,depthWrite:!1})}function Us(){return`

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
			`},r=new Ei(5,5,5),a=new tt({name:"CubemapFromEquirect",uniforms:gn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:Nr});a.uniforms.tEquirect.value=e;let n=new Ze(r,a),o=e.minFilter;return e.minFilter===$t&&(e.minFilter=At),new qh(1,10,this).update(t,n),e.minFilter=o,n.geometry.dispose(),n.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let a=t.getRenderTarget();for(let n=0;n<6;n++)t.setRenderTarget(this,n),t.clear(e,i,r);t.setRenderTarget(a)}};function _S(t){let e=new WeakMap,i=new WeakMap,r=null;function a(u,p=!1){return u==null?null:p?o(u):n(u)}function n(u){if(u&&u.isTexture){let p=u.mapping;if(p===eo||p===ec)if(e.has(u)){let f=e.get(u).texture;return s(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let v=new yn(f.height);return v.fromEquirectangularTexture(t,u),e.set(u,v),u.addEventListener("dispose",c),s(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let p=u.mapping,f=p===eo||p===ec,v=p===ba||p===dn;if(f||v){let g=i.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return r===null&&(r=new Cs(t)),g=f?r.fromEquirectangular(u,g):r.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,i.set(u,g),g.texture;if(g!==void 0)return g.texture;{let y=u.image;return f&&y&&y.height>0||v&&y&&l(y)?(r===null&&(r=new Cs(t)),g=f?r.fromEquirectangular(u):r.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,i.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function s(u,p){return p===eo?u.mapping=ba:p===ec&&(u.mapping=dn),u}function l(u){let p=0,f=6;for(let v=0;v<f;v++)u[v]!==void 0&&p++;return p===f}function c(u){let p=u.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let f=i.get(p);f!==void 0&&(i.delete(p),f.dispose())}function d(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function SS(t){let e={};function i(r){if(e[r]!==void 0)return e[r];let a=t.getExtension(r);return e[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&hn("WebGLRenderer: "+r+" extension not supported."),a}}}function MS(t,e,i,r){let a={},n=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let f in u.attributes)e.remove(u.attributes[f]);u.removeEventListener("dispose",o),delete a[u.id];let p=n.get(u);p&&(e.remove(p),n.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function s(d,u){return a[u.id]===!0||(u.addEventListener("dispose",o),a[u.id]=!0,i.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)e.update(u[p],t.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,f=d.attributes.position,v=0;if(f===void 0)return;if(p!==null){let y=p.array;v=p.version;for(let M=0,_=y.length;M<_;M+=3){let b=y[M+0],w=y[M+1],E=y[M+2];u.push(b,w,w,E,E,b)}}else{let y=f.array;v=f.version;for(let M=0,_=y.length/3-1;M<_;M+=3){let b=M+0,w=M+1,E=M+2;u.push(b,w,w,E,E,b)}}let g=new(f.count>=65535?Up:Np)(u,1);g.version=v;let m=n.get(d);m&&e.remove(m),n.set(d,g)}function h(d){let u=n.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return n.get(d)}return{get:s,update:l,getWireframeAttribute:h}}function bS(t,e,i){let r;function a(d){r=d}let n,o;function s(d){n=d.type,o=d.bytesPerElement}function l(d,u){t.drawElements(r,u,n,d*o),i.update(u,r,1)}function c(d,u,p){p!==0&&(t.drawElementsInstanced(r,u,n,d*o,p),i.update(u,r,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,p);let f=0;for(let v=0;v<p;v++)f+=u[v];i.update(f,r,1)}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wS(t){let e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,o,s){switch(i.calls++,o){case t.TRIANGLES:i.triangles+=s*(n/3);break;case t.LINES:i.lines+=s*(n/2);break;case t.LINE_STRIP:i.lines+=s*(n-1);break;case t.LINE_LOOP:i.lines+=s*n;break;case t.POINTS:i.points+=s*n;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:a,update:r}}function ES(t,e,i){let r=new WeakMap,a=new xt;function n(o,s,l){let c=o.morphTargetInfluences,h=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=h!==void 0?h.length:0,u=r.get(s);if(u===void 0||u.count!==d){let p=function(){x.dispose(),r.delete(s),s.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let f=s.morphAttributes.position!==void 0,v=s.morphAttributes.normal!==void 0,g=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],y=s.morphAttributes.normal||[],M=s.morphAttributes.color||[],_=0;f===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let b=s.attributes.position.count*_,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let E=new Float32Array(b*w*4*d),x=new Pp(E,b,w,d);x.type=ji,x.needsUpdate=!0;let S=_*4;for(let A=0;A<d;A++){let R=m[A],D=y[A],B=M[A],N=b*w*4*A;for(let F=0;F<R.count;F++){let G=F*S;f===!0&&(a.fromBufferAttribute(R,F),E[N+G+0]=a.x,E[N+G+1]=a.y,E[N+G+2]=a.z,E[N+G+3]=0),v===!0&&(a.fromBufferAttribute(D,F),E[N+G+4]=a.x,E[N+G+5]=a.y,E[N+G+6]=a.z,E[N+G+7]=0),g===!0&&(a.fromBufferAttribute(B,F),E[N+G+8]=a.x,E[N+G+9]=a.y,E[N+G+10]=a.z,E[N+G+11]=B.itemSize===4?a.w:1)}}u={count:d,texture:x,size:new Ee(b,w)},r.set(s,u),s.addEventListener("dispose",p)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,i);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let f=s.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",f),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:n}}function TS(t,e,i,r,a){let n=new WeakMap;function o(c){let h=a.render.frame,d=c.geometry,u=e.get(c,d);if(n.get(u)!==h&&(e.update(u),n.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(i.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,t.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;n.get(p)!==h&&(p.update(),n.set(p,h))}return u}function s(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:o,dispose:s}}var RS={[pp]:"LINEAR_TONE_MAPPING",[fp]:"REINHARD_TONE_MAPPING",[mp]:"CINEON_TONE_MAPPING",[Ls]:"ACES_FILMIC_TONE_MAPPING",[vp]:"AGX_TONE_MAPPING",[xp]:"NEUTRAL_TONE_MAPPING",[gp]:"CUSTOM_TONE_MAPPING"};function AS(t,e,i,r,a,n){let o=new Ct(e,i,{type:t,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,c=new ht;c.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let h=new J1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ze(c,h),u=new bf(-1,1,1,-1,0,1),p=null,f=null,v=!1,g,m=null,y=[],M=!1;this.setSize=function(_,b){o.setSize(_,b),s!==null&&s.setSize(_,b),l!==null&&l.setSize(_,b);for(let w=0;w<y.length;w++){let E=y[w];E.setSize&&E.setSize(_,b)}},this.setEffects=function(_){y=_,M=y.length>0&&y[0].isRenderPass===!0;let b=o.width,w=o.height;y.length>0&&s===null&&(s=new Ct(b,w,{type:Gt,depthBuffer:!1,stencilBuffer:!1}),l=new Ct(b,w,{type:Gt,depthBuffer:!1,stencilBuffer:!1}));for(let E=0;E<y.length;E++){let x=y[E];x.setSize&&x.setSize(b,w)}},this.begin=function(_,b){if(v||_.toneMapping===yr&&y.length===0)return!1;if(m=b,b!==null){let w=b.width,E=b.height;(o.width!==w||o.height!==E)&&this.setSize(w,E)}return M===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=yr,!0},this.hasRenderPass=function(){return M},this.end=function(_,b){_.toneMapping=g,v=!0;let w=o,E=s;for(let x=0;x<y.length;x++){let S=y[x];S.enabled!==!1&&(S.render(_,E,w,b),S.needsSwap!==!1&&(w=E,E=E===s?l:s))}if(p!==_.outputColorSpace||f!==_.toneMapping){p=_.outputColorSpace,f=_.toneMapping,h.defines={},_t.getTransfer(p)===Rt&&(h.defines.SRGB_TRANSFER="");let x=RS[f];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(m),_.render(d,u),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Af=new bi,Rh=new lo(1,1),Cf=new Pp,Pf=new po,Lf=new xn,Yd=[],Zd=[],$d=new Float32Array(16),Kd=new Float32Array(9),Jd=new Float32Array(4);function _n(t,e,i){let r=t[0];if(r<=0||r>0)return t;let a=e*i,n=Yd[a];if(n===void 0&&(n=new Float32Array(a),Yd[a]=n),e!==0){r.toArray(n,0);for(let o=1,s=0;o!==e;++o)s+=i,t[o].toArray(n,s)}return n}function ai(t,e){if(t.length!==e.length)return!1;for(let i=0,r=t.length;i<r;i++)if(t[i]!==e[i])return!1;return!0}function ni(t,e){for(let i=0,r=e.length;i<r;i++)t[i]=e[i]}function zs(t,e){let i=Zd[e];i===void 0&&(i=new Int32Array(e),Zd[e]=i);for(let r=0;r!==e;++r)i[r]=t.allocateTextureUnit();return i}function CS(t,e){let i=this.cache;i[0]!==e&&(t.uniform1f(this.addr,e),i[0]=e)}function PS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ai(i,e))return;t.uniform2fv(this.addr,e),ni(i,e)}}function LS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(ai(i,e))return;t.uniform3fv(this.addr,e),ni(i,e)}}function IS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ai(i,e))return;t.uniform4fv(this.addr,e),ni(i,e)}}function DS(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(ai(i,e))return;t.uniformMatrix2fv(this.addr,!1,e),ni(i,e)}else{if(ai(i,r))return;Jd.set(r),t.uniformMatrix2fv(this.addr,!1,Jd),ni(i,r)}}function FS(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(ai(i,e))return;t.uniformMatrix3fv(this.addr,!1,e),ni(i,e)}else{if(ai(i,r))return;Kd.set(r),t.uniformMatrix3fv(this.addr,!1,Kd),ni(i,r)}}function OS(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(ai(i,e))return;t.uniformMatrix4fv(this.addr,!1,e),ni(i,e)}else{if(ai(i,r))return;$d.set(r),t.uniformMatrix4fv(this.addr,!1,$d),ni(i,r)}}function NS(t,e){let i=this.cache;i[0]!==e&&(t.uniform1i(this.addr,e),i[0]=e)}function US(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ai(i,e))return;t.uniform2iv(this.addr,e),ni(i,e)}}function zS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ai(i,e))return;t.uniform3iv(this.addr,e),ni(i,e)}}function BS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ai(i,e))return;t.uniform4iv(this.addr,e),ni(i,e)}}function HS(t,e){let i=this.cache;i[0]!==e&&(t.uniform1ui(this.addr,e),i[0]=e)}function kS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ai(i,e))return;t.uniform2uiv(this.addr,e),ni(i,e)}}function GS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ai(i,e))return;t.uniform3uiv(this.addr,e),ni(i,e)}}function VS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ai(i,e))return;t.uniform4uiv(this.addr,e),ni(i,e)}}function WS(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a);let n;this.type===t.SAMPLER_2D_SHADOW?(Rh.compareFunction=i.isReversedDepthBuffer()?zh:Uh,n=Rh):n=Af,i.setTexture2D(e||n,a)}function XS(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(e||Pf,a)}function jS(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(e||Lf,a)}function qS(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(e||Cf,a)}function YS(t){switch(t){case 5126:return CS;case 35664:return PS;case 35665:return LS;case 35666:return IS;case 35674:return DS;case 35675:return FS;case 35676:return OS;case 5124:case 35670:return NS;case 35667:case 35671:return US;case 35668:case 35672:return zS;case 35669:case 35673:return BS;case 5125:return HS;case 36294:return kS;case 36295:return GS;case 36296:return VS;case 35678:case 36198:case 36298:case 36306:case 35682:return WS;case 35679:case 36299:case 36307:return XS;case 35680:case 36300:case 36308:case 36293:return jS;case 36289:case 36303:case 36311:case 36292:return qS}}function ZS(t,e){t.uniform1fv(this.addr,e)}function $S(t,e){let i=_n(e,this.size,2);t.uniform2fv(this.addr,i)}function KS(t,e){let i=_n(e,this.size,3);t.uniform3fv(this.addr,i)}function JS(t,e){let i=_n(e,this.size,4);t.uniform4fv(this.addr,i)}function QS(t,e){let i=_n(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,i)}function eM(t,e){let i=_n(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,i)}function tM(t,e){let i=_n(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,i)}function iM(t,e){t.uniform1iv(this.addr,e)}function rM(t,e){t.uniform2iv(this.addr,e)}function aM(t,e){t.uniform3iv(this.addr,e)}function nM(t,e){t.uniform4iv(this.addr,e)}function oM(t,e){t.uniform1uiv(this.addr,e)}function sM(t,e){t.uniform2uiv(this.addr,e)}function lM(t,e){t.uniform3uiv(this.addr,e)}function cM(t,e){t.uniform4uiv(this.addr,e)}function hM(t,e,i){let r=this.cache,a=e.length,n=zs(i,a);ai(r,n)||(t.uniform1iv(this.addr,n),ni(r,n));let o;this.type===t.SAMPLER_2D_SHADOW?o=Rh:o=Af;for(let s=0;s!==a;++s)i.setTexture2D(e[s]||o,n[s])}function uM(t,e,i){let r=this.cache,a=e.length,n=zs(i,a);ai(r,n)||(t.uniform1iv(this.addr,n),ni(r,n));for(let o=0;o!==a;++o)i.setTexture3D(e[o]||Pf,n[o])}function dM(t,e,i){let r=this.cache,a=e.length,n=zs(i,a);ai(r,n)||(t.uniform1iv(this.addr,n),ni(r,n));for(let o=0;o!==a;++o)i.setTextureCube(e[o]||Lf,n[o])}function pM(t,e,i){let r=this.cache,a=e.length,n=zs(i,a);ai(r,n)||(t.uniform1iv(this.addr,n),ni(r,n));for(let o=0;o!==a;++o)i.setTexture2DArray(e[o]||Cf,n[o])}function fM(t){switch(t){case 5126:return ZS;case 35664:return $S;case 35665:return KS;case 35666:return JS;case 35674:return QS;case 35675:return eM;case 35676:return tM;case 5124:case 35670:return iM;case 35667:case 35671:return rM;case 35668:case 35672:return aM;case 35669:case 35673:return nM;case 5125:return oM;case 36294:return sM;case 36295:return lM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return hM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return dM;case 36289:case 36303:case 36311:case 36292:return pM}}var mM=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=YS(e.type)}},gM=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fM(e.type)}},vM=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let o=r[a];o.setValue(t,e[o.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function Qd(t,e){t.seq.push(e),t.map[e.id]=e}function xM(t,e,i){let r=t.name,a=r.length;for(Oc.lastIndex=0;;){let n=Oc.exec(r),o=Oc.lastIndex,s=n[1],l=n[2]==="]",c=n[3];if(l&&(s=s|0),c===void 0||c==="["&&o+2===a){Qd(i,c===void 0?new mM(s,t,e):new gM(s,t,e));break}else{let h=i.map[s];h===void 0&&(h=new vM(s),Qd(i,h)),i=h}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let o=t.getActiveUniform(e,n),s=t.getUniformLocation(e,o.name);xM(o,s,this)}let r=[],a=[];for(let n of this.seq)n.type===t.SAMPLER_2D_SHADOW||n.type===t.SAMPLER_CUBE_SHADOW||n.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(t,e,i,r){let a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,n=e.length;a!==n;++a){let o=e[a],s=i[o.id];s.needsUpdate!==!1&&o.setValue(t,s.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,a=t.length;r!==a;++r){let n=t[r];n.id in e&&i.push(n)}return i}};function ep(t,e,i){let r=t.createShader(e);return t.shaderSource(r,i),t.compileShader(r),r}var yM=37297,_M=0;function SM(t,e){let i=t.split(`
`),r=[],a=Math.max(e-6,0),n=Math.min(e+6,i.length);for(let o=a;o<n;o++){let s=o+1;r.push(`${s===e?">":" "} ${s}: ${i[o]}`)}return r.join(`
`)}var tp=new mt;function MM(t){_t._getMatrix(tp,_t.workingColorSpace,t);let e=`mat3( ${tp.elements.map(i=>i.toFixed(4))} )`;switch(_t.getTransfer(t)){case Ts:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function ip(t,e,i){let r=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let o=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+SM(t.getShaderSource(e),o)}else return a}function bM(t,e){let i=MM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}var wM={[pp]:"Linear",[fp]:"Reinhard",[mp]:"Cineon",[Ls]:"ACESFilmic",[vp]:"AgX",[xp]:"Neutral",[gp]:"Custom"};function EM(t,e){let i=wM[e];return i===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var ps=new O;function TM(){_t.getLuminanceCoefficients(ps);let t=ps.x.toFixed(4),e=ps.y.toFixed(4),i=ps.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jn).join(`
`)}function AM(t){let e=[];for(let i in t){let r=t[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function CM(t,e){let i={},r=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=t.getActiveAttrib(e,a),o=n.name,s=1;n.type===t.FLOAT_MAT2&&(s=2),n.type===t.FLOAT_MAT3&&(s=3),n.type===t.FLOAT_MAT4&&(s=4),i[o]={type:n.type,location:t.getAttribLocation(e,o),locationSize:s}}return i}function Jn(t){return t!==""}function rp(t,e){let i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ap(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var PM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(t){return t.replace(PM,IM)}var LM=new Map;function IM(t,e){let i=ct[e];if(i===void 0){let r=LM.get(e);if(r!==void 0)i=ct[r],at('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Ah(i)}var DM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(t){return t.replace(DM,FM)}function FM(t,e,i,r){let a="";for(let n=parseInt(e);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function op(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}var OM={[fs]:"SHADOWMAP_TYPE_PCF",[$n]:"SHADOWMAP_TYPE_VSM"};function NM(t){return OM[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var UM={[ba]:"ENVMAP_TYPE_CUBE",[dn]:"ENVMAP_TYPE_CUBE",[Is]:"ENVMAP_TYPE_CUBE_UV"};function zM(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":UM[t.envMapMode]||"ENVMAP_TYPE_CUBE"}var BM={[dn]:"ENVMAP_MODE_REFRACTION"};function HM(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":BM[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kM={[dp]:"ENVMAP_BLENDING_MULTIPLY",[lv]:"ENVMAP_BLENDING_MIX",[cv]:"ENVMAP_BLENDING_ADD"};function GM(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":kM[t.combine]||"ENVMAP_BLENDING_NONE"}function VM(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function WM(t,e,i,r){let a=t.getContext(),n=i.defines,o=i.vertexShader,s=i.fragmentShader,l=NM(i),c=zM(i),h=HM(i),d=GM(i),u=VM(i),p=RM(i),f=AM(n),v=a.createProgram(),g,m,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(Jn).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(Jn).join(`
`),m.length>0&&(m+=`
`)):(g=[op(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jn).join(`
`),m=[op(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==yr?"#define TONE_MAPPING":"",i.toneMapping!==yr?ct.tonemapping_pars_fragment:"",i.toneMapping!==yr?EM("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,bM("linearToOutputTexel",i.outputColorSpace),TM(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Jn).join(`
`)),o=Ah(o),o=rp(o,i),o=ap(o,i),s=Ah(s),s=rp(s,i),s=ap(s,i),o=np(o),s=np(s),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",i.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=y+g+o,_=y+m+s,b=ep(a,a.VERTEX_SHADER,M),w=ep(a,a.FRAGMENT_SHADER,_);a.attachShader(v,b),a.attachShader(v,w),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function E(R){if(t.debug.checkShaderErrors){let D=a.getProgramInfoLog(v)||"",B=a.getShaderInfoLog(b)||"",N=a.getShaderInfoLog(w)||"",F=D.trim(),G=B.trim(),W=N.trim(),X=!0,k=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(X=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,v,b,w);else{let H=ip(a,b,"vertex"),V=ip(a,w,"fragment");nt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+H+`
`+V)}else F!==""?at("WebGLProgram: Program Info Log:",F):(G===""||W==="")&&(k=!1);k&&(R.diagnostics={runnable:X,programLog:F,vertexShader:{log:G,prefix:g},fragmentShader:{log:W,prefix:m}})}a.deleteShader(b),a.deleteShader(w),x=new Ms(a,v),S=CM(a,v)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(v,yM)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=_M++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}var XM=0,jM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qM(t),e.set(t,i)),i}},qM=class{constructor(t){this.id=XM++,this.code=t,this.usedTimes=0}};function YM(t){return t===Bi||t===bs||t===ws}function ZM(t,e,i,r,a,n){let o=new Hh,s=new jM,l=new Set,c=[],h=new Map,d=r.logarithmicDepthBuffer,u=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,S,A,R,D,B){let N=R.fog,F=D.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||G,W),k=X&&X.mapping===Is?X.image.height:null,H=p[x.type];x.precision!==null&&(u=r.getMaxPrecision(x.precision),u!==x.precision&&at("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let V=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,q=V!==void 0?V.length:0,J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let he,ce,z,Z;if(H){let xe=xr[H];he=xe.vertexShader,ce=xe.fragmentShader}else{he=x.vertexShader,ce=x.fragmentShader;let xe=s.getVertexShaderStage(x),ye=s.getFragmentShaderStage(x);s.update(x,xe,ye),z=xe.id,Z=ye.id}let K=t.getRenderTarget(),de=t.state.buffers.depth.getReversed(),be=D.isInstancedMesh===!0,le=D.isBatchedMesh===!0,Ae=!!x.map,oe=!!x.matcap,ae=!!X,me=!!x.aoMap,Ce=!!x.lightMap,Le=!!x.bumpMap&&x.wireframe===!1,De=!!x.normalMap,Ue=!!x.displacementMap,L=!!x.emissiveMap,U=!!x.metalnessMap,P=!!x.roughnessMap,Q=x.anisotropy>0,ue=x.clearcoat>0,_e=x.dispersion>0,C=x.retroreflectivity>0,T=x.iridescence>0,j=x.sheen>0,ie=x.transmission>0,se=Q&&!!x.anisotropyMap,fe=ue&&!!x.clearcoatMap,Se=ue&&!!x.clearcoatNormalMap,Y=ue&&!!x.clearcoatRoughnessMap,we=T&&!!x.iridescenceMap,Pe=T&&!!x.iridescenceThicknessMap,He=j&&!!x.sheenColorMap,ge=j&&!!x.sheenRoughnessMap,Ie=!!x.specularMap,We=!!x.specularColorMap,et=!!x.specularIntensityMap,dt=ie&&!!x.transmissionMap,$=ie&&!!x.thicknessMap,ve=!!x.gradientMap,Te=!!x.alphaMap,Ve=x.alphaTest>0,Xe=!!x.alphaHash,Re=!!x.extensions,Be=yr;x.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Be=t.toneMapping);let te={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:he,fragmentShader:ce,defines:x.defines,customVertexShaderID:z,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:le,batchingColor:le&&D._colorsTexture!==null,instancing:be,instancingColor:be&&D.instanceColor!==null,instancingMorph:be&&D.morphTexture!==null,outputColorSpace:K===null?t.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:oe,envMap:ae,envMapMode:ae&&X.mapping,envMapCubeUVHeight:k,aoMap:me,lightMap:Ce,bumpMap:Le,normalMap:De,displacementMap:Ue,emissiveMap:L,normalMapObjectSpace:De&&x.normalMapType===dv,normalMapTangentSpace:De&&x.normalMapType===Sh,packedNormalMap:De&&x.normalMapType===Sh&&YM(x.normalMap.format),metalnessMap:U,roughnessMap:P,anisotropy:Q,anisotropyMap:se,clearcoat:ue,clearcoatMap:fe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Y,dispersion:_e,retroreflection:C,iridescence:T,iridescenceMap:we,iridescenceThicknessMap:Pe,sheen:j,sheenColorMap:He,sheenRoughnessMap:ge,specularMap:Ie,specularColorMap:We,specularIntensityMap:et,transmission:ie,transmissionMap:dt,thicknessMap:$,gradientMap:ve,opaque:x.transparent===!1&&x.blending===Qn&&x.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ve,alphaHash:Xe,combine:x.combine,mapUv:Ae&&f(x.map.channel),aoMapUv:me&&f(x.aoMap.channel),lightMapUv:Ce&&f(x.lightMap.channel),bumpMapUv:Le&&f(x.bumpMap.channel),normalMapUv:De&&f(x.normalMap.channel),displacementMapUv:Ue&&f(x.displacementMap.channel),emissiveMapUv:L&&f(x.emissiveMap.channel),metalnessMapUv:U&&f(x.metalnessMap.channel),roughnessMapUv:P&&f(x.roughnessMap.channel),anisotropyMapUv:se&&f(x.anisotropyMap.channel),clearcoatMapUv:fe&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:Se&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(x.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:He&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ge&&f(x.sheenRoughnessMap.channel),specularMapUv:Ie&&f(x.specularMap.channel),specularColorMapUv:We&&f(x.specularColorMap.channel),specularIntensityMapUv:et&&f(x.specularIntensityMap.channel),transmissionMapUv:dt&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:Te&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(De||Q),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Ae||Te),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&De===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:J,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&A.length>0,shadowMapType:t.shadowMap.type,toneMapping:Be,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&_t.getTransfer(x.map.colorSpace)===Rt,decodeVideoTextureEmissive:L&&x.emissiveMap.isVideoTexture===!0&&_t.getTransfer(x.emissiveMap.colorSpace)===Rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pt,flipSided:x.side===Mi,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Re&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&x.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function g(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)S.push(A),S.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(S,x),y(S,x),S.push(t.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function y(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let S=p[x.type],A;if(S){let R=xr[S];A=Z1.clone(R.uniforms)}else A=x.uniforms;return A}function _(x,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new WM(t,S,x,a),c.push(A),h.set(S,A)),A}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){s.remove(x)}function E(){s.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:M,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:E}}function $M(){let t=new WeakMap;function e(o){return t.has(o)}function i(o){let s=t.get(o);return s===void 0&&(s={},t.set(o,s)),s}function r(o){t.delete(o)}function a(o,s,l){t.get(o)[s]=l}function n(){t=new WeakMap}return{has:e,get:i,remove:r,update:a,dispose:n}}function KM(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function sp(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function lp(){let t=[],e=0,i=[],r=[],a=[];function n(){e=0,i.length=0,r.length=0,a.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function s(u,p,f,v,g,m){let y=t[e];return y===void 0?(y={id:u.id,object:u,geometry:p,material:f,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},t[e]=y):(y.id=u.id,y.object=u,y.geometry=p,y.material=f,y.materialVariant=o(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=g,y.group=m),e++,y}function l(u,p,f,v,g,m,y){y.reversedDepth===!0&&(g=-g);let M=s(u,p,f,v,g,m);f.transmission>0?r.push(M):f.transparent===!0?a.push(M):i.push(M)}function c(u,p,f,v,g,m){let y=s(u,p,f,v,g,m);f.transmission>0?r.unshift(y):f.transparent===!0?a.unshift(y):i.unshift(y)}function h(u,p){i.length>1&&i.sort(u||KM),r.length>1&&r.sort(p||sp),a.length>1&&a.sort(p||sp)}function d(){for(let u=e,p=t.length;u<p;u++){let f=t[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:c,finish:d,sort:h}}function JM(){let t=new WeakMap;function e(r,a){let n=t.get(r),o;return n===void 0?(o=new lp,t.set(r,[o])):a>=n.length?(o=new lp,n.push(o)):o=n[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function QM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new O,color:new it};break;case"SpotLight":i={position:new O,direction:new O,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new O,color:new it,distance:0,decay:0};break;case"HemisphereLight":i={direction:new O,skyColor:new it,groundColor:new it};break;case"RectAreaLight":i={color:new it,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=i,i}}}function eb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=i,i}}}var tb=0;function ib(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function rb(t){let e=new QM,i=eb(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new O);let a=new O,n=new Ke,o=new Ke;function s(c){let h=0,d=0,u=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let p=0,f=0,v=0,g=0,m=0,y=0,M=0,_=0,b=0,w=0,E=0,x=0,S=0,A=0;c.sort(ib);for(let D=0,B=c.length;D<B;D++){let N=c[D],F=N.color,G=N.intensity,W=N.distance,X=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Bi?X=N.shadow.map.texture:X=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=F.r*G,d+=F.g*G,u+=F.b*G;else if(N.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(N.sh.coefficients[k],G);A++}else if(N.isSunLight){let k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,V=i.get(N);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),r.sunShadow[f]=V,r.sunShadowMap[f]=X;let q=H.getViewportCount();for(let J=0;J<q;J++)r.sunShadowMatrix[v+J]=H.getMatrix(J),r.sunShadowCascade[v+J]=H._cascadeData[J];v+=q,f++}r.sun[p]=k,p++}else if(N.isDirectionalLight){let k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,V=i.get(N);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,r.directionalShadow[g]=V,r.directionalShadowMap[g]=X,r.directionalShadowMatrix[g]=N.shadow.matrix,b++}r.directional[g]=k,g++}else if(N.isSpotLight){let k=e.get(N);k.position.setFromMatrixPosition(N.matrixWorld),k.color.copy(F).multiplyScalar(G),k.distance=W,k.coneCos=Math.cos(N.angle),k.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),k.decay=N.decay,r.spot[y]=k;let H=N.shadow;if(N.map&&(r.spotLightMap[x]=N.map,x++,H.updateMatrices(N),N.castShadow&&S++),r.spotLightMatrix[y]=H.matrix,N.castShadow){let V=i.get(N);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,r.spotShadow[y]=V,r.spotShadowMap[y]=X,E++}y++}else if(N.isRectAreaLight){let k=e.get(N);k.color.copy(F).multiplyScalar(G),k.halfWidth.set(N.width*.5,0,0),k.halfHeight.set(0,N.height*.5,0),r.rectArea[M]=k,M++}else if(N.isPointLight){let k=e.get(N);if(k.color.copy(N.color).multiplyScalar(N.intensity),k.distance=N.distance,k.decay=N.decay,N.castShadow){let H=N.shadow,V=i.get(N);V.shadowIntensity=H.intensity,V.shadowBias=H.bias,V.shadowNormalBias=H.normalBias,V.shadowRadius=H.radius,V.shadowMapSize=H.mapSize,V.shadowCameraNear=H.camera.near,V.shadowCameraFar=H.camera.far,r.pointShadow[m]=V,r.pointShadowMap[m]=X,r.pointShadowMatrix[m]=N.shadow.matrix,w++}r.point[m]=k,m++}else if(N.isHemisphereLight){let k=e.get(N);k.skyColor.copy(N.color).multiplyScalar(G),k.groundColor.copy(N.groundColor).multiplyScalar(G),r.hemi[_]=k,_++}}M>0&&(t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_FLOAT_1,r.rectAreaLTC2=ze.LTC_FLOAT_2):(r.rectAreaLTC1=ze.LTC_HALF_1,r.rectAreaLTC2=ze.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let R=r.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==_||R.numSunShadows!==f||R.numDirectionalShadows!==b||R.numPointShadows!==w||R.numSpotShadows!==E||R.numSpotMaps!==x||R.numLightProbes!==A)&&(r.sun.length=p,r.directional.length=g,r.spot.length=y,r.rectArea.length=M,r.point.length=m,r.hemi.length=_,r.sunShadow.length=f,r.sunShadowMap.length=f,r.sunShadowMatrix.length=v,r.sunShadowCascade.length=v,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.directionalShadowMatrix.length=b,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=E,r.spotShadowMap.length=E,r.spotLightMatrix.length=E+x-S,r.spotLightMap.length=x,r.numSpotLightShadowsWithMaps=S,r.numLightProbes=A,R.sunLength=p,R.directionalLength=g,R.pointLength=m,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=_,R.numSunShadows=f,R.numDirectionalShadows=b,R.numPointShadows=w,R.numSpotShadows=E,R.numSpotMaps=x,R.numLightProbes=A,r.version=tb++)}function l(c,h){let d=0,u=0,p=0,f=0,v=0,g=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let b=r.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let b=r.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),u++}else if(_.isSpotLight){let b=r.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let b=r.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),o.identity(),n.copy(_.matrixWorld),n.premultiply(m),o.extractRotation(n),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let b=r.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let b=r.hemi[g];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:s,setupView:l,state:r}}function cp(t){let e=new rb(t),i=[],r=[],a=[];function n(u){d.camera=u,i.length=0,r.length=0,a.length=0}function o(u){i.push(u)}function s(u){r.push(u)}function l(u){a.push(u)}function c(){e.setup(i)}function h(u){e.setupView(i,u)}let d={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:s,pushLightProbeGrid:l}}function ab(t){let e=new WeakMap;function i(a,n=0){let o=e.get(a),s;return o===void 0?(s=new cp(t),e.set(a,[s])):n>=o.length?(s=new cp(t),o.push(s)):s=o[n],s}function r(){e=new WeakMap}return{get:i,dispose:r}}var nb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ob=`uniform sampler2D shadow_pass;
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
}`,sb=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],lb=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],hp=new Ke,Zn=new O,Nc=new O;function cb(t,e,i){let r=new qi,a=new Ee,n=new Ee,o=new xt,s=new Q1,l=new ex,c={},h=i.maxTextureSize,d={[zr]:Mi,[Mi]:zr,[pt]:pt},u=new tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:nb,fragmentShader:ob}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let f=new ht;f.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ze(f,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let m=this.type;this.render=function(w,E,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===X0&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let S=t.getRenderTarget(),A=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),D=t.state;D.setBlending(Nr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=m!==this.type;B&&E.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=w.length;N<F;N++){let G=w[N],W=G.shadow;if(W===void 0){at("WebGLShadowMap:",G,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;a.copy(W.mapSize);let X=W.getFrameExtents();a.multiply(X),n.copy(W.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/X.x),a.x=n.x*X.x,W.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/X.y),a.y=n.y*X.y,W.mapSize.y=n.y));let k=t.state.buffers.depth.getReversed();if(W.camera._reversedDepth=k,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===$n){if(G.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ct(a.x,a.y,{format:Bi,type:Gt,minFilter:At,magFilter:At,generateMipmaps:!1}),W.map.texture.name=G.name+".shadowMap",W.map.depthTexture=new lo(a.x,a.y,ji),W.map.depthTexture.name=G.name+".shadowMapDepth",W.map.depthTexture.format=Br,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=di,W.map.depthTexture.magFilter=di}else G.isPointLight?(W.map=new yn(a.x),W.map.depthTexture=new e1(a.x,_r)):(W.map=new Ct(a.x,a.y),W.map.depthTexture=new lo(a.x,a.y,_r)),W.map.depthTexture.name=G.name+".shadowMap",W.map.depthTexture.format=Br,this.type===fs?(W.map.depthTexture.compareFunction=k?zh:Uh,W.map.depthTexture.minFilter=At,W.map.depthTexture.magFilter=At):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=di,W.map.depthTexture.magFilter=di);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==a.x||W.map.height!==a.y)&&W.map.setSize(a.x,a.y);let H=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();G.isPointLight!==!0&&W.updateMatrices(G,x);for(let V=0;V<H;V++){let q=W.getCamera(V);if(G.isPointLight){let J=W.camera,he=W.matrix,ce=G.distance||J.far;ce!==J.far&&(J.far=ce,J.updateProjectionMatrix()),Zn.setFromMatrixPosition(G.matrixWorld),J.position.copy(Zn),Nc.copy(J.position),Nc.add(sb[V]),J.up.copy(lb[V]),J.lookAt(Nc),J.updateMatrixWorld(),he.makeTranslation(-Zn.x,-Zn.y,-Zn.z),hp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),W._frustum.setFromProjectionMatrix(hp,J.coordinateSystem,J.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)t.setRenderTarget(W.map,V),t.clear();else{V===0&&(t.setRenderTarget(W.map),t.clear());let J=W.getViewport(V);o.set(n.x*J.x,n.y*J.y,n.x*J.z,n.y*J.w),D.viewport(o)}r=W.getFrustum(V),_(E,x,q,G,this.type)}W.isPointLightShadow!==!0&&this.type===$n&&y(W,x),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,t.setRenderTarget(S,A,R)};function y(w,E){let x=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ct(a.x,a.y,{format:Bi,type:Gt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(E,null,x,u,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(E,null,x,p,v,null)}function M(w,E,x,S){let A=null,R=x.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)A=R;else if(A=x.isPointLight===!0?l:s,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=A.uuid,B=E.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let F=N[B];F===void 0&&(F=A.clone(),N[B]=F,E.addEventListener("dispose",b)),A=F}if(A.visible=E.visible,A.wireframe=E.wireframe,S===$n?A.side=E.shadowSide!==null?E.shadowSide:E.side:A.side=E.shadowSide!==null?E.shadowSide:d[E.side],A.alphaMap=E.alphaMap,A.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,A.map=E.map,A.clipShadows=E.clipShadows,A.clippingPlanes=E.clippingPlanes,A.clipIntersection=E.clipIntersection,A.displacementMap=E.displacementMap,A.displacementScale=E.displacementScale,A.displacementBias=E.displacementBias,A.wireframeLinewidth=E.wireframeLinewidth,A.linewidth=E.linewidth,x.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=t.properties.get(A);D.light=x}return A}function _(w,E,x,S,A){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===$n)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,w.matrixWorld);let D=e.update(w),B=w.material;if(Array.isArray(B)){let N=D.groups;for(let F=0,G=N.length;F<G;F++){let W=N[F],X=B[W.materialIndex];if(X&&X.visible){let k=M(w,X,S,A);w.onBeforeShadow(t,w,E,x,D,k,W),t.renderBufferDirect(x,null,D,k,w,W),w.onAfterShadow(t,w,E,x,D,k,W)}}}else if(B.visible){let N=M(w,B,S,A);w.onBeforeShadow(t,w,E,x,D,N,null),t.renderBufferDirect(x,null,D,N,w,null),w.onAfterShadow(t,w,E,x,D,N,null)}}let R=w.children;for(let D=0,B=R.length;D<B;D++)_(R[D],E,x,S,A)}function b(w){w.target.removeEventListener("dispose",b);for(let E in c){let x=c[E],S=w.target.uuid;S in x&&(x[S].dispose(),delete x[S])}}}function hb(t,e){function i(){let $=!1,ve=new xt,Te=null,Ve=new xt(0,0,0,0);return{setMask:function(Xe){Te!==Xe&&!$&&(t.colorMask(Xe,Xe,Xe,Xe),Te=Xe)},setLocked:function(Xe){$=Xe},setClear:function(Xe,Re,Be,te,xe){xe===!0&&(Xe*=te,Re*=te,Be*=te),ve.set(Xe,Re,Be,te),Ve.equals(ve)===!1&&(t.clearColor(Xe,Re,Be,te),Ve.copy(ve))},reset:function(){$=!1,Te=null,Ve.set(-1,0,0,0)}}}function r(){let $=!1,ve=!1,Te=null,Ve=null,Xe=null;return{setReversed:function(Re){if(ve!==Re){let Be=e.get("EXT_clip_control");Re?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),ve=Re;let te=Xe;Xe=null,this.setClear(te)}},getReversed:function(){return ve},setTest:function(Re){Re?K(t.DEPTH_TEST):de(t.DEPTH_TEST)},setMask:function(Re){Te!==Re&&!$&&(t.depthMask(Re),Te=Re)},setFunc:function(Re){if(ve&&(Re=Ev[Re]),Ve!==Re){switch(Re){case Uc:t.depthFunc(t.NEVER);break;case zc:t.depthFunc(t.ALWAYS);break;case Bc:t.depthFunc(t.LESS);break;case ro:t.depthFunc(t.LEQUAL);break;case Hc:t.depthFunc(t.EQUAL);break;case kc:t.depthFunc(t.GEQUAL);break;case Gc:t.depthFunc(t.GREATER);break;case Vc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ve=Re}},setLocked:function(Re){$=Re},setClear:function(Re){Xe!==Re&&(Xe=Re,ve&&(Re=1-Re),t.clearDepth(Re))},reset:function(){$=!1,Te=null,Ve=null,Xe=null,ve=!1}}}function a(){let $=!1,ve=null,Te=null,Ve=null,Xe=null,Re=null,Be=null,te=null,xe=null;return{setTest:function(ye){$||(ye?K(t.STENCIL_TEST):de(t.STENCIL_TEST))},setMask:function(ye){ve!==ye&&!$&&(t.stencilMask(ye),ve=ye)},setFunc:function(ye,je,ke){(Te!==ye||Ve!==je||Xe!==ke)&&(t.stencilFunc(ye,je,ke),Te=ye,Ve=je,Xe=ke)},setOp:function(ye,je,ke){(Re!==ye||Be!==je||te!==ke)&&(t.stencilOp(ye,je,ke),Re=ye,Be=je,te=ke)},setLocked:function(ye){$=ye},setClear:function(ye){xe!==ye&&(t.clearStencil(ye),xe=ye)},reset:function(){$=!1,ve=null,Te=null,Ve=null,Xe=null,Re=null,Be=null,te=null,xe=null}}}let n=new i,o=new r,s=new a,l=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,f=[],v=null,g=!1,m=null,y=null,M=null,_=null,b=null,w=null,E=null,x=new it(0,0,0),S=0,A=!1,R=null,D=null,B=null,N=null,F=null,G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,X=0,k=t.getParameter(t.VERSION);k.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=X>=1):k.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=X>=2);let H=null,V={},q=t.getParameter(t.SCISSOR_BOX),J=t.getParameter(t.VIEWPORT),he=new xt().fromArray(q),ce=new xt().fromArray(J);function z($,ve,Te,Ve){let Xe=new Uint8Array(4),Re=t.createTexture();t.bindTexture($,Re),t.texParameteri($,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri($,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Be=0;Be<Te;Be++)$===t.TEXTURE_3D||$===t.TEXTURE_2D_ARRAY?t.texImage3D(ve,0,t.RGBA,1,1,Ve,0,t.RGBA,t.UNSIGNED_BYTE,Xe):t.texImage2D(ve+Be,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Xe);return Re}let Z={};Z[t.TEXTURE_2D]=z(t.TEXTURE_2D,t.TEXTURE_2D,1),Z[t.TEXTURE_CUBE_MAP]=z(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[t.TEXTURE_2D_ARRAY]=z(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Z[t.TEXTURE_3D]=z(t.TEXTURE_3D,t.TEXTURE_3D,1,1),n.setClear(0,0,0,1),o.setClear(1),s.setClear(0),K(t.DEPTH_TEST),o.setFunc(ro),Le(!1),De(Ku),K(t.CULL_FACE),me(Nr);function K($){h[$]!==!0&&(t.enable($),h[$]=!0)}function de($){h[$]!==!1&&(t.disable($),h[$]=!1)}function be($,ve){return u[$]!==ve?(t.bindFramebuffer($,ve),u[$]=ve,$===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=ve),$===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=ve),!0):!1}function le($,ve){let Te=f,Ve=!1;if($){Te=p.get(ve),Te===void 0&&(Te=[],p.set(ve,Te));let Xe=$.textures;if(Te.length!==Xe.length||Te[0]!==t.COLOR_ATTACHMENT0){for(let Re=0,Be=Xe.length;Re<Be;Re++)Te[Re]=t.COLOR_ATTACHMENT0+Re;Te.length=Xe.length,Ve=!0}}else Te[0]!==t.BACK&&(Te[0]=t.BACK,Ve=!0);Ve&&t.drawBuffers(Te)}function Ae($){return v!==$?(t.useProgram($),v=$,!0):!1}let oe={[Qr]:t.FUNC_ADD,[j0]:t.FUNC_SUBTRACT,[q0]:t.FUNC_REVERSE_SUBTRACT};oe[Y0]=t.MIN,oe[Z0]=t.MAX;let ae={[$0]:t.ZERO,[Ph]:t.ONE,[K0]:t.SRC_COLOR,[up]:t.SRC_ALPHA,[rv]:t.SRC_ALPHA_SATURATE,[tv]:t.DST_COLOR,[Q0]:t.DST_ALPHA,[J0]:t.ONE_MINUS_SRC_COLOR,[Ps]:t.ONE_MINUS_SRC_ALPHA,[iv]:t.ONE_MINUS_DST_COLOR,[ev]:t.ONE_MINUS_DST_ALPHA,[av]:t.CONSTANT_COLOR,[nv]:t.ONE_MINUS_CONSTANT_COLOR,[ov]:t.CONSTANT_ALPHA,[sv]:t.ONE_MINUS_CONSTANT_ALPHA};function me($,ve,Te,Ve,Xe,Re,Be,te,xe,ye){if($===Nr){g===!0&&(de(t.BLEND),g=!1);return}if(g===!1&&(K(t.BLEND),g=!0),$!==Ch){if($!==m||ye!==A){if((y!==Qr||b!==Qr)&&(t.blendEquation(t.FUNC_ADD),y=Qr,b=Qr),ye)switch($){case Qn:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ju:t.blendFunc(t.ONE,t.ONE);break;case Qu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case ed:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:nt("WebGLState: Invalid blending: ",$);break}else switch($){case Qn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ju:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Qu:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ed:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",$);break}M=null,_=null,w=null,E=null,x.set(0,0,0),S=0,m=$,A=ye}return}Xe=Xe||ve,Re=Re||Te,Be=Be||Ve,(ve!==y||Xe!==b)&&(t.blendEquationSeparate(oe[ve],oe[Xe]),y=ve,b=Xe),(Te!==M||Ve!==_||Re!==w||Be!==E)&&(t.blendFuncSeparate(ae[Te],ae[Ve],ae[Re],ae[Be]),M=Te,_=Ve,w=Re,E=Be),(te.equals(x)===!1||xe!==S)&&(t.blendColor(te.r,te.g,te.b,xe),x.copy(te),S=xe),m=$,A=!1}function Ce($,ve){$.side===pt?de(t.CULL_FACE):K(t.CULL_FACE);let Te=$.side===Mi;ve&&(Te=!Te),Le(Te),$.blending===Qn&&$.transparent===!1?me(Nr):me($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),n.setMask($.colorWrite);let Ve=$.stencilWrite;s.setTest(Ve),Ve&&(s.setMask($.stencilWriteMask),s.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),s.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),L($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?K(t.SAMPLE_ALPHA_TO_COVERAGE):de(t.SAMPLE_ALPHA_TO_COVERAGE)}function Le($){R!==$&&($?t.frontFace(t.CW):t.frontFace(t.CCW),R=$)}function De($){$!==V0?(K(t.CULL_FACE),$!==D&&($===Ku?t.cullFace(t.BACK):$===W0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):de(t.CULL_FACE),D=$}function Ue($){$!==B&&(W&&t.lineWidth($),B=$)}function L($,ve,Te){$?(K(t.POLYGON_OFFSET_FILL),(N!==ve||F!==Te)&&(N=ve,F=Te,o.getReversed()&&(ve=-ve),t.polygonOffset(ve,Te))):de(t.POLYGON_OFFSET_FILL)}function U($){$?K(t.SCISSOR_TEST):de(t.SCISSOR_TEST)}function P($){$===void 0&&($=t.TEXTURE0+G-1),H!==$&&(t.activeTexture($),H=$)}function Q($,ve,Te){Te===void 0&&(H===null?Te=t.TEXTURE0+G-1:Te=H);let Ve=V[Te];Ve===void 0&&(Ve={type:void 0,texture:void 0},V[Te]=Ve),(Ve.type!==$||Ve.texture!==ve)&&(H!==Te&&(t.activeTexture(Te),H=Te),t.bindTexture($,ve||Z[$]),Ve.type=$,Ve.texture=ve)}function ue(){let $=V[H];$!==void 0&&$.type!==void 0&&(t.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function _e(){try{t.compressedTexImage2D(...arguments)}catch($){nt("WebGLState:",$)}}function C(){try{t.compressedTexImage3D(...arguments)}catch($){nt("WebGLState:",$)}}function T(){try{t.texSubImage2D(...arguments)}catch($){nt("WebGLState:",$)}}function j(){try{t.texSubImage3D(...arguments)}catch($){nt("WebGLState:",$)}}function ie(){try{t.compressedTexSubImage2D(...arguments)}catch($){nt("WebGLState:",$)}}function se(){try{t.compressedTexSubImage3D(...arguments)}catch($){nt("WebGLState:",$)}}function fe(){try{t.texStorage2D(...arguments)}catch($){nt("WebGLState:",$)}}function Se(){try{t.texStorage3D(...arguments)}catch($){nt("WebGLState:",$)}}function Y(){try{t.texImage2D(...arguments)}catch($){nt("WebGLState:",$)}}function we(){try{t.texImage3D(...arguments)}catch($){nt("WebGLState:",$)}}function Pe($){return d[$]!==void 0?d[$]:t.getParameter($)}function He($,ve){d[$]!==ve&&(t.pixelStorei($,ve),d[$]=ve)}function ge($){he.equals($)===!1&&(t.scissor($.x,$.y,$.z,$.w),he.copy($))}function Ie($){ce.equals($)===!1&&(t.viewport($.x,$.y,$.z,$.w),ce.copy($))}function We($,ve){let Te=c.get(ve);Te===void 0&&(Te=new WeakMap,c.set(ve,Te));let Ve=Te.get($);Ve===void 0&&(Ve=t.getUniformBlockIndex(ve,$.name),Te.set($,Ve))}function et($,ve){let Te=c.get(ve).get($);l.get(ve)!==Te&&(t.uniformBlockBinding(ve,Te,$.__bindingPointIndex),l.set(ve,Te))}function dt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},H=null,V={},u={},p=new WeakMap,f=[],v=null,g=!1,m=null,y=null,M=null,_=null,b=null,w=null,E=null,x=new it(0,0,0),S=0,A=!1,R=null,D=null,B=null,N=null,F=null,he.set(0,0,t.canvas.width,t.canvas.height),ce.set(0,0,t.canvas.width,t.canvas.height),n.reset(),o.reset(),s.reset()}return{buffers:{color:n,depth:o,stencil:s},enable:K,disable:de,bindFramebuffer:be,drawBuffers:le,useProgram:Ae,setBlending:me,setMaterial:Ce,setFlipSided:Le,setCullFace:De,setLineWidth:Ue,setPolygonOffset:L,setScissorTest:U,activeTexture:P,bindTexture:Q,unbindTexture:ue,compressedTexImage2D:_e,compressedTexImage3D:C,texImage2D:Y,texImage3D:we,pixelStorei:He,getParameter:Pe,updateUBOMapping:We,uniformBlockBinding:et,texStorage2D:fe,texStorage3D:Se,texSubImage2D:T,texSubImage3D:j,compressedTexSubImage2D:ie,compressedTexSubImage3D:se,scissor:ge,viewport:Ie,reset:dt}}function ub(t,e,i,r,a,n,o){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,d=new Set,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,T){return f?new OffscreenCanvas(C,T):so("canvas")}function g(C,T,j){let ie=1,se=_e(C);if((se.width>j||se.height>j)&&(ie=j/Math.max(se.width,se.height)),ie<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let fe=Math.floor(ie*se.width),Se=Math.floor(ie*se.height);u===void 0&&(u=v(fe,Se));let Y=T?v(fe,Se):u;return Y.width=fe,Y.height=Se,Y.getContext("2d").drawImage(C,0,0,fe,Se),at("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+fe+"x"+Se+")."),Y}else return"data"in C&&at("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function m(C){return C.generateMipmaps}function y(C){t.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(C,T,j,ie,se,fe=!1){if(C!==null){if(t[C]!==void 0)return t[C];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Se;ie&&(Se=e.get("EXT_texture_norm16"),Se||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===t.RED&&(j===t.FLOAT&&(Y=t.R32F),j===t.HALF_FLOAT&&(Y=t.R16F),j===t.UNSIGNED_BYTE&&(Y=t.R8),j===t.UNSIGNED_SHORT&&Se&&(Y=Se.R16_EXT),j===t.SHORT&&Se&&(Y=Se.R16_SNORM_EXT)),T===t.RED_INTEGER&&(j===t.UNSIGNED_BYTE&&(Y=t.R8UI),j===t.UNSIGNED_SHORT&&(Y=t.R16UI),j===t.UNSIGNED_INT&&(Y=t.R32UI),j===t.BYTE&&(Y=t.R8I),j===t.SHORT&&(Y=t.R16I),j===t.INT&&(Y=t.R32I)),T===t.RG&&(j===t.FLOAT&&(Y=t.RG32F),j===t.HALF_FLOAT&&(Y=t.RG16F),j===t.UNSIGNED_BYTE&&(Y=t.RG8),j===t.UNSIGNED_SHORT&&Se&&(Y=Se.RG16_EXT),j===t.SHORT&&Se&&(Y=Se.RG16_SNORM_EXT)),T===t.RG_INTEGER&&(j===t.UNSIGNED_BYTE&&(Y=t.RG8UI),j===t.UNSIGNED_SHORT&&(Y=t.RG16UI),j===t.UNSIGNED_INT&&(Y=t.RG32UI),j===t.BYTE&&(Y=t.RG8I),j===t.SHORT&&(Y=t.RG16I),j===t.INT&&(Y=t.RG32I)),T===t.RGB_INTEGER&&(j===t.UNSIGNED_BYTE&&(Y=t.RGB8UI),j===t.UNSIGNED_SHORT&&(Y=t.RGB16UI),j===t.UNSIGNED_INT&&(Y=t.RGB32UI),j===t.BYTE&&(Y=t.RGB8I),j===t.SHORT&&(Y=t.RGB16I),j===t.INT&&(Y=t.RGB32I)),T===t.RGBA_INTEGER&&(j===t.UNSIGNED_BYTE&&(Y=t.RGBA8UI),j===t.UNSIGNED_SHORT&&(Y=t.RGBA16UI),j===t.UNSIGNED_INT&&(Y=t.RGBA32UI),j===t.BYTE&&(Y=t.RGBA8I),j===t.SHORT&&(Y=t.RGBA16I),j===t.INT&&(Y=t.RGBA32I)),T===t.RGB&&(j===t.UNSIGNED_SHORT&&Se&&(Y=Se.RGB16_EXT),j===t.SHORT&&Se&&(Y=Se.RGB16_SNORM_EXT),j===t.UNSIGNED_INT_5_9_9_9_REV&&(Y=t.RGB9_E5),j===t.UNSIGNED_INT_10F_11F_11F_REV&&(Y=t.R11F_G11F_B10F)),T===t.RGBA){let we=fe?Ts:_t.getTransfer(se);j===t.FLOAT&&(Y=t.RGBA32F),j===t.HALF_FLOAT&&(Y=t.RGBA16F),j===t.UNSIGNED_BYTE&&(Y=we===Rt?t.SRGB8_ALPHA8:t.RGBA8),j===t.UNSIGNED_SHORT&&Se&&(Y=Se.RGBA16_EXT),j===t.SHORT&&Se&&(Y=Se.RGBA16_SNORM_EXT),j===t.UNSIGNED_SHORT_4_4_4_4&&(Y=t.RGBA4),j===t.UNSIGNED_SHORT_5_5_5_1&&(Y=t.RGB5_A1)}return(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(C,T){let j;return C?T===null||T===_r||T===oo?j=t.DEPTH24_STENCIL8:T===ji?j=t.DEPTH32F_STENCIL8:T===no&&(j=t.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===_r||T===oo?j=t.DEPTH_COMPONENT24:T===ji?j=t.DEPTH_COMPONENT32F:T===no&&(j=t.DEPTH_COMPONENT16),j}function w(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==di&&C.minFilter!==At?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function E(C){let T=C.target;T.removeEventListener("dispose",E),S(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function x(C){let T=C.target;T.removeEventListener("dispose",x),R(T)}function S(C){let T=r.get(C);if(T.__webglInit===void 0)return;let j=C.source,ie=p.get(j);if(ie){let se=ie[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&A(C),Object.keys(ie).length===0&&p.delete(j)}r.remove(C)}function A(C){let T=r.get(C);t.deleteTexture(T.__webglTexture);let j=C.source,ie=p.get(j);delete ie[T.__cacheKey],o.memory.textures--}function R(C){let T=r.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),r.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(T.__webglFramebuffer[ie]))for(let se=0;se<T.__webglFramebuffer[ie].length;se++)t.deleteFramebuffer(T.__webglFramebuffer[ie][se]);else t.deleteFramebuffer(T.__webglFramebuffer[ie]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ie])}else{if(Array.isArray(T.__webglFramebuffer))for(let ie=0;ie<T.__webglFramebuffer.length;ie++)t.deleteFramebuffer(T.__webglFramebuffer[ie]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ie=0;ie<T.__webglColorRenderbuffer.length;ie++)T.__webglColorRenderbuffer[ie]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ie]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let j=C.textures;for(let ie=0,se=j.length;ie<se;ie++){let fe=r.get(j[ie]);fe.__webglTexture&&(t.deleteTexture(fe.__webglTexture),o.memory.textures--),r.remove(j[ie])}r.remove(C)}let D=0;function B(){D=0}function N(){return D}function F(C){D=C}function G(){let C=D;return C>=a.maxTextures&&at("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+a.maxTextures),D+=1,C}function W(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function X(C,T){let j=r.get(C);if(C.isVideoTexture&&Q(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&j.__version!==C.version){let ie=C.image;if(ie===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{de(j,C,T);return}}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(t.TEXTURE_2D,j.__webglTexture,t.TEXTURE0+T)}function k(C,T){let j=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){de(j,C,T);return}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(t.TEXTURE_2D_ARRAY,j.__webglTexture,t.TEXTURE0+T)}function H(C,T){let j=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){de(j,C,T);return}i.bindTexture(t.TEXTURE_3D,j.__webglTexture,t.TEXTURE0+T)}function V(C,T){let j=r.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&j.__version!==C.version){be(j,C,T);return}i.bindTexture(t.TEXTURE_CUBE_MAP,j.__webglTexture,t.TEXTURE0+T)}let q={[zi]:t.REPEAT,[Ui]:t.CLAMP_TO_EDGE,[ao]:t.MIRRORED_REPEAT},J={[di]:t.NEAREST,[hv]:t.NEAREST_MIPMAP_NEAREST,[zo]:t.NEAREST_MIPMAP_LINEAR,[At]:t.LINEAR,[tc]:t.LINEAR_MIPMAP_NEAREST,[$t]:t.LINEAR_MIPMAP_LINEAR},he={[fv]:t.NEVER,[yv]:t.ALWAYS,[mv]:t.LESS,[Uh]:t.LEQUAL,[gv]:t.EQUAL,[zh]:t.GEQUAL,[vv]:t.GREATER,[xv]:t.NOTEQUAL};function ce(C,T){if(T.type===ji&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===At||T.magFilter===tc||T.magFilter===zo||T.magFilter===$t||T.minFilter===At||T.minFilter===tc||T.minFilter===zo||T.minFilter===$t)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,q[T.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,q[T.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,q[T.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,J[T.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,J[T.minFilter]),T.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,he[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===di||T.minFilter!==zo&&T.minFilter!==$t||T.type===ji&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function z(C,T){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",E));let ie=T.source,se=p.get(ie);se===void 0&&(se={},p.set(ie,se));let fe=W(T);if(fe!==C.__cacheKey){se[fe]===void 0&&(se[fe]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,j=!0),se[fe].usedTimes++;let Se=se[C.__cacheKey];Se!==void 0&&(se[C.__cacheKey].usedTimes--,Se.usedTimes===0&&A(T)),C.__cacheKey=fe,C.__webglTexture=se[fe].texture}return j}function Z(C,T,j){return Math.floor(Math.floor(C/j)/T)}function K(C,T,j,ie){let se=C.updateRanges;if(se.length===0)i.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,j,ie,T.data);else{se.sort((Pe,He)=>Pe.start-He.start);let fe=0;for(let Pe=1;Pe<se.length;Pe++){let He=se[fe],ge=se[Pe],Ie=He.start+He.count,We=Z(ge.start,T.width,4),et=Z(He.start,T.width,4);ge.start<=Ie+1&&We===et&&Z(ge.start+ge.count-1,T.width,4)===We?He.count=Math.max(He.count,ge.start+ge.count-He.start):(++fe,se[fe]=ge)}se.length=fe+1;let Se=i.getParameter(t.UNPACK_ROW_LENGTH),Y=i.getParameter(t.UNPACK_SKIP_PIXELS),we=i.getParameter(t.UNPACK_SKIP_ROWS);i.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let Pe=0,He=se.length;Pe<He;Pe++){let ge=se[Pe],Ie=Math.floor(ge.start/4),We=Math.ceil(ge.count/4),et=Ie%T.width,dt=Math.floor(Ie/T.width),$=We;i.pixelStorei(t.UNPACK_SKIP_PIXELS,et),i.pixelStorei(t.UNPACK_SKIP_ROWS,dt),i.texSubImage2D(t.TEXTURE_2D,0,et,dt,$,1,j,ie,T.data)}C.clearUpdateRanges(),i.pixelStorei(t.UNPACK_ROW_LENGTH,Se),i.pixelStorei(t.UNPACK_SKIP_PIXELS,Y),i.pixelStorei(t.UNPACK_SKIP_ROWS,we)}}function de(C,T,j){let ie=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ie=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ie=t.TEXTURE_3D);let se=z(C,T),fe=T.source;i.bindTexture(ie,C.__webglTexture,t.TEXTURE0+j);let Se=r.get(fe);if(fe.version!==Se.__version||se===!0){if(i.activeTexture(t.TEXTURE0+j),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let ve=_t.getPrimaries(_t.workingColorSpace),Te=T.colorSpace===ci?null:_t.getPrimaries(T.colorSpace),Ve=T.colorSpace===ci||ve===Te?t.NONE:t.BROWSER_DEFAULT_WEBGL;i.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}i.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let Y=g(T.image,!1,a.maxTextureSize);Y=ue(T,Y);let we=n.convert(T.format,T.colorSpace),Pe=n.convert(T.type),He=_(T.internalFormat,we,Pe,T.normalized,T.colorSpace,T.isVideoTexture);ce(ie,T);let ge,Ie=T.mipmaps,We=T.isVideoTexture!==!0,et=Se.__version===void 0||se===!0,dt=fe.dataReady,$=w(T,Y);if(T.isDepthTexture)He=b(T.format===Sa,T.type),et&&(We?i.texStorage2D(t.TEXTURE_2D,1,He,Y.width,Y.height):i.texImage2D(t.TEXTURE_2D,0,He,Y.width,Y.height,0,we,Pe,null));else if(T.isDataTexture)if(Ie.length>0){We&&et&&i.texStorage2D(t.TEXTURE_2D,$,He,Ie[0].width,Ie[0].height);for(let ve=0,Te=Ie.length;ve<Te;ve++)ge=Ie[ve],We?dt&&i.texSubImage2D(t.TEXTURE_2D,ve,0,0,ge.width,ge.height,we,Pe,ge.data):i.texImage2D(t.TEXTURE_2D,ve,He,ge.width,ge.height,0,we,Pe,ge.data);T.generateMipmaps=!1}else We?(et&&i.texStorage2D(t.TEXTURE_2D,$,He,Y.width,Y.height),dt&&K(T,Y,we,Pe)):i.texImage2D(t.TEXTURE_2D,0,He,Y.width,Y.height,0,we,Pe,Y.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){We&&et&&i.texStorage3D(t.TEXTURE_2D_ARRAY,$,He,Ie[0].width,Ie[0].height,Y.depth);for(let ve=0,Te=Ie.length;ve<Te;ve++)if(ge=Ie[ve],T.format!==ri)if(we!==null)if(We){if(dt)if(T.layerUpdates.size>0){let Ve=Vd(ge.width,ge.height,T.format,T.type);for(let Xe of T.layerUpdates){let Re=ge.data.subarray(Xe*Ve/ge.data.BYTES_PER_ELEMENT,(Xe+1)*Ve/ge.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,Xe,ge.width,ge.height,1,we,Re)}}else i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,ge.width,ge.height,Y.depth,we,ge.data)}else i.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ve,He,ge.width,ge.height,Y.depth,0,ge.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?dt&&i.texSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,ge.width,ge.height,Y.depth,we,Pe,ge.data):i.texImage3D(t.TEXTURE_2D_ARRAY,ve,He,ge.width,ge.height,Y.depth,0,we,Pe,ge.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{We&&et&&i.texStorage2D(t.TEXTURE_2D,$,He,Ie[0].width,Ie[0].height);for(let ve=0,Te=Ie.length;ve<Te;ve++)ge=Ie[ve],T.format!==ri?we!==null?We?dt&&i.compressedTexSubImage2D(t.TEXTURE_2D,ve,0,0,ge.width,ge.height,we,ge.data):i.compressedTexImage2D(t.TEXTURE_2D,ve,He,ge.width,ge.height,0,ge.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?dt&&i.texSubImage2D(t.TEXTURE_2D,ve,0,0,ge.width,ge.height,we,Pe,ge.data):i.texImage2D(t.TEXTURE_2D,ve,He,ge.width,ge.height,0,we,Pe,ge.data)}else if(T.isDataArrayTexture)if(We){if(et&&i.texStorage3D(t.TEXTURE_2D_ARRAY,$,He,Y.width,Y.height,Y.depth),dt)if(T.layerUpdates.size>0){let ve=Vd(Y.width,Y.height,T.format,T.type);for(let Te of T.layerUpdates){let Ve=Y.data.subarray(Te*ve/Y.data.BYTES_PER_ELEMENT,(Te+1)*ve/Y.data.BYTES_PER_ELEMENT);i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Te,Y.width,Y.height,1,we,Pe,Ve)}T.clearLayerUpdates()}else i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,we,Pe,Y.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,0,He,Y.width,Y.height,Y.depth,0,we,Pe,Y.data);else if(T.isData3DTexture)We?(et&&i.texStorage3D(t.TEXTURE_3D,$,He,Y.width,Y.height,Y.depth),dt&&i.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,we,Pe,Y.data)):i.texImage3D(t.TEXTURE_3D,0,He,Y.width,Y.height,Y.depth,0,we,Pe,Y.data);else if(T.isFramebufferTexture){if(et)if(We)i.texStorage2D(t.TEXTURE_2D,$,He,Y.width,Y.height);else{let ve=Y.width,Te=Y.height;for(let Ve=0;Ve<$;Ve++)i.texImage2D(t.TEXTURE_2D,Ve,He,ve,Te,0,we,Pe,null),ve>>=1,Te>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){let ve=t.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),Y.parentNode!==ve){ve.appendChild(Y),d.add(T),ve.onpaint=Te=>{let Ve=Te.changedElements;for(let Xe of d)Ve.includes(Xe.image)&&(Xe.needsUpdate=!0)},ve.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,Y);else{let Te=t.RGBA,Ve=t.RGBA,Xe=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Te,Ve,Xe,Y)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(We&&et){let ve=_e(Ie[0]);i.texStorage2D(t.TEXTURE_2D,$,He,ve.width,ve.height)}for(let ve=0,Te=Ie.length;ve<Te;ve++)ge=Ie[ve],We?dt&&i.texSubImage2D(t.TEXTURE_2D,ve,0,0,we,Pe,ge):i.texImage2D(t.TEXTURE_2D,ve,He,we,Pe,ge);T.generateMipmaps=!1}else if(We){if(et){let ve=_e(Y);i.texStorage2D(t.TEXTURE_2D,$,He,ve.width,ve.height)}dt&&i.texSubImage2D(t.TEXTURE_2D,0,0,0,we,Pe,Y)}else i.texImage2D(t.TEXTURE_2D,0,He,we,Pe,Y);m(T)&&y(ie),Se.__version=fe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function be(C,T,j){if(T.image.length!==6)return;let ie=z(C,T),se=T.source;i.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+j);let fe=r.get(se);if(se.version!==fe.__version||ie===!0){i.activeTexture(t.TEXTURE0+j);let Se=_t.getPrimaries(_t.workingColorSpace),Y=T.colorSpace===ci?null:_t.getPrimaries(T.colorSpace),we=T.colorSpace===ci||Se===Y?t.NONE:t.BROWSER_DEFAULT_WEBGL;i.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Pe=T.isCompressedTexture||T.image[0].isCompressedTexture,He=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let Re=0;Re<6;Re++)!Pe&&!He?ge[Re]=g(T.image[Re],!0,a.maxCubemapSize):ge[Re]=He?T.image[Re].image:T.image[Re],ge[Re]=ue(T,ge[Re]);let Ie=ge[0],We=n.convert(T.format,T.colorSpace),et=n.convert(T.type),dt=_(T.internalFormat,We,et,T.normalized,T.colorSpace),$=T.isVideoTexture!==!0,ve=fe.__version===void 0||ie===!0,Te=se.dataReady,Ve=w(T,Ie);ce(t.TEXTURE_CUBE_MAP,T);let Xe;if(Pe){$&&ve&&i.texStorage2D(t.TEXTURE_CUBE_MAP,Ve,dt,Ie.width,Ie.height);for(let Re=0;Re<6;Re++){Xe=ge[Re].mipmaps;for(let Be=0;Be<Xe.length;Be++){let te=Xe[Be];T.format!==ri?We!==null?$?Te&&i.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be,0,0,te.width,te.height,We,te.data):i.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be,dt,te.width,te.height,0,te.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Te&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be,0,0,te.width,te.height,We,et,te.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be,dt,te.width,te.height,0,We,et,te.data)}}}else{if(Xe=T.mipmaps,$&&ve){Xe.length>0&&Ve++;let Re=_e(ge[0]);i.texStorage2D(t.TEXTURE_CUBE_MAP,Ve,dt,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(He){$?Te&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ge[Re].width,ge[Re].height,We,et,ge[Re].data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,dt,ge[Re].width,ge[Re].height,0,We,et,ge[Re].data);for(let Be=0;Be<Xe.length;Be++){let te=Xe[Be].image[Re].image;$?Te&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be+1,0,0,te.width,te.height,We,et,te.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be+1,dt,te.width,te.height,0,We,et,te.data)}}else{$?Te&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,We,et,ge[Re]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,dt,We,et,ge[Re]);for(let Be=0;Be<Xe.length;Be++){let te=Xe[Be];$?Te&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be+1,0,0,We,et,te.image[Re]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Be+1,dt,We,et,te.image[Re])}}}m(T)&&y(t.TEXTURE_CUBE_MAP),fe.__version=se.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function le(C,T,j,ie,se,fe){let Se=n.convert(j.format,j.colorSpace),Y=n.convert(j.type),we=_(j.internalFormat,Se,Y,j.normalized,j.colorSpace),Pe=r.get(T),He=r.get(j);if(He.__renderTarget=T,!Pe.__hasExternalTextures){let ge=Math.max(1,T.width>>fe),Ie=Math.max(1,T.height>>fe);se===t.TEXTURE_3D||se===t.TEXTURE_2D_ARRAY?i.texImage3D(se,fe,we,ge,Ie,T.depth,0,Se,Y,null):i.texImage2D(se,fe,we,ge,Ie,0,Se,Y,null)}i.bindFramebuffer(t.FRAMEBUFFER,C),P(T)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ie,se,He.__webglTexture,0,U(T)):(se===t.TEXTURE_2D||se>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ie,se,He.__webglTexture,fe),i.bindFramebuffer(t.FRAMEBUFFER,null)}function Ae(C,T,j){if(t.bindRenderbuffer(t.RENDERBUFFER,C),T.depthBuffer){let ie=T.depthTexture,se=ie&&ie.isDepthTexture?ie.type:null,fe=b(T.stencilBuffer,se),Se=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;P(T)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,U(T),fe,T.width,T.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,U(T),fe,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,fe,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Se,t.RENDERBUFFER,C)}else{let ie=T.textures;for(let se=0;se<ie.length;se++){let fe=ie[se],Se=n.convert(fe.format,fe.colorSpace),Y=n.convert(fe.type),we=_(fe.internalFormat,Se,Y,fe.normalized,fe.colorSpace);P(T)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,U(T),we,T.width,T.height):j?t.renderbufferStorageMultisample(t.RENDERBUFFER,U(T),we,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,we,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function oe(C,T,j){let ie=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(t.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=r.get(T.depthTexture);if(se.__renderTarget=T,(!se.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ie){if(se.__webglInit===void 0&&(se.__webglInit=!0,T.depthTexture.addEventListener("dispose",E)),se.__webglTexture===void 0){se.__webglTexture=t.createTexture(),i.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),ce(t.TEXTURE_CUBE_MAP,T.depthTexture);let Pe=n.convert(T.depthTexture.format),He=n.convert(T.depthTexture.type),ge;T.depthTexture.format===Br?ge=t.DEPTH_COMPONENT24:T.depthTexture.format===Sa&&(ge=t.DEPTH24_STENCIL8);for(let Ie=0;Ie<6;Ie++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ge,T.width,T.height,0,Pe,He,null)}}else X(T.depthTexture,0);let fe=se.__webglTexture,Se=U(T),Y=ie?t.TEXTURE_CUBE_MAP_POSITIVE_X+j:t.TEXTURE_2D,we=T.depthTexture.format===Sa?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Br)P(T)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,we,Y,fe,0,Se):t.framebufferTexture2D(t.FRAMEBUFFER,we,Y,fe,0);else if(T.depthTexture.format===Sa)P(T)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,we,Y,fe,0,Se):t.framebufferTexture2D(t.FRAMEBUFFER,we,Y,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(C){let T=r.get(C),j=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let ie=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ie){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ie.removeEventListener("dispose",se)};ie.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=ie}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let ie=0;ie<6;ie++)oe(T.__webglFramebuffer[ie],C,ie);else{let ie=C.texture.mipmaps;ie&&ie.length>0?oe(T.__webglFramebuffer[0],C,0):oe(T.__webglFramebuffer,C,0)}else if(j){T.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(i.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[ie]),T.__webglDepthbuffer[ie]===void 0)T.__webglDepthbuffer[ie]=t.createRenderbuffer(),Ae(T.__webglDepthbuffer[ie],C,!1);else{let se=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer[ie];t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,fe)}}else{let ie=C.texture.mipmaps;if(ie&&ie.length>0?i.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Ae(T.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,se,t.RENDERBUFFER,fe)}}i.bindFramebuffer(t.FRAMEBUFFER,null)}function me(C,T,j){let ie=r.get(C);T!==void 0&&le(ie.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),j!==void 0&&ae(C)}function Ce(C){let T=C.texture,j=r.get(C),ie=r.get(T);C.addEventListener("dispose",x);let se=C.textures,fe=C.isWebGLCubeRenderTarget===!0,Se=se.length>1;if(Se||(ie.__webglTexture===void 0&&(ie.__webglTexture=t.createTexture()),ie.__version=T.version,o.memory.textures++),fe){j.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[Y]=[];for(let we=0;we<T.mipmaps.length;we++)j.__webglFramebuffer[Y][we]=t.createFramebuffer()}else j.__webglFramebuffer[Y]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)j.__webglFramebuffer[Y]=t.createFramebuffer()}else j.__webglFramebuffer=t.createFramebuffer();if(Se)for(let Y=0,we=se.length;Y<we;Y++){let Pe=r.get(se[Y]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=t.createTexture(),o.memory.textures++)}if(C.samples>0&&P(C)===!1){j.__webglMultisampledFramebuffer=t.createFramebuffer(),j.__webglColorRenderbuffer=[],i.bindFramebuffer(t.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Y=0;Y<se.length;Y++){let we=se[Y];j.__webglColorRenderbuffer[Y]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,j.__webglColorRenderbuffer[Y]);let Pe=n.convert(we.format,we.colorSpace),He=n.convert(we.type),ge=_(we.internalFormat,Pe,He,we.normalized,we.colorSpace,C.isXRRenderTarget===!0),Ie=U(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ie,ge,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,j.__webglColorRenderbuffer[Y])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=t.createRenderbuffer(),Ae(j.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fe){i.bindTexture(t.TEXTURE_CUBE_MAP,ie.__webglTexture),ce(t.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)le(j.__webglFramebuffer[Y][we],C,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we);else le(j.__webglFramebuffer[Y],C,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);m(T)&&y(t.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Se){for(let Y=0,we=se.length;Y<we;Y++){let Pe=se[Y],He=r.get(Pe),ge=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ge=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(ge,He.__webglTexture),ce(ge,Pe),le(j.__webglFramebuffer,C,Pe,t.COLOR_ATTACHMENT0+Y,ge,0),m(Pe)&&y(ge)}i.unbindTexture()}else{let Y=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Y=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(Y,ie.__webglTexture),ce(Y,T),T.mipmaps&&T.mipmaps.length>0)for(let we=0;we<T.mipmaps.length;we++)le(j.__webglFramebuffer[we],C,T,t.COLOR_ATTACHMENT0,Y,we);else le(j.__webglFramebuffer,C,T,t.COLOR_ATTACHMENT0,Y,0);m(T)&&y(Y),i.unbindTexture()}C.depthBuffer&&ae(C)}function Le(C){let T=C.textures;for(let j=0,ie=T.length;j<ie;j++){let se=T[j];if(m(se)){let fe=M(C),Se=r.get(se).__webglTexture;i.bindTexture(fe,Se),y(fe),i.unbindTexture()}}}let De=[],Ue=[];function L(C){if(C.samples>0){if(P(C)===!1){let T=C.textures,j=C.width,ie=C.height,se=t.COLOR_BUFFER_BIT,fe=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=r.get(C),Y=T.length>1;if(Y)for(let Pe=0;Pe<T.length;Pe++)i.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,null),i.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,null,0);i.bindFramebuffer(t.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let we=C.texture.mipmaps;we&&we.length>0?i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=t.STENCIL_BUFFER_BIT)),Y){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Se.__webglColorRenderbuffer[Pe]);let He=r.get(T[Pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,He,0)}t.blitFramebuffer(0,0,j,ie,0,0,j,ie,se,t.NEAREST),l===!0&&(De.length=0,Ue.length=0,De.push(t.COLOR_ATTACHMENT0+Pe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(De.push(fe),Ue.push(fe),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ue)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,De))}if(i.bindFramebuffer(t.READ_FRAMEBUFFER,null),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Y)for(let Pe=0;Pe<T.length;Pe++){i.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,Se.__webglColorRenderbuffer[Pe]);let He=r.get(T[Pe]).__webglTexture;i.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,He,0)}i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function U(C){return Math.min(a.maxSamples,C.samples)}function P(C){let T=r.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Q(C){let T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function ue(C,T){let j=C.colorSpace,ie=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==pn&&j!==ci&&(_t.getTransfer(j)===Rt?(ie!==ri||se!==tr)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",j)),T}function _e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=B,this.getTextureUnits=N,this.setTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=k,this.setTexture3D=H,this.setTextureCube=V,this.rebindTextures=me,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=le,this.useMultisampledRTT=P,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function db(t,e){function i(r,a=ci){let n,o=_t.getTransfer(a);if(r===tr)return t.UNSIGNED_BYTE;if(r===Ih)return t.UNSIGNED_SHORT_4_4_4_4;if(r===Dh)return t.UNSIGNED_SHORT_5_5_5_1;if(r===Mp)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===Ds)return t.UNSIGNED_INT_10F_11F_11F_REV;if(r===_p)return t.BYTE;if(r===Sp)return t.SHORT;if(r===no)return t.UNSIGNED_SHORT;if(r===Lh)return t.INT;if(r===_r)return t.UNSIGNED_INT;if(r===ji)return t.FLOAT;if(r===Gt)return t.HALF_FLOAT;if(r===bp)return t.ALPHA;if(r===Fs)return t.RGB;if(r===ri)return t.RGBA;if(r===Br)return t.DEPTH_COMPONENT;if(r===Sa)return t.DEPTH_STENCIL;if(r===Sr)return t.RED;if(r===Fh)return t.RED_INTEGER;if(r===Bi)return t.RG;if(r===Oh)return t.RG_INTEGER;if(r===Nh)return t.RGBA_INTEGER;if(r===ms||r===gs||r===vs||r===xs)if(o===Rt)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===ms)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===gs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===vs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===xs)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===ms)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===gs)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===vs)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===xs)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Wc||r===Xc||r===jc||r===qc)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Wc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Xc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===jc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===qc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Yc||r===Zc||r===$c||r===Kc||r===Jc||r===bs||r===Qc)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Yc||r===Zc)return o===Rt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===$c)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Kc)return n.COMPRESSED_R11_EAC;if(r===Jc)return n.COMPRESSED_SIGNED_R11_EAC;if(r===bs)return n.COMPRESSED_RG11_EAC;if(r===Qc)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===eh||r===th||r===ih||r===rh||r===ah||r===nh||r===oh||r===sh||r===lh||r===ch||r===hh||r===uh||r===dh||r===ph)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(r===eh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===th)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ih)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===rh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ah)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===nh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===oh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===sh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===lh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ch)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===hh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===uh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===dh)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ph)return o===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fh||r===mh||r===gh)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(r===fh)return o===Rt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===mh)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===gh)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vh||r===xh||r===ws||r===yh)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(r===vh)return n.COMPRESSED_RED_RGTC1_EXT;if(r===xh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ws)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===yh)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===oo?t.UNSIGNED_INT_24_8:t[r]!==void 0?t[r]:null}return{convert:i}}var pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fb=`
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

}`,mb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new kp(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new tt({vertexShader:pb,fragmentShader:fb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new Yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gb=class extends Ea{constructor(t,e){super();let i=this,r=null,a=1,n=null,o="local-floor",s=1,l=null,c=null,h=null,d=null,u=null,p=null,f=typeof XRWebGLBinding<"u",v=new mb,g={},m=e.getContextAttributes(),y=null,M=null,_=[],b=[],w=new Ee,E=null,x=null,S=new ii;S.viewport=new xt;let A=new ii;A.viewport=new xt;let R=[S,A],D=new fx,B=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let Z=_[z];return Z===void 0&&(Z=new hc,_[z]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(z){let Z=_[z];return Z===void 0&&(Z=new hc,_[z]=Z),Z.getGripSpace()},this.getHand=function(z){let Z=_[z];return Z===void 0&&(Z=new hc,_[z]=Z),Z.getHandSpace()};function F(z){let Z=b.indexOf(z.inputSource);if(Z===-1)return;let K=_[Z];K!==void 0&&(K.update(z.inputSource,z.frame,l||n),K.dispatchEvent({type:z.type,data:z.inputSource}))}function G(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",W);for(let z=0;z<_.length;z++){let Z=b[z];Z!==null&&(b[z]=null,_[z].disconnect(Z))}B=null,N=null,v.reset();for(let z in g)delete g[z];if(t.setRenderTarget(y),u=null,d=null,h=null,r=null,M=null,ce.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),x!==null){let z=x.camera;z.fov=x.fov,z.zoom=x.zoom,z.updateProjectionMatrix(),x=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){a=z,i.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&f&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",G),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),f&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,K=null,de=null;m.depth&&(de=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=m.stencil?Sa:Br,K=m.stencil?oo:_r);let be={colorFormat:e.RGBA8,depthFormat:de,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(be),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ct(d.textureWidth,d.textureHeight,{format:ri,type:tr,depthTexture:new lo(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,e,Z),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Ct(u.framebufferWidth,u.framebufferHeight,{format:ri,type:tr,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(s),l=null,n=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(z){for(let Z=0;Z<z.removed.length;Z++){let K=z.removed[Z],de=b.indexOf(K);de>=0&&(b[de]=null,_[de].disconnect(K))}for(let Z=0;Z<z.added.length;Z++){let K=z.added[Z],de=b.indexOf(K);if(de===-1){for(let le=0;le<_.length;le++)if(le>=b.length){b.push(K),de=le;break}else if(b[le]===null){b[le]=K,de=le;break}if(de===-1)break}let be=_[de];be&&be.connect(K)}}let X=new O,k=new O;function H(z,Z,K){X.setFromMatrixPosition(Z.matrixWorld),k.setFromMatrixPosition(K.matrixWorld);let de=X.distanceTo(k),be=Z.projectionMatrix.elements,le=K.projectionMatrix.elements,Ae=be[14]/(be[10]-1),oe=be[14]/(be[10]+1),ae=(be[9]+1)/be[5],me=(be[9]-1)/be[5],Ce=(be[8]-1)/be[0],Le=(le[8]+1)/le[0],De=Ae*Ce,Ue=Ae*Le,L=de/(-Ce+Le),U=L*-Ce;if(Z.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(U),z.translateZ(L),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),be[10]===-1)z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let P=Ae+L,Q=oe+L,ue=De-U,_e=Ue+(de-U),C=ae*oe/Q*P,T=me*oe/Q*P;z.projectionMatrix.makePerspective(ue,_e,C,T,P,Q),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function V(z,Z){Z===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(Z.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let Z=z.near,K=z.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(K=v.depthFar)),D.near=A.near=S.near=Z,D.far=A.far=S.far=K,(B!==D.near||N!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,N=D.far),D.layers.mask=z.layers.mask|6,S.layers.mask=D.layers.mask&-5,A.layers.mask=D.layers.mask&-3;let de=z.parent,be=D.cameras;V(D,de);for(let le=0;le<be.length;le++)V(be[le],de);be.length===2?H(D,S,A):D.projectionMatrix.copy(S.projectionMatrix),x===null&&z.isPerspectiveCamera&&(x={camera:z,fov:z.fov,zoom:z.zoom}),q(z,D,de)};function q(z,Z,K){K===null?z.matrix.copy(Z.matrixWorld):(z.matrix.copy(K.matrixWorld),z.matrix.invert(),z.matrix.multiply(Z.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(Z.projectionMatrix),z.projectionMatrixInverse.copy(Z.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Mh*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&u===null))return s},this.setFoveation=function(z){s=z,d!==null&&(d.fixedFoveation=z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(z){return g[z]};let J=null;function he(z,Z){if(c=Z.getViewerPose(l||n),p=Z,c!==null){let K=c.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let de=!1;K.length!==D.cameras.length&&(D.cameras.length=0,de=!0);for(let le=0;le<K.length;le++){let Ae=K[le],oe=null;if(u!==null)oe=u.getViewport(Ae);else{let me=h.getViewSubImage(d,Ae);oe=me.viewport,le===0&&(t.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),t.setRenderTarget(M))}let ae=R[le];ae===void 0&&(ae=new ii,ae.layers.enable(le),ae.viewport=new xt,R[le]=ae),ae.matrix.fromArray(Ae.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Ae.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(oe.x,oe.y,oe.width,oe.height),le===0&&(D.matrix.copy(ae.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),de===!0&&D.cameras.push(ae)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){h=i.getBinding();let le=h.getDepthInformation(K[0]);le&&le.isValid&&le.texture&&v.init(le,r.renderState)}if(be&&be.includes("camera-access")&&f){t.state.unbindTexture(),h=i.getBinding();for(let le=0;le<K.length;le++){let Ae=K[le].camera;if(Ae){let oe=g[Ae];oe||(oe=new kp,g[Ae]=oe);let ae=h.getCameraImage(Ae);oe.sourceTexture=ae}}}}for(let K=0;K<_.length;K++){let de=b[K],be=_[K];de!==null&&be!==void 0&&be.update(de,Z,l||n)}J&&J(z,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),p=null}let ce=new Tf;ce.setAnimationLoop(he),this.setAnimationLoop=function(z){J=z},this.dispose=function(){}}},vb=new Ke,If=new mt;If.set(-1,0,0,0,1,0,0,0,1);function xb(t,e){function i(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function r(g,m){m.color.getRGB(g.fogColor.value,yf(t)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,y,M,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?n(g,m):m.isMeshLambertMaterial?(n(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(n(g,m),d(g,m)):m.isMeshPhongMaterial?(n(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(n(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,_)):m.isMeshMatcapMaterial?(n(g,m),f(g,m)):m.isMeshDepthMaterial?n(g,m):m.isMeshDistanceMaterial?(n(g,m),v(g,m)):m.isMeshNormalMaterial?n(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&s(g,m)):m.isPointsMaterial?l(g,m,y,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function n(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,i(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,i(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,i(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,i(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,i(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,i(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),M=y.envMap,_=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(vb.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(If),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,i(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,i(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,i(m.map,g.mapTransform))}function s(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,i(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,i(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,i(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,i(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,i(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,i(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,i(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,i(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,i(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,i(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,i(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,i(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,i(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,i(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,i(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,i(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,i(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function yb(t,e,i,r){let a={},n={},o=[],s=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let w=b.program;r.uniformBlockBinding(_,w)}function c(_,b){let w=a[_.id];w===void 0&&(g(_),w=h(_),a[_.id]=w,_.addEventListener("dispose",y));let E=b.program;r.updateUBOMapping(_,E);let x=e.render.frame;n[_.id]!==x&&(u(_),n[_.id]=x)}function h(_){let b=d();_.__bindingPointIndex=b;let w=t.createBuffer(),E=_.__size,x=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,E,x),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,w),w}function d(){for(let _=0;_<s;_++)if(o.indexOf(_)===-1)return o.push(_),_;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let b=a[_.id],w=_.uniforms,E=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let x=0,S=w.length;x<S;x++){let A=w[x];if(Array.isArray(A))for(let R=0,D=A.length;R<D;R++)p(A[R],x,R,E);else p(A,x,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(_,b,w,E){if(v(_,b,w,E)===!0){let x=_.__offset,S=_.value;if(Array.isArray(S)){let A=0;for(let R=0;R<S.length;R++){let D=S[R],B=m(D);f(D,_.__data,A),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(A+=B.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(S,_.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,x,_.__data)}}function f(_,b,w){typeof _=="number"||typeof _=="boolean"?b[0]=_:_.isMatrix3?(b[0]=_.elements[0],b[1]=_.elements[1],b[2]=_.elements[2],b[3]=0,b[4]=_.elements[3],b[5]=_.elements[4],b[6]=_.elements[5],b[7]=0,b[8]=_.elements[6],b[9]=_.elements[7],b[10]=_.elements[8],b[11]=0):ArrayBuffer.isView(_)?b.set(new _.constructor(_.buffer,_.byteOffset,b.length)):_.toArray(b,w)}function v(_,b,w,E){let x=_.value,S=b+"_"+w;if(E[S]===void 0)return typeof x=="number"||typeof x=="boolean"?E[S]=x:ArrayBuffer.isView(x)?E[S]=x.slice():E[S]=x.clone(),!0;{let A=E[S];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return E[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(_){let b=_.uniforms,w=0,E=16;for(let S=0,A=b.length;S<A;S++){let R=Array.isArray(b[S])?b[S]:[b[S]];for(let D=0,B=R.length;D<B;D++){let N=R[D],F=Array.isArray(N.value)?N.value:[N.value];for(let G=0,W=F.length;G<W;G++){let X=F[G],k=m(X),H=w%E,V=H%k.boundary,q=H+V;w+=V,q!==0&&E-q<k.storage&&(w+=E-q),N.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=w,w+=k.storage}}}let x=w%E;return x>0&&(w+=E-x),_.__size=w,_.__cache={},this}function m(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):at("WebGLRenderer: Unsupported uniform value type.",_),b}function y(_){let b=_.target;b.removeEventListener("dispose",y);let w=o.indexOf(b.__bindingPointIndex);o.splice(w,1),t.deleteBuffer(a[b.id]),delete a[b.id],delete n[b.id]}function M(){for(let _ in a)t.deleteBuffer(a[_]);o=[],a={},n={}}return{bind:l,update:c,dispose:M}}var _b=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vr=null;function Sb(){return vr===null&&(vr=new Kt(_b,16,16,Bi,Gt),vr.name="DFG_LUT",vr.minFilter=At,vr.magFilter=At,vr.wrapS=Ui,vr.wrapT=Ui,vr.generateMipmaps=!1,vr.needsUpdate=!0),vr}var Df=class{constructor(t={}){let{canvas:e=bv(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=tr}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let f=u,v=new Set([Nh,Oh,Fh]),g=new Set([tr,_r,no,oo,Ih,Dh]),m=new Uint32Array(4),y=new Int32Array(4),M=new O,_=null,b=null,w=[],E=[],x=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,A=!1,R=null,D=null,B=null,N=null;this._outputColorSpace=Zt;let F=0,G=0,W=null,X=-1,k=null,H=new xt,V=new xt,q=null,J=new it(0),he=0,ce=e.width,z=e.height,Z=1,K=null,de=null,be=new xt(0,0,ce,z),le=new xt(0,0,ce,z),Ae=!1,oe=new qi,ae=!1,me=!1,Ce=new Ke,Le=new O,De=new xt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function U(){return W===null?Z:1}let P=i;function Q(I,ee){return e.getContext(I,ee)}let ue,_e,C,T,j,ie,se,fe,Se,Y,we,Pe,He,ge,Ie,We,et,dt,$,ve,Te,Ve,Xe;try{let I={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r186"),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",xe,!1),e.addEventListener("webglcontextcreationerror",ye,!1),P===null){let ee="webgl2";if(P=Q(ee,I),P===null)throw Q(ee)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(I){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",ye,!1),nt("WebGLRenderer: "+I.message),I}function Re(){ue=new SS(P),ue.init(),Te=new db(P,ue),_e=new uS(P,ue,t,Te),C=new hb(P,ue),_e.reversedDepthBuffer&&d&&C.buffers.depth.setReversed(!0),D=P.createFramebuffer(),B=P.createFramebuffer(),N=P.createFramebuffer(),T=new wS(P),j=new $M,ie=new ub(P,ue,C,j,_e,Te,T),se=new _S(S),fe=new Tx(P),Ve=new cS(P,fe),Se=new MS(P,fe,T,Ve),Y=new TS(P,Se,fe,Ve,T),dt=new ES(P,_e,ie),Ie=new dS(j),we=new ZM(S,se,ue,_e,Ve,Ie),Pe=new xb(S,j),He=new JM,ge=new ab(ue),et=new lS(S,se,C,Y,p,s),We=new cb(S,Y,_e),Xe=new yb(P,T,_e,C),$=new hS(P,ue,T),ve=new bS(P,ue,T),T.programs=we.programs,S.capabilities=_e,S.extensions=ue,S.properties=j,S.renderLists=He,S.shadowMap=We,S.state=C,S.info=T}f!==tr&&(x=new AS(f,e.width,e.height,o,r,a));let Be=new gb(S,P);this.xr=Be,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=ue.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ue.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(I){I!==void 0&&(Z=I,this.setSize(ce,z,!1))},this.getSize=function(I){return I.set(ce,z)},this.setSize=function(I,ee,pe=!0){if(Be.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=I,z=ee,e.width=Math.floor(I*Z),e.height=Math.floor(ee*Z),pe===!0&&(e.style.width=I+"px",e.style.height=ee+"px"),x!==null&&x.setSize(e.width,e.height),this.setViewport(0,0,I,ee)},this.getDrawingBufferSize=function(I){return I.set(ce*Z,z*Z).floor()},this.setDrawingBufferSize=function(I,ee,pe){ce=I,z=ee,Z=pe,e.width=Math.floor(I*pe),e.height=Math.floor(ee*pe),this.setViewport(0,0,I,ee)},this.setEffects=function(I){if(f===tr){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let ee=0;ee<I.length;ee++)if(I[ee].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}x.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(H)},this.getViewport=function(I){return I.copy(be)},this.setViewport=function(I,ee,pe,ne){I.isVector4?be.set(I.x,I.y,I.z,I.w):be.set(I,ee,pe,ne),C.viewport(H.copy(be).multiplyScalar(Z).round())},this.getScissor=function(I){return I.copy(le)},this.setScissor=function(I,ee,pe,ne){I.isVector4?le.set(I.x,I.y,I.z,I.w):le.set(I,ee,pe,ne),C.scissor(V.copy(le).multiplyScalar(Z).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(I){C.setScissorTest(Ae=I)},this.setOpaqueSort=function(I){K=I},this.setTransparentSort=function(I){de=I},this.getClearColor=function(I){return I.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(I=!0,ee=!0,pe=!0){let ne=0;if(I){let re=!1;if(W!==null){let Fe=W.texture.format;re=v.has(Fe)}if(re){let Fe=W.texture.type,Ge=g.has(Fe),qe=et.getClearColor(),Ye=et.getClearAlpha(),rt=qe.r,yt=qe.g,Mt=qe.b;Ge?(m[0]=rt,m[1]=yt,m[2]=Mt,m[3]=Ye,P.clearBufferuiv(P.COLOR,0,m)):(y[0]=rt,y[1]=yt,y[2]=Mt,y[3]=Ye,P.clearBufferiv(P.COLOR,0,y))}else ne|=P.COLOR_BUFFER_BIT}ee&&(ne|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(ne|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&P.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",ye,!1),et.dispose(),He.dispose(),ge.dispose(),j.dispose(),se.dispose(),Y.dispose(),Ve.dispose(),Xe.dispose(),we.dispose(),Be.dispose(),Be.removeEventListener("sessionstart",Ai),Be.removeEventListener("sessionend",yi),Ci.stop()};function te(I){I.preventDefault(),sd("WebGLRenderer: Context Lost."),A=!0}function xe(){sd("WebGLRenderer: Context Restored."),A=!1;let I=T.autoReset,ee=We.enabled,pe=We.autoUpdate,ne=We.needsUpdate,re=We.type;Re(),T.autoReset=I,We.enabled=ee,We.autoUpdate=pe,We.needsUpdate=ne,We.type=re}function ye(I){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function je(I){let ee=I.target;ee.removeEventListener("dispose",je),ke(ee)}function ke(I){gt(I),j.remove(I)}function gt(I){let ee=j.get(I).programs;ee!==void 0&&(ee.forEach(function(pe){we.releaseProgram(pe)}),I.isShaderMaterial&&we.releaseShaderCache(I))}this.renderBufferDirect=function(I,ee,pe,ne,re,Fe){ee===null&&(ee=Ue);let Ge=re.isMesh&&re.matrixWorld.determinantAffine()<0,qe=Ql(I,ee,pe,ne,re);C.setMaterial(ne,Ge);let Ye=pe.index,rt=1;if(ne.wireframe===!0){if(Ye=Se.getWireframeAttribute(pe),Ye===void 0)return;rt=2}let yt=pe.drawRange,Mt=pe.attributes.position,Je=yt.start*rt,Pt=(yt.start+yt.count)*rt;Fe!==null&&(Je=Math.max(Je,Fe.start*rt),Pt=Math.min(Pt,(Fe.start+Fe.count)*rt)),Ye!==null?(Je=Math.max(Je,0),Pt=Math.min(Pt,Ye.count)):Mt!=null&&(Je=Math.max(Je,0),Pt=Math.min(Pt,Mt.count));let Jt=Pt-Je;if(Jt<0||Jt===1/0)return;Ve.setup(re,ne,qe,pe,Ye);let Ft,Ot=$;if(Ye!==null&&(Ft=fe.get(Ye),Ot=ve,Ot.setIndex(Ft)),re.isMesh)ne.wireframe===!0?(C.setLineWidth(ne.wireframeLinewidth*U()),Ot.setMode(P.LINES)):Ot.setMode(P.TRIANGLES);else if(re.isLine){let Wt=ne.linewidth;Wt===void 0&&(Wt=1),C.setLineWidth(Wt*U()),re.isLineSegments?Ot.setMode(P.LINES):re.isLineLoop?Ot.setMode(P.LINE_LOOP):Ot.setMode(P.LINE_STRIP)}else re.isPoints?Ot.setMode(P.POINTS):re.isSprite&&Ot.setMode(P.TRIANGLES);if(re.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Ot.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Wt=re._multiDrawStarts,$e=re._multiDrawCounts,Pi=re._multiDrawCount,ma=Ye?fe.get(Ye).bytesPerElement:1,Qi=j.get(ne).currentProgram.getUniforms();for(let mr=0;mr<Pi;mr++)Qi.setValue(P,"_gl_DrawID",mr),Ot.render(Wt[mr]/ma,$e[mr])}else if(re.isInstancedMesh)Ot.renderInstances(Je,Jt,re.count);else if(pe.isInstancedBufferGeometry){let Wt=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,$e=Math.min(pe.instanceCount,Wt);Ot.renderInstances(Je,Jt,$e)}else Ot.render(Je,Jt)};function ut(I,ee,pe,ne){R!==null&&I.isNodeMaterial&&R.setObject(ne,I),ae===!0&&Ie.setState(I,pe,!1),I.transparent===!0&&I.side===pt&&I.forceSinglePass===!1?(I.side=Mi,I.needsUpdate=!0,fa(I,ee,ne),I.side=zr,I.needsUpdate=!0,fa(I,ee,ne),I.side=pt):fa(I,ee,ne)}this.compile=function(I,ee,pe=null){pe===null&&(pe=I),R!==null&&R.renderStart(I,ee,pe),b=ge.get(pe),b.init(ee),E.push(b),pe.traverseVisible(function(re){re.isLight&&re.layers.test(ee.layers)&&(b.pushLight(re),re.castShadow&&b.pushShadow(re))}),I!==pe&&I.traverseVisible(function(re){re.isLight&&re.layers.test(ee.layers)&&(b.pushLight(re),re.castShadow&&b.pushShadow(re))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),me=this.localClippingEnabled,ae=Ie.init(this.clippingPlanes,me),ae===!0&&Ie.setGlobalState(this.clippingPlanes,ee),R!==null&&We.render(b.state.shadowsArray,pe,ee);let ne=new Set;return I.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Fe=re.material;if(Fe)if(Array.isArray(Fe))for(let Ge=0;Ge<Fe.length;Ge++){let qe=Fe[Ge];ut(qe,pe,ee,re),ne.add(qe)}else ut(Fe,pe,ee,re),ne.add(Fe)}),b=E.pop(),R!==null&&R.renderEnd(),ne},this.compileAsync=function(I,ee,pe=null){let ne=this.compile(I,ee,pe);return new Promise(re=>{function Fe(){if(ne.forEach(function(Ge){let qe=j.get(Ge).currentProgram;(qe===void 0||qe.isReady())&&ne.delete(Ge)}),ne.size===0){re(I);return}setTimeout(Fe,10)}ue.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Bt=null;function si(I){Bt&&Bt(I)}function Ai(){Ci.stop()}function yi(){Ci.start()}let Ci=new Tf;Ci.setAnimationLoop(si),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(I){Bt=I,Be.setAnimationLoop(I),I===null?Ci.stop():Ci.start()},Be.addEventListener("sessionstart",Ai),Be.addEventListener("sessionend",yi),this.render=function(I,ee){if(ee!==void 0&&ee.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(I,ee);let pe=Be.enabled===!0&&Be.isPresenting===!0,ne=x!==null&&(W===null||pe)&&x.begin(S,W);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),Be.enabled===!0&&Be.isPresenting===!0&&(x===null||x.isCompositing()===!1)&&(Be.cameraAutoUpdate===!0&&Be.updateCamera(ee),ee=Be.getCamera()),I.isScene===!0&&I.onBeforeRender(S,I,ee,W),b=ge.get(I,E.length),b.init(ee),b.state.textureUnits=ie.getTextureUnits(),E.push(b),Ce.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),oe.setFromProjectionMatrix(Ce,lr,ee.reversedDepth),me=this.localClippingEnabled,ae=Ie.init(this.clippingPlanes,me),_=He.get(I,w.length),_.init(),w.push(_),Be.enabled===!0&&Be.isPresenting===!0){let Fe=S.xr.getDepthSensingMesh();Fe!==null&&ui(Fe,ee,-1/0,S.sortObjects)}ui(I,ee,0,S.sortObjects),_.finish(),R!==null&&R.updateLights(b.state.lightsArray),S.sortObjects===!0&&_.sort(K,de),L=Be.enabled===!1||Be.isPresenting===!1||Be.hasDepthSensing()===!1,L&&et.addToRenderList(_,I),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ae===!0&&Ie.beginShadows();let re=b.state.shadowsArray;if(We.render(re,I,ee),ae===!0&&Ie.endShadows(),(ne&&x.hasRenderPass())===!1){let Fe=_.opaque,Ge=_.transmissive;if(b.setupLights(),ee.isArrayCamera){let qe=ee.cameras;if(Ge.length>0)for(let Ye=0,rt=qe.length;Ye<rt;Ye++){let yt=qe[Ye];Wr(Fe,Ge,I,yt)}L&&et.render(I);for(let Ye=0,rt=qe.length;Ye<rt;Ye++){let yt=qe[Ye];fr(_,I,yt,yt.viewport)}}else Ge.length>0&&Wr(Fe,Ge,I,ee),L&&et.render(I),fr(_,I,ee)}W!==null&&G===0&&(ie.updateMultisampleRenderTarget(W),ie.updateRenderTargetMipmap(W)),ne&&x.end(S),I.isScene===!0&&I.onAfterRender(S,I,ee),Ve.resetDefaultState(),X=-1,k=null,E.pop(),E.length>0?(b=E[E.length-1],ie.setTextureUnits(b.state.textureUnits),ae===!0&&Ie.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?_=w[w.length-1]:_=null,R!==null&&R.renderEnd()};function ui(I,ee,pe,ne){if(I.visible===!1)return;if(I.layers.test(ee.layers)){if(I.isGroup)pe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ee);else if(I.isLightProbeGrid)b.pushLightProbeGrid(I);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||I.intersectsFrustum(oe)){ne&&De.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ce);let Fe=Y.update(I),Ge=I.material;Ge.visible&&_.push(I,Fe,Ge,pe,De.z,null,ee)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||I.intersectsFrustum(oe))){let Fe=Y.update(I),Ge=I.material;if(ne&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),De.copy(I.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),De.copy(Fe.boundingSphere.center)),De.applyMatrix4(I.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ge)){let qe=Fe.groups;for(let Ye=0,rt=qe.length;Ye<rt;Ye++){let yt=qe[Ye],Mt=Ge[yt.materialIndex];Mt&&Mt.visible&&_.push(I,Fe,Mt,pe,De.z,yt,ee)}}else Ge.visible&&_.push(I,Fe,Ge,pe,De.z,null,ee)}}let re=I.children;for(let Fe=0,Ge=re.length;Fe<Ge;Fe++)ui(re[Fe],ee,pe,ne)}function fr(I,ee,pe,ne){let{opaque:re,transmissive:Fe,transparent:Ge}=I;b.setupLightsView(pe),ae===!0&&Ie.setGlobalState(S.clippingPlanes,pe),ne&&C.viewport(H.copy(ne)),re.length>0&&Oi(re,ee,pe),Fe.length>0&&Oi(Fe,ee,pe),Ge.length>0&&Oi(Ge,ee,pe),C.buffers.depth.setTest(!0),C.buffers.depth.setMask(!0),C.buffers.color.setMask(!0),C.setPolygonOffset(!1)}function Wr(I,ee,pe,ne){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ne.id]===void 0){let Mt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ne.id]=new Ct(1,1,{generateMipmaps:!0,type:Mt?Gt:tr,minFilter:$t,samples:Math.max(4,_e.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let re=b.state.transmissionRenderTarget[ne.id],Fe=ne.viewport||H;re.setSize(Fe.z*S.transmissionResolutionScale,Fe.w*S.transmissionResolutionScale);let Ge=S.getRenderTarget(),qe=S.getActiveCubeFace(),Ye=S.getActiveMipmapLevel();S.setRenderTarget(re),S.getClearColor(J),he=S.getClearAlpha(),he<1&&S.setClearColor(16777215,.5),S.clear(),L&&et.render(pe);let rt=S.toneMapping;S.toneMapping=yr;let yt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),b.setupLightsView(ne),ae===!0&&Ie.setGlobalState(S.clippingPlanes,ne),Oi(I,pe,ne),ie.updateMultisampleRenderTarget(re),ie.updateRenderTargetMipmap(re),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Je=0,Pt=ee.length;Je<Pt;Je++){let Jt=ee[Je],{object:Ft,geometry:Ot,material:Wt,group:$e}=Jt;if(Wt.side===pt&&Ft.layers.test(ne.layers)){let Pi=Wt.side;Wt.side=Mi,Wt.needsUpdate=!0,zn(Ft,pe,ne,Ot,Wt,$e),Wt.side=Pi,Wt.needsUpdate=!0,Mt=!0}}Mt===!0&&(ie.updateMultisampleRenderTarget(re),ie.updateRenderTargetMipmap(re))}S.setRenderTarget(Ge,qe,Ye),S.setClearColor(J,he),yt!==void 0&&(ne.viewport=yt),S.toneMapping=rt}function Oi(I,ee,pe){let ne=ee.isScene===!0?ee.overrideMaterial:null;for(let re=0,Fe=I.length;re<Fe;re++){let Ge=I[re],{object:qe,geometry:Ye,group:rt}=Ge,yt=Ge.material;yt.allowOverride===!0&&ne!==null&&(yt=ne),qe.layers.test(pe.layers)&&zn(qe,ee,pe,Ye,yt,rt)}}function zn(I,ee,pe,ne,re,Fe){R!==null&&re.isNodeMaterial&&R.setObject(I,re),I.onBeforeRender(S,ee,pe,ne,re,Fe),I.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),re.onBeforeRender(S,ee,pe,ne,I,Fe),re.transparent===!0&&re.side===pt&&re.forceSinglePass===!1?(re.side=Mi,re.needsUpdate=!0,S.renderBufferDirect(pe,ee,ne,re,I,Fe),re.side=zr,re.needsUpdate=!0,S.renderBufferDirect(pe,ee,ne,re,I,Fe),re.side=pt):S.renderBufferDirect(pe,ee,ne,re,I,Fe),I.onAfterRender(S,ee,pe,ne,re,Fe)}function fa(I,ee,pe){ee.isScene!==!0&&(ee=Ue);let ne=j.get(I),re=b.state.lights,Fe=b.state.shadowsArray,Ge=re.state.version,qe=we.getParameters(I,re.state,Fe,ee,pe,b.state.lightProbeGridArray),Ye=we.getProgramCacheKey(qe),rt=ne.programs;ne.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?ee.environment:null,ne.fog=ee.fog;let yt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ne.envMap=se.get(I.envMap||ne.environment,yt),ne.envMapRotation=ne.environment!==null&&I.envMap===null?ee.environmentRotation:I.envMapRotation,rt===void 0&&(I.addEventListener("dispose",je),rt=new Map,ne.programs=rt);let Mt=rt.get(Ye);if(Mt!==void 0){if(ne.currentProgram===Mt&&ne.lightsStateVersion===Ge)return Bn(I,qe),Mt}else qe.uniforms=we.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,pe,qe),I.onBeforeCompile(qe,S),Mt=we.acquireProgram(qe,Ye),rt.set(Ye,Mt),ne.uniforms=qe.uniforms;let Je=ne.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Je.clippingPlanes=Ie.uniform),Bn(I,qe),ne.needsLights=G0(I),ne.lightsStateVersion=Ge,ne.needsLights&&(Je.ambientLightColor.value=re.state.ambient,Je.lightProbe.value=re.state.probe,Je.sunLights.value=re.state.sun,Je.sunLightShadows.value=re.state.sunShadow,Je.directionalLights.value=re.state.directional,Je.directionalLightShadows.value=re.state.directionalShadow,Je.spotLights.value=re.state.spot,Je.spotLightShadows.value=re.state.spotShadow,Je.rectAreaLights.value=re.state.rectArea,Je.ltc_1.value=re.state.rectAreaLTC1,Je.ltc_2.value=re.state.rectAreaLTC2,Je.pointLights.value=re.state.point,Je.pointLightShadows.value=re.state.pointShadow,Je.hemisphereLights.value=re.state.hemi,Je.sunShadowMatrix.value=re.state.sunShadowMatrix,Je.sunShadowCascade.value=re.state.sunShadowCascade,Je.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Je.spotLightMatrix.value=re.state.spotLightMatrix,Je.spotLightMap.value=re.state.spotLightMap,Je.pointShadowMatrix.value=re.state.pointShadowMatrix),ne.lightProbeGrid=b.state.lightProbeGridArray.length>0,ne.currentProgram=Mt,ne.uniformsList=null,Mt}function Ha(I){if(I.uniformsList===null){let ee=I.currentProgram.getUniforms();I.uniformsList=Ms.seqWithValue(ee.seq,I.uniforms)}return I.uniformsList}function Bn(I,ee){let pe=j.get(I);pe.outputColorSpace=ee.outputColorSpace,pe.batching=ee.batching,pe.batchingColor=ee.batchingColor,pe.instancing=ee.instancing,pe.instancingColor=ee.instancingColor,pe.instancingMorph=ee.instancingMorph,pe.skinning=ee.skinning,pe.morphTargets=ee.morphTargets,pe.morphNormals=ee.morphNormals,pe.morphColors=ee.morphColors,pe.morphTargetsCount=ee.morphTargetsCount,pe.numClippingPlanes=ee.numClippingPlanes,pe.numIntersection=ee.numClipIntersection,pe.vertexAlphas=ee.vertexAlphas,pe.vertexTangents=ee.vertexTangents,pe.toneMapping=ee.toneMapping}function Jl(I,ee){if(I.length===0)return null;if(I.length===1)return I[0].texture!==null?I[0]:null;M.setFromMatrixPosition(ee.matrixWorld);for(let pe=0,ne=I.length;pe<ne;pe++){let re=I[pe];if(re.texture!==null&&re.boundingBox.containsPoint(M))return re}return null}function Ql(I,ee,pe,ne,re){ee.isScene!==!0&&(ee=Ue),ie.resetTextureUnits();let Fe=ee.fog,Ge=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?ee.environment:null,qe=W===null?S.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:_t.workingColorSpace,Ye=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,rt=se.get(ne.envMap||Ge,Ye),yt=ne.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,Mt=!!pe.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Je=!!pe.morphAttributes.position,Pt=!!pe.morphAttributes.normal,Jt=!!pe.morphAttributes.color,Ft=yr;ne.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ft=S.toneMapping);let Ot=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Wt=Ot!==void 0?Ot.length:0,$e=j.get(ne),Pi=b.state.lights;if(ae===!0&&(me===!0||I!==k)){let It=I===k&&ne.id===X;Ie.setState(ne,I,It)}let ma=!1;ne.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Pi.state.version||$e.outputColorSpace!==qe||re.isBatchedMesh&&$e.batching===!1||!re.isBatchedMesh&&$e.batching===!0||re.isBatchedMesh&&$e.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&$e.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&$e.instancing===!1||!re.isInstancedMesh&&$e.instancing===!0||re.isSkinnedMesh&&$e.skinning===!1||!re.isSkinnedMesh&&$e.skinning===!0||re.isInstancedMesh&&$e.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&$e.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&$e.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&$e.instancingMorph===!1&&re.morphTexture!==null||$e.envMap!==rt||ne.fog===!0&&$e.fog!==Fe||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Ie.numPlanes||$e.numIntersection!==Ie.numIntersection)||$e.vertexAlphas!==yt||$e.vertexTangents!==Mt||$e.morphTargets!==Je||$e.morphNormals!==Pt||$e.morphColors!==Jt||$e.toneMapping!==Ft||$e.morphTargetsCount!==Wt||!!$e.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(ma=!0):(ma=!0,$e.__version=ne.version);let Qi=$e.currentProgram;ma===!0&&(Qi=fa(ne,ee,re),R&&ne.isNodeMaterial&&R.onUpdateProgram(ne,Qi,$e));let mr=!1,jr=!1,ka=!1,Lt=Qi.getUniforms(),Yt=$e.uniforms;if(C.useProgram(Qi.program)&&(mr=!0,jr=!0,ka=!0),ne.id!==X&&(X=ne.id,jr=!0),$e.needsLights){let It=Jl(b.state.lightProbeGridArray,re);$e.lightProbeGrid!==It&&($e.lightProbeGrid=It,jr=!0)}if(mr||k!==I){C.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Lt.setValue(P,"projectionMatrix",I.projectionMatrix),Lt.setValue(P,"viewMatrix",I.matrixWorldInverse);let It=Lt.map.cameraPosition;It!==void 0&&It.setValue(P,Le.setFromMatrixPosition(I.matrixWorld)),_e.logarithmicDepthBuffer&&Lt.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Lt.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),k!==I&&(k=I,jr=!0,ka=!0)}if($e.needsLights&&(Pi.state.sunShadowMap.length>0&&Lt.setValue(P,"sunShadowMap",Pi.state.sunShadowMap,ie),Pi.state.directionalShadowMap.length>0&&Lt.setValue(P,"directionalShadowMap",Pi.state.directionalShadowMap,ie),Pi.state.spotShadowMap.length>0&&Lt.setValue(P,"spotShadowMap",Pi.state.spotShadowMap,ie),Pi.state.pointShadowMap.length>0&&Lt.setValue(P,"pointShadowMap",Pi.state.pointShadowMap,ie)),re.isSkinnedMesh){Lt.setOptional(P,re,"bindMatrix"),Lt.setOptional(P,re,"bindMatrixInverse");let It=re.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),Lt.setValue(P,"boneTexture",It.boneTexture,ie))}re.isBatchedMesh&&(Lt.setOptional(P,re,"batchingTexture"),Lt.setValue(P,"batchingTexture",re._matricesTexture,ie),Lt.setOptional(P,re,"batchingIdTexture"),Lt.setValue(P,"batchingIdTexture",re._indirectTexture,ie),Lt.setOptional(P,re,"batchingColorTexture"),re._colorsTexture!==null&&Lt.setValue(P,"batchingColorTexture",re._colorsTexture,ie));let qr=pe.morphAttributes;if((qr.position!==void 0||qr.normal!==void 0||qr.color!==void 0)&&dt.update(re,pe,Qi),(jr||$e.receiveShadow!==re.receiveShadow)&&($e.receiveShadow=re.receiveShadow,Lt.setValue(P,"receiveShadow",re.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&ee.environment!==null&&(Yt.envMapIntensity.value=ee.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Sb()),jr){if(Lt.setValue(P,"toneMappingExposure",S.toneMappingExposure),$e.needsLights&&Xr(Yt,ka),Fe&&ne.fog===!0&&Pe.refreshFogUniforms(Yt,Fe),Pe.refreshMaterialUniforms(Yt,ne,Z,z,b.state.transmissionRenderTarget[I.id]),$e.needsLights&&$e.lightProbeGrid){let It=$e.lightProbeGrid;Yt.probesSH.value=It.texture,Yt.probesMin.value.copy(It.boundingBox.min),Yt.probesMax.value.copy(It.boundingBox.max),Yt.probesResolution.value.copy(It.resolution)}Ms.upload(P,Ha($e),Yt,ie)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Ms.upload(P,Ha($e),Yt,ie),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Lt.setValue(P,"center",re.center),Lt.setValue(P,"modelViewMatrix",re.modelViewMatrix),Lt.setValue(P,"normalMatrix",re.normalMatrix),Lt.setValue(P,"modelMatrix",re.matrixWorld),ne.uniformsGroups!==void 0){let It=ne.uniformsGroups;for(let Hn=0,Ga=It.length;Hn<Ga;Hn++){let $u=It[Hn];Xe.update($u,Qi),Xe.bind($u,Qi)}}return Qi}function Xr(I,ee){I.ambientLightColor.needsUpdate=ee,I.lightProbe.needsUpdate=ee,I.sunLights.needsUpdate=ee,I.sunLightShadows.needsUpdate=ee,I.directionalLights.needsUpdate=ee,I.directionalLightShadows.needsUpdate=ee,I.pointLights.needsUpdate=ee,I.pointLightShadows.needsUpdate=ee,I.spotLights.needsUpdate=ee,I.spotLightShadows.needsUpdate=ee,I.rectAreaLights.needsUpdate=ee,I.hemisphereLights.needsUpdate=ee}function G0(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(I,ee,pe){let ne=j.get(I);ne.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),j.get(I.texture).__webglTexture=ee,j.get(I.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:pe,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,ee){let pe=j.get(I);pe.__webglFramebuffer=ee,pe.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(I,ee=0,pe=0){W=I,F=ee,G=pe;let ne=null,re=!1,Fe=!1;if(I){let Ge=j.get(I);if(Ge.__useDefaultFramebuffer!==void 0){C.bindFramebuffer(P.FRAMEBUFFER,Ge.__webglFramebuffer),H.copy(I.viewport),V.copy(I.scissor),q=I.scissorTest,C.viewport(H),C.scissor(V),C.setScissorTest(q),X=-1;return}else if(Ge.__webglFramebuffer===void 0)ie.setupRenderTarget(I);else if(Ge.__hasExternalTextures)ie.rebindTextures(I,j.get(I.texture).__webglTexture,j.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let rt=I.depthTexture;if(Ge.__boundDepthTexture!==rt){if(rt!==null&&j.has(rt)&&(I.width!==rt.image.width||I.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(I)}}let qe=I.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Fe=!0);let Ye=j.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ye[ee])?ne=Ye[ee][pe]:ne=Ye[ee],re=!0):I.samples>0&&ie.useMultisampledRTT(I)===!1?ne=j.get(I).__webglMultisampledFramebuffer:Array.isArray(Ye)?ne=Ye[pe]:ne=Ye,H.copy(I.viewport),V.copy(I.scissor),q=I.scissorTest}else H.copy(be).multiplyScalar(Z).floor(),V.copy(le).multiplyScalar(Z).floor(),q=Ae;if(pe!==0&&(ne=D),C.bindFramebuffer(P.FRAMEBUFFER,ne)&&C.drawBuffers(I,ne),C.viewport(H),C.scissor(V),C.setScissorTest(q),re){let Ge=j.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ge.__webglTexture,pe)}else if(Fe){let Ge=ee;for(let qe=0;qe<I.textures.length;qe++){let Ye=j.get(I.textures[qe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+qe,Ye.__webglTexture,pe,Ge)}}else if(I!==null&&pe!==0){let Ge=j.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ge.__webglTexture,pe)}X=-1};function Zu(I){let ee=j.get(I);return(ee.__readFormat!==I.format||ee.__readType!==I.type)&&(ee.__readFormat=I.format,ee.__readType=I.type,ee.__formatReadable=_e.textureFormatReadable(I.format),ee.__typeReadable=_e.textureTypeReadable(I.type)),ee}this.readRenderTargetPixels=function(I,ee,pe,ne,re,Fe,Ge,qe=0){if(!(I&&I.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=j.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ye=Ye[Ge]),Ye){C.bindFramebuffer(P.FRAMEBUFFER,Ye);try{let rt=I.textures[qe],yt=rt.format,Mt=rt.type;I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+qe);let Je=Zu(rt);if(Je.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=I.width-ne&&pe>=0&&pe<=I.height-re&&P.readPixels(ee,pe,ne,re,Te.convert(yt),Te.convert(Mt),Fe)}finally{let rt=W!==null?j.get(W).__webglFramebuffer:null;C.bindFramebuffer(P.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(I,ee,pe,ne,re,Fe,Ge,qe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=j.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ye=Ye[Ge]),Ye)if(ee>=0&&ee<=I.width-ne&&pe>=0&&pe<=I.height-re){C.bindFramebuffer(P.FRAMEBUFFER,Ye);let rt=I.textures[qe],yt=rt.format,Mt=rt.type;I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+qe);let Je=Zu(rt);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Pt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Pt),P.bufferData(P.PIXEL_PACK_BUFFER,Fe.byteLength,P.STREAM_READ),P.readPixels(ee,pe,ne,re,Te.convert(yt),Te.convert(Mt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let Jt=W!==null?j.get(W).__webglFramebuffer:null;C.bindFramebuffer(P.FRAMEBUFFER,Jt);let Ft=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await wv(P,Ft,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Pt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Fe),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Pt),P.deleteSync(Ft),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,ee=null,pe=0){let ne=Math.pow(2,-pe),re=Math.floor(I.image.width*ne),Fe=Math.floor(I.image.height*ne),Ge=ee!==null?ee.x:0,qe=ee!==null?ee.y:0;ie.setTexture2D(I,0),P.copyTexSubImage2D(P.TEXTURE_2D,pe,0,0,Ge,qe,re,Fe),C.unbindTexture()},this.copyTextureToTexture=function(I,ee,pe=null,ne=null,re=0,Fe=0){let Ge,qe,Ye,rt,yt,Mt,Je,Pt,Jt,Ft=I.isCompressedTexture?I.mipmaps[Fe]:I.image;if(pe!==null)Ge=pe.max.x-pe.min.x,qe=pe.max.y-pe.min.y,Ye=pe.isBox3?pe.max.z-pe.min.z:1,rt=pe.min.x,yt=pe.min.y,Mt=pe.isBox3?pe.min.z:0;else{let Yt=Math.pow(2,-re);Ge=Math.floor(Ft.width*Yt),qe=Math.floor(Ft.height*Yt),I.isDataArrayTexture?Ye=Ft.depth:I.isData3DTexture?Ye=Math.floor(Ft.depth*Yt):Ye=1,rt=0,yt=0,Mt=0}ne!==null?(Je=ne.x,Pt=ne.y,Jt=ne.z):(Je=0,Pt=0,Jt=0);let Ot=Te.convert(ee.format),Wt=Te.convert(ee.type),$e;ee.isData3DTexture?(ie.setTexture3D(ee,0),$e=P.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(ie.setTexture2DArray(ee,0),$e=P.TEXTURE_2D_ARRAY):(ie.setTexture2D(ee,0),$e=P.TEXTURE_2D),C.activeTexture(P.TEXTURE0),C.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,ee.flipY),C.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),C.pixelStorei(P.UNPACK_ALIGNMENT,ee.unpackAlignment);let Pi=C.getParameter(P.UNPACK_ROW_LENGTH),ma=C.getParameter(P.UNPACK_IMAGE_HEIGHT),Qi=C.getParameter(P.UNPACK_SKIP_PIXELS),mr=C.getParameter(P.UNPACK_SKIP_ROWS),jr=C.getParameter(P.UNPACK_SKIP_IMAGES);C.pixelStorei(P.UNPACK_ROW_LENGTH,Ft.width),C.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ft.height),C.pixelStorei(P.UNPACK_SKIP_PIXELS,rt),C.pixelStorei(P.UNPACK_SKIP_ROWS,yt),C.pixelStorei(P.UNPACK_SKIP_IMAGES,Mt);let ka=I.isDataArrayTexture||I.isData3DTexture,Lt=ee.isDataArrayTexture||ee.isData3DTexture;if(I.isDepthTexture){let Yt=j.get(I),qr=j.get(ee),It=j.get(Yt.__renderTarget),Hn=j.get(qr.__renderTarget);C.bindFramebuffer(P.READ_FRAMEBUFFER,It.__webglFramebuffer),C.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Ga=0;Ga<Ye;Ga++)ka&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,j.get(I).__webglTexture,re,Mt+Ga),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,j.get(ee).__webglTexture,Fe,Jt+Ga)),P.blitFramebuffer(rt,yt,Ge,qe,Je,Pt,Ge,qe,P.DEPTH_BUFFER_BIT,P.NEAREST);C.bindFramebuffer(P.READ_FRAMEBUFFER,null),C.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(re!==0||I.isRenderTargetTexture||j.has(I)){let Yt=j.get(I),qr=j.get(ee);C.bindFramebuffer(P.READ_FRAMEBUFFER,B),C.bindFramebuffer(P.DRAW_FRAMEBUFFER,N);for(let It=0;It<Ye;It++)ka?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Yt.__webglTexture,re,Mt+It):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yt.__webglTexture,re),Lt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qr.__webglTexture,Fe,Jt+It):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qr.__webglTexture,Fe),re!==0?P.blitFramebuffer(rt,yt,Ge,qe,Je,Pt,Ge,qe,P.COLOR_BUFFER_BIT,P.NEAREST):Lt?P.copyTexSubImage3D($e,Fe,Je,Pt,Jt+It,rt,yt,Ge,qe):P.copyTexSubImage2D($e,Fe,Je,Pt,rt,yt,Ge,qe);C.bindFramebuffer(P.READ_FRAMEBUFFER,null),C.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Lt?I.isDataTexture||I.isData3DTexture?P.texSubImage3D($e,Fe,Je,Pt,Jt,Ge,qe,Ye,Ot,Wt,Ft.data):ee.isCompressedArrayTexture?P.compressedTexSubImage3D($e,Fe,Je,Pt,Jt,Ge,qe,Ye,Ot,Ft.data):P.texSubImage3D($e,Fe,Je,Pt,Jt,Ge,qe,Ye,Ot,Wt,Ft):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Fe,Je,Pt,Ge,qe,Ot,Wt,Ft.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Fe,Je,Pt,Ft.width,Ft.height,Ot,Ft.data):P.texSubImage2D(P.TEXTURE_2D,Fe,Je,Pt,Ge,qe,Ot,Wt,Ft);C.pixelStorei(P.UNPACK_ROW_LENGTH,Pi),C.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ma),C.pixelStorei(P.UNPACK_SKIP_PIXELS,Qi),C.pixelStorei(P.UNPACK_SKIP_ROWS,mr),C.pixelStorei(P.UNPACK_SKIP_IMAGES,jr),Fe===0&&ee.generateMipmaps&&P.generateMipmap($e),C.unbindTexture()},this.initRenderTarget=function(I){j.get(I).__webglFramebuffer===void 0&&ie.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ie.setTextureCube(I,0):I.isData3DTexture?ie.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ie.setTexture2DArray(I,0):ie.setTexture2D(I,0),C.unbindTexture()},this.resetState=function(){F=0,G=0,W=null,C.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return lr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(t),e.unpackColorSpace=_t._getUnpackColorSpace()}};var Nt={library:{name:"С библиотекой",summary:"1 спальня и кабинет",area:150},family:{name:"Семейная",summary:"3 спальни, из них две детские",area:150},city:{name:"Городской свет",summary:"Студия с видом на город",area:85},vinyl:{name:"С винилом",summary:"Торцевая студия с полукруглым окном",area:85},penthouse:{name:"Пентхаус",summary:"4 спальни, два уровня",area:418,priceMillions:190,floors:[35,36],entrances:["living","dining","guest"]}},Ra=t=>Nt[t].entrances??[t],$h=2,Kh=36,ra=24,Jh={base:226,perFloor:3.4},Ff=["city","vinyl"];var Sn=matchMedia("(pointer:coarse)").matches,Et=matchMedia("(prefers-reduced-motion:reduce)").matches,lt=Sn||innerWidth<761,Hr=lt||startupGuard.isReduced||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,Mn=()=>navigator.connection&&(navigator.connection.saveData||/2g|3g/.test(navigator.connection.effectiveType)),Qh=matchMedia("(max-width:760px) and (orientation:portrait),(max-width:760px) and (min-height:501px)"),eu=matchMedia("(max-height:500px) and (orientation:landscape)");var bn=(t,e)=>Promise.race([t,new Promise(i=>setTimeout(i,e,null))]),Aa=t=>new Promise(e=>setTimeout(e,t)),aa=()=>Promise.race([new Promise(requestAnimationFrame),Aa(120)]);function Of(t){let e=[],i=0;return async r=>{i<t?i++:await new Promise(a=>e.push(a));try{return await r()}finally{e.length?e.shift()():i--}}}var wn=(t,e)=>async i=>{await t(i),e.throwIfAborted()};async function Zi(t,{signal:e,...i}={}){let r=new AbortController,a,n=()=>{clearTimeout(a),a=setTimeout(()=>r.abort(new Error("Файл не загружается: "+t)),2e4)},o=()=>r.abort(e.reason),s=()=>{clearTimeout(a),e?.removeEventListener("abort",o)};e?.aborted?o():e?.addEventListener("abort",o,{once:!0}),r.signal.addEventListener("abort",s,{once:!0}),n();try{let l=await fetch(t,{...i,signal:r.signal});if(!l.ok||!l.body)return s(),l;n();let c=l.body.getReader(),h=new ReadableStream({async pull(d){try{let{value:u,done:p}=await c.read();if(p){s(),d.close();return}n(),d.enqueue(u)}catch(u){s(),d.error(u)}},cancel(d){return s(),c.cancel(d)}});return new Response(h,{status:l.status,headers:l.headers})}catch(l){throw s(),l}}var yo={cache:"no-cache"},Nf=async(t,e,i=yo)=>{let r=await Zi(t,i);if(!r.ok)throw new Error(r.status+" "+t);return r[e]()};var Mb=Of(2),tu=(t,e)=>Mb(()=>createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none",...e})),bb=(async()=>{try{let t=document.createElement("canvas");t.width=1,t.height=2;let e=t.getContext("2d",{willReadFrequently:!0});e.fillStyle="#fff",e.fillRect(0,0,1,1);let i=await createImageBitmap(await new Promise(r=>t.toBlob(r)),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});return e.clearRect(0,0,1,2),e.drawImage(i,0,0),e.getImageData(0,1,1,1).data[3]>200}catch{return!1}})(),wb=new Mf,Eb=`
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
`,Tb=(()=>{let t=null,e=0,i=new Map;return async(r,a)=>{if(t===!1||typeof OffscreenCanvas!="function")return null;if(!t)try{let n=URL.createObjectURL(new Blob([Eb],{type:"text/javascript"}));t=new Worker(n),t.onmessage=o=>{let s=i.get(o.data.id);i.delete(o.data.id),s&&s(o.data.err?null:o.data)},t.onerror=()=>{t=!1;for(let o of i.values())o(null);i.clear()}}catch{return t=!1,null}return new Promise(n=>{i.set(++e,n),t.postMessage({id:e,blob:r,channels:a})})}})(),zf=async(t,e,i=!1)=>En(t,e,i?1:4),En=async(t,e,i=0)=>{let r=await Zi(t,e);if(!r.ok)throw new Error(r.status+" "+t);let a=await r.blob();if(!i)return Uf(a);let n=await Tb(a,i),o=i===1?Sr:i===2?Bi:ri;if(!n){let l=await Uf(a);return l.format=o,l}let s=new Kt(null,n.width,n.height,o);return s.magFilter=At,s.minFilter=$t,s.needsUpdate=!0,s.userData.slices=n.slices,s};async function Uf(t){if(!await bb){let i=URL.createObjectURL(t);try{return await wb.loadAsync(i)}finally{URL.revokeObjectURL(i)}}let e=new bi(await tu(t,{imageOrientation:"flipY"}));return e.flipY=!1,e.needsUpdate=!0,e}var Bf=async(t,e,i,r)=>{let a=await En(t);return a.colorSpace=e?Zt:ci,i&&(a.wrapS=a.wrapT=zi,a.anisotropy=r),a};var Rb=6,Hf=54,kf=typeof DecompressionStream=="function",iu=t=>`${t}geometry.pk${kf?"z":""}`;async function _o(t,e,i){let r=await Zi(iu(t),i);if(!r.ok)throw new Error(`${r.status} ${t}`);let a=kf?await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():await r.arrayBuffer();if(a.byteLength!==e)throw new Error(`геометрия повреждена: ${t}`);return new Uint8Array(a)}async function*Bs(t,e,i){let r=0,a=performance.now();for(let n of e){performance.now()-a>Rb&&(await new Promise(v=>setTimeout(v)),i?.throwIfAborted?.(),a=performance.now());let o=n.vertexCount,s=new Int16Array(o*4),l=new Int8Array(o*4),c=new Int16Array(o*2),h=new Uint16Array(o*2),d=new(o>65535?Uint32Array:Uint16Array)(n.indexCount),u=(v,g,m)=>{let y=0;for(let M=0,_=r+o;M<o;M++){let b=t[r+M]|t[_+M]<<8;y=y+(b>>>1^-(b&1))|0,v[M*g+m]=y}r+=2*o},p=(v,g,m)=>{let y=0;for(let M=0;M<o;M++)v[M*g+m]=y=y+t[r+M]|0;r+=o};u(s,4,0),u(s,4,1),u(s,4,2),u(c,2,0),u(c,2,1),u(h,2,0),u(h,2,1),p(l,4,0),p(l,4,1),p(l,4,2);for(let v=0,g=0;v<n.indexCount;v++){let m=t[r++],y=m&127,M=7;for(;m&128;)m=t[r++],y|=(m&127)<<M,M+=7;d[v]=g-y,y||g++}let f=new ht;f.setAttribute("position",new ft(s,4)),f.setAttribute("normal",new ft(l,4,!0)),f.setAttribute("uv",new ft(c,2)),f.setAttribute("uv1",new ft(h,2,!0)),f.setIndex(new ft(d,1)),yield{part:n,geometry:f,lightUvs:h}}}var na=128,ru=Uint16Array.from({length:256},(t,e)=>Op.toHalfFloat((2**(e*10/255)-1)/8));async function Gf(t,e){let i=await Zi(t,e);if(!i.ok)throw Error("Не загружено отражение "+t);return Ab(await i.blob())}async function Ab(t){let e=await createImageBitmap(t,{colorSpaceConversion:"none"}),i=document.createElement("canvas");i.width=na*6,i.height=na;let r=i.getContext("2d",{willReadFrequently:!0});try{if(e.width!==i.width||e.height!==na)throw Error("Размер отражения");r.drawImage(e,0,0)}finally{e.close()}let a=[];for(let o=0;o<6;o++){let s=r.getImageData(o*na,0,na,na).data,l=new Uint16Array(s.length);for(let c=0;c<s.length;c+=4)l[c]=ru[s[c]],l[c+1]=ru[s[c+1]],l[c+2]=ru[s[c+2]],l[c+3]=15360;a.push(new Kt(l,na,na,ri,Gt))}i.width=0;let n=new xn(a);return n.type=Gt,n.minFilter=At,n.generateMipmaps=!1,n.needsUpdate=!0,n}async function au(t,e,i){let r=await Zi(t,i);if(!r.ok)throw new Error(r.status+" "+t);return r[e]()}var nu=new Map;function Cb(t,e,i){let r=t+":"+i,a=nu.get(r);return a||(a=Bf(t,e,1,i),nu.set(r,a),a.catch(()=>nu.delete(r))),a}var lu={loadPackedGeometry:_o,loadLightmap:zf,loadPicture:En,loadSharedTexture:Cb,readReflection:Gf,loadBytes:async(t,e,i)=>new Uint8Array(await au(t,"arrayBuffer",i)),loadCubeFace:async(t,e)=>tu(await au(t,"blob",e)),loadRoom:(t,e)=>au(t+"room.json","json",e)},ou=async()=>{let t=new Kt(new Uint8Array([255,255,255,255]),1,1);return t.needsUpdate=!0,t};function Pb(t){let e=new Map;for(let i of t){let r=[i.level,i.group,i.material].join();e.has(r)||e.set(r,{...i,isSample:!0,vertexCount:3,indexCount:3})}return[...e.values()]}var su=t=>{let e=Pb(t.parts);return{...t,parts:e,geometryBytes:e.length*Hf}};function Vf(){let t=new Set,e=i=>async(r,...a)=>(t.add(r),i(...a));return{urls:t,async loadPackedGeometry(i,r){return t.add(iu(i)),new Uint8Array(r)},loadLightmap:e(ou),loadPicture:e(ou),loadSharedTexture:e(ou),readReflection:e(()=>null),loadBytes:e(i=>new Uint8Array(i)),loadCubeFace:e(()=>new ImageData(1,1)),loadRoom:async(i,r)=>su(await lu.loadRoom(i,r))}}function Wf(t){let{interior:e}=t,i={...t,interior:{...su(e),lightRange:{...e.lightRange}}};if(!t.parts)return i;let{parts:r,geometryBytes:a}=su(t);return{...i,parts:r,geometryBytes:a,upperGeometryBytes:a}}var cr=t=>t.extensions.has("EXT_color_buffer_float")?{type:Ds,format:Fs}:{type:Gt},cu=new WeakMap;function Pa(t,e){if(!e)return new Ct(4,4,{...cr(t),samples:4});if(!cu.has(t)){let r=t.getContext();cu.set(t,r.getParameter(r.SAMPLES))}let i=new Ct(1,1,{samples:cu.get(t),internalFormat:"RGBA8",colorSpace:t.outputColorSpace});return i.isXRRenderTarget=!0,i}var pi={value:0};ct.common+=`
uniform float uCompress;
`;ct.tonemapping_fragment+=`
if(uCompress>.5)gl_FragColor.rgb/=1.+max(max(gl_FragColor.r,gl_FragColor.g),gl_FragColor.b);
`;ta.prototype.onBeforeCompile=function(t){t.uniforms.uCompress=pi};var Lb="vec3 expand(vec3 c){return c/max(1.-max(max(c.r,c.g),c.b),.024);}",Ib="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Ca=6;function Xf(t){let e=cr(t),i=Pa(t,!1),r=[],a=[];for(let g=0;g<Ca;g++)r.push(new Ct(4,4,{...e,depthBuffer:!1})),g<Ca-1&&a.push(new Ct(4,4,{...e,depthBuffer:!1}));let n=(g,m,y={})=>new tt({uniforms:g,vertexShader:Ib,fragmentShader:"varying vec2 vUv;uniform sampler2D uSource,uBloom;uniform vec2 uTexelSize;uniform float uStrength,uCompress;"+Lb+m,depthTest:!1,depthWrite:!1,toneMapped:!1,...y}),o=()=>({uSource:{value:null},uBloom:{value:null},uTexelSize:{value:new Ee},uStrength:{value:1}}),s=n(o(),"void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec3 s=min(expand(texture2D(uSource,vUv+uTexelSize*vec2(i<2?-.5:.5,mod(float(i),2.)<.5?-.5:.5)).rgb),vec3(24.));c+=s*smoothstep(1.15,1.16,dot(s,vec3(.2126,.7152,.0722)));}gl_FragColor=vec4(c*.25,1.);}"),l=n(o(),`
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
    `,{toneMapped:!0}),d=new ht;d.setAttribute("position",new Ne([-1,-1,0,3,-1,0,-1,3,0],3)),d.setAttribute("uv",new Ne([0,0,2,0,0,2],2));let u=new Ze(d,h),p=new ea,f=new Ta;u.frustumCulled=!1,p.add(u);let v=(g,m)=>{u.material=g,t.setRenderTarget(m),t.render(p,f)};return{target:i,strength:.34,size(g,m){i.setSize(g,m);for(let y=0;y<Ca;y++){let M=Math.max(2,g>>y+1),_=Math.max(2,m>>y+1);r[y].setSize(M,_),a[y]&&a[y].setSize(M,_)}},async warm(){for(let[g,m]of[[s,r[0]],[l,r[0]],[c,r[0]],[h,null]])u.material=g,t.setRenderTarget(m),t.compile(p,f);t.setRenderTarget(null)},render(g,m){let y=t.autoClear;t.setRenderTarget(i),pi.value=1,t.render(g,m),pi.value=0,t.autoClear=!1;let M=(_,b)=>_.uniforms.uTexelSize.value.set(1/b.width,1/b.height);s.uniforms.uSource.value=i.texture,M(s,r[0]),v(s,r[0]);for(let _=1;_<Ca;_++)l.uniforms.uSource.value=r[_-1].texture,M(l,r[_-1]),v(l,r[_]);for(let _=Ca-2;_>=0;_--)c.uniforms.uSource.value=r[_].texture,c.uniforms.uBloom.value=_===Ca-2?r[Ca-1].texture:a[_+1].texture,M(c,r[_+1]),c.uniforms.uStrength.value=.7,v(c,a[_]);h.uniforms.uSource.value=i.texture,h.uniforms.uBloom.value=a[0].texture,h.uniforms.uStrength.value=this.strength*1.9,v(h,null),t.autoClear=y}}}var jf=new Set;function fi(t,e){let i=[...t.properties.get(e).programs?.keys()??[]];if(i.every(r=>jf.has(r))){e.dispose();return}for(let r of i)jf.add(r);t.properties.remove(e),e.uniforms&&(e.uniforms={}),e.userData={}}var Yf=t=>{let[e,i,r,a,n,o,s,l,c]=t,h=e*(n*c-o*l)-i*(a*c-o*s)+r*(a*l-n*s);return[n*c-o*l,r*l-i*c,i*o-r*n,o*s-a*c,e*c-r*s,r*a-e*o,a*l-n*s,i*s-e*l,e*n-i*a].map(d=>d/h)},qf=t=>`mat3(${[t[0],t[3],t[6],t[1],t[4],t[7],t[2],t[5],t[8]].map(e=>e.toFixed(6)).join()})`,Db=Yf([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),Fb=Yf([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]),Hs=`
  uniform highp sampler3D uToneMap;
  uniform float uRawColor;
  vec3 toDisplayTone(vec3 c){
    if(uRawColor>.5)return min(c,vec3(12.));
    vec3 q=clamp((log2(max(c,vec3(1e-5)))+9.)/14.,0.,1.),s=texture(uToneMap,q*(31./32.)+.5/32.).rgb;
    s=mix(s/12.92,pow((s+.055)/1.055,vec3(2.4)),step(.04045,s));
    vec3 y=clamp(${qf(Fb)}*min(s,vec3(.985)),0.,1.005),A=1.-.983729*y,B=.0245786-.432951*y,C=-.000090537-.238081*y;
    return max(${qf(Db)}*((-B+sqrt(B*B-4.*A*C))/(2.*A)),0.)*${(.6/.86).toFixed(5)};
  }
`,Tn=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,Zf=`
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
`,ks=`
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
`,$f=`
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
`,Kf=`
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
  `;var Ob={leather:[.44,.52,.62],cedar:[.75,.78,.82],boucle:[.36,.35,.35],walnut:[.42,.44,.47],"walnut-panel":[.42,.44,.47],"lounge-chair":[.34,.33,.34],wool:[.62,.78,1.05],velvet:[.42,1.9,2.6],"linen-terracotta":[.22,.42,.75],satin:[.42,.44,.5],"linen-gray":[.62,.6,.62],linen:[.62,.61,.62],rug:[.62,.62,.64],curtain:[.66,.66,.68],"leather-dark":[.22,.26,.3],log:[1,1,1]},Nb={leather:[1.28,1.63,1.98],cedar:[1.24,1.36,1.48],boucle:[1.06,1.07,1.1],walnut:[3.5,3.9,4.1],"walnut-panel":[3.5,3.9,4.1],"lounge-chair":[1.25,1.35,1.5],wool:[1.5,2,2.5],velvet:[1.9,8.5,3.6],"linen-terracotta":[.62,1.35,1.75],satin:[.95,1.05,1.35],"linen-gray":[1.1,1.1,1.1],rug:[1.12,1.14,1.18],curtain:[1.05,1.08,1.12],"leather-dark":[1.2,1.5,1.9]},Jf=[{},Ob,Nb];var Er=class{constructor(){this.camera=new ii,this.position=new O,this.direction=new O,this.up=new O,this.plane=new Xi,this.clip=new xt,this.corner=new xt}aim(e,i,r,a){let{camera:n,position:o,direction:s,up:l,plane:c}=this;if(typeof i=="number"?c.setComponents(0,1,0,-i):c.copy(i).normalize(),o.setFromMatrixPosition(e.matrixWorld),s.set(0,0,-1).transformDirection(e.matrixWorld).reflect(c.normal),l.set(0,1,0).transformDirection(e.matrixWorld).reflect(c.normal),n.position.copy(o).addScaledVector(c.normal,-2*c.distanceToPoint(o)),n.up.copy(l),n.lookAt(s.add(n.position)),n.updateMatrixWorld(),n.projectionMatrix.copy(e.projectionMatrix),a){let h=n.projectionMatrix.elements,{left:d,right:u,top:p,bottom:f}=a;h[0]*=2/(u-d),h[5]*=2/(p-f),h[8]=(-2*h[8]-d-u)/(u-d),h[9]=(2*h[9]+p+f)/(p-f)}n.matrixWorldInverse.copy(n.matrixWorld).invert(),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse),this.clipSurface()}clipSurface(){let{camera:e,plane:i,clip:r,corner:a}=this;i.constant-=.003,i.applyMatrix4(e.matrixWorldInverse),r.set(i.normal.x,i.normal.y,i.normal.z,i.constant);let{elements:n}=e.projectionMatrix;a.set((Math.sign(r.x)+n[8])/n[0],(Math.sign(r.y)+n[9])/n[5],-1,(1+n[10])/n[14]),r.multiplyScalar(2/r.dot(a)),n[2]=r.x,n[6]=r.y,n[10]=r.z+1,n[14]=r.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}};var em={"oak-floor":["floor",2,.27,.5],oak:["wood",.95,.42,.35],walnut:["walnut",.95,.34,.3],plaster:["plaster",1.8,.88,.35],ceiling:["plaster",1.8,.95,.2],clay:["plaster",.7,.72,.6],pot:["plaster",.7,.8,.6],boucle:["boucle",.34,1,.9],olive:["boucle",.3,1,.9],terracotta:["linen",.26,.9,.7],linen:["linen",.26,.92,.6],curtain:["linen",.34,.95,.4],stone:["stone",1.2,.24,.2],marble:["marble",1.9,.12,0],rug:["rug",.62,1,.9],tile:["tile",1,.12,.7],deck:["floor",2,.6,.6],art:["art",1,.9,0]},Ub={dark:["#191817",.36,.35],bronze:["#d3b88e",.3,1],white:["#efece6",.1,0],bark:["#4a3626",.9,0],soil:["#241c15",1,0],book1:["#d2c8b6",.7,0],book2:["#7d4a38",.7,0],book3:["#4b5a57",.7,0],onyx:["#171414",.14,0],water:["#1c5560",.06,0],screen:["#20222c",.2,0]},Qf=ct.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );",`{vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix),q=max((uRoomMax-wp)/reflectVec,(uRoomMin-wp)/reflectVec);reflectVec=normalize(wp+reflectVec*max(min(q.x,min(q.y,q.z)),0.)-uRoomCenter);}
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );`),Ti={uFloorMap:{value:null},uFloorMatrix:{value:new Ke},uFloorStrength:{value:0}};async function tm(t,e,i,r){let a={},n=e?4:8,o=new Set(i.parts.map(l=>em[l.material]?.[0]).filter(Boolean));async function s(l,c){let h=t+(e&&i.zones?"apartments/penthouse/phone-textures/":"textures/")+l+".webp";a[l]=await r.loadSharedTexture(h,c,n)}return await Promise.all([...o].flatMap(l=>[s(l,!0),l==="art"||l==="marble"||e&&/rug|linen|boucle/.test(l)?null:s(l+"-normal",!1)])),a}function im({details:t,textures:e,lightmaps:i,roomBounds:r,deckUniforms:a,isPhone:n}){let o=t.scale,s=v=>t.reflectionRoomOf[v],l={},c={};function h(v,g){let m=v+g;if(l[m])return l[m];let y=i[v],M=em[g],_=Ub[g],b;if(M){let S=A=>{if(!A)return null;let R=A.clone();return R.repeat.setScalar(1/(1e3*M[1])),R.needsUpdate=!0,R};b=new br({color:"#fff",roughness:M[2],map:S(e[M[0]]),normalMap:M[3]?S(e[M[0]+"-normal"]):null}),M[3]&&b.normalScale.setScalar(M[3])}else _&&(b=new br({color:_[0],roughness:_[1],metalness:_[2]}));(g==="curtain"||g==="art")&&(b.side=pt),b.lightMap=y,b.lightMapIntensity=t.lightRange[v]*Math.PI;let w=_&&_[2]>=1,E=g==="oak-floor"&&!n,x=g==="deck"&&!t.levels;return b.customProgramCacheKey=()=>[E,x,w,!!b.normalMap].join(),b.onBeforeCompile=S=>{S.uniforms.uCompress=pi,x&&(Object.assign(S.uniforms,a),S.vertexShader=`varying vec2 vDeckPoint;
`+S.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vDeckPoint=position.xz/`+o+".;")),Object.assign(S.uniforms,r[s(v,g)]),E&&(Object.assign(S.uniforms,Ti),S.vertexShader=`varying vec4 vFloorPoint;uniform mat4 uFloorMatrix;
`+S.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vFloorPoint=uFloorMatrix*modelMatrix*vec4(transformed,1.);`)),S.fragmentShader=`uniform vec3 uRoomCenter,uRoomMin,uRoomMax;
`+(x?`varying vec2 vDeckPoint;uniform float uDeckFloor;
`:"")+(E?`varying vec4 vFloorPoint;uniform sampler2D uFloorMap;uniform float uFloorStrength;
`:"")+S.fragmentShader.replace("#include <envmap_physical_pars_fragment>",Qf).replace("#include <map_fragment>",x?`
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
              `)},b.userData.name=g,b.userData.group=v,b.userData.room=s(v,g),(c[g]=c[g]||[]).push(b),l[m]=b}let d={lamp:new wi({color:new it(1.75,1.42,1.05)}),led:new wi({color:new it(3.4,2.4,1.5)}),spot:new wi({color:new it(7,5.2,3.4)}),fire:new wi({color:new it(3.4,1.15,.22)})},u=new br({color:"#e8ebea",metalness:1,roughness:0});u.customProgramCacheKey=()=>"mirror",u.onBeforeCompile=v=>{v.uniforms.uCompress=pi,Object.assign(v.uniforms,r.bathroom),v.fragmentShader=`uniform vec3 uRoomCenter,uRoomMin,uRoomMax;
`+v.fragmentShader.replace("#include <envmap_physical_pars_fragment>",Qf)};let p=new br({color:"#9fb0b0",roughness:.03,transparent:!0,opacity:.16,depthWrite:!1}),f=new wi({vertexColors:!0,side:pt});return f.customProgramCacheKey=()=>"leaf",f.onBeforeCompile=v=>{v.uniforms.uCompress=pi,v.vertexShader=`varying float vViewDepth;
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vViewDepth=-mvPosition.z;`),v.fragmentShader=`varying float vViewDepth;
`+v.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(.35,.95,vViewDepth))discard;`)},{materials:l,materialsByName:c,getMaterial:h,lampMaterials:d,mirror:u,glass:p,leafMaterial:f}}var Qe=72+2*Math.PI*3,wt=t=>t<2?0:6.6+(t-2)*3.6,rm=wt(36)+3.6;function hr(t){t=(t%Qe+Qe)%Qe;let e=Math.PI*3/2,i=[[20,0],[e,1],[16,0],[e,1],[20,0],[e,1],[16,0],[e,1]],r=0,a=-10,n=11;for(let[o,s]of i){let l=[Math.sin(r),Math.cos(r)],c=[Math.cos(r),-Math.sin(r)];if(t<=o){if(!s)return[a+c[0]*t,n+c[1]*t,l[0],l[1]];let h=r+t/3,d=a-l[0]*3,u=n-l[1]*3;return[d+Math.sin(h)*3,u+Math.cos(h)*3,Math.sin(h),Math.cos(h)]}if(t-=o,!s)a+=c[0]*o,n+=c[1]*o;else{let h=a-l[0]*3,d=n-l[1]*3;r+=Math.PI/2,a=h+Math.sin(r)*3,n=d+Math.cos(r)*3}}return[-10,11,0,1]}var Dt=(t,e)=>{let i=t/Qe*2*Math.PI;return 2.5+2.9*(.5+.5*Math.sin(2*i+e*.235+.4))**1.25+1.1*(.5+.5*Math.sin(3*i-e*.16+1.2))};function Tr(t,e,i){let r=l=>{let[c,h,d,u]=hr(l),p=Dt(l,e)-i;return[c+d*p,h+u*p]},[a,n]=r(t),o=r(t-.3),s=r(t+.3);return[a,n,Math.atan2(-(s[1]-o[1]),s[0]-o[0])]}function Bb(t,e){let i=e==="x"?"z":"x";t.sort((n,o)=>n[i]-o[i]||n.y-o.y);let r=()=>{let n=[];for(let o of t){for(;n.length>=2;){let s=n.at(-2),l=n.at(-1);if((l[i]-s[i])*(o.y-s.y)>(l.y-s.y)*(o[i]-s[i]))break;n.pop()}n.push(o)}return n.pop(),n},a=r();return t.reverse(),a.concat(r())}function Hb(t){let e=new Map;for(let i of t){let r=i.points.map(n=>n.toArray().join()),a=new Set([i]);for(let n of r){let o=e.get(n);if(o)for(let s of o)a.add(s)}i.keys=r;for(let n of a)for(let o of n.keys)e.set(o,a)}return new Set(e.values())}function kb(t,e,i){return t.rooms[e.group]?t.rooms[e.group]:Object.values(t.rooms).find(r=>r.level===e.level&&r.bounds?.some(([a,n,o,s])=>i.x>=a&&i.x<=n&&-i.z>=o&&-i.z<=s))}function am(t,e,i){let r=t.attributes.position,a=t.index.array,n=i.scale||1500,o=[],s=new O,l=new O;for(let h=0;h<a.length;h+=3){let d=[0,1,2].map(y=>new O().fromBufferAttribute(r,a[h+y])),[u,p,f]=d;s.subVectors(p,u).cross(l.subVectors(f,u));let v=Math.abs(s.x)>Math.abs(s.z)?"x":"z",g=Math.sign(s[v]);if(!g||Math.abs(s[v])<.99999*s.length())continue;let m=o.find(y=>y.axis===v&&y.sign===g&&Math.abs(y.value-u[v])<=2);m||(m={axis:v,sign:g,value:u[v],triangles:[]},o.push(m)),m.triangles.push({points:d,index:h,area:Math.abs(s[v])/(2*n*n)})}let c=[];for(let{axis:h,sign:d,value:u,triangles:p}of o)if(!(p.reduce((f,v)=>f+v.area,0)<.1))for(let f of Hb(p)){let v=[...f];if(v.reduce((E,x)=>E+x.area,0)<.1)continue;let g=v.flatMap(E=>E.points);for(let E of g)E[h]=u,E.divideScalar(n),i.grid&&(E.z-=11);let m=new ti().setFromPoints(g),y=m.getCenter(new O),M=kb(i,e,y);if(!M)continue;let[_,b]=M.position,w=new O;w[h]=d,!(d*((h==="x"?_:-b)-y[h])<=0)&&c.push({room:M,center:y,normal:w,bounds:m,points:Bb(g,h),indices:v.map(E=>E.index)})}return c}var Gb=`
attribute float mirrorId;
uniform mat4 uGlassMatrix;
varying vec4 vGlass;
varying float vMirrorId;
`,Vb=t=>`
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
`;function hu(t,e="glassColor()"){return`if(uGlassMix>0.&&abs(vMirrorId-uMirrorId)<.25)${t}=mix(${t},${e},uGlassMix);
`}function nm(t,e,i,r){Object.assign(t.uniforms,e),t.vertexShader=Gb+t.vertexShader.replace(/void main\s*\(\s*\)\s*{/,`
    void main(){
      vMirrorId=mirrorId;
      vGlass=uGlassMatrix*modelMatrix*vec4(position,1.);
    `);let a=t.fragmentShader;r?a=a.replace("#include <colorspace_fragment>",`$&
`+hu("gl_FragColor.rgb")):i?a=Hs+a.replace("#include <opaque_fragment>",hu("outgoingLight","toDisplayTone(glassColor())")+"$&"):a=a.replace("gl_FragColor=vec4(toDisplayTone(c)",hu("c")+"$&"),t.fragmentShader=Vb(r)+a}function Wb(){let t=[],e=[],i=["z","x","y"];function r(n){for(;t.length<n+6;)t.push(new xt),e.push(new xt)}function a(n,o){let s=t,l=e,c=n.length;for(let h=0;h<c;h++){let d=n[h];s[h].set(d.x,d.y,d.z,1).applyMatrix4(o)}for(let h of i)for(let d=-1;d<=1;d+=2){let u=0,p=s[c-1],f=p.w+d*p[h];for(let g=0;g<c;g++){let m=s[g],y=m.w+d*m[h];f<0!=y<0&&l[u++].lerpVectors(p,m,f/(f-y)),y>=0&&l[u++].copy(m),p=m,f=y}if(u<3)return 0;c=u;let v=s;s=l,l=v}for(let h=0;h<c;h++)t[h].divideScalar(t[h].w);return c}return{reserve:r,project:a,polygon:t}}function Xb(t,e){for(;t&&t.visible;){if(t===e)return!0;t=t.parent}return!1}function om(t,e){return e[0]=t.x,e[1]=-t.z,e[2]=t.y,e}function jb(t){let{reserve:e,project:i,polygon:r}=Wb(),a=[0,0,0],n=[0,0,0],o=new O,s=new O,l=new Ke,c=new Ke,h=new qi,d=new O,u=new ir,p=new O,f=(t.walls??[]).map(([y,M,_,b,,w=0,E=9])=>new ti(new O(y,w,-b),new O(M,E,-_)));function v(y,M){if(M&&!t.grid)return M(om(d,a),om(y,n));u.origin.copy(d),u.direction.subVectors(y,d);let _=u.direction.length();u.direction.normalize();for(let b of f)if(u.intersectBox(b,p)&&d.distanceTo(p)<_-.002)return!1;return!0}function g(y,M){o.set(0,0,0);for(let b=0;b<y;b++)o.add(r[b]);if(o.divideScalar(y),v(s.copy(o).applyMatrix4(c),M))return!0;let _=Math.ceil(y/8);for(let b=0;b<y;b+=_)if(v(s.copy(r[b]).lerp(o,.04).applyMatrix4(c),M))return!0;return!1}function m(y,M,_,b,w){_.updateMatrixWorld(),M.updateWorldMatrix(!0,!1),l.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse).multiply(M.matrixWorld),c.copy(l).invert(),d.setFromMatrixPosition(_.matrixWorld).sub(M.position),h.setFromProjectionMatrix(l);let E=null,x=0;for(let S of y){if(S.area=0,S.surface.distanceToPoint(d)<=.003)continue;S.left=S.bottom=1,S.right=S.top=-1;for(let R of S.faces){if(!Xb(R.mesh,M)||!h.intersectsBox(R.bounds))continue;let D=i(R.points,l);if(!D||!g(D,b))continue;let B=r[D-1],N=0;for(let F=0;F<D;F++){let G=r[F];N+=B.x*G.y-G.x*B.y,S.left=Math.min(S.left,G.x),S.right=Math.max(S.right,G.x),S.bottom=Math.min(S.bottom,G.y),S.top=Math.max(S.top,G.y),B=G}S.area+=Math.abs(N)/2}let A=S.area*(S===w?1.18:1);A>x&&(E=S,x=A)}return E}return{select:m,reserve:e}}function sm(t,e,i,r){let a=[],n=new WeakSet,o=new Er,s=new Xi,{select:l,reserve:c}=jb(e),h={uGlass:{value:null},uGlassMatrix:{value:new Ke},uGlassSize:{value:new Ee},uMirrorId:{value:0},uGlassMix:{value:0},uToneMap:r.uToneMap,uRawColor:r.uRawColor},d=[pi,r.uFloorStrength,r.uTableStrength,Ti.uFloorStrength].filter(Boolean),u=new Array(d.length),p=null,f=null,v=0,g=0,m=i?.55:1;function y(w,E){let{material:x,geometry:S}=w,A=x.uniforms?.uMetalness?.value??x.metalness,R=x.uniforms?.uRoughness?.value??x.roughness;if(!(A>=.98&&R<=.06))return;let D=E.isSample?[]:am(S,E,e);if(!E.isSample&&!D.length)return;let B=new Float32Array(S.index.count);for(let F of D){let G=a.find(W=>W.surface.normal.equals(F.normal)&&Math.abs(W.surface.distanceToPoint(F.center))<.002);G||(G={surface:new Xi().setFromNormalAndCoplanarPoint(F.normal,F.center),faces:[],id:a.length+1},a.push(G)),c(F.points.length),F.mesh=w,G.faces.push(F);for(let W of F.indices)B.fill(G.id,W,W+3);S.addEventListener("dispose",()=>{let W=G.faces.indexOf(F);W!==-1&&G.faces.splice(W,1)})}let N=S.toNonIndexed();S.setIndex(null);for(let[F,G]of Object.entries(N.attributes))S.setAttribute(F,G);if(S.setAttribute("mirrorId",new ft(B,1)),!n.has(x))if(n.add(x),x.isShaderMaterial)x.defines.HAS_PLANAR_MIRROR="",nm(x,h,!1,i);else{let F=x.onBeforeCompile,G=x.customProgramCacheKey();x.customProgramCacheKey=()=>G+(i?":planar-screen":":planar"),x.onBeforeCompile=function(W,X){F.call(this,W,X),nm(W,h,!0,i)}}}function M(w,E){p??=Pa(t,i),p.setSize(Math.max(1,Math.floor(w*m)),Math.max(1,Math.floor(E*m))),p.scissorTest=!0,t.initRenderTarget(p)}function _(){h.uGlass.value=null,h.uGlassMix.value=0}function b(w,E,x,S,A,R,D,B=performance.now()){_();let N=p&&D&&l(a,x,E,S,f),F=Math.min(32,Math.max(0,B-g))/150;if(g=B,!N)return f=null,v=0,!1;if(N===f?v=Math.min(1,v+F):f?.area&&v>F?v-=F:(f=N,v=0),!v)return!0;let G=Math.min(p.width,Math.ceil((f.right-f.left)*A*m/2)),W=Math.min(p.height,Math.ceil((f.top-f.bottom)*R*m/2));p.viewport.set(0,0,G,W),p.scissor.copy(p.viewport),h.uGlassSize.value.set(G,W),s.copy(f.surface).applyMatrix4(x.matrixWorld),o.aim(E,s,h.uGlassMatrix.value,f);let X=t.getRenderTarget();for(let H=0;H<d.length;H++)u[H]=d[H].value;let k=r.uRawColor.value;try{for(let H of d)H.value=0;r.uRawColor.value=i?0:1,t.setRenderTarget(p),t.clear(),t.render(w,o.camera)}finally{t.setRenderTarget(X),r.uRawColor.value=k;for(let H=0;H<d.length;H++)d[H].value=u[H]}return h.uGlass.value=p.texture,h.uMirrorId.value=f.id,h.uGlassMix.value=v,v<1}return{add:y,resize:M,render:b,reset:_,get active(){return!!f},dispose:()=>p?.dispose()}}var kr=4680,La=4614,Ia=7,qb=45,uu=Ia+qb+1,Yb=300;function*hm({attributes:{position:t,normal:e,uv1:i},index:r}){let a=o=>new O().fromBufferAttribute(t,o),n=o=>new Ee().fromBufferAttribute(i,o);for(let o=0;o<r.count;o+=3){let s=r.getX(o),l=r.getX(o+1),c=r.getX(o+2);if(t.getY(s)!==kr&&t.getY(l)!==kr)continue;let[h,d,u]=t.getY(s)<kr?[l,c,s]:t.getY(l)<kr?[c,s,l]:[s,l,c];t.getY(h)!==kr||t.getY(d)!==kr||t.getY(u)>=kr||(yield{a:a(h),b:a(d),c:a(u),normal:new O().fromBufferAttribute(e,h),uvA:n(h),uvB:n(d),uvC:n(u)})}}function lm(t,e,i){for(let r of i)if(r.normal.equals(e))for(let a of[r.a,r.b]){let n=a.clone().sub(t),o=n.dot(e);if(o>=Ia-1&&o<=uu&&n.lengthSq()===o*o)return a}}function cm(t,e){let i=new t.array.constructor(t.array.length+e.length);return i.set(t.array),i.set(e,t.array.length),new ft(i,t.itemSize,t.normalized)}function Zb(t,e,i){let r={position:[],normal:[],uv:[],uv1:[]},a=[];function n(o,s){let l=e.attributes.position.count+r.position.length/4,[c,h,d]=o,u=h.clone().sub(c).cross(d.clone().sub(c)).normalize().multiplyScalar(127).round();for(let[p,f]of o.entries())r.position.push(Math.round(f.x),f.y,Math.round(f.z),0),r.normal.push(u.x,u.y,u.z,0),r.uv.push(0,0),r.uv1.push(...s[p].clone().multiplyScalar(65535).round().toArray());a.push(l,l+1,l+2,l,l+2,l+3)}for(let{a:o,b:s,c:l,normal:c,uvA:h,uvB:d,uvC:u}of hm(t)){if(l.y<=0||l.y>=La)continue;let p=s.clone().sub(o).normalize(),f=lm(o,c,i),v=lm(s,c,i);if(o.distanceTo(s)<=Yb&&i.some(E=>E.a.distanceTo(o)<=uu||E.b.distanceTo(o)<=uu))continue;let g=f??o.clone().addScaledVector(c,Ia).addScaledVector(p,-Ia),m=v??s.clone().addScaledVector(c,Ia).addScaledVector(p,Ia),y=u.sub(l.x===o.x&&l.z===o.z?h:d).multiplyScalar((kr-La)/(kr-l.y)),M=h.clone().add(y),_=d.clone().add(y),b=g.clone().setY(La),w=m.clone().setY(La);n([g,m,w,b],[h,d,_,M]),n([b,w,s.setY(La+1),o.setY(La+1)],[M,_,_,M])}if(a.length){for(let[o,s]of Object.entries(r))e.setAttribute(o,cm(e.attributes[o],s));e.setIndex(cm(e.index,a))}}function um(t){let e=new Map,i=new Map,r=[];for(let{geometry:a,material:n}of t){let{group:o,materialName:s}=n.userData;if(s==="wall"&&i.set(o,a),s==="rail"){e.set(o,a);for(let l of hm(a))l.c.y===La&&l.a.distanceTo(l.b)>2*Ia&&r.push(l)}}for(let[a,n]of i){let o=e.get(a);o&&Zb(n,o,r)}}function dm(t,e,i,r,a){let n=e.interior.groups.indexOf(i),o=e.rooms[i],[s,l]=o.position,[c,h,d,u]=o.reflectionBounds??o.bounds.find(([v,g,m,y])=>s>=v&&s<=g&&l>=m&&l<=y),p=o.reflectionCenter||[s,1.46,11-l];Object.assign(t.uniforms,{uTile:{value:new Ee(n%4,Math.floor(n/4))},uProbeCenter:{value:new O(...p)},uProbeMin:{value:new O(c,0,11-u)},uProbeMax:{value:new O(h,3.12,11-d)}});let f=t.fragmentShader;if(r==="rim"&&(o.mirrorPolygonOffset&&(t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-2),f=f.replace("en*=clamp","en*=1.08;en*=clamp")),(r==="lamp"||r==="led")&&(f=f.replace("gl_FragColor=vec4(toDisplayTone(c)",`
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
        `)),(r==="oak"||r==="birch")&&!a.library){let v=o.hasPlainTrim&&r==="oak";v&&(t.uniforms.uNormalStrength.value=.08),t.uniforms.uGrain={value:e.facesCity?1:v?.17:.48},f=`uniform float uGrain;
`+f.replace("al*=mt.rgb;",`
        al*=mix(vec3(.38,.287,.195),mt.rgb,uGrain);`)}t.fragmentShader=f}var $b={"walls:stucco":-1,"master:brass":1,"walls:walnut":2};function pm(t,e,i){let r=$b[`${e}:${i}`]??0;t.polygonOffset=r!==0,t.polygonOffsetFactor=r,t.polygonOffsetUnits=4*r}var fm=[500,1500];function Kb(t,e){return new Promise(i=>{let r=setTimeout(a,t);function a(){clearTimeout(r),e?.removeEventListener("abort",a),i()}e?.addEventListener("abort",a,{once:!0})})}function mm(t){t?.then(e=>e.dispose(),()=>{})}function gm(t){let e=t.load();return e.then(()=>e.isReady=!0,()=>{}),e}async function Gs(t,{upload:e,nextFrame:i,isNeeded:r,signal:a,prefetch:n}){let o=()=>!a?.aborted&&r();for(let s=0;t.length&&o();s++){s&&await Kb(fm[s-1],a);let l=[],c;for(let[h,d]of t.entries()){if(!o()){mm(c);return}let u=c??gm(d);c=null;let p=!u.isReady,f;try{f=await u}catch{if(!o())return;s<fm.length&&l.push(d);continue}n&&t[h+1]&&o()&&(c=gm(t[h+1]));try{p&&o()&&await i(),o()&&await e(f,i),o()?d.use(f):f.dispose()}catch(v){throw f.dispose(),mm(c),v}}t=l}}var So=5;function vm(t,e){let i=new O,r=new Ke,a=new Ct(4,4,{type:Gt,generateMipmaps:!0,minFilter:$t}),n=new Er,o=.36,s=new qi,l=new ti(new O(-1.5,.3,-4.4),new O(-.1,.4,-2.9)),c=new O;n.camera.layers.set(So);function h(u,p){a.setSize(u>>2,p>>2),t.initRenderTarget(a)}function d(u,p,f,v,g){e.uTableStrength.value=0,p.updateMatrixWorld(),c.setFromMatrixPosition(p.matrixWorld);let m=f.position.y+o,y=c.x-f.position.x+.8,M=c.z-f.position.z+3.65;if(c.y<m+.05||y*y+M*M>30||(s.setFromProjectionMatrix(r.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse)),!s.intersectsBox(l.clone().translate(f.position))))return;h(v,g),n.aim(p,m,e.uTableMatrix.value);let _=t.getRenderTarget(),b=t.getClearColor(new it),w=t.getClearAlpha();e.uRawColor.value=1,i.copy(e.uCameraPoint.value),e.uCameraPoint.value.set(n.camera.position.x-f.position.x,n.camera.position.y-f.position.y,n.camera.position.z-f.position.z),t.setRenderTarget(a),t.setClearColor(0,0),t.clear(),t.render(u,n.camera),t.setRenderTarget(_),t.setClearColor(b,w),e.uRawColor.value=0,e.uCameraPoint.value.copy(i),e.uTableMap.value=a.texture,e.uTableStrength.value=1}return{render:d,resize:h,dispose:()=>a.dispose()}}var Vs=32,Jb=Vs**3*4,xm={led:[4,2.88,1.76],"led-soft":[5,3.7,2.3],spot:[20,16,11.6],"fire-glow":[14,8.4,3.36]};async function ym({renderer:t,folder:e,details:i,isPhone:r,options:a,files:n}){let o=i.interior,s=e+"interior/",l={},c={},h=r?4:8,d=(L,U)=>L[U]&&(L.library?`materials/${L[U]}`:L[U]),u=(L,U)=>U?`${e}../../${L}`:`${s}textures/${L}`,p=async(L,{isColor:U,isClamped:P,isShared:Q,format:ue},_e="-half",C=a)=>{let T=await n.loadPicture(u(L,Q)+_e+".webp",C,r&&!_e?ue===Bi?2:ue===Sr?1:4:0);return T.colorSpace=U?Zt:ci,T.wrapS=T.wrapT=i.grid&&L!=="planks"&&!P&&!Q?ao:P?Ui:zi,T.anisotropy=h,ue&&(T.format=ue),T},f=async(L,U,P)=>{let Q=m.includes(`${L}-tint`),ue=`${s}light-${L}${U}.webp`,_e=await n.loadLightmap(ue,P,Q);return _e.colorSpace=Q?ci:Zt,_e.wrapS=_e.wrapT=Ui,_e.anisotropy=4,_e.generateMipmaps=!0,_e},v=o.materials,g={};for(let[L,U]of Object.entries(o.roomMaterials||{}))g[L]={...v,...U};let m=o.lights||o.groups,y=new Map;for(let L of[v,...Object.values(g)].flatMap(Object.values))for(let[U,P,Q]of[["map",1],["normalMap",0,Bi],["roughnessMap",0,Sr]])L[U]&&!(r&&U==="normalMap"&&L.mel)&&y.set(d(L,U),{isColor:P,isClamped:L.clamp,isShared:!!L.library,format:L.library&&Q});let M=new Set;if(r)for(let{group:L,material:U}of o.parts){let P=(g[L]||v)[U];if(P)for(let Q of["map","normalMap","roughnessMap"])P[Q]&&M.add(d(P,Q))}let _=(async()=>{let L=await n.loadBytes(s+"tone-map.bin",Jb,a),U=new po(L,Vs,Vs,Vs);return U.minFilter=U.magFilter=At,U.unpackAlignment=1,U.needsUpdate=!0,U})(),b=(async()=>{let L=await Promise.all(["px","nx","py","ny","pz","nz"].map(P=>n.loadCubeFace(`${s}probe-${P}.webp`,a))),U=new xn(L);return U.flipY=!1,U.colorSpace=ci,U.generateMipmaps=!0,U.minFilter=$t,U.needsUpdate=!0,U})(),w=n.loadPackedGeometry(s,o.geometryBytes,a),[E,x,S]=await Promise.all([w,_,b,...[...y].map(async([L,U])=>{(!r||M.has(L))&&(c[L]=await p(L,U))}),...m.map(async L=>{l[L]=await f(L,"-half",a)})]),A=new Kt(new Uint8Array([255,255,255,255]),1,1);A.needsUpdate=!0;let R={uCompress:pi,uToneMap:{value:x},uRawColor:{value:0},uProbe:{value:S},uCameraPoint:{value:new O},uFlicker:{value:new xt(1,0,0,0)},uFloorMap:{value:A},uFloorMatrix:{value:new Ke},uFloorStrength:{value:0},uTableMap:{value:A},uTableMatrix:{value:new Ke},uTableStrength:{value:0},uWaterTime:{value:0}},D=new Ht,B={},N=[],F=[];D.scale.setScalar(1/1500);let G=(L,U,P={})=>new tt({uniforms:{...R,...L},vertexShader:Zf,fragmentShader:Hs+U,...P}),W=(L,U)=>G({},ks+`
          varying vec3 vLocalPosition;
          uniform vec3 uCameraPoint;
          uniform float uCompress;
          void main(){
            vec3 v=normalize(vLocalPosition-uCameraPoint),n=normalize(cross(dFdx(vLocalPosition),dFdy(vLocalPosition)));
            if(dot(n,v)>0.)n=-n;
            float f=${U}+.5*pow(clamp(1.+dot(n,v),0.,1.),5.);
            gl_FragColor=vec4(toDisplayTone(mix(vec3(.02),sampleProbe(vLocalPosition,reflect(v,n),1.),f/(f+${L}))),f+${L});
            ${Tn}gl_FragColor.a=f+${L};
          }
        `,{transparent:!0,depthWrite:!1,side:pt}),X=(L,U="")=>G({c:{value:new O(...L)}},`
        uniform vec3 c;
        uniform float uCompress;
        void main(){
          gl_FragColor=vec4(toDisplayTone(c${U}),1.);
          ${Tn}
        }
      `),k={lamp:G({},`
        varying vec3 vLocalPosition,vNormal;
        uniform vec3 uCameraPoint;
        uniform float uCompress;
        void main(){
          float k=max(dot(normalize(vNormal),normalize(uCameraPoint-vLocalPosition)),0.);
          gl_FragColor=vec4(toDisplayTone(vec3(1.55,1.12,.70)*(.30+.62*k*k+.35*smoothstep(.55,1.,k))),1.);
          ${Tn}
        }
      `),"window-glass":W(".03",".006"),"smoked-glass":W(".05",".006"),cake:X([.045,.13,.1])};for(let L in xm)k[L]=X(xm[L]);let H=G({},ks+`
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
      `),V=i.grid?Kf:ks;k.water=H;let q=(L,U,P=L)=>{let Q=L+U+P;if(B[Q])return B[Q];let ue=(g[L]||v)[U]||{size:1,tint:[.5,.5,.5],roughness:.6},_e=ue.alpha||/^(curtain|leaf)$/.test(U),C={};ue.map&&ue.mode!=="floor"&&(C.HAS_COLOR_MAP=""),c[d(ue,"normalMap")]&&(C.HAS_NORMAL_MAP=""),ue.roughnessMap&&(C.HAS_ROUGHNESS_MAP=""),ue.library&&(C.IS_LIBRARY=""),l[`${P}-tint`]&&(C.HAS_LIGHT_TINT=""),ue.planks&&(C.PLANK_ROWS=ue.planks.toFixed(1)),ue.mode==="floor"&&(C.IS_PARQUET=""),ue.mode==="velvet"&&(C.IS_VELVET=""),ue.alpha&&(C.HAS_CUTOUT=""),_e&&(C.IS_TWO_SIDED=""),U==="curtain"&&(C.IS_CURTAIN=""),L==="corner"&&U==="black-marble"&&(C.IS_TABLE="");let T=G({uColorMap:{value:c[d(ue,"map")]||A},uNormalMap:{value:c[d(ue,"normalMap")]||A},uRoughnessMap:{value:c[d(ue,"roughnessMap")]||A},uLightmap:{value:l[P]},uLightTint:{value:l[`${P}-tint`]||A},uLightRange:{value:o.lightRange[P]},uTint:{value:new O(...ue.tint)},uSheen:{value:new O(...ue.sheen||[0,0,0])},uGlow:{value:new O(...ue.glow||[0,0,0])},uTileSize:{value:ue.size||1},uRoughness:{value:ue.roughness},uMetalness:{value:ue.metalness||0},uNormalStrength:{value:ue.normalStrength??1},uWrap:{value:ue.wrap??.25}},V+$f,{defines:C,side:_e?pt:zr});return i.grid?dm(T,i,L,U,ue):pm(T,L,U),T.userData={group:L,light:P,materialName:U,baseTint:new O(...ue.tint),baseSheen:new O(...ue.sheen||[0,0,0]),nextTint:new O(...ue.tint),nextSheen:new O(...ue.sheen||[0,0,0])},B[Q]=T},J=sm(t,i,r,R),he=async(L,U,P)=>{for await(let{part:Q,geometry:ue}of Bs(L,U,a.signal)){if(Q.group==="unlit"&&(Q.material==="bowl-flame"||Q.material==="embers")){ue.dispose();continue}let _e=Q.group==="unlit"?k[Q.material]:q(Q.group,Q.material,Q.light);if(!_e)continue;let C=new Ze(ue,_e);J.add(C,Q),C.userData.part="interior:"+Q.group+":"+Q.material,_e.transparent&&(C.renderOrder=4),P===D&&(Q.material==="floor"||Q.material==="rug")&&N.push(C),(Q.group==="corner"&&Q.material!=="black-marble"||Q.material==="fire-glow")&&P===D&&F.push(C),P.add(C)}};await he(E,o.parts,D),i.grid&&um(D.children);for(let L of F)L.layers.enable(So);let ce=0,z=0,Z=()=>{for(let L of Object.values(B)){let U=Jf[ce]?.[L.userData.materialName]||[1,1,1];L.userData.nextTint.copy(L.userData.baseTint).multiply(new O(...U)),L.userData.nextSheen.copy(L.userData.baseSheen).multiply(new O(...U))}},K=()=>{for(let L of Object.values(B))L.uniforms.uTint.value.copy(L.userData.nextTint),L.uniforms.uSheen.value.copy(L.userData.nextSheen)},de=r||i.grid?null:vm(t,R),be=new O,le={},Ae={},oe=new Set,ae=(L,U)=>{for(let P of Object.values(B))for(let Q of["uColorMap","uNormalMap","uRoughnessMap"])P.uniforms[Q].value===L&&(P.uniforms[Q].value=U)},me=(L,U)=>{for(let{userData:P,uniforms:Q}of Object.values(B))P.light===L&&(Q.uLightmap.value=U),`${P.light}-tint`===L&&(Q.uLightTint.value=U)},Ce=(L,U)=>{L.updateMatrixWorld(),be.setFromMatrixPosition(L.matrixWorld),i.grid?R.uCameraPoint.value.setFromMatrixPosition(U.matrixWorld).negate().add(be):R.uCameraPoint.value.subVectors(be,U.position)},Le=null,De=(L,U,P)=>{Le&&Ce(P,Le)};for(let L of D.children)L.onBeforeRender=De;async function Ue(L,U,P,Q,ue){g[L]&&me(L,P),g[L]=U.materials,l[L]=P,o.lightRange[L]=U.lightRange,await he(Q,U.parts,ue);for(let _e of ue.children)_e.onBeforeRender=(C,T,j)=>{De(C,T,j),_e.material===H&&(R.uWaterTime.value=performance.now()/1e3%600)};Z(),z||K()}return{addRoom:Ue,loadRoomMaterial(L){if(y.has(L))return p(L,y.get(L))},discardRoomLight(L,U){l[L]===U&&(delete l[L],me(L,null))},textures:c,group:D,mirrors:J,floorMeshes:N,sharedUniforms:R,materials:B,water:H,updateCamera(L){De(0,0,L)},setWaterTime(L){R.uWaterTime.value=L},set holder(L){Le=L},setFireFlicker(L){R.uFlicker.value=L},setRawColor(L){R.uRawColor.value=L},setFloorReflection(L){R.uFloorMap.value=L.uFloorMap.value||A,R.uFloorMatrix.value.copy(L.uFloorMatrix.value),R.uFloorStrength.value=L.uFloorMap.value?L.uFloorStrength.value:0},resizeTableReflection(L,U){de?.resize(L,U)},renderTableReflection(...L){de?de.render(...L):R.uTableStrength.value=0},async warm(L,U){await U(),t.initTexture(x),(i.grid||r)&&await U(),t.initTexture(S);let[P]=S.image;await U(S.image.length*P.width*P.height);for(let Q of[...Object.values(l),...Object.values(c)])await L(Q)},async sharpen(L,U,P,Q,ue){if(r&&i.grid)return;let _e=o.groups.includes(Q)?Q:null,C=new Set,T=new Set;if(_e)for(let ie of o.parts){if(ie.group!==_e)continue;let se=ie.light||ie.group;T.add(se).add(`${se}-tint`);let fe=(g[_e]||v)[ie.material];if(fe)for(let Se of["map","normalMap","roughnessMap"])fe[Se]&&C.add(d(fe,Se))}let j=[];for(let ie of _e?[!0,!1]:[!1]){for(let se of r?[]:m)T.has(se)!==ie||le[se]||j.push({load:()=>f(se,"",{cache:"no-cache",signal:a.signal}),use(fe){le[se]=fe,me(se,fe)}});for(let[se,fe]of y)C.has(se)!==ie||!c[se]||Ae[se]||oe.has(se)||j.push({load:()=>p(se,fe,"",{cache:"no-cache",signal:a.signal}),use(Se){let Y=c[se];ae(Y,Se),r?(oe.add(se),c[se]=Se,Y.dispose(),Y.image?.close?.(),ue?.()):Ae[se]=Se}})}await Gs(j,{upload:L,nextFrame:U,isNeeded:P,signal:a.signal,prefetch:!r})},soften(){if(!r){for(let L in le)me(L,l[L]),le[L].dispose(),delete le[L];for(let L in Ae)ae(Ae[L],c[L]),Ae[L].dispose(),delete Ae[L]}},finish(L,U){ce=L,Z(),U?(K(),z=0):z=1},tick(L){if(z<=0)return!1;z-=L*.7;let U=1-Math.exp(-L*6);for(let P of Object.values(B))P.uniforms.uTint.value.lerp(P.userData.nextTint,U),P.uniforms.uSheen.value.lerp(P.userData.nextSheen,U);return z<=0&&K(),!0},get sharedMaps(){return r?[]:[...y].filter(([,L])=>L.isShared).map(([L])=>u(L,!0)+".webp")},get full(){return Object.keys(le).length},dispose(){for(let L of[...Object.values(B),...Object.values(k)])fi(t,L);for(let L of[x,S,A,...Object.values(l),...Object.values(le),...Object.values(Ae),...Object.values(c)])L.dispose();J.dispose(),de?.dispose()}}}var Rn=class extends Ht{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}refreshPlacement(){super.updateMatrixWorld(!0)}};var wm=Qe/2,_m=3-17.65-1.5*Math.PI,Sm=20+1.5*Math.PI+13.6812-3,Mm=10-3.27882,bm=wm+10-2.55,Da=(t,e,i,r,{facing:a=1,room:n,welcome:o,landing:s,portraitLanding:l=s}={})=>({x:t,y:e,facing:a,span:[i,r],angle:Math.atan2(t,11-e),station:(a===1?0:wm)+10+a*t,room:n,welcome:o,landing:s,portraitLanding:l}),hi={library:Da(-10.32,0,_m,Mm,{welcome:{position:[-9.4,6.2],lookAt:[-11.6,2.5,1.2],lens:18,eyeHeight:1.4}}),family:Da(10.4,0,Mm,Sm,{welcome:"living"}),city:Da(-9.62,22,bm,Qe+_m,{facing:-1}),vinyl:Da(10.23,22,Sm,bm,{facing:-1,welcome:{position:[11.2,18.2],lookAt:[11.65,22.4,1.1],lookAtPortrait:[10.3,21.5,1.1],lens:17,eyeHeight:1.47}}),living:Da(1.5,0,-12,32,{room:"living",welcome:{position:[1.25,2.9],lookAt:[-4.9,-1.5,2.25],lookAtPortrait:[-5.2,-2.6,1.9]}}),dining:Da(-6.425,0,-12,32,{room:"dining",landing:{position:[-6.425,.76],lookAt:[-7.37,3.81,1.21]}}),guest:Da(9.46,0,-12,32,{room:"guest",landing:{position:[9.46,.76],lookAt:[11.45,3.25,1.48]},portraitLanding:{position:[9.46,.76],lookAt:[12.8,3.8,.88],lens:13}})},Ws=(t,e)=>Math.abs(Math.atan2(Math.sin(t-e),Math.cos(t-e)));function Xs(t,e){return e.reduce((i,r)=>Ws(t,hi[r].angle)<Ws(t,hi[i].angle)?r:i)}function Em(t){let e=Object.keys(Nt).filter(n=>hi[n]),i=Xs(t,e),r=null,a=0;return{get value(){return i},update(n,o,s){let l=Xs(n,e),c=Ws(n,hi[i].angle)-Ws(n,hi[l].angle);return s||l===i||c<Math.PI/15?(r=null,!1):r!==l?(r=l,a=o,!1):o-a<250?!1:(i=l,r=null,!0)}}}var rr={floor:Nt.penthouse.floors[0],cutout:[5.72,15.48,.95],doubleHeight:[5.8,15.4],openDepths:[9.45,12.1]},du={35:[17.9,21.5,24.6,30.5,36,41,46,51,56,61,66,71,75.5,79.5,83.2],36:[1.6,4.2,17.3,19.6,23,27,31,35,39,43,47,51,55,59,63,67,71,75,78.5,81.5,85,88.4]};var ar=`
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
`,Mo=[-.6,.075,.8],Tm=ar+`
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
`;var bo=new O(...Mo).normalize();function oa(t,e,i,r){let a=new ht;a.setAttribute("position",new Ne(t,3)),e&&a.setAttribute("color",new Ne(e,3));for(let n in r)a.setAttribute(n,new Ne(r[n][0],r[n][1]));return a.setIndex(i),a}function js(t,e,i){let r=Math.max(0,t*bo.x+e*bo.y+i*bo.z),a=.5+.5*(t*bo.x+i*bo.z),n=.5+.5*e;return[.045+.05*a+.02*n+.62*r,.048+.025*a+.035*n+.27*r,.085+.015*a+.06*n+.15*r]}function qs(t){return()=>(t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296)}function sa(t){if(du[t])return du[t];let e=qs(t*7919+13),i=[];for(let r of[2.4,5.7,8.3,15.7,18.1])e()<.62&&i.push(r);for(let r=22;r<Qe-1.5;r+=3.1)e()<.5&&i.push(r+e());return[hi.city.station,hi.vinyl.station].reduce((r,a)=>r.map(n=>Math.abs(n-a)<2.05?a+Math.sign(n-a)*2.05:n),i)}var Rm=t=>1.5*Math.PI+t-3,Qb=.4,Ys=3.26,wo=.042;function An(t){let e=t.innerDepth,i=Rm(e);return[-1,1].map(r=>{let a=r<0?Qe-i:20+i,n=13+Dt(a,t.floor)-.12;return{start:r*13,end:r*n,y:e}})}function Zs(t){let e=Rm(t.innerDepth)-1;return sa(t.floor).filter(i=>i<20+e||i>Qe-e)}var Fa=(t,e,i)=>Math.abs(e)>13&&i>=t.innerDepth-Qb;function Am(){let t=[],e=[],i=[],r=(s,l,c,h,d,u=0,p=0)=>{s.rotateX(p).rotateY(u).translate(c,h,d);let{position:f,normal:v}=s.attributes;for(let g of s.index.array)t.push(f.getX(g),f.getY(g),f.getZ(g)),e.push(v.getX(g),v.getY(g),v.getZ(g)),i.push(...l);s.dispose()};return{shape:r,box:(s,l,c,h,d,u,p,f,v)=>r(new Ei(d,u,p),s,l,c,h,f,v),drum:(s,l,c,h,d,u,p=1)=>r(new Ns(d,d*p,u,32),s,l,c,h),mesh:()=>{let s=new ht;for(let[l,c]of Object.entries({position:t,normal:e,color:i}))s.setAttribute(l,new Ne(c,3));return s}}}var ur=[.205,.108,.058],Cn=[.084,.042,.024],$s=[.79,.596,.377],pu=(t,e)=>t.map(i=>i*(.94+.1*Math.sin(e*53)));function Cm(t=!1){let e=Am();t&&e.box(Cn,0,1.05,0,1,2.1,.02);for(let i of[.12,1.98])e.box(Cn,0,i,0,1,.053,.05);for(let i=0;i<42;i++)e.box(pu(ur,i),(i+.5)/42-.5,1.05,0,.018,2.1,wo*2);return e.mesh()}function ew(t){let e=Am(),i=t?[.58,.202,.084]:[.105,.206,.158];if(t){for(let r=-4;r<=4;r++)e.box(pu(ur,r),0,.746,r*.092,1.84,.05,.087);for(let r of[-.68,.68]){for(let a of[-.31,.31,.52,.78])e.box(Cn,r,a>.4?.22:.36,a,.052,a>.4?.44:.72,.052);e.box(Cn,r,.68,0,.064,.08,.75),e.box(ur,r,.69,.83,.05,.56,.05,0,.12)}e.box(ur,0,.42,.65,1.86,.062,.46);for(let r=-1;r<=1;r++)e.box($s,r*.601,.49,.65,.59,.08,.44);for(let r=0;r<3;r++)e.box(pu(ur,r),0,.685+r*.105,.81+r*.013,1.86,.094,.035,0,.12);e.drum(i,.36,.867,0,.094,.19,.68);for(let r of[-.49,-.26])e.drum($s,r,.83,.06,.045,.112,.87)}else{for(let r of[-1,1]){let a=-r*.88,n=(o,s,l,c,h,d,u,p=0)=>{e.box(o,r*.97+s*Math.cos(a)+c*Math.sin(a),l,c*Math.cos(a)-s*Math.sin(a)+r*.22,h,d,u,a,p)};for(let o of[-.345,.345]){for(let s of[-.275,.275])n(ur,o,.29,s,.047,.58,.047);n(ur,o,.606,0,.079,.041,.72),n(ur,o,.326,0,.038,.071,.68)}n(ur,0,.327,0,.66,.048,.68);for(let o=-4;o<=4;o++)n(ur,o*.073,.63,-.33,.06,.57,.03,-.21);n($s,0,.404,.013,.64,.122,.62),n(i,0,.667,-.23,.633,.449,.14,-.21)}e.drum(Cn,0,.046,-.22,.195,.041),e.drum(Cn,0,.25,-.22,.044,.41,1.85),e.drum(ur,0,.475,-.22,.342,.049),e.drum($s,.08,.56,-.19,.042,.121,.81),e.drum(i,-.11,.567,-.24,.064,.14,.68)}return e.mesh()}function Pm(t=new Ee){return new tt({vertexColors:!0,side:pt,uniforms:{seat:{value:t}},vertexShader:`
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
    `})}function Lm(t,e){let i=Pm();for(let r of e)for(let{start:a,end:n,y:o}of An(r)){let s=new Ze(Cm(!0),i);s.name="terrace-divider",s.position.set((a+n)/2,r.height-.01,-o),s.scale.set(Math.abs(n-a),(Ys+.01)/2.1,1),t.add(s)}return i}function Im(t,e,i,r,a){let n=!!a.facesCity,o=a.entry.position[0]>0,s=!!a.hasOwnTerraceFurniture,l=s?8.15:n?-4.5:o?5.82:-6.62,c=new Ee(l,0),h=Pm(c),d=y=>{let M=new Ze(y,h);return e.add(M),M},u=s?null:d(ew(o)),p=i.map(()=>d(Cm())),f=160,v=new Yi(1,1,f,1);v.rotateX(-Math.PI/2);let g=v.attributes.position;v.setAttribute("color",new Ne(new Array(g.count*3).fill(-1),3)),d(v);function m(y){for(let _=0;_<=f;_++){let b=i[0]+(i[1]-i[0])*_/f;for(let w=0;w<2;w++){let[E,x]=r(b,w?Dt(b,y)-.16:.02);g.setXYZ(_+w*(f+1),E,-.011,-x)}}g.needsUpdate=!0,v.computeBoundingSphere(),i.forEach((_,b)=>{let[w,E]=r(_,0),[x,S]=r(_,Dt(_,y)-.15);p[b].position.set((w+x)/2,0,-(E+S)/2),p[b].rotation.y=Math.atan2(S-E,x-w),p[b].scale.x=Math.hypot(x-w,S-E)});let M=Math.min(...[-1.28,0,1.28].map(_=>Dt((n?46+3*Math.PI-l:10+l)+_,y)));if(c.y=Math.min(2.42,M-(o?1.55:1.28)),s){c.y=-22.85;return}n&&(u.rotation.y=Math.PI,c.y=-22-c.y),u.position.set(l,-.011,c.y)}return{place:m,dispose:()=>fi(t,h)}}var Ks={},Js=(t,e)=>(Ks[e]||(Ks[e]=new Cs(t),Ks[e].compileCubemapShader()),Ks[e]),fu={},mu=(t,e)=>{if(!fu[e]){let i=new yn(e,{type:Gt});t.initRenderTarget(i),fu[e]=Js(t,e).fromCubemap(i.texture),i.dispose()}return fu[e].texture},Dm=t=>mu(t,128);function Pn(t,e){function i(o){let{source:s,generateMipmaps:l}=o,{dataReady:c}=s;o.isFramebufferTexture=!0,o.generateMipmaps=!1,s.dataReady=!1;try{t.initTexture(o)}finally{delete o.isFramebufferTexture,o.generateMipmaps=l,s.dataReady=c}}async function r(o,s){let l=o.userData.slices;if(l){o.userData.slices=null;let y=new Ee,M=o.image.width;i(o),await s();for(let _ of l){let b=new Uint8Array(_.d.buffer),w=new Kt(b,M,_.n,o.format);w.colorSpace=o.colorSpace,y.set(0,_.y),o.generateMipmaps=_===l.at(-1),t.copyTextureToTexture(w,o,null,y),await s(M*_.n)}return}let c=o.image,h=c.width,d=c.height;if(!(typeof ImageBitmap=="function"&&c instanceof ImageBitmap&&h*d>12e5)||t.properties.get(o).__webglInit){let y=t.info.memory.textures;return t.initTexture(o),s(t.info.memory.textures>y?h*d:0)}let p=o.onUpdate,f=new bi(c),v=new Ef,g=new Ee,m=Math.max(64,Math.floor(1e6/h/64)*64);f.flipY=!1,o.onUpdate=null,i(o),await s();for(let y=0;y<d;y+=m){let M=Math.min(d,y+m);v.min.set(0,y),v.max.set(h,M),g.set(0,y),o.generateMipmaps=M===d,t.copyTextureToTexture(f,o,v,g),await s(h*(M-y))}p&&p(o)}let a=(o,s=2e5)=>{if(e)return o;let l=performance.now(),c=0;return async(h=0)=>{c+=h,(performance.now()-l>2||c>s)&&(await o(),l=performance.now(),c=0)}};return{upload:r,pace:a,uploadGently:(o,s)=>r(o,a(s))}}function Qs(t,e){let i=Fm(t,e);return i.renderOrder=5,i}function Fm(t,e){let i=[],r=[],a=[];t.forEach(([o,s,l,c,h,d],u)=>{let p=Math.hypot(l-o,c-s),f=(c-s)/p,v=(l-o)/p;for(let[g,m,y]of[[o,s,h],[l,c,h],[l,c,d],[o,s,d]])i.push(g,y,-m),r.push(f,0,v);u*=4,a.push(u,u+1,u+2,u,u+2,u+3)});let n=new ht;return n.setAttribute("position",new Ne(i,3)),n.setAttribute("normal",new Ne(r,3)),n.setIndex(a),new Ze(n,e)}function Om(t,e){let i=new Ht;for(let[r,a,n,o,s,l]of t||[]){let c=new Ze(new Ei(a-r,l-s,o-n),e);c.position.set((r+a)/2,(s+l)/2,-(n+o)/2),i.add(c)}return i}function Nm(t,e,i){let r=e.material==="bronze";if(!t.lockedDoorways||!r&&e.material!=="walnut")return;let{position:a,normal:n,uv:o}=i.attributes,s=t.scale;for(let[l,c,h,d,u,p,f]of t.lockedDoorways){if(u!==e.level)continue;let v=c-l<d-h,[g,m,y,M]=v?[l,c,h,d]:[h,d,l,c],_=[],b=1/0,w=-1/0;for(let S=0;S<a.count;S++){let A=a.getX(S)/s,R=-a.getZ(S)/s,D=a.getY(S)/s;if(A<l||A>c||R<h||R>d||D<p||D>f)continue;let B=v?R:A;b=Math.min(b,B),w=Math.max(w,B),_.push(S)}let E=.05-.003,x=(b+w)/2;for(let S of _){let A=a.getX(S)/s,R=-a.getZ(S)/s,D=a.getY(S)/s,B=v?R:A,F=(v?A:R)<(g+m)/2,G=r?F?g-.03:m+.03:F?g:m,W=r?B-x+(x<(y+M)/2?y+.16:M-.16):B<x?y+E:M-E;if(A=v?G:W,R=v?W:G,!r){D=D<(f+p)/2?p-.003:f-E;let X=n.getY(S);o.setXY(S,Math.round(1e3*(X?W:D-p)),Math.round(1e3*(X?G:n.getX(S)?R:A)))}a.setXYZ(S,Math.round(A*s),Math.round(D*s),-Math.round(R*s))}}}function el(t){if(!t.rooms)return null;let e=[];function i([n,o,s,l,,c,h],d,u){if(o-n<l-s){let v=d<(n+o)/2?o+.037:n-.037;e.push([v,s-.04,v,l+.04,c-.04,h+.04])}else{let v=u<(s+l)/2?l+.037:s-.037;e.push([n-.04,v,o+.04,v,c-.04,h+.04])}}if(t.levels){let{gallery:n,hall:o}=t.rooms;for(let d of t.lockedDoorways??[])i(d,...(d[4]===n.level?n:o).position);let[[s,l,,c]]=n.bounds,{height:h}=t.levels[n.level-1];e.push([s,c+.093,l,c+.093,h-.01,h+3.61])}else{let n=t.rooms.hallway;for(let o of t.walls){let[s,l,c,h]=o;if(Math.abs(Math.min(l-s,h-c)-.1)>1e-5)continue;let d=(s+l)/2,u=(c+h)/2;n.bounds.some(([p,f,v,g])=>Math.abs(Math.min(d-p,f-d,u-v,g-u))<1e-5)&&i(o,...n.position)}}let r=new wi({color:1051915,side:pt}),a=Fm(e,r);return a.name="door-backs",a.visible=!1,a}var Rr=[{id:"oak",name:"Дуб и глина",swatches:["#b07a4c","#a14a2c","#e6d9c6"],colors:{"oak-floor":"#ba9068",oak:"#bd9364",walnut:"#744a2c",plaster:"#f0ebe2",boucle:"#ece5d8",olive:"#676a55",terracotta:"#94603f",linen:"#ebe4d7",curtain:"#e6ddcf",stone:"#e2d6c3",marble:"#f4f1ec",rug:"#e0d6c5",tile:"#a3b0a3",clay:"#94664d",pot:"#c0ad94",deck:"#a88f74"}},{id:"milk",name:"Молоко и лён",swatches:["#dcc6a4","#8fa0a6","#f3eee4"],colors:{"oak-floor":"#dcc3a0",oak:"#dcc09a",walnut:"#cdb18b",plaster:"#f0ebe2",boucle:"#eee8dc",olive:"#93a3a8",terracotta:"#8aa0a8",linen:"#efe9df",curtain:"#ebe4d8",stone:"#ece6db",marble:"#f7f5f1",rug:"#e4dccd",tile:"#d9dcd6",clay:"#c9b8a4",pot:"#e0d6c7",deck:"#c0ad93"}},{id:"night",name:"Орех и графит",swatches:["#5a3a28","#2f3b3f","#a79a8a"],colors:{"oak-floor":"#75543f",oak:"#6f4e3a",walnut:"#3b302b",plaster:"#a9a094",boucle:"#a79c8c",olive:"#33454a",terracotta:"#93683a",linen:"#c3b8a7",curtain:"#8f8779",stone:"#a39c94",marble:"#6f6a68",rug:"#7f7a72",tile:"#57666a",clay:"#6b4a3b",pot:"#7f766b",deck:"#6d5a4a"}}];var tw={penthouse:[{materials:/^(shell|ceiling|living)/,position:[-.45,6.85],sill:.45,isTurned:0,halfWidth:1.2,height:.66,halfDepth:.3,flameHalfLength:1.07,flameHalfDepth:.036,flameHeight:.38,lightPower:3.4},{materials:/^terrace-upper/,position:[15.67,7.798],sill:3.976,isTurned:0,halfWidth:0,height:0,halfDepth:0,flameHalfLength:0,flameHalfDepth:.15,flameHeight:.46,lightPower:1.1,zone:"fire-terrace"}]},dr=null,Um=()=>{if(dr)return dr;let t=32,e=new Uint8Array(t*t*t*4),i=20261226;for(let r=0;r<e.length;r++){i=i+1831565813|0;let a=Math.imul(i^i>>>15,1|i);a=a+Math.imul(a^a>>>7,61|a)^a,e[r]=(a^a>>>14)>>>24}return dr=new po(e,t,t,t),dr.format=ri,dr.minFilter=dr.magFilter=At,dr.wrapS=dr.wrapT=dr.wrapR=zi,dr.needsUpdate=!0,dr},iw=`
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
`,gu=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,rw=`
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
    ${gu}
    gl_FragColor.a=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
  }
`,la;function aw(){return la||(la=new Kt(Um().image.data.subarray(0,16384*4),128,128),la.minFilter=la.magFilter=At,la.wrapS=la.wrapT=zi,la.needsUpdate=!0),la}var nw=`
  varying vec3 vLocalPosition;
  flat varying vec3 vCameraPoint;
  void main(){
    vLocalPosition=position;
    vCameraPoint=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,ow=`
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
    ${gu}
  }
`,sw=`
  attribute vec3 aShade;
  varying vec3 vLocalPosition,vShade;
  flat varying vec3 vCameraPoint;
  void main(){
    vLocalPosition=position;
    vShade=aShade;
    vCameraPoint=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,lw=`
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
`,cw=`
  uniform float uCompress;
  varying float vAlpha;
  void main(){
    vec2 q=gl_PointCoord*2.-1.;
    float r=1.-dot(q,q);
    if(r<0.)discard;
    gl_FragColor=vec4(vec3(9.,3.4,.7)*vAlpha*r,1.);
    ${gu} gl_FragColor.a=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
  }
`;function hw(t,e,i){let r=[],a=[],n=[],o=new Vh(1,0),s=o.getAttribute("position"),l=[],c=[];for(let g=0;g<s.count;g++){let m=[s.getX(g),s.getY(g),s.getZ(g)],y=l.findIndex(M=>Math.abs(M[0]-m[0])+Math.abs(M[1]-m[1])+Math.abs(M[2]-m[2])<1e-4);y<0&&(y=l.length,l.push(m)),c.push(y)}o.dispose();let h=new Ii,d=new O,u=(g,m,y)=>{let M=r.length/3,_=e();h.set(e()*6,e()*6,e()*6);let b=t.halfWidth?.02*Math.exp(-m*m/.0055):.045*Math.exp(-(g*g+m*m)/.03),w=.75+e()*.6,E=.55+e()*.35;for(let x of l){let S=y*(.78+e()*.44);d.set(x[0]*w,x[1],x[2]).multiplyScalar(S).applyEuler(h),d.y*=E;let A=b+y*.28+d.y;r.push(g+d.x,Math.max(A,.001),m+d.z),a.push(_,d.y/y*.5+.5,0)}for(let x of c)n.push(M+x)},p=i?.052:.04,f=t.halfWidth?0:.35;if(t.halfWidth)for(let g=-t.halfWidth+.02;g<t.halfWidth-.015;g+=p)for(let m=-t.halfDepth+.03;m<t.halfDepth-.022;m+=p)u(g+(e()-.5)*p*.9,m+(e()-.5)*p*.9,p*(.55+e()*e()*.55));else for(let g=-f;g<f;g+=p)for(let m=-f;m<f;m+=p){let y=g+(e()-.5)*p*.9,M=m+(e()-.5)*p*.9;y*y+M*M<f*f&&u(y,M,p*(.55+e()*e()*.6))}if(t.halfWidth){let g=r.length/3,m=t.halfWidth-.086,y=.085,M=.0145;for(let[_,b]of[[-m,-y],[m,-y],[m,y],[-m,y]])r.push(_,M,b),a.push(0,0,1);for(let[_,b]of[[-m,-y],[m,-y],[m,y],[-m,y]])r.push(_,0,b),a.push(0,0,1);n.push(g,g+2,g+1,g,g+3,g+2);for(let _=0;_<4;_++){let b=(_+1)%4;n.push(g+_,g+b,g+4+b,g+_,g+4+b,g+4+_)}}let v=new ht;return v.setAttribute("position",new Ne(r,3)),v.setAttribute("aShade",new Ne(a,3)),v.setIndex(n),v}function zm({renderer:t,layoutId:e,root:i,holder:r,materials:a,isPhone:n}){let o=tw[e];if(!o?.length)return null;let s=matchMedia("(prefers-reduced-motion:reduce)").matches;i.children.forEach(y=>{y.userData.part==="raw:fire"&&(y.visible=!1)});let l=0,c={value:900},h=[],d=[],u=new qi,p=new Ke,f=new ti,v={transparent:!0,depthWrite:!1,blending:Ch,blendSrc:Ph,blendDst:Ps,blendEquation:Qr};o.forEach((y,M)=>{let _=M*77+5,b=()=>(_=_*16807%2147483647,_/2147483647),w=!y.halfWidth,E={value:37+M*4.7},x={value:new xt(y.flameHalfLength,y.flameHalfDepth,y.flameHeight,w?.17:.085)},S={value:new xt(1,0,0,0)},A={value:1},R={uCompress:pi,uTime:E,uFlameSize:x,uFlicker:S},D=new Ht;D.position.set(y.position[0],y.sill,-y.position[1]),y.isTurned&&(D.rotation.y=Math.PI/2),r.add(D);let B=[w?.24:y.halfWidth-.024,w?.5:Math.min(y.height-.03,y.flameHeight*1.38),w?.24:.075],N=new Ei(B[0]*2,B[1],B[2]*2);N.translate(0,B[1]/2,0);let F={SLICES:n?2:3,FLAME_BOX:`vec3(${B.map(he=>he.toFixed(3))})`,FLAME_GAIN:w?"(1.65)":"(2.1)",...w?{IS_BOWL:1}:{}},G=new Ze(N,new tt({uniforms:{...R,uFlowMap:{value:aw()},uAmplitude:A},vertexShader:nw,fragmentShader:rw,defines:F,...v}));G.position.y=w?.045:.023,G.renderOrder=2;let W=new Ze(hw(y,b,n),new tt({uniforms:{...R,uNoiseMap:{value:Um()}},vertexShader:sw,fragmentShader:ow})),X=n?3:6,k=new ht,H=new Float32Array(X*2);for(let he=0;he<X*2;he++)H[he]=b();k.setAttribute("position",new Ne(new Float32Array(X*3),3)),k.setAttribute("aSeed",new ft(H,2));let V=new Hp(k,new tt({uniforms:{...R,uPointScale:c},vertexShader:lw,fragmentShader:cw,...v}));V.frustumCulled=!1,V.renderOrder=3;for(let he of[W,G,V])he.userData.part="fire",D.add(he),he.geometry.addEventListener("dispose",()=>fi(t,he.material));let q={uHomePosition:{value:r.position},uFireCenter:{value:new O(y.position[0],y.sill,-y.position[1])},uFireSize:{value:new xt(y.halfWidth,y.height,y.halfDepth,w?.06:y.flameHalfLength)},uFlicker:S,uFireColor:{value:new it(1,.4,.115).multiplyScalar(y.lightPower*(w?3:1))},uFireTurned:{value:y.isTurned}};for(let he in a){let ce=a[he];if(!y.materials.test(he)||!/oak-floor|marble|rug|boucle|terracotta|linen|olive|walnut|deck|dark|stone/.test(he))continue;let z=ce.onBeforeCompile,Z=ce.customProgramCacheKey;ce.customProgramCacheKey=()=>Z()+",fire",ce.onBeforeCompile=K=>{z(K),Object.assign(K.uniforms,q),K.fragmentShader=iw+K.fragmentShader.replace("irradiance += lightMapIrradiance;","irradiance += lightMapIrradiance+fireLight(cameraPosition-vViewPosition*mat3(viewMatrix),inverseTransformDirection(normal,viewMatrix));")}}y.zone&&(D.visible=!1),h.push({place:y,flicker:S.value,amplitude:A,time:E,group:D,flame:G});let J=y.isTurned?[B[2],B[0]]:[B[0],B[2]];d.push(new ti(new O(y.position[0]-J[0],y.sill,-y.position[1]-J[1]),new O(y.position[0]+J[0],y.sill+B[1],-y.position[1]+J[1])))});function g(y,M){y.time.value=M;let _=.45*Math.sin(M*1.31)+.3*Math.sin(M*2.17+1.3)+.25*Math.sin(M*3.73+.6*Math.sin(M*.71));y.flicker.x=1+.13*_,y.flicker.y=y.place.flameHalfLength*(.045*Math.sin(M*.83)+.03*Math.sin(M*1.9+2)),y.amplitude.value=1+.1*_}for(let y of h)g(y,y.time.value);function m(y,M){y.updateMatrixWorld(),u.setFromProjectionMatrix(p.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse));let _=y.position.x-r.position.x,b=r.position.z-y.position.z,w=!1;for(let[E,x]of h.entries()){if(x.place.zone&&!x.enabled){x.active=!1;continue}let{position:S,isTurned:A,halfWidth:R,halfDepth:D}=x.place,B=A?Math.sign(_-S[0])*(D+.02):0,N=A?0:Math.sign(b-S[1])*(D+.02),F=G=>{if(!M)return!0;let W=S[0]+B+(A?0:G),X=S[1]+N+(A?G:0);if(e==="penthouse")return M([_,b,y.position.y-r.position.y],[W,X,x.place.sill+.23]);if(b<-.12&&X<-.12)return!0;if(b*X<0){let k=_+(W-_)*b/(b-X);return b>0?M([_,b],[k,.05]):M([k,.05],[W,X])}return M([_,b],[W,X])};x.active=u.intersectsBox(f.copy(d[E]).translate(r.position))&&(F(0)||F(-R*.88)||F(R*.88)),w||=x.active}return w}return{places:o,fires:h,get inView(){return h.some(y=>y.active)},step(y,M,_){if(!(!r.visible||!m(M,_)))for(let b of h)b.active&&g(b,b.time.value+Math.min(y,.1)*(s?.018:1))},prepareDraw(y,M,_){if(r.visible){m(M,_),c.value=y.domElement.height;for(let b of h)b.group.visible=b.active}},needsDraw(y,M,_){return y-l<(s?250:32)?!1:(l=y,m(M,_))},get time(){return h[0].time.value},set time(y){h.forEach((M,_)=>g(M,y+_*4.7))}}}var Bm={living:["dining","study","terrace"],hall:["dining","study","toilet"],dining:["dining","back-kitchen","terrace"],kitchen:["dining","back-kitchen"],terrace:["terrace","dining"],"back-kitchen":["back-kitchen","dining"],"coat-room":["back-kitchen","dining"],study:["study","guest","toilet"],guest:["guest","guest-bathroom","toilet"],"guest-bathroom":["guest-bathroom","guest"],toilet:["toilet","study","guest"],"guest-lobby":["guest","guest-bathroom","toilet"],lobby:["study","guest","toilet"],gallery:["master","bedroom-2","cinema"],"master-lobby":["master","dressing"],master:["master","dressing","master-bathroom","fire-terrace"],dressing:["dressing","master","master-bathroom","gym"],"master-bathroom":["master-bathroom","master","dressing"],gym:["gym","sauna","dressing"],"gym-lobby":["gym","sauna","dressing"],sauna:["sauna","gym"],"gym-shower":["gym","sauna"],"bedroom-2":["bedroom-2","bedroom-3","fire-terrace"],"bedroom-3":["bedroom-3","bedroom-2","fire-terrace"],"bathroom-2":["bedroom-2"],"bathroom-3":["bedroom-3"],"lobby-2":["bedroom-2","cinema"],"lobby-3":["bedroom-3","cinema"],"upper-corridor":["bedroom-2","bedroom-3","cinema","fire-terrace"],cinema:["cinema","fire-terrace"],laundry:["cinema","fire-terrace"],"fire-terrace":["fire-terrace","cinema","bedroom-3"],"master-terrace":["fire-terrace","master"]},uw=new Set(["living","hall","dining","kitchen","terrace","study","lobby","gallery"]);function Hm({details:t,folder:e,isPhone:i,options:r,files:a,interior:n,stage:o,upload:s}){let l=new Set,c=t.zones,h=r.signal,d=n.textures,u=new Map,p=new Map,f=new Map,v=new Map;function g(X,k){for(let H of Object.values(n.materials))H.userData.group===X&&(H.uniforms.uLightmap.value=k)}function m(X,k){for(let H of Object.values(n.materials))H.uniforms.uColorMap.value===X&&(H.uniforms.uColorMap.value=k)}function y(X){for(let[k,H]of p)X.has(k)||(g(k,u.get(k)),H.dispose(),p.delete(k));for(let[k,H]of v)X.has(k)||(m(H,d[f.get(k).name]),H.dispose(),v.delete(k))}async function M(X,k,H,V=!1){let q=await(V?a.loadLightmap:a.loadPicture)(X,r);return q.colorSpace=k?Zt:ci,q.wrapS=q.wrapT=H?Ui:zi,q.anisotropy=V||i?4:8,q.generateMipmaps=!0,q}let _=i,b="living",w=null,E=!1,x=!1,S=0,A=()=>!x&&!h?.aborted,R=X=>e+"rooms/"+X+"/";async function D(X,k,H){let V=wn(k,h),q=R(X),J=await a.loadRoom(q,r),he=new Map;for(let de of Object.values(J.materials))for(let[be,le]of[["map",1],["normalMap",0],["roughnessMap",0]]){let Ae=de[be];if(Ae&&!d[Ae]&&!he.has(Ae)){let oe=n.loadRoomMaterial?.(Ae);if(oe){he.set(Ae,oe);continue}if(be!=="map")throw Error("Нет общей текстуры "+Ae);f.set(X,{name:Ae,clamp:de.clamp}),he.set(Ae,M(q+Ae+"-half.webp",le,de.clamp))}}let[ce,z,...Z]=await Promise.all([a.loadPackedGeometry(q,J.geometryBytes,r),M(q+"light-"+X+"-quarter.webp",!0,!0,!0),...he.values()]),K=new Ht;try{await V();let de=0;for(let be of he.keys()){let le=Z[de++];await s(le,V),d[be]=le}await s(z,V),await n.addRoom(X,J,z,ce,K),await V(),await o(K,V,H),await V()}catch(de){K.traverse(le=>le.geometry?.dispose()),n.discardRoomLight(X,z),z.dispose();let be=0;for(let le of he.keys()){let Ae=Z[be++];d[le]!==Ae&&Ae.dispose()}throw de}u.set(X,z),n.group.add(K),K.updateWorldMatrix(!0,!0),l.add(X),W.redraw?.(),await V()}async function B(X,k,H){let V=Object.keys(c).filter(q=>t.rooms[c[q]].level===X&&!l.has(q));for(;V.length&&A();){let q=Bm[b]||[],J=V.findIndex(z=>c[z]===b),he=V.findIndex(z=>q.includes(z)),[ce]=V.splice(J>=0?J:he>=0?he:0,1);await G(c[ce],k,H)}}function N(){if(!E||w||!A())return w;let X=S;return w=(async()=>{let k=new Set((Bm[b]||[]).filter(J=>l.has(J))),H=uw.has(b),V=()=>E&&X===S&&A()&&E.isNeeded();y(k),H||n.soften();let q=[];for(let J of k){p.has(J)||q.push({load:()=>M(R(J)+"light-"+J+(_?"-half":"")+".webp",!0,!0,!0),use(ce){p.set(J,ce),g(J,ce),W.redraw?.()}});let he=f.get(J);he&&!_&&!v.has(J)&&q.push({load:()=>M(R(J)+he.name+".webp",!0,he.clamp),use(ce){v.set(J,ce),m(d[he.name],ce)}})}q.length&&V()&&await Gs(q,{upload:s,nextFrame:E.nextFrame,isNeeded:V,signal:h}),(i||H&&!_)&&V()&&await n.sharpen(s,E.nextFrame,V,void 0,W.redraw)})().catch(k=>{A()}).finally(()=>{w=null,X!==S&&N()}),w}let F=new Map;function G(X,k,H){let V=Object.keys(c).find(q=>c[q]===X);if(!V||l.has(V))return Promise.resolve();if(!F.has(V)){let q=D(V,k,H).finally(()=>F.delete(V));F.set(V,q)}return F.get(V)}let W={loadLevel:B,readyGroups:l,loadEntrance:G,limitSharpness(X){_=i||X},setFocus(X){return b!==X&&(b=X,S++,N()),w},get isBusy(){return!!w},async sharpen(X,k){for(E={nextFrame:X,isNeeded:k},await N();w&&A()&&E;)await w},get sharpCount(){return p.size},soften(){E=!1,S++,y(new Set),n.soften()},dispose(){return x=!0,this.soften(),Promise.allSettled([...F.values(),w])}};return W}var dw=/^interior:(master|bedroom-2|bedroom-3|dressing|master-bathroom|fire-terrace|gym|sauna|cinema|guest|guest-bathroom|toilet|study|back-kitchen):/;async function km({renderer:t,baseUrl:e,folder:i,layoutId:r,isPhone:a,details:n,options:o,files:s,interiorPromise:l,nextStep:c,drawBeforeShow:h}){let d=n.scale,u=te=>n.levels[(te[7]||1)-1].height,p=n.groups.filter(te=>n.levelOf[te]!==2),f={},v=async(te,xe,ye)=>{let je=await s.loadLightmap(`${i}light-${te}${xe}.webp`,ye);return je.colorSpace=Zt,je.channel=1,je.anisotropy=4,je.generateMipmaps=!0,je.onUpdate=()=>{je.onUpdate=null,je.image.close&&je.image.close()},je},g=te=>s.readReflection(i+"reflections/"+te+".webp",o),m=a?g("living"):null;m?.catch(()=>{});let[y,M]=await Promise.all([s.loadPackedGeometry(i,n.geometryBytes,o),tm(e,a,n,s),...p.map(async te=>{f[te]=await v(te,"-half",o)})]),_={};for(let te in n.reflectionRooms)_[te]={uRoomCenter:{value:new O},uRoomMin:{value:new O},uRoomMax:{value:new O}};let b={uDeckFloor:{value:24}},w=new Ht,E=new Ht,{materials:x,materialsByName:S,getMaterial:A,lampMaterials:R,mirror:D,glass:B,leafMaterial:N}=im({details:n,textures:M,lightmaps:f,roomBounds:_,deckUniforms:b,isPhone:a}),F=async(te,xe,ye,je)=>{for await(let{part:ke,geometry:gt,lightUvs:ut}of Bs(te,xe,o.signal)){Nm(n,ke,gt);let Bt;if(ke.group.startsWith("unlit"))Bt=R[ke.material]||(ke.material==="mirror"?D:B);else if(ke.group.endsWith("-leaf")){let Ai=new Float32Array(ke.vertexCount*3);for(let yi=0;yi<ke.vertexCount;yi++){let Ci=Math.min(1.6,ut[yi*2]/65535*4)*1.9+.05;Ai[yi*3]=.105*Ci,Ai[yi*3+1]=.15*Ci,Ai[yi*3+2]=.055*Ci}gt.setAttribute("color",new ft(Ai,3)),Bt=N}else Bt=A(ke.group,ke.material);let si=new Ze(gt,Bt);Bt===D&&je?.add(si,ke),si.userData.part=ke.group+":"+ke.material,(ke.group.startsWith("planter")?E:ye).add(si)}};await F(y,n.parts.filter(te=>te.level===1),w),w.scale.setScalar(1/d);let G=new Rn;G.add(w);let W=Lm(G,n.levels),X=await l;X&&(X.holder=G,G.add(X.group),w.children.forEach(te=>{te.userData.part.endsWith(":water")&&(te.material=X.water,te.onBeforeRender=(xe,ye,je)=>{X.setWaterTime(performance.now()/1e3%600),X.updateCamera(je)})}));let k=new br({color:"#0c1013",roughness:.02,metalness:0,transparent:!0,opacity:.1,depthWrite:!1,side:pt});G.add(Qs(n.glass,k));let H=new br({color:"#191817",roughness:.4}),V=Om(n.closedDoorways,H);G.add(V);let q=el(n);q&&G.add(q);let J=n.levels.flatMap(te=>Zs(te).map(xe=>[xe,te.floor,te.height])),he=Array.from({length:J.length},()=>{let te=new Ht,xe=new Ht;return xe.scale.setScalar(1/d),xe.position.z=-6.2,E.children.forEach(ye=>{let je=new Ze(ye.geometry,ye.material);je.userData.part=ye.userData.part,xe.add(je)}),te.add(xe),G.add(te),te}),ce=Object.keys(n.reflectionRooms).filter(te=>(n.reflectionRooms[te][7]||1)===1),z=0,Z=te=>{te!==z&&Q?.stale(),z=te;let xe=wt(te),ye=11;G.position.set(0,xe,ye),b.uDeckFloor.value=te;for(let je in _){let ke=n.reflectionRooms[je],gt=_[je],ut=xe+u(ke);gt.uRoomCenter.value.set(ke[0],ut+1.35,ye-ke[1]),gt.uRoomMin.value.set(ke[2],ut,ye-ke[5]),gt.uRoomMax.value.set(ke[3],ut+ke[6],ye-ke[4]+.05)}he.forEach((je,ke)=>{let[gt,ut,Bt]=J[ke],[si,Ai,yi]=Tr(gt,ut,.36);je.position.set(si,Bt,Ai-ye),je.rotation.y=yi}),G.refreshPlacement()},K={};for(let te in Rr[0].colors)K[te]=new it(Rr[0].colors[te]);let de=()=>{for(let te in K)(S[te]||[]).forEach(xe=>xe.color.copy(K[te]))};de();let be=0,le=-1,Ae=(te,xe)=>{if(!(le===te&&xe&&be<=0)){le=te,X&&X.finish(te,xe);for(let ye in Rr[te].colors)K[ye].set(Rr[te].colors[ye]);if(X){for(let ye in K)K[ye].set(Rr[[0,2,1][te]].colors[ye]);K.walnut.setRGB(...n.interior.materials.walnut.tint).multiply(new it(...[[1,1,1],[.42,.44,.47],[3.5,3.9,4.1]][te]))}xe?(de(),be=0,Q?.stale()):be=1}},oe=te=>{let xe=X?X.tick(te):!1;if(be<=0)return xe;be-=te*.7;let ye=1-Math.exp(-te*6);for(let je in K)(S[je]||[]).forEach(ke=>ke.color.lerp(K[je],ye));return be<=0&&(de(),Q?.stale()),!0},ae={},me={},Ce=te=>a?128:te==="bathroom"?512:256,Le=te=>{ae[te]=mu(t,Ce(te))},De=[...Object.values(S).flat(),D],Ue=(te,xe)=>{te.envMap||(te.needsUpdate=!0),te.envMap=xe},L=new Set,U=()=>{for(let te in x){let xe=x[te].userData.room;Ue(x[te],ae[L.has(xe)||xe==="bathroom"?xe:"living"])}Ue(D,ae.bathroom||ae.living),Ue(B,ae.bathroom||ae.living),Ue(k,ae.living)};await c(),ce.forEach(te=>Le(te)),U();function P(){let te=new Set(ce),xe=()=>ce.forEach(ke=>te.add(ke)),ye=null;return{renew:ke=>{if(ye&&ye.floor!==z&&(ye.target.dispose(),ye=null,xe()),!ye){let ui=te.has("living")?"living":te.values().next().value;if(!ui)return!1;let fr=n.reflectionRooms[ui],Wr=new yn(Ce(ui),cr(t)),Oi=new qh(.1,6e3,Wr);return te.delete(ui),Oi.position.set(fr[0],G.position.y+u(fr)+1.35,G.position.z-fr[1]),Oi.coordinateSystem=t.coordinateSystem,Oi.updateCoordinateSystem(),Oi.updateMatrixWorld(!0),ye={room:ui,target:Wr,cubeCamera:Oi,face:0,floor:z},t.initRenderTarget(Wr),!0}let{room:gt,target:ut,cubeCamera:Bt}=ye;if(ye.face>5)return me[gt]=Js(t,Ce(gt)).fromCubemap(ut.texture,me[gt]||null),ae[gt]=me[gt].texture,L.add(gt),ut.dispose(),ye=null,U(),!0;let si=G.visible,Ai=Ti.uFloorStrength.value,yi=De.map(ui=>ui.envMapIntensity),Ci=t.getRenderTarget();return G.visible=!0,Ti.uFloorStrength.value=0,De.forEach(ui=>ui.envMapIntensity=.4),t.setRenderTarget(ut,ye.face),t.render(ke,Bt.children[ye.face++]),t.setRenderTarget(Ci),De.forEach((ui,fr)=>ui.envMapIntensity=yi[fr]),G.visible=si,Ti.uFloorStrength.value=Ai,!0},stale:xe,dispose(){ye?.target.dispose()},get pending(){return te.size+(ye?1:0)},get living(){return te.has("living")||ye?.room==="living"}}}let Q=a?null:P(),ue=!1;async function _e(te,xe,ye){if(ue||L.has(te))return;let je=await(ye??g(te));if(je)try{if(await xe(),ue)return;me[te]=Js(t,128).fromCubemap(je),ae[te]=me[te].texture,L.add(te),U()}finally{je.dispose()}}let{upload:C,pace:T,uploadGently:j}=Pn(t,a),ie=async te=>{let xe=T(te),ye=new Set,je=[...Object.values(f),...Object.values(x).flatMap(ke=>[ke.map,ke.normalMap])];for(let ke of je)ke&&!ye.has(ke.source)&&(ye.add(ke.source),await C(ke,xe));if(X){let ke=T(te,5e5);await X.warm(gt=>C(gt,gt.userData.slices?xe:ke),te)}},se=async te=>{await te(),await ie(te),a&&await _e("living",te,m)},fe=!1;async function Se(te,xe,ye){await ye(te),await xe(),await h([te],()=>ue)}X&&n.zones&&(X.stream=Hm({details:n,folder:i,isPhone:a,options:o,files:s,interior:X,stage:Se,upload:(te,xe)=>C(te,()=>xe())}));let Y=async(te,xe)=>{if(!(fe||!ve)){fe=!0;try{await X.stream.sharpen(te,xe)}finally{fe=!1}}},we=()=>{X.stream.soften()},Pe=a?null:new Ct(4,4,{...cr(t),generateMipmaps:!0,minFilter:$t}),He=new Er,ge=[];w.children.forEach(te=>{/oak-floor|rug|:deck/.test(te.userData.part)&&ge.push(te)}),X&&ge.push(...X.floorMeshes);function Ie(te,xe){Pe&&(Pe.setSize(te>>1,xe>>1),t.initRenderTarget(Pe),X?.resizeTableReflection(te,xe))}function We(te,xe,ye,je,ke){if(!Pe)return;let gt=G.position.y+et;if(xe.updateMatrixWorld(),xe.matrixWorld.elements[13]<gt+.05){Ti.uFloorStrength.value=0;return}Pe.setSize(je>>1,ke>>1),He.aim(xe,gt,Ti.uFloorMatrix.value),Ti.uFloorStrength.value=0,Ti.uFloorMap.value=null,ge.forEach(Bt=>Bt.visible=!1),ye.visible=!1;let ut=t.getRenderTarget();t.setRenderTarget(Pe),t.clear(),t.render(te,He.camera),t.setRenderTarget(ut),ge.forEach(Bt=>Bt.visible=!0),ye.visible=!0,Ti.uFloorMap.value=Pe.texture,Ti.uFloorStrength.value=1}let et=0,dt=null,$=null,ve=!1,Te=!1,Ve=n.levels?(te,xe)=>dt??=(async()=>{let ye=wn(te,o.signal);if(X?.stream&&await X.stream.loadLevel(1,ye,xe),!Te){let[je]=await Promise.all([s.loadPackedGeometry(i+"upper-level/",n.upperGeometryBytes,o),...n.groups.filter(ut=>n.levelOf[ut]===2).map(async ut=>{f[ut]??=await v(ut,"-half",o)})]),ke=new Ht;$=ke,ke.scale.setScalar(1/d),ke.visible=!1,await F(je,n.parts.filter(ut=>ut.level===2),ke,X?.mirrors),G.add(ke),de();for(let ut of Object.values(S).flat())De.includes(ut)||De.push(ut);await ye(),Object.keys(n.reflectionRooms).filter(ut=>n.reflectionRooms[ut][7]===2).forEach(ut=>{ce.includes(ut)||(ce.push(ut),Le(ut))}),U(),await ye();for(let ut of n.groups.filter(Bt=>n.levelOf[Bt]===2))await j(f[ut],ye);await Se(ke,ye,xe),ke.updateMatrixWorld(!0),ke.children.forEach(ut=>{/oak-floor|rug|:deck/.test(ut.userData.part)&&ge.push(ut)}),ke.visible=!0,$=null,Te=!0}if(X?.stream&&await X.stream.loadLevel(2,ye,xe),V.visible=!1,ve=!0,Q?.stale(),a)for(let je of ce){if(ue)return;try{await _e(je,ye)}catch{}}})().catch(ye=>{throw $&&($.removeFromParent(),$.traverse(je=>je.geometry?.dispose()),$=null),dt=null,ye}):null,Xe=async()=>{ue=!0,G.removeFromParent(),await Promise.allSettled([X?.stream?.dispose(),dt]),X&&X.dispose(),Q?.dispose(),G.traverse(te=>te.geometry&&te.geometry.dispose()),fi(t,W),fi(t,k),q&&fi(t,q.material),fi(t,H),Object.values(x).forEach(te=>{te.map&&te.map.dispose(),te.normalMap&&te.normalMap.dispose(),fi(t,te)}),Object.values(f).forEach(te=>te.dispose()),Object.values(me).forEach(te=>te.dispose()),Pe&&Pe.dispose()};X&&await new Promise(te=>setTimeout(te));let Re=zm({renderer:t,layoutId:r,root:w,holder:G,materials:x,isPhone:a});if(X&&Re){X.setFireFlicker(Re.fires[0].flicker);for(let te of Re.fires)te.place.zone&&Object.defineProperty(te,"enabled",{get:()=>!!X.stream?.readyGroups.has(te.place.zone)})}let Be=X?(te,xe,ye,je,ke)=>{Ti.uFloorMap.value=null,X.setFloorReflection(Ti),X.setRawColor(1),We(te,xe,ye,je,ke),X.setRawColor(0),X.setFloorReflection(Ti),X.renderTableReflection(te,xe,G,je,ke)}:We;return{mirrors:X?.mirrors,stream:X?.stream,async prepareEntrance(te,xe,ye){X.stream.setFocus(te),await X.stream.loadEntrance(te,xe,ye)},get isComplete(){return ve&&!X.stream.isBusy},isHiddenInFlight:(te,xe)=>dw.test(te)&&!te.startsWith(`interior:${xe}:`),cacheLimit:2,fire:Re,root:G,doorBacks:q,loadUpperLevel:Ve,get upperLevelReady(){return ve},set reflectionHeight(te){et=te},layoutId:r,details:n,finish:Ae,tick:oe,reflections:Q,warm:se,sharpen:Y,soften:we,reflect:Be,resizeReflections:Ie,place:Z,dispose:Xe,get full(){return X.full+X.stream.sharpCount},get finishIndex(){return le},get floor(){return z}}}var tl=(t,e)=>{let[i,r,a,n]=hr(t);return[i+a*e,11-r-n*e]};function Eo(t){if(t.facesCity)return hi[t.layoutId].span;let e=[...t.glass,t.portal].flatMap(([a,n,o,s])=>[[a,n],[o,s]]),i=Math.max(...e.map(a=>a[1]));if(t.entry.position[0]>0)return[Math.min(...e.map(n=>n[0]))+10,20+1.5*Math.PI+i-3];let r=Math.max(...e.map(a=>a[0]));return[3-i-1.5*Math.PI,r+10]}function vu(t,e){let[i,r]=Eo(t),a=[],n=[];for(let o=0;o<=150;o++){let s=i+(r-i)*o/150;a.push(tl(s,Dt(s,e)-.13)),n.unshift(tl(s,0))}return a.concat(n)}function Gm(t,e){let i=vu(t,e),r=0,a=i.at(-1);for(let[n,o]of i)r+=a[0]*o-a[1]*n,a=[n,o];return Math.round(Math.abs(r)/2)}function Vm(t,e,i){let r=new Rn;i.group.position.z=-11,r.add(i.group),i.holder=i.group;let a=new tt({transparent:!0,depthWrite:!1,side:pt,uniforms:{uSmoke:{value:+!!e.hasSmokedPartition}},vertexShader:`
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
    `}),n=e.facesCity?new wi({color:8942951}):new br({color:2762016,roughness:.52}),o=Qs(e.glass,a),s=o.geometry.attributes.position,l=new Float32Array(s.count);for(let u of e.facesCity?e.ribbedGlass:[])l.fill(1,4*u,4*u+4);o.geometry.setAttribute("aRib",new ft(l,1)),r.add(o);let c=(u,p,f,v,g)=>{let[m,y]=u,[M,_]=p,b=new Ze(new Ei(Math.hypot(M-m,_-y)+.025,v,g),n);return b.position.set((m+M)/2,f,-(y+_)/2),b.rotation.y=Math.atan2(_-y,M-m),r.add(b),b};for(let[u,p,f,v,,g]of[...e.glass,e.portal])if(!(g<(e.facesCity?3.1:3))){if(e.facesCity){c([u,p],[f,v],3.195,.23,.21),c([u,p],[f,v],-.027,.088,.21);continue}c([u,p],[f,v],3.19,.18,.16),c([u,p],[f,v],-.018,.046,.16)}let h=Im(t,r,Eo(e),tl,e);function d(u){r.position.set(0,wt(u),11),h.place(u),r.refreshPlacement()}return{holder:r,place:d,dispose(){fi(t,a),fi(t,n),h.dispose()}}}async function Wm({renderer:t,layoutId:e,isPhone:i,details:r,interiorPromise:a}){let{upload:n}=Pn(t,i),o=await a,s=Vm(t,r,o),l,c=el(r);c&&s.holder.add(c);let h=!1,d=p=>o.warm(f=>n(f,p),p),u=async(p,f,v)=>{if(!(i||h)){h=!0;try{await o.sharpen(g=>n(g,p),p,f,v)}finally{h=!1}}};return{layoutId:e,details:r,root:s.holder,doorBacks:c,warm:d,sharpen:u,soften:o.soften,tick:o.tick,place(p){p!==l&&(l=p,s.place(p))},get floor(){return l},sharedMaps:o.sharedMaps,get full(){return o.full},prepareEntrance:async()=>{},mirrors:o.mirrors,resizeReflections(){},isComplete:!0,upperLevelReady:!1,isHiddenInFlight:()=>!1,finishIndex:0,finish(){},reflect(){},dispose(){s.holder.removeFromParent(),s.holder.traverse(p=>p.geometry?.dispose()),c&&fi(t,c.material),s.dispose(),o.dispose()}}}var pw=(t,e,[i,r,a,n])=>{let[o,s]=[0,1];for(let[l,c,h,d]of[[t[0],e[0],i,r],[t[1],e[1],a,n]]){if(Math.abs(c-l)<1e-9){if(l<=h||l>=d)return!1;continue}let u=(h-l)/(c-l),p=(d-l)/(c-l);o=Math.max(o,Math.min(u,p)),s=Math.min(s,Math.max(u,p))}return o<s},il=(t,e,i)=>Math.sign((e[0]-t[0])*(i[1]-t[1])-(e[1]-t[1])*(i[0]-t[0])),fw=(t,e,[i,r,a,n])=>{let[o,s]=[[i,r],[a,n]];return il(o,s,t)*il(o,s,e)<0&&il(t,e,o)*il(t,e,s)<0},rl=(t,e)=>{let i=(r,a,n)=>r<n+.5&&a>n+.5;return(r,a,n)=>t.some(o=>i(o[5]??0,o[6]??3,n)&&pw(r,a,o))||e.some(o=>i(o[4],o[5],n)&&fw(r,a,o))};var mw=(t,e,[i,r,a,n])=>{let[o,s]=[a-i,n-r],l=((t-i)*o+(e-r)*s)/(o*o+s*s||1),c=Math.max(0,Math.min(1,l));return Math.hypot(t-i-c*o,e-r-c*s)},al=(t,e)=>(i,r,a)=>t.some(([n,o,s,l,,c=0,h=3])=>Math.abs(Math.max(n-i,i-o,s-r,r-l,c-a,a-h))<.015)||e.some(n=>a>n[4]-.08&&a<n[5]+.08&&mw(i,r,n)<.08);var nl=t=>Math.max(1.1,t+.15),ol=t=>t*1.6+1.5;function sl(t,e,i,r,a,n,o,s,l,c){i=Math.max(0,Math.min(a-1,i)),r=Math.max(0,Math.min(n-1,r));let h=1/0,d=1/0,u;for(let p=0;p<Math.max(a,n);p++){let f=i-p,v=i+p;for(let g=Math.max(0,r-p);g<=Math.min(n-1,r+p);g++){let m=Math.abs(g-r)===p?1:2*p;for(let y=f;y<=v;y+=m){if(y<0||y>=a)continue;let M=g*a+y;if(!l(M))continue;let _=s(M),b=(_[0]-t)**2+(_[1]-e)**2;b>h||(c?.(_)&&(b+=1e6),(b<h||b===h&&M<d)&&(h=b,d=M,u=_))}}if(h<(p*o)**2)break}return u}var xu=class{costs=[];values=[];get size(){return this.costs.length}put(e,i){let{costs:r,values:a}=this,n=r.length;for(;n;){let o=n-1>>1;if(r[o]<=e)break;r[n]=r[o],a[n]=a[o],n=o}r[n]=e,a[n]=i}take(){let{costs:e,values:i}=this,[r]=i,a=e.pop(),n=i.pop(),o=e.length;if(o){let s=0;for(;;){let l=2*s+1;if(l>=o||(l+1<o&&e[l+1]<e[l]&&l++,e[l]>=a))break;e[s]=e[l],i[s]=i[l],s=l}e[s]=a,i[s]=n}return r}},gw=1.6,Xm=.07,vw=5,xw=.5;function ll(t){let e=new Float32Array(t.size),i=new Int32Array(t.size),r=new Uint8Array(t.size),a=(h,d)=>{let u=Math.hypot(d[0]-h[0],d[1]-h[1])||1,p=-(d[1]-h[1])/u*Xm,f=(d[0]-h[0])/u*Xm,v=(g,m)=>[g[0]+m*p,g[1]+m*f,g[2]];return[0,1,-1].every(g=>t.clearStep(v(h,g),v(d,g),h[2]))},n=(h,d,u)=>{let p=d+1,f=h.length;for(let v=2;p===d+v/2&&d+v<h.length;v*=2)u(h[d],h[d+v])?p=d+v:f=d+v;if(f===h.length&&u(h[d],h.at(-1)))return h.length-1;for(;f-p>1;){let v=p+f>>1;u(h[d],h[v])?p=v:f=v}return p},o=h=>{let d=[h[0]],u=(p,f)=>p[2]===f[2]&&t.clearStep(p,f,p[2]);for(let p=0;p<h.length-1;){let f=n(h,p,(v,g)=>v[2]===g[2]&&a(v,g));f===p+1&&(f=n(h,p,u)),d.push(h[f]),p=f}return d},s=(h,d,u)=>{r.fill(0);let p=new xu;for(r[h]=1,e[h]=0,p.put(d(h),h);p.size;){let f=p.take();if(u(f))return f;r[f]!==2&&(r[f]=2,t.neighbors(f,(v,g)=>{let m=e[f]+g*(t.isCrowded(v)?gw:1);r[v]&&m>=e[v]-1e-5||(r[v]||=1,e[v]=m,i[v]=f,p.put(m+d(v),v))}))}return-1};return{findPath:(h,d,u,p,f)=>{if(u===p)return[h,d];if(s(u,f,g=>g===p)<0)return null;let v=[d];for(let g=i[p];g>=0&&g!==u;g=i[g])v.push(t.pointOf(g));return v.push(h),o(v.reverse())},findPlace:(h,d,{isSuitable:u,isSeen:p,limit:f,remoteness:v})=>{if(u(h))return h;let g=[],m=w=>g.every(([E,x])=>Math.hypot(E-w[0],x-w[1])>xw),y=w=>(g.push(w),p(w)),M=d,_=v(h),b;if(s(d,()=>0,w=>{if(e[w]>f)return!0;let E=t.pointOf(w);if(u(E))return _>0&&(M=w),_=0,m(E)&&y(E)&&(b=E),!!b||g.length===vw;if(_===0)return!1;let x=v(E);return x<_&&(M=w,_=x),!1}),b)return b;g.length=0;for(let w=M;w>=0&&w!==d;w=i[w]){let E=t.pointOf(w);if(m(E)&&y(E))return E}return M===d?h:t.pointOf(M)}}}function cl(t,e,i){return(r,a,n)=>{let[o,s]=t(r[0],r[1]),[l,c]=t(a[0],a[1]),h=a[2]??n,d=l-o,u=c-s;if(!Number.isFinite(d)||!Number.isFinite(u))return!1;let p=Math.sign(d),f=Math.sign(u),v=Math.floor(o),g=Math.floor(s);if(!e(v,g,n))return!1;for(;v!==Math.floor(l)||g!==Math.floor(c);){let m=v===Math.floor(l)?1/0:(v+(p>0?1:0)-o)/d,y=g===Math.floor(c)?1/0:(g+(f>0?1:0)-s)/u;if(Math.abs(m-y)<1e-9&&(!e(v+p,g,n)||!e(v,g+f,n))||(m<=y&&(v+=p),y<=m&&(g+=f),i&&n!==h&&(n=i(v,g,n)),!e(v,g,n)))return!1}return n===h}}var jm=([t,e,i,r],a,n)=>a>=t&&a<=e&&n>=i&&n<=r,yu=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1]),ca=new Map;function qm(t,e){let i=t.entry.position.join()+":"+e;if(!ca.has(i)){let r=$m(t,e),a=r.next();for(;!a.done;)a=r.next();Ym(i,a.value)}return ca.get(i)}function Ym(t,e){ca.size>3&&ca.delete(ca.keys().next().value),ca.set(t,e)}var hl=new Map;function Zm(t,e,i){let r=t.entry.position.join()+":"+e;if(ca.has(r))return Promise.resolve();if(!hl.has(r)){let a=yw(r,t,e,i);hl.set(r,a.finally(()=>hl.delete(r)))}return hl.get(r)}async function yw(t,e,i,r){let a=$m(e,i),n=performance.now(),o=a.next();for(;!o.done;)performance.now()-n>4&&(await r(),n=performance.now()),o=a.next();ca.has(t)||Ym(t,o.value)}function*$m(t,e){let{step:i,width:r,left:a,top:n,runs:o}=t.grid,s=Math.ceil((n+7)/i),l=r+280,c=new Uint8Array(s*l),h=(q,J)=>Math.floor((n-J)/i)*l+Math.floor((q-a)/i)+140,d=q=>[a+(q%l-139.5)*i,n-(Math.floor(q/l)+.5)*i];for(let q=0;q<o.length;q+=2)for(let J=o[q];J<o[q+1];J++)c[Math.floor(J/r)*l+J%r+140]=1;let[u,p]=Eo(t),f=sa(e).map(q=>!t.facesCity&&q>Qe/2?q-Qe:q).filter(q=>q>=u-1&&q<=p+1).map(q=>{let[J,he,ce]=Tr(q,e,.36),z=.86*Math.abs(Math.cos(ce))+.21*Math.abs(Math.sin(ce)),Z=.86*Math.abs(Math.sin(ce))+.21*Math.abs(Math.cos(ce));return[J-z,J+z,11-he-Z,11-he+Z]}),v=t.facesCity?t.obstacles.filter(q=>q[2]>22):[],[g,m,y,M]=t.portal,_=[Math.min(g,y)+.14,Math.max(g,y)-.14,Math.min(m,M)-.43,Math.max(m,M)+.43];for(let q=0;q<s;q++){q%16===0&&(yield);for(let J=0;J<l;J++){let he=q*l+J,ce=a+(J-139.5)*i,z=n-(q+.5)*i;if(jm(_,ce,z)){c[he]=1;continue}let Z=t.facesCity?22-z:z;if(Math.abs(ce)<10&&Z>0||Math.abs(ce)<13&&Z>3)continue;let K=Math.abs(ce)<=10?-Z:Z>=3?Math.abs(ce)-13:Math.hypot(Math.abs(ce)-10,3-Z)-3;if(K<.24||K>7)continue;let de=ce>10,be=de?20+(z>=3?z-3+1.5*Math.PI:3*Math.atan2(ce-10,3-z)):ce>=-10?ce+10:z>=3?3-z-1.5*Math.PI:3*Math.atan2(ce+10,3-z),le=()=>de?Qe/2-(Z>=3?1.5*Math.PI+Z-3:3*Math.atan2(ce-10,3-Z)):Qe/2+20-(ce>=-10?ce+10:Z>=3?3-Z-1.5*Math.PI:3*Math.atan2(ce+10,3-Z)),Ae=t.facesCity?le():be;Ae<u+.25||Ae>p-.25||K>Dt(Ae,e)-.4||[...f,...v].some(([oe,ae,me,Ce])=>ce>oe-.2&&ce<ae+.2&&z>me-.2&&z<Ce+.2)||(c[he]=2)}}let b=new Int32Array(c.length),w=h(...t.entry.position);b[0]=w,c[w]|=4;for(let q=0,J=1;q<J;q++){q%2e4===0&&(yield);let he=b[q];for(let ce of[he-1,he+1,he-l,he+l])!c[ce]||c[ce]&4||(c[ce]|=4,b[J++]=ce)}for(let q=0;q<c.length;q++)c[q]=c[q]&4?c[q]&3:0;let E=(q,J)=>q>=-20&&q<20&&J<=n&&J>=-7&&!!c[h(q,J)],x=(q,J,he)=>{if(E(q,J))return[q,J];let ce=Math.floor((q-a)/i)+140,z=Math.floor((n-J)/i);return sl(q,J,ce,z,l,s,i,d,Z=>c[Z],he)},S=(q,J)=>{let he=Math.ceil(yu(q,J)/.005);for(let ce=1;ce<=he;ce++)if(!E(q[0]+(J[0]-q[0])*ce/he,q[1]+(J[1]-q[1])*ce/he))return!1;return!0},A=cl((q,J)=>[(q-a)/i,(n-J)/i],(q,J)=>c[J*l+q+140]),R,D=()=>{let q=Math.max(1,Math.round(.12/i)),J=new Uint8Array(c.length);for(let he=q*l;he<c.length-q*l;he++)J[he]=c[he]&&!(c[he-q]&&c[he+q]&&c[he-q*l]&&c[he+q*l]);return J},B=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]],{findPath:N,findPlace:F}=ll({size:c.length,clearStep:A,pointOf:d,isCrowded:q=>R[q],neighbors(q,J){for(let[he,ce]of B){let z=q+he+ce*l;!c[z]||he&&ce&&!(c[q+he]&&c[q+ce*l])||J(z,he&&ce?Math.SQRT2:1)}}}),G=(q,J)=>{let he=x(...J);R??=D();let ce=h(...he),z=ce%l,Z=Math.floor(ce/l),K=de=>Math.hypot(de%l-z,Math.floor(de/l)-Z);return N(q,he,h(...q),ce,K)},W=rl(t.walls,t.glass),X=(q,J,he)=>Math.abs(he)>.12?null:x(q,J,ce=>W([q,J],ce,0))??null,k=al(t.walls,[...t.glass,t.portal]),H=(q,J,he,ce,z)=>{if(k(J,he,ce))return null;let Z=le=>W([J,he],le,0),K=x(J,he,Z),de=nl(yu(K,[J,he]));R??=D();let be=le=>yu(le,[J,he]);return F(q,h(...x(...q)),{isSuitable:le=>be(le)<=de&&!Z(le),isSeen:z,limit:ol(be(q))/i,remoteness:le=>Math.max(1.1,be(le))})};function V(q,J){if(c[h(q,J)]===2||J<0||t.facesCity&&J>22)return"terrace";for(let[he,ce]of Object.entries(t.rooms))if(ce.bounds.some(z=>jm(z,q,J)))return he;return"living"}return{findPath:G,roomAt:V,nearestFree:x,standAt:X,placeNear:H,isFree:E,isClear:S,clearStep:A,isVisible:S,planters:f,closedRooms:[],outline:vu(t,e)}}var Km=1.5*Math.PI,jt=.2,mi=.2,gi=2,_w=.6,Jm=.15,Qm=.35;function Su(t,e){if(Math.abs(t)<=10&&e<3)return[(t+10+Qe)%Qe,-e];if(e>=3)return t<0?[Qe-Km-(e-3),-t-13]:[20+Km+(e-3),t-13];let i=Math.abs(t)-10,r=Math.atan2(i,3-e);return[t>0?20+3*r:Qe-3*r,Math.hypot(i,3-e)-3]}var Sw=(t,e,i,r,a,n)=>{let o=a-i,s=n-r,l=Math.max(0,Math.min(1,((t-i)*o+(e-r)*s)/(o*o+s*s||1)));return Math.hypot(t-i-l*o,e-r-l*s)},dl=new WeakMap,eg=new WeakMap,tg=t=>{let e=eg.get(t);e||eg.set(t,e=Mw(t));let i=e.next();return i.done&&dl.set(t,i.value),i.done};function ig(t){for(;!dl.has(t);)tg(t);let e=dl.get(t);return e.currentZone=0,e}async function Mu(t,e){let i=performance.now();for(;!dl.has(t)&&!tg(t);)performance.now()-i>3&&(await e(),i=performance.now())}function*Mw(t){let e=t.levels,i=t.stair,r=Math.floor(Math.min(...e.map(L=>L.x[0]))/jt)*jt,a=Math.floor(Math.min(...e.map(L=>L.y[0]))/jt)*jt,n=Math.ceil((Math.max(...e.map(L=>L.x[1]))-r)/jt),o=Math.ceil((Math.max(...e.map(L=>L.y[1]))-a)/jt),s=n*o,l=new Uint8Array(s*3).fill(1),c=(L,U)=>[Math.floor((L-r)/jt+1e-6),Math.floor((U-a)/jt+1e-6)],h=(L,U)=>[r+(L+.5)*jt,a+(U+.5)*jt],d=i.x,u=[Math.round((i.y[0]-a)/jt)*jt+a,Math.ceil((i.y[1]-a)/jt-1e-6)*jt+a],p=(d[0]+d[1])/2,f=(d[1]-d[0])/2-.22,v=L=>U=>(U[4]||1)===L,g=(L,U)=>L>d[0]&&L<d[1]&&U>u[0]&&U<u[1],m=[],y=t.lockedDoorways??[],M=e.flatMap((L,U)=>An(L).map(({start:P,end:Q,y:ue})=>[Math.min(P,Q),Math.max(P,Q),ue-wo,ue+wo,U+1,L.height,L.height+Ys])),_=t.walls.concat(y,M),b=t.walkGrid?.columns===n&&t.walkGrid.rows===o&&JSON.stringify(t.walkGrid.doors??[])===JSON.stringify(y)?atob(t.walkGrid.cells):null;if(b)for(let L=0;L<s*3;L++)l[L]=b.charCodeAt(L>>3)>>(L&7)&1;for(let[L,U]of e.entries()){let P=L+1,Q=_.filter(v(P)),ue=t.obstacles.filter(v(P)),_e=(t.windowObstacles||[]).filter(v(P)),C=t.glass.filter(fe=>fe[6]===P&&fe[4]<=U.height+1),T=Zs(U).map(fe=>Tr(fe,U.floor,.36)).map(([fe,Se,Y])=>[fe,11-Se,Y]);m.push(T);let j=U.void,ie=U.cutout,se=b?Math.max(0,c(0,U.innerDepth-2)[1]):0;for(let fe=se;fe<o;fe++){yield;for(let Se=0;Se<n;Se++){let[Y,we]=h(Se,fe);if(b&&Math.abs(Y)<=13)continue;let[Pe,He]=Su(Y,we),ge;if(He>0){let Ie=Dt(Pe,U.floor);if(ge=He>Ie-.55||Fa(U,Y,we),ie){let We=Pe>Qe/2?Pe-Qe:Pe;ge=ge||We>ie[0]-mi&&We<ie[1]+mi}for(let[We,et,dt]of T)if(!ge){let $=(Y-We)*Math.cos(dt)+(we-et)*Math.sin(dt),ve=(we-et)*Math.cos(dt)-(Y-We)*Math.sin(dt);ge=Math.abs($)<.95&&Math.abs(ve)<.4}}else ge=we>U.innerDepth-.1,j&&(ge=ge||Y>j[0]-mi*.9&&Y<j[1]+(we>j[3]-.01?0:mi)&&we<j[3]+mi*.9);if(!ge){for(let Ie of Q)if(Y>Ie[0]-mi&&Y<Ie[1]+mi&&we>Ie[2]-mi&&we<Ie[3]+mi){ge=!0;break}}if(!ge)for(let Ie of _e)Y>Ie[0]-mi&&Y<Ie[1]+mi&&we>Ie[2]-mi&&we<Ie[3]+mi&&(ge=!0);if(!ge){for(let Ie of ue)if(Y>Ie[0]-.095&&Y<Ie[1]+.095&&we>Ie[2]-.095&&we<Ie[3]+.095){ge=!0;break}}if(!ge){for(let Ie of C)if(Sw(Y,we,Ie[0],Ie[1],Ie[2],Ie[3])<mi){ge=!0;break}}!ge&&L===0&&(ge=Y>d[0]-mi*.6&&Y<d[1]+mi&&we>u[0]&&we<i.clearanceEnd),l[L*s+fe*n+Se]=ge?1:0}}}if(!b)for(let L=0;L<o;L++)for(let U=0;U<n;U++){let[P,Q]=h(U,L);Q>u[0]&&Q<u[1]&&Math.abs(P-p)<f&&(l[gi*s+L*n+U]=0)}let w=(L,U,P,Q)=>{let ue=h(U,P)[1];return L===0&&Q===1&&Math.abs(ue+jt/2-u[0])<.01||L===1&&Q===-1&&Math.abs(ue-jt/2-u[1])<.01?gi:L===gi&&Q===-1&&Math.abs(ue-jt/2-u[0])<.01?0:L===gi&&Q===1&&Math.abs(ue+jt/2-u[1])<.01?1:-1},E=(L,U)=>{let P=L/s|0,Q=L%s,ue=Q%n,_e=Q/n|0,C=P*s;for(let T=-1;T<2;T++)for(let j=-1;j<2;j++){if(!j&&!T)continue;let ie=ue+j,se=_e+T;if(ie<0||se<0||ie>=n||se>=o||j&&T&&(l[C+_e*n+ie]||l[C+se*n+ue]))continue;let fe=C+se*n+ie,Se=j?-1:w(P,ue,_e,T);Se>=0&&(fe=Se*s+se*n+ie),l[fe]||U(fe,Math.hypot(j,T))}},x=L=>{let[U,P]=c(L[0],L[1]);return U<0||P<0||U>=n||P>=o?-1:L[2]*s+P*n+U},S=(L,U,P)=>P===gi?U<=u[0]?0:U>=u[1]?1:gi:g(L,U)&&(P!==0||U<i.clearanceEnd)?gi:P,A=(L,U,P)=>{let Q=x([L,U,P]);return Q>=0&&!l[Q]};if(!b){let L=x([...t.rooms.living.position,0]),U=new Uint8Array(s*3),P=[L];for(U[L]=1;P.length;)E(P.pop(),Q=>{U[Q]||(U[Q]=1,P.push(Q))});for(let Q=0;Q<s*3;Q++)U[Q]||(l[Q]=1)}let R=L=>{let U=Q=>Math.max(0,Math.min(1.8,Q*.6206896551724138)),P=0;for(let Q=-4;Q<=4;Q++)P+=U(L+Q*.085-.86)+U(L+Q*.085-4.57);return P/9},D=(L,U,P)=>P===gi?R(U):F(L,U,P)+N(L,U,P);function B(L,U,P){return L>d[0]-.1&&L<d[1]+.1&&U>.42&&U<7.98&&(P!==0||U<i.clearanceEnd)?R(U):D(L,U,P)}function N(L,U,P){if(P===1&&L>5.33&&L<7.6&&U>8.85){let Q=Math.max(0,Math.min(1,(U-8.91)/.77))*Math.max(0,Math.min(1,(7.58-L)/.49));return .32*Q*Q*(3-2*Q)}return 0}function F(L,U,P){let Q=e[P].height;if(P===1?U<u[1]-.85:U>u[0]+.85)return Q;let ue=Math.max(0,Math.min(1,(.96-Math.abs(L-p))/.65));return Q+(R(U)-Q)*ue*ue*(3-2*ue)}let G=(L,U,P)=>{let Q=Math.hypot(U[0]-L[0],U[1]-L[1]),ue=Math.max(1,Math.ceil(Q/.025)),_e=-(U[1]-L[1])/(Q||1)*.03,C=(U[0]-L[0])/(Q||1)*.03;for(let T=0;T<=ue;T++){let j=L[0]+(U[0]-L[0])*T/ue,ie=L[1]+(U[1]-L[1])*T/ue;if(!A(j,ie,P)||T>0&&T<ue&&(!A(j+_e,ie+C,P)||!A(j-_e,ie-C,P)))return!1}return!0},W=(L,U,P=Ue.currentZone,Q)=>{if(A(L,U,P))return[L,U,P];let[ue,_e]=c(L,U),C=sl(L,U,ue,_e,n,o,jt,T=>h(T%n,Math.floor(T/n)),T=>!l[P*s+T],Q);return C?[...C,P]:null},X=new Map;for(let[L,U,P,Q,ue]of y){let _e=(L+U)/2,C=(P+Q)/2;for(let[T,j]of Object.entries(t.rooms)){if(j.level!==ue||A(...j.position,ue-1))continue;j.bounds?.some(([se,fe,Se,Y])=>Math.max(se-_e,_e-fe,Se-C,C-Y)<mi)&&X.set(T,W(_e,C,ue-1))}}function k(L,U,P){for(let[Q,ue]of X){let _e=t.rooms[Q];if(_e.level===P+1&&_e.bounds.some(([C,T,j,ie])=>L>=C&&L<=T&&U>=j&&U<=ie))return ue}return null}let H=L=>l[L-1]||l[L+1]||l[L-n]||l[L+n],V=cl((L,U)=>[(L-r)/jt+1e-6,(U-a)/jt+1e-6],(L,U,P)=>l[P*s+U*n+L]===0,(L,U,P)=>S(...h(L,U),P)),{findPath:q,findPlace:J}=ll({size:s*3,neighbors:E,isCrowded:H,clearStep:V,pointOf:L=>{let U=L%s;return[...h(U%n,U/n|0),L/s|0]}});function he(L,U){let P=L[2]??(L.level?L.level-1:Ue.currentZone),Q=U[2]??(U.level?U.level-1:Ue.currentZone);if(e[Q]&&Fa(e[Q],U[0],U[1])||k(L[0],L[1],P)||k(U[0],U[1],Q)||(L=W(L[0],L[1],P),U=W(U[0],U[1],Q),!L||!U))return null;let ue=x(L),_e=x(U),[C,T]=c(U[0],U[1]),j=_e/s|0,[ie,se]=c(p,u[0]),fe=c(p,u[1])[1];return q(L,U,ue,_e,Y=>{let we=Y/s|0,Pe=Y%s,He=Pe%n,ge=Pe/n|0,Ie=(We,et)=>Math.hypot(He-We,ge-et);return we===j||we===gi||j===gi?we===j?Ie(C,T):0:Math.max(0,Ie(ie,we===0?se:fe)-6)+(fe-se)})}let ce=rl(_,t.glass),z=(L,U,P)=>{if(!(L>d[0]-Jm&&L<d[1]+Jm&&U>u[0]&&U<u[1]&&Math.abs(P-R(U))<_w))return null;let ue=Math.max(u[0]+Qm,Math.min(u[1]-Qm,U)),_e=W(L,ue,gi);return _e&&[..._e,D(..._e)]},Z=(L,U,P)=>{let Q=[0,1,gi].find(_e=>(_e!==gi||L>d[0]&&L<d[1]&&U>u[0]&&U<u[1])&&(_e===gi?Math.abs(P-D(L,U,_e))<.35:[D(L,U,_e),e[_e].height].some(C=>Math.abs(P-C)<.12)));if(Q===void 0||e[Q]&&Fa(e[Q],L,U)||k(L,U,Q))return null;let ue=W(L,U,Q,_e=>Q!==gi&&ce([L,U],_e,e[Q].height));return ue&&[...ue,D(...ue)]},K=al(_,t.glass),de=([L,U,P])=>P===0&&g(L,U),be=(L,U,P,Q,ue)=>{if(K(U,P,Q))return null;let _e=Q>e[1].height-.12?1:0;if(Fa(e[_e],U,P))return null;let C=Se=>ce([U,P],Se,e[_e].height),T=W(U,P,_e,C),j=nl(Math.hypot(T[0]-U,T[1]-P)),ie=Se=>Math.hypot(Se[0]-U,Se[1]-P),se=Se=>{if(de(Se))return 1/0;let Y=D(...Se),we=.9*(Y+1.55-Q);return Math.max(1.1,we,ie(Se))+Math.abs(Y-e[_e].height)},fe=J(L,x(W(...L)),{isSuitable:Se=>Se[2]===_e&&ie(Se)<=j&&!C(Se)&&!de(Se),isSeen:Se=>!de(Se)&&ue([...Se,D(...Se)]),limit:ol(ie(L))/jt,remoteness:se});return[...fe,D(...fe)]},le=(L,U,P)=>{let Q=0,ue=1e9;for(let _e=0;_e<3;_e++){let C=L[_e],T=U[_e],j=_e===2?P[5]??0:P[2*_e],ie=_e===2?P[6]??9:P[2*_e+1];if(T!==void 0)if(Math.abs(T)<1e-7){if(C<j||C>ie)return 1e9}else{let se=(j-C)/T,fe=(ie-C)/T;if(se>fe&&([se,fe]=[fe,se]),Q=Math.max(Q,se),ue=Math.min(ue,fe),Q>ue)return 1e9}}return Q},Ae=(L,U,P)=>{let Q=e[P];if(L<Q.x[0]||L>Q.x[1]||U<Q.y[0]||U>Q.y[1])return!1;let[ue,_e]=Su(L,U);if(_e>0){if(U>=Q.innerDepth||_e>Dt(ue,Q.floor)-.2)return!1;let C=ue>Qe/2?ue-Qe:ue;return!(Q.cutout&&C>Q.cutout[0]&&C<Q.cutout[1])}return U<Q.innerDepth&&!(Q.void&&L>Q.void[0]&&L<Q.void[1]&&U<Q.void[3])},oe=Object.entries(t.rooms).filter(([L,U])=>U.bounds&&!X.has(L));function ae(L,U,P){if(P===gi)return U<(u[0]+u[1])/2?"living":"gallery";if(Su(L,U)[1]>.02)return P===0?"terrace":L<0?"master-terrace":"fire-terrace";let Q=null,ue=1e9;for(let[_e,C]of oe)if(C.level===P+1)for(let T of C.bounds){let j=Math.hypot(Math.max(T[0]-L,0,L-T[1]),Math.max(T[2]-U,0,U-T[3]));j<ue-1e-6&&(ue=j,Q=_e)}return Q}let me=(L,U,P,Q)=>P!==0&&!Ue.isUpperOpen&&(t.closedDoorways||[]).some(ue=>L>ue[0]-Q&&L<ue[1]+Q&&U>ue[2]-Q&&U<ue[3]+Q),Ce=[0,0,0];function Le(L,U){let P=Ce;for(let Q=0;Q<3;Q++)P[Q]=U[Q]-L[Q];if(Math.abs(P[2])>1e-6){let Q=(e[1].height-L[2])/P[2];if(Q>0&&Q<1&&Ae(L[0]+Q*P[0],L[1]+Q*P[1],1))return!1}for(let Q of _)if(le(L,P,Q)<.999)return!1;return!0}let De=(L,U)=>{if(Ue.isUpperOpen||L[2]!==1&&U[2]!==1)return 1/0;let P=[U[0]-L[0],U[1]-L[1]],Q=1/0;for(let ue of t.closedDoorways??[])Q=Math.min(Q,le(L,P,ue));return Q},Ue={crossesClosedDoor:(L,U)=>De(L,U)<=1,isTwoLevel:!0,isVisible:Le,currentZone:0,isUpperOpen:!1,COLUMNS:n,ROWS:o,CELLS:s,grid:l,details:t,planters:m,cellCenter:h,zoneOf:S,nearestFree:W,stairSpot:z,standAt:Z,placeNear:be,lockedRooms:X,doorAt:k,findPath:he,levelRoomAt:ae,floorHeightAt:D,cameraFloorHeightAt:B,stairHeightAt:R,hasFloor:Ae,clearStep:V,isClear:(L,U,P=Ue.currentZone)=>G(L,U,P),isFree:(L,U,P)=>{let Q=P??S(L,U,Ue.currentZone);return A(L,U,Q)&&!(P===void 0&&me(L,U,Q,.3))},updateZone:(L,U)=>Ue.currentZone=S(L,U,Ue.currentZone)};return Ue}var rg=t=>`apartments/${t}`,ag=async(t,e)=>({layoutId:e,...await Nf(`${t}${rg(e)}/apartment.json`,"json")});async function pl({renderer:t,baseUrl:e,layoutId:i,isPhone:r,details:a,files:n=lu,signal:o,nextStep:s,drawBeforeShow:l}){let c=`${e}${rg(i)}/`,h={...yo,signal:o},d=ym({renderer:t,folder:c,details:a,isPhone:r,options:h,files:n});d.catch(()=>{});let u={renderer:t,baseUrl:e,folder:c,layoutId:i,isPhone:r,details:a,options:h,files:n,interiorPromise:d,nextStep:s,drawBeforeShow:l};return a.grid?Wm(u):km(u)}var bu=(t,e,i)=>t.grid?Zm(t,e,i):Mu(t,i),ng=async(t,e)=>{t.grid||await Mu(t,e)},og=(t,e)=>t.grid?qm(t,e):ig(t);var fl=(t,e)=>!!t&&!!e&&t.layoutId===e.layoutId&&t.entrance===e.entrance&&t.floor===e.floor,ml=class{constructor(e){this.app=e,this.nearCity=Promise.resolve(),this.details={},this.pendingDetails=new Map,this.state={layoutId:null,hasFailed:!1},this.cacheLimit=lt?1:Hr?2:3,this.cache=new Map,this.releasing=new Set,this.waiterCounts=new Map,this.job=0,this.readyVisit=null,this.currentLoad=null,this.preloadTimer=null}loadDetails(e){return this.details[e]?Promise.resolve(this.details[e]):(this.pendingDetails.has(e)||this.pendingDetails.set(e,this.nearCity.then(()=>ag("assets/42127434de/",e)).then(i=>this.details[e]=i).catch(()=>null).finally(()=>this.pendingDetails.delete(e))),this.pendingDetails.get(e))}loadAllDetails(){return Promise.all(Object.keys(Nt).map(e=>this.loadDetails(e)))}isReady(e){let{apartment:i}=this.app;return i?.layoutId===e.layoutId&&i.floor===e.floor&&fl(this.readyVisit,e)}request(e){let{currentLoad:i}=this;if(i?.job===this.job&&fl(i.visit,e))return i.promise;let r=this.currentLoad={visit:e,job:this.job+1};return r.promise=this.prepare(e).finally(()=>{this.currentLoad===r&&(this.currentLoad=null)}),r.promise}cancel(){this.job++,this.state={layoutId:null,hasFailed:!1}}trimCache(){let{app:e}=this;for(let[i,r]of this.cache)this.cache.size>Math.min(this.cacheLimit,e.apartment?.cacheLimit??this.cacheLimit)&&i!==e.apartment?.layoutId&&!this.waiterCounts.get(i)&&this.release(i,r)}getModel(e){let i=this.cache.get(e);return i?(this.cache.delete(e),this.cache.set(e,i),i):(i={controller:new AbortController,isDownloading:!0},this.cache.set(e,i),i.model=this.loadModel(e,i),i.model.catch(()=>{this.cache.get(e)===i&&this.cache.delete(e)}),i)}async loadModel(e,i){let{app:r}=this,{stage:a}=r,n=this.details[e],{signal:o}=i.controller,s=wn(a.nextStep,o),l=()=>lt&&r.flights.isHolding?a.nextStep():aa(),c=bu(n,r.selectedFloor,l),h=await pl({renderer:a.renderer,baseUrl:"assets/42127434de/",layoutId:e,isPhone:lt,details:n,signal:o,nextStep:s,drawBeforeShow:(u,p)=>a.drawBeforeShow(u,p)});i.isDownloading=!1,this.placeModel(h);let d=a.compileShaders(h.root);try{return lt?(await d,await s(),await h.warm(s)):await Promise.all([d,h.warm(s)]),await c,h}catch(u){throw await d.catch(()=>{}),await h.dispose(),u}}placeModel(e){let{app:i}=this;e.place(i.selectedFloor),e.finish(i.selection.selectedFinish(e.layoutId,i.selectedFloor),1)}async makeRoom(e){let{app:i}=this,r=this.cacheLimit===1;for(let[a,n]of this.cache)a===e||!(r||n.isDownloading)||(i.apartment?.layoutId===a&&(i.apartment=this.readyVisit=null),this.release(a,n));r&&await Promise.all(this.releasing)}release(e,i){let r=!i.isDownloading;this.cache.delete(e),i.controller.abort();let a=i.model.then(async n=>{await this.app.stage.nextStep(),await n.dispose()},()=>{}).finally(()=>this.releasing.delete(a));r&&this.releasing.add(a)}giveUp({layoutId:e,floor:i}){this.cancel();let r=this.cache.get(e);r&&this.app.apartment?.layoutId!==e&&this.release(e,r),this.state={layoutId:e,floor:i,hasFailed:!0}}async prepare(e){let{app:i}=this,{stage:r}=i,{layoutId:a,floor:n}=e,o=++this.job,s=()=>o!==this.job||i.mode!=="tower"||!fl(e,i.selection.visit);if(s())return!1;if(this.isReady(e))return!0;this.waiterCounts.set(a,(this.waiterCounts.get(a)||0)+1),this.state={layoutId:a,floor:n,hasFailed:!1};try{if(!await this.loadDetails(a))throw new Error("нет описания");if(s()||(await this.makeRoom(a),s()))return!1;let l=await this.getModel(a).model;if(s()||(l.root.parent||(r.scene.add(l.root),l.root.visible=!1),i.apartment&&i.apartment!==l&&(i.apartment.root.visible=!1),i.apartment===l&&(this.readyVisit=null),this.placeModel(l),await l.prepareEntrance(i.viewpoints.currentEntrance().room,r.nextStep,c=>r.compileShaders(c)),s())||(await r.drawBeforeShow([l.root,i.flights.veil],s),s())||(await bu(l.details,n,aa),s()))return!1;for(;l.reflections?.living;)if(this.captureReflections(l),await r.nextStep(),s())return!1;return this.readyVisit=null,i.useApartment(l),r.prepareReflections(l),await r.finishGpuWork(s),s()?!1:(this.readyVisit=e,this.state={layoutId:a,floor:n,hasFailed:!1},i.card.updateEnterButton(),!0)}catch(l){return l.name,o===this.job&&(this.state={layoutId:a,floor:n,hasFailed:!0},i.card.updateEnterButton()),!1}finally{this.waiterCounts.set(a,this.waiterCounts.get(a)-1),this.trimCache()}}captureReflections(e){let{app:i}=this,r=i.building.uniforms.uOpenFloor.value;i.building.uniforms.uOpenFloor.value=e.floor;try{return e.reflections.renew(i.stage.scene)}finally{i.building.uniforms.uOpenFloor.value=r}}schedulePreload(){let{app:e}=this;clearTimeout(this.preloadTimer);let{visit:i}=e.selection;!window.READY||Mn()||(this.preloadTimer=setTimeout(()=>{if(!(e.mode!=="tower"||!fl(i,e.selection.visit)||document.hidden)){if(e.input.drag||e.selection.heldPointers.size){this.schedulePreload();return}this.isReady(i)||this.request(i)}},600))}refreshReflections(){for(let{model:e}of this.cache.values())e.then(({reflections:i})=>i?.stale(),()=>{})}};var gl=class{constructor(e){this.app=e,this.isFinished=!1,this.downloading=Promise.resolve(),this.sharedMaps=new Set}async start(){let{loader:e}=this.app;for(let i of Object.keys(Nt))if(!e.cache.has(i))try{await this.rehearse(i)}catch{}await this.downloading,await this.download(this.sharedMaps),this.isFinished=!0}async rehearse(e){let{stage:i,loader:r,selectedFloor:a}=this.app,n=i.nextQuietStep,o=(d,u)=>i.drawBeforeShow(d,u,{isQuiet:!0}),s=d=>i.compileShaders(d,{isQuiet:!0}),l=Vf(),c=await r.loadDetails(e);await n();let h=await pl({renderer:i.renderer,baseUrl:"assets/42127434de/",layoutId:e,isPhone:lt,details:Wf(c),files:l,signal:new AbortController().signal,nextStep:n,drawBeforeShow:o});try{h.place(a),h.finish(0,!0),await s(h.root),await o([h.root]);for(let u of Ra(e))await h.prepareEntrance(hi[u].room,n,s);let d=[...l.urls];for(let u of h.sharedMaps||[])this.sharedMaps.add(u);this.downloading=this.downloading.then(()=>this.download(d)),await ng(c,n),await h.loadUpperLevel?.(n,s)}finally{await h.dispose()}}async download(e){if(!Mn())for(let i of e){await this.app.stage.untilQuiet();try{await(await Zi(i,yo)).arrayBuffer()}catch{}}}};var vl=Object.keys(Nt).filter(t=>!Nt[t].floors),bw=t=>Jh.base+t*Jh.perFloor,ww=t=>{let e=Math.sin(t*91.7+4.1)*4375.5;return e-Math.floor(e)},To=Nt.penthouse.floors,Ar=t=>To.includes(t),ha=t=>Ar(t)?To[0]:t,xl=t=>Ar(t)?"penthouse":t%2?"family":"library",sg=()=>0,Gr={};for(let t=$h;t<=Kh;t++){let e=xl(t),i=Nt[e];if(Ar(t)){Gr[t]={layoutId:e,freeCount:1,total:1,isAvailable:!0,area:i.area,priceMillions:i.priceMillions};continue}let r=Math.floor(ww(t)*5)%5;Gr[t]={layoutId:e,freeCount:r>3?1:r,total:vl.length,isAvailable:r>0,area:i.area,priceMillions:Math.round(bw(t)*i.area/100)/10}}Object.assign(Gr[ra],{freeCount:2,isAvailable:!0});var Ro={};for(let t=$h;t<=Kh;t++){let e=Gr[t];if(Ar(t)){Ro[t]={penthouse:e};continue}let i=vl.filter(a=>a!==e.layoutId),r=[e.layoutId,...i.slice(t%3),...i.slice(0,t%3)].slice(0,e.freeCount);Ro[t]=Object.fromEntries(vl.map(a=>[a,{layoutId:a,area:Nt[a].area,priceMillions:Ff.includes(a)?null:e.priceMillions,isAvailable:r.includes(a)}]))}var Oa=t=>Ar(t)?`${To[0]}-й и ${To[1]}-й этажи`:`${t}-й этаж`,yl=t=>Ar(t)?To.join("–"):t,lg=t=>{let e=Gr[t];return e.freeCount?e.total===vl.length?`${e.freeCount} из ${e.total} `+(e.freeCount===1?"свободна":"свободны"):`${Nt[e.layoutId].name} свободен`:"Всё продано"},_l=(t,e,i=xl(t))=>{let r=Ro[t][i];return Ar(t)?`${r.area} м² и три террасы`:`${r.area} м² и терраса ${e} м²`};for(let[t,e]of Object.entries(Nt)){["name","summary","area"].filter(r=>!e[r]).length;for(let r of Ra(t))hi[r]}var Me=t=>document.querySelector(t);var cg=(t,e,i,r)=>{let a=t%10,n=t%100;return a===1&&n!==11?e:a>1&&a<5&&(n<12||n>14)?i:r},hg=t=>t.toFixed(1).replace(".",",")+" млн ₽";var Sl=class{constructor(e){this.app=e,this.chosenFinishes={},this.sides=Em(e.orbit.azimuth),this.nearestDoor=null,this.actionUntil=0,this.heldPointers=new Set;for(let i of[Me("#apartment-card"),Me("#floor-slider")])i.addEventListener("pointerdown",r=>this.heldPointers.add(r.pointerId));for(let i of["pointerup","pointercancel"])addEventListener(i,r=>this.heldPointers.delete(r.pointerId));for(let i of["pointerdown","wheel","keydown"])addEventListener(i,()=>{this.actionUntil=performance.now()+1400},{passive:!0,capture:!0});addEventListener("blur",()=>this.heldPointers.clear())}layoutOf(e){return Ar(e)?"penthouse":this.sides.value}get entrance(){let e=Ra(this.layoutOf(this.app.selectedFloor));return e.includes(this.nearestDoor)?this.nearestDoor:e[0]}get visit(){let e=this.app.selectedFloor;return{layoutId:this.layoutOf(e),entrance:this.entrance,floor:e}}updateDoor(){let{app:e}=this,i=this.entrance;return this.nearestDoor=Xs(e.orbit.azimuth,Ra(this.layoutOf(e.selectedFloor))),this.entrance!==i}paletteOf(e){return e==="penthouse"?"penthouse":"regular"}selectedFinish(e,i){let{app:r}=this;return r.loader.details[e]?.grid?0:this.chosenFinishes[this.paletteOf(e)]??sg(i)}unitOn(e){return Ro[e][this.layoutOf(e)]}priceOn(e){return this.unitOn(e).priceMillions===null?"Цена по запросу":hg(this.unitOn(e).priceMillions)}terraceAreaOn(e){let{app:i}=this,r=i.loader.details[this.layoutOf(e)];return r?.grid?Gm(r,e):0}updateNearestApartment(e){let{app:i}=this;if(!window.READY||i.flights.isWaiting&&!i.input.drag&&!i.orbit.isTurning)return;let r=this.sides.update(i.orbit.azimuth,e,this.heldPointers.size>0);!this.heldPointers.size&&this.updateDoor()&&(i.flights.cancelWaiting(),e<this.actionUntil&&i.loader.schedulePreload()),!(!r||Ar(i.selectedFloor))&&(i.flights.cancelWaiting(),i.loader.cancel(),i.card.show(i.card.shownFloor||i.selectedFloor),i.framesToDraw=2,clearTimeout(i.loader.preloadTimer),(e<this.actionUntil||i.input.drag)&&(Me("#choice-status").textContent=Me("#card-summary").textContent,i.loader.schedulePreload()))}nearestAvailableFloor(){let{app:e}=this;for(let i=1;i<36;i++)for(let r of[e.selectedFloor+i,e.selectedFloor-i])if(Gr[r]&&this.layoutOf(r)===this.layoutOf(e.selectedFloor)&&this.unitOn(r).isAvailable)return r;return 0}};var oi=(t,e,i)=>new O(t,e,i),Ew=new Ke,Ao=oi(0,1,0),Co=(t,e)=>new ei().setFromRotationMatrix(Ew.lookAt(t,e,Ao));var Ml=class{constructor(e){this.app=e,this.defaultLanding={position:[1.5,.75],lookAt:[2.7,6.6,1.18]}}currentEntrance(){let{app:e}=this;return hi[e.selection.entrance]}landingView(){let{app:e}=this,i=e.loader.details[e.selection.layoutOf(e.selectedFloor)]?.entry;if(i)return i;let{landing:r,portraitLanding:a}=this.currentEntrance();return(e.stage.width/e.stage.height<.8?a:r)||e.roomViews.living||this.defaultLanding}welcomeView(){let{app:e}=this,{welcome:i,room:r}=this.currentEntrance(),a=i??r??this.roomAt(...this.landingView().position);if(typeof a=="string")return e.roomViews[a];let n=e.stage.width/e.stage.height<.8;return{...a,lookAt:n&&a.lookAtPortrait?a.lookAtPortrait:a.lookAt}}windowPoint(e=1.55){return this.toWorld(this.currentEntrance().x,this.currentEntrance().y,e)}lensToFov(e){let{app:i}=this;return i.stage.width/i.stage.height<.8?Math.max(78,2*Math.atan(18/e)*180/Math.PI):2*Math.atan(18*i.stage.height/(i.stage.width*e))*180/Math.PI}updateRoomViews(){let{app:e}=this,i=e.loader.details[e.selection.layoutOf(e.selectedFloor)];if(i.levels){e.roomViews=e.twoLevel.getRoomViews(i,e.stage.width/e.stage.height<.8);return}let r=e.stage.width/e.stage.height<.8,a={};for(let[h,d]of Object.entries(i.rooms))a[h]={...d,lookAt:r?d.lookAtPortrait:d.lookAt};let[n]=i.entry.position,o=Math.sign(n),s=i.facesCity?1:-1,l=i.facesCity?22:0,c=e.selection.terraceAreaOn(e.selectedFloor);a.terrace={name:"Терраса",description:`${c} м², ${i.facesCity?"вид на город":e.building.place.waterView}`,position:[n-o*6.6,l+s*.8],lookAt:[n-o*2.1,l+s*4,.8],lens:17},e.roomViews=a}toWorld(e,i,r){let{app:a}=this;return oi(e,wt(a.selectedFloor)+r,11-i)}roomAt(e,i){let{app:r}=this;return r.navigation.roomAt?r.navigation.roomAt(e,i):r.navigation.levelRoomAt(e,i,r.navigation.updateZone(e,i))}};var bl=class{constructor(){this.mode="loading",this.selectedFloor=ra,this.apartment=null,this.navigation=null,this.roomViews={},this.currentRoom="living",this.flight=null,this.isLeaving=!1,this.framesToDraw=2}setMode(e){e!==this.mode&&this.input?.cancelGesture(),this.mode=e,this.apartment?.doorBacks&&(this.apartment.doorBacks.visible=e==="apartment"),document.body.dataset.mode=e,this.framesToDraw=2,this.twoLevel.onModeChange(e)}useApartment(e){if(e.layoutId!==this.selection.layoutOf(this.selectedFloor))return;this.apartment&&this.apartment!==e&&this.apartment.soften(),this.apartment=e,Me("#finish-buttons").style.display=e.details.grid?"none":"",document.body.classList.toggle("single-level",!!e.details.grid),e.place(this.selectedFloor),this.navigation=og(e.details,this.selectedFloor),this.viewpoints.updateRoomViews(),this.panel.renderRoomButtons(),this.panel.drawPlan();let i=this.selection.selectedFinish(e.layoutId,this.selectedFloor);e.finishIndex!==i&&e.finish(i,1),this.panel.finishIndex=i,this.panel.labelFinishes(),this.panel.markFinish(),this.framesToDraw=2}};var ug="assets/42127434de/places/presnya/";function dg(t,e){return Promise.allSettled([t,e])}function pg(t,e,i){let r={buildings:{value:1},streets:{value:1},trees:{value:1},plants:{value:1}};Object.assign(t,{uCity:r.buildings,uStreets:r.streets,uTrees:r.trees,uPlants:r.plants});let a=new Map,n=!1,o=!1,s;function l(u){u==="buildings"&&(n=!0),o&&!i&&(r[u].value=0,a.set(r[u],performance.now())),e()}function c(){if(!a.size)return;let u=performance.now();for(let[p,f]of a){let v=Math.min(1,(u-f)/650);p.value=v*v*(3-2*v),v===1&&a.delete(p)}a.size&&e()}function h(u){if(o)return;function p(){clearTimeout(s),o=!0,u()}n?p():s===void 0&&(s=setTimeout(p,1500))}function d(){clearTimeout(s),o=!0,a.clear()}return{show:l,beforeDraw:c,afterDraw:h,stop:d}}var ua=`
  void revealLayer(float share){
    if(share<1.){
      float threshold=fract(52.982 * fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))));
      if(threshold>=share) discard;
    }
  }
`;var Tw={i8:Int8Array,u8:Uint8Array,i16:Int16Array,u16:Uint16Array,u32:Uint32Array},Rw=4;async function fg(t,e,i){let r={},a=0,n=performance.now();for(let{name:o,type:s,stride:l,count:c}of e){let h=new Tw[s](c*l),d=h.BYTES_PER_ELEMENT;for(let u=0;u<l;u++){performance.now()-n>Rw&&(await i(),n=performance.now());let p=0;for(let f=0;f<c;f++){let v=0;for(let g=0;g<d;g++)v|=t[a+g*c+f]<<8*g;p+=v>>>1^-(v&1),h[f*l+u]=p}a+=d*c}r[o]=h}return r}async function mg(t,e){let i=await Zi(`${t}place.json`);if(!i.ok)throw new Error(`${i.status} ${t}`);let r=await i.json();e.done("place");let[a,n]=lt?["phone","-phone/"]:["desktop","/"],o=r.buildings[a],s=await _o(`${t}ground/`,r.ground.size);e.done("ground");let l=[],c=(d,{size:u,sections:p})=>{let f=_o(t+d,u).catch(v=>{});return l.push(f),async v=>{let g=await f;return g?(await v(),fg(g,p,v)):null}},h=c(`buildings${n}`,o);return{...r,ground:await fg(s,r.ground.sections,()=>Aa(0)),readStreets:c(`streets${n}`,r.streets[a]),cityFiles:Promise.all(l).then(()=>{}),async readBuildings(d){let u=await h(d);return u&&{parts:o.parts,...u}}}}function wu(t,e,i=!1){let r=t.length,a=new Yi(1,1);a.translate(0,.5,0);let n=new fo(a,new tt({uniforms:e,side:pt,alphaToCoverage:!0,vertexShader:`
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
          ${ua}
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
        `}),r),o=new Di,s=new Float32Array(r*3);t.forEach((v,g)=>{o.position.set(v[0],v[1],v[2]),o.scale.set(v[3],v[4],1),o.updateMatrix(),n.setMatrixAt(g,o.matrix),s.set([v[5],v[6],v[7]],g*3)});let l=new Hi(s,3),c=n.instanceMatrix.array.slice(),h=s.slice(),d=Array.from({length:r},(v,g)=>g),u=new Float32Array(r);a.setAttribute("aTree",l),n.frustumCulled=!1;let p=null,f=v=>{let g=Math.round(Math.atan2(v.x,v.z)*12/Math.PI)+(Math.hypot(v.x,v.z)<60?100:0);if(g===p)return;p=g;for(let y=0;y<r;y++)u[y]=(c[y*16+12]-v.x)**2+(c[y*16+14]-v.z)**2;d.sort((y,M)=>u[y]-u[M]);let m=n.instanceMatrix.array;for(let y=0;y<r;y++){let M=d[y];m.set(c.subarray(M*16,M*16+16),y*16),s[y*3]=h[M*3],s[y*3+1]=h[M*3+1],s[y*3+2]=h[M*3+2]}n.instanceMatrix.needsUpdate=l.needsUpdate=!0};return n.visible=!1,{mesh:n,sort:f}}function gg(t,e,i){let r=qs(77),a=[],n=[];for(let u=2;u<=36;u++)for(let p of sa(u)){if(i&&p>20&&r()<.4)continue;let[f,v,g]=Tr(p,u,.36);n.push([f,wt(u)+.2,v,g,u]);for(let m of[-.52,0,.52]){let y=.55+r()*.42;a.push([f+Math.cos(g)*m,wt(u)+.36,v-Math.sin(g)*m,y*1.2,y,r()<.45?3:4,r(),u])}}let{mesh:o,sort:s}=wu(a,e);t.add(o),t.userData.plants=o,t.userData.sortPlants=s;let l=new Ei(1.7,.48,.38),c=new fo(l,new tt({uniforms:e,vertexShader:`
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
        `}),n.length),h=new Di,d=new Float32Array(n.length);n.forEach((u,p)=>{h.position.set(u[0],u[1],u[2]),h.rotation.set(0,u[3],0),h.scale.set(1,1,1),h.updateMatrix(),c.setMatrixAt(p,h.matrix),d[p]=u[4]}),l.setAttribute("aFloor",new Hi(d,1)),c.frustumCulled=!1,t.add(c)}var Tt=Math.fround,Eu=t=>t-Math.floor(t);function El(t,e){let i=Eu(Tt(t*Tt(.1031))),r=Eu(Tt(e*Tt(.1031))),a=Tt(i*Tt(r+Tt(33.33))),n=Tt(r*Tt(i+Tt(33.33))),o=Tt(i*Tt(i+Tt(33.33))),s=Tt(Tt(a+n)+o);return Eu(Tt(Tt(Tt(i+s)+Tt(r+s))*Tt(i+s)))}var Tu=[[.92,.91,.85],[.49,.55,.61],[.78,.57,.34],[.055,.19,.115],[.37,.53,.65],[.065,.079,.105],[.46,.145,.073],[.85,.049,.028],[.035,.18,.72],[1,.59,.035]],Au=`
  const vec3 enamel[${Tu.length}]=vec3[${Tu.length}](
    ${Tu.map(t=>"vec3("+t.map(e=>e.toFixed(3)).join(",")+")").join(",")}
  );

  const vec3 roofLight=vec3(.162,.150,.142);
  vec3 roofColor(float k){return enamel[int(k)]*roofLight;}
`,vg=[[0,3,1,7,6,0,1,3,0,6],[5,4,8,2,5,4,2,9,4,2],[1,7,3,6,1,0,6,3,6,0],[5,9,4,5,2,4,8,5,2,4],[1,6,1,3,0,7,6,1,0,3],[5,2,4,5,8,2,4,5,2,9]],wl=[0,2,1,0,3,1,2,0,1,2,3],Vr=2048;function Aw(t){let e=new Uint8Array(Vr*Math.max(1,t.length)),i=new Int32Array(t.length),r=new Int32Array(t.length),a=0,n=0,o=1;for(let l of t)o=Math.max(o,l.speed);function s(l){if(l>=n&&l<a)return!1;n=l,a=l+27*384/o;for(let c=0;c<t.length;c++){let{key:h,speed:d,valid:u,path:p,n:f}=t[c];if(!u)continue;let v=p[0],g=p.at(-1),m=+((Math.abs(g.x-v.x)>Math.abs(g.z-v.z)?g.x-v.x:g.z-v.z)<0),y=vg[(f+m*3)%vg.length],M=-Math.floor(l*d/27)-Vr/2,_=r[c],b=i[c];for(;_>M;)El(--_,h)<=.4&&b--;for(;_<M;)El(_++,h)<=.4&&b++;r[c]=M,i[c]=b;for(let w=M;w<M+Vr;w++){if(El(w,h)>.4)continue;let E=b%y.length,x=(b+f*2+m*3)%wl.length;e[c*Vr+(w&Vr-1)]=y[(E+y.length)%y.length]*4+wl[(x+wl.length)%wl.length],b++}}return!0}return s(0),{pixels:e,prepare:s,width:Vr,version:0}}var _g=`
  ${Au}
  uniform sampler2D uFleet;
  uniform sampler2D uFlow;
  uniform bool uLocalTraffic;
  flat varying float vRoute;
  vec4 vehicle(float along,float side,float halfWidth,float oneWay,float direction,out vec2 style){
    float place=mix(abs(side),side+halfWidth,oneWay),lane=floor(place/${3.5});
    float travel=uTime*(10.+lane*${1.7});
    float s=along*direction-travel,id=floor(s/27.);
    float y=place-(lane+.5)*${3.5};
    float row=vRoute-1.+mix(lane*2.+step(direction,0.),lane,oneWay);
    style=vec2(id,vRoute>0.?row:-1.);
    if(uLocalTraffic && vRoute>0.){
      ivec2 dims=textureSize(uFlow,0);
      int col=int(abs(id))%dims.x;
      if(id<0. && col!=0)col=dims.x-col;
      vec4 cell=texelFetch(uFlow,ivec2(col,min(int(row),dims.y-1)),0);
      if(cell.w==id){
        return vec4(along*direction-cell.x,y,cell.y,cell.z);
      }
    }
    float h=hash21(vec2(id,lane+halfWidth*7.+direction*31.));
    float x=(fract(s/27.)-.5)*27.-(h-.5)*16.;
    return vec4(x,y,h,0.);
  }
  const float density=${.4};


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
      vec4 source=vehicle(along,other,halfWidth,oneWay,heading,unused);
      if(source.z<=density)beam+=headlight(source.x-2.1,side,other,halfWidth);
    }
    return beam;
  }
  vec3 trafficPaint(vec2 style,float fallback){
    if(style.y<0.)return roofColor(floor(fallback*7.));
    ivec2 slot=ivec2(int(style.x)&${Vr-1},min(int(style.y),textureSize(uFleet,0).y-1));
    return roofColor(floor((texelFetch(uFleet,slot,0).r*255.+.5)/4.));
  }
`,Po=(t,e,i)=>t+(e-t)*i,Tl=t=>Math.max(0,Math.min(1,t));function xg(t){return t=Tl(t),t*t*(3-2*t)}function Cw(t,e,i,r,a,n,o){let s=[];function l(c,h,d){s.push({x:Po(t[2*c],t[2*h],d)*i,z:Po(t[2*c+1],t[2*h+1],d)*i,s:Po(e[4*c+3],e[4*h+3],d)*.25*o})}for(let c=r;c<=a;c+=2)c>r&&l(c-1,c,n),l(c+1,c,n);return o<0&&s.reverse(),s}function Sg({streetsPoints:t,streetsMarks:e,streetsIndex:i},r,a){let n=new Uint16Array(t.length/2),o=[];for(let s=0;s<i.length;s+=3){let l=i[s],c=e[l*4],h=e[l*4+2];if(c!==2&&c!==7||h<44)continue;let d=c===7,u=h/10;if(i[s+5]!==l+3||i[s+2]!==l+2||i[s+1]!==l+1)continue;let f=l+2;for(;i[s+6]===f&&i[s+11]===f+3;)f+=2,s+=6;s+=3;let v=f,g=l;for(let y=l;y<f;y+=2){let M=t[y*2],_=t[y*2+1],b=t[y*2+4]-M,w=t[y*2+5]-_,E=Tl(-(M*b+_*w)/(b*b+w*w||1));Math.hypot(M+E*b,_+E*w)*r<a+2*u&&(v=Math.min(v,y),g=y+2)}if(g<=v)continue;n.fill(o.length+1,l,f+2);let m=Math.ceil((d?2:1)*u/3.5);for(let y=0;y<m;y++)for(let M of d?[1]:[1,-1]){let _=(y+.5)*3.5*M-(d?u:0),b=Cw(t,e,r,v,g,.5+_/(2*u),M);o.push({path:b,side:_,direction:M,n:y,half:u,valid:Math.abs(_)<=u-1.2,key:Tt(Tt(y+Tt(Tt(u)*7))+M*31),speed:Tt(10+Tt(y*Tt(1.7)))})}}return{routes:n,lanes:o}}function yg(t,e,i){let r=1/0;for(let a of t){if(!a.valid)continue;let n=a.path;for(let o=1;o<n.length;o++){let s=n[o-1],l=n[o],c=l.x-s.x,h=l.z-s.z,d=Tl(((e-s.x)*c+(i-s.z)*h)/(c*c+h*h||1));r=Math.min(r,(e-s.x-c*d)**2+(i-s.z-h*d)**2)}}return r}function Mg(t,e,i,r){for(let a=0;a<e.length;a+=4){let n=e[a]*i,o=e[a+1]*i;if(n*n+o*o>r*r||yg(t,n,o)>1.3**2)continue;let s=1/0;for(let{path:l,side:c,half:h,direction:d,valid:u}of t)if(u)for(let p=1;p<l.length;p++){let f=l[p-1],v=l[p],g=v.x-f.x,m=v.z-f.z,y=Math.hypot(g,m),M=Tl(((n-f.x)*g+(o-f.z)*m)/(y*y));for(let _ of[-h,h]){let b=(c-_)*d/y,w=Math.round((f.x+g*M+m*b)/i),E=Math.round((f.z+m*M-g*b)/i),x=(w*i-n)**2+(E*i-o)**2;x<s&&yg(t,w*i,E*i)>1.3**2&&(s=x,e[a]=w,e[a+1]=E)}}}}function Ru(t,e,i){let r=1;for(;r<t.length-1&&t[r].s<e;)r++;let a=t[r-1],n=t[r],o=(e-a.s)/(n.s-a.s);i.x=Po(a.x,n.x,o),i.z=Po(a.z,n.z,o)}function bg(t,e){let i=Aw(t),r=1;for(let{path:h}of t)r=Math.max(r,Math.ceil((h.at(-1).s-h[0].s)/27)+3);let a=new Float32Array(r*Math.max(1,t.length)*4),n=Array.from({length:e+1},()=>({})),o={},s={},l={};function c(h,d,u,p){i.prepare(h)&&i.version++;for(let m=0;m<a.length;m+=4)a[m+2]=0,a[m+3]=.5;let f=0;for(let m=0;m<t.length;m++){let y=t[m];if(!y.valid)continue;let M=y.path,_=Tt(Tt(h)*y.speed),b=M[0].s,w=M[M.length-1].s,E=Math.floor((b-_)/27)-1,x=Math.floor((w-_)/27)+1;for(let S=E;S<=x;S++){let A=El(S,y.key),R=Tt(_+(S+.5)*27+(A-.5)*16),D=4*(m*r+(S%r+r)%r);if(a[D]=R,a[D+1]=A,a[D+2]=0,a[D+3]=S,A>.4||R<=b+3||R>=w-3)continue;Ru(M,R,o);let B=Math.hypot(o.x-d.x,o.z-d.z,d.y);if(B>=u)continue;let N=f;for(;N>0&&n[N-1].distance>B;)N--;if(N>e)continue;let F=n[Math.min(f,e)];for(let X=Math.min(f,e);X>N;X--)n[X]=n[X-1];n[N]=F,f=Math.min(f+1,e+1),Ru(M,R+1.4,s),Ru(M,R-1.4,l);let G=Math.hypot(s.x-l.x,s.z-l.z);F.x=o.x,F.z=o.z,F.dx=(s.x-l.x)/G,F.dz=(s.z-l.z)/G,F.distance=B,F.slot=D;let W=i.pixels[m*Vr+(S&Vr-1)];F.kind=W>>2,F.shape=W&3,F.ends=xg((Math.min(R-b,w-R)-3)/8)}}let v=f>e?n[e].distance:u,g=0;for(let m=0;m<Math.min(f,e);m++){let y=n[m];y.lift=p*xg((v-y.distance)/18)*y.ends,a[y.slot+2]=y.lift,y.lift>0&&g++}return g}return{columns:r,data:a,cars:n,update:c,styles:i}}var Pw={ground:12,streets:13,site:14};function Rl(t,e,i){let r=new ht;r.setAttribute("aPoint",new ft(e[`${t}Points`],2)),r.setAttribute("aMarks",new ft(e[`${t}Marks`],4)),r.setIndex(new ft(e[`${t}Index`],1));let a=new Ze(r,i);return a.frustumCulled=!1,a.renderOrder=Pw[t],a}var Lw=`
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
`,Lo=(t,e=!1,i=!1)=>new tt({defines:e?{STREETS:1}:{},uniforms:t,side:pt,depthWrite:!1,vertexShader:`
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
        ${e?ua+"uniform float uStreets;":""}
        ${ar}
        ${Ut}
        ${e||i?Lw:""}
        vec3 courtyard(float mid,float big,float fine){
          return mix(vec3(.046,.043,.043),vec3(.022,.031,.015),smoothstep(.34,.54,mid*.6+big*.4))*(.8+.4*fine);
        }
        float grid(vec2 p,float n){
          vec2 q=abs(fract(p/n)-.5)*n,w=fwidth(p)+.001,l=1.-smoothstep(vec2(.03),vec2(.03)+w,n*.5-q);
          return max(l.x,l.y)*clamp(.10/max(w.x,w.y),0.,1.);
        }
        ${e?_g:""}
        #ifdef STREETS

        vec4 traffic(vec2 p,vec3 V,float across,float halfWidth,float along,float isOneWay,float px){
          vec2 a=dFdx(p),b=dFdy(p);
          float da=dFdx(along),db=dFdy(along),area=a.x*b.y-a.y*b.x;
          vec2 forward=normalize(vec2(da*b.y-db*a.y,db*a.x-da*b.x)*sign(area)+1e-6);
          float side=across*halfWidth,direction=(isOneWay<.5 && side<0.)?-1.:1.;
          vec2 style;
          vec4 cell=vehicle(along,side,halfWidth,isOneWay,direction,style);
          float x=cell.x,y=cell.y;
          float has=step(cell.z,density)*step(abs(side),halfWidth-1.2),towards=step(dot(forward*direction,V.xz),0.),size=max(.30,px*.6);
          float end=x-mix(-2.1,2.1,towards),spread=abs(y)-.62;
          float lamp=exp(-(end*end+spread*spread)/(size*size))*min(1.,.5/size);

          vec3 beam=vec3(1.,.82,.6)*roadLight(cell,along,side,halfWidth,isOneWay,direction);

          float body=has*(1.-smoothstep(2.15,2.15+px,abs(x)))*(1.-smoothstep(.88,.88+px,abs(y)))*(1.-smoothstep(1.,2.6,px));
          float cabin=(1.-smoothstep(1.05,1.25,abs(x+.25)))*step(abs(y),.72);
          float flatBody=cell.w>0.?0.:body;
          vec3 paint=flatBody>0.?trafficPaint(style,fract(cell.z*41.)):vec3(0.);
          float shadow=0.;
          if(cell.w>0.)shadow=.74*cell.w*(1.-smoothstep(.0,.68,length(max(abs(vec2(x,y))-vec2(1.82,.67),0.))));

          vec3 car=mix(beam,mix(paint,vec3(.012,.014,.02),cabin),flatBody);
          vec3 lights=mix(vec3(1.5,.09,.05),vec3(2.2,1.85,1.4),towards)*lamp*has*(1.-cell.w);
          return vec4(car+lights,flatBody+shadow);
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
      `});function wg(t,e){let i=new ia;i.setAttribute("position",new Ne([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("aLamp",new Hi(t,4)),i.instanceCount=t.length/4;let r=new Ze(i,new tt({uniforms:e,side:pt,transparent:!0,depthWrite:!1,vertexShader:`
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
      `}));return r.frustumCulled=!1,r}var Iw=3e3,Dw=[{nose:2.27,tail:2.22,axle:1.39,belt:.86,height:1.44,back:-1.72,rearRoof:-.94,wind:1.05,roof:.29},{nose:2.08,tail:1.99,axle:1.29,belt:.88,height:1.49,back:-1.94,rearRoof:-1.59,wind:1.06,roof:.25},{nose:2.3,tail:2.28,axle:1.43,belt:1.02,height:1.76,back:-2.19,rearRoof:-1.75,wind:1.18,roof:.49},{nose:2.31,tail:2.31,axle:1.45,belt:1.06,height:2.05,back:-2.23,rearRoof:-2.12,wind:1.53,roof:.89}],zt=0,Ln=1,Gi=2,In=3,Cu=4,Fw=5,Eg=6,Pu=7;function Io(t,e,i=!1){let r=!i&&Iw>=3e3,{nose:a,tail:n,axle:o,belt:s,height:l,back:c,rearRoof:h,wind:d,roof:u}=Dw[t],p=t===3,f=t>=2,v=f?.37:.32,g=v+.075,m=f?.945:.902,y=[],M=[],_=[];function b(z,Z){return Z[3+z]===void 0&&(Z[3+z]=M.length,y.push(Z[0],Z[1],Z[2]),M.push(z)),Z[3+z]}function w(z,Z,K,de){_.push(b(z,Z),b(z,K),b(z,de))}function E(z,Z,K,de,be){w(z,Z,K,be),w(z,K,de,be)}function x(z,Z,K){for(let de=0;de<K.length;de++)E(K[de],z[de],z[de+1],Z[de+1],Z[de])}function S(z,Z,K,de,be,le,Ae){let oe=Ce=>[[Z-be,K-le,Ce],[Z+be,K-le,Ce],[Z+be,K+le,Ce],[Z-be,K+le,Ce]],ae=oe(de-Ae),me=oe(de+Ae);E(z,...ae.map(Ce=>Ce.slice())),E(z,...me.map(Ce=>Ce.slice())),x([...ae,ae[0]],[...me,me[0]],[z,z,z,z])}function A(z,Z){let K=[[1,-.22],[1,-.042],[.9,-.009],[.61,0],[.28,-.022],[0,-.013]],de,be=r?16:12;for(let le=0;le<=be;le++){let Ae=Math.PI*le*2/be,oe=K.map(([ae,me])=>[z+Math.cos(Ae)*ae*v,v+Math.sin(Ae)*ae*v,Z*(m+me)]);de&&(x(de,oe,[In,In,In,le%2?Gi:Cu]),w(Cu,de[4],oe[4],oe[5])),de=oe}}let R=[],D=[];function B(z,Z){let K=r?6:2;for(let de=0;de<=K;de++){let be=(z<0?de:K-de)*Math.PI/(2*K),le=.17*(1-Math.sin(be));R.push([Z-z*.22*(1-Math.cos(be)),.17+le*.35,le,z*(Math.PI/2-be)])}}B(-1,-n);let N=r?18:10;for(let z of[-o,o]){R.push([z-g-.035,.17,0]);for(let Z=0;Z<=N;Z++){let K=Z/N*Math.PI;R.push([z-g*Math.cos(K),v+g*Math.sin(K),0])}R.push([z+g+.035,.17,0])}B(1,a);let F=(z,Z)=>s-Z*.43-.083*Math.max(0,(z-d)/(a-d))**2;for(let z of[-1,1]){let Z;for(let[K,de,be,le=0]of R){let Ae=m-be,oe=F(K,be),ae=[[K,de,z*(Ae-.2)],[K,de,z*(Ae-.025)],[K,de+.035,z*Ae],[K,oe-.071,z*(Ae-.019)],[K,oe,z*(Ae-.065)],[K,oe+.035,0]];r&&(ae.splice(4,0,[K,oe-.023,z*(Ae-.036)]),ae.splice(6,0,[K,oe+.023,z*(Ae-.18)])),Z&&x(Z,ae,r?[In,f?Gi:zt,zt,zt,zt,zt,zt]:[In,f?Gi:zt,zt,zt,zt]),D.push({section:ae,side:z,turn:le,x:K}),Z=ae}A(-o,z),A(o,z),S(Gi,0,.24,z*(m-.16),o,.093,.023),S(In,0,.5,z*(m-.24),o+g,.29,.02),S(Gi,d-.29,s+.115,z*m,.084,.04,.122),S(zt,d-.29,s+.147,z*(m+.055),.091,.028,.095),p?S(Gi,-1.16,s-.05,z*(m-.012),.85,.017,.015):f&&S(Gi,(h+u)/2,l+.064,z*.53,.97,.024,.023),S(Gi,0,.196,z*(m-.012),o-g-.035,.039,.014);for(let K of[-o*.69,.03])S(Cu,K,s-.11,z*(m-.013),.083,.011,.012)}for(let z of[-1,1]){let Z=z>0?a:-n,K=m-.17,de=F(Z,.17),be=oe=>[[Z,.23,oe*(K-.025)],[Z,.265,oe*K],[Z,de-.071,oe*(K-.019)],[Z,de,oe*(K-.065)],[Z,de+.035,0]],le=be(-1),Ae=be(1);if(r)for(let[oe,ae]of[[-1,le],[1,Ae]])ae.splice(3,0,[Z,de-.023,oe*(K-.036)]),ae.splice(5,0,[Z,de+.023,oe*(K-.18)]);x(le,Ae,r?[Gi,zt,zt,zt,zt]:[Gi,zt,zt]),w(zt,le.at(-2),Ae.at(-2),le.at(-1)),S(Gi,Z,.365,0,.018,.069,.57),z>0?S(Gi,Z,de-.127,0,.018,.077,.37):S(Eg,Z-.01,de-.1,0,.009,.012,.47);for(let oe of[-1,1]){let ae=z===1?Fw:Eg,me=de-.105,Ce=(Ue,L,U,P)=>[[Z-z*Ue,me+L-P,oe*U],[Z-z*Ue,me+L+P,oe*U]],Le=Ce(-.018,0,K,.052),De=Ce(.05,.024,m-.037,.045);x(Ce(-.018,0,.38,.034),Le,[ae]),x(Le,De,[ae]),x(De,Ce(.24,.074,m-.005,.019),[ae])}}function G(z,Z){let K=c+(h-c)*z-.05*Math.sin(z*Math.PI),de=d+(u-d)*z+.052*Math.sin(z*Math.PI),be=s+.012+(l-s-.012)*z,le=(ae,me)=>[ae,be+.05*z**3*Math.sin(Math.PI*(ae-K)/(de-K)),me*(Z+(p?.119*z:0))],Ae=ae=>[le(K,ae*.89),le(K+.082,ae),le(-.34,ae),le(-.225,ae),le(de-.081,ae),le(de,ae*.89)],oe=[...Ae(1),...Ae(-1).reverse()];return[...oe,oe[0]]}let W=[G(0,m-.068),G(.112,m-.095),...r?[G(.47,m-.134),G(.72,m-.174)]:[],G(.85,m-.205),...r?[G(.915,m-.222)]:[],G(.96,m-.252),...r?[G(.989,m-.295)]:[],G(1,m-.36)],X=Array(12).fill(zt);x(W[0],W[1],X);let k=[zt,p?Pu:Ln,Gi,Ln,zt,Ln,zt,Ln,Gi,p?Pu:Ln,zt,p?Pu:Ln];for(let z=1;z<W.length-1;z++)x(W[z],W[z+1],z<=(r?3:1)?k:X);let H=W.at(-1),V=[(h+u)/2,l+.074,0];if(r){let z=H;for(let Z of[.85,.61,.32]){let K=z.map(([de,be,le])=>[V[0]+(de-V[0])*Z,V[1]+(be-V[1])*Z**2,le*Z]);x(H,K,X),H=K}}for(let z=0;z<12;z++)w(zt,H[z],H[z+1],V);let q=new ia;q.setAttribute("position",new Ne(y,3)),q.setAttribute("aPart",new Os(M,1)),q.setIndex(_),q.computeVertexNormals();let J=r?[0,.15,.55,1.08,1.46,Math.PI/2]:[0,.21,1.22,Math.PI/2],he=new O;for(let{section:z,side:Z,turn:K,x:de}of D){let be=.166*Math.max(de-d,0)/(a-d)**2;for(let le=0;le<J.length;le++){let Ae=Math.sin(J[le]),oe=Math.cos(J[le]),ae=z[le+2][3+zt];he.set(Math.sin(K)*(oe+.35*Ae)+be*Ae,Ae,Z*Math.cos(K)*oe).normalize(),q.attributes.normal.setXYZ(ae,he.x,he.y,he.z)}}let ce=f&&!p?Io(3,e,i):q;q.setAttribute("aVanPosition",ce.attributes.position),q.setAttribute("aVanNormal",ce.attributes.normal),q.setAttribute("aVanPart",ce.attributes.aPart);for(let[z,Z]of[["aPose",4],["aStyle",3]]){let K=new Hi(new Float32Array(e*Z),Z);q.setAttribute(z,K.setUsage(wp))}return q.instanceCount=1,q}function Ow(t){return new tt({uniforms:t,side:pt,vertexShader:`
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
      ${Au}
      ${ua}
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
    `})}var Lu=40;function Tg(t,e,i,r){let a=r?20:40,n=r?78:110,o=n+Lu+4,{routes:s,lanes:l}=Sg(t,e,o);Mg(l,t.lamps,e,o);let c=bg(l,a),h=new Kt(c.styles.pixels,c.styles.width,Math.max(1,l.length),Sr);h.needsUpdate=!0;let d=new Kt(c.data,c.columns,Math.max(1,l.length),ri,ji);d.needsUpdate=!0;let u={value:!1},p=Ow(i),f=[0,1,2].map(m=>{let y=new Ze(Io(m,a,r),p);return y.frustumCulled=!1,y.renderOrder=15,y}),v=wt(15);function g(m,y){let M=m.y;if(!y||M>=v||m.x*m.x+m.z*m.z>=Lu**2){if(u.value||f[0].visible){for(let E=0;E<f.length;E++)f[E].geometry.instanceCount=0,f[E].visible=!1;u.value=!1}return}let _=Math.min(1,(v-M)/11,(Lu-Math.hypot(m.x,m.z))/12),b=c.styles.version,w=c.update(i.uTime.value,m,n,_);b!==c.styles.version&&(h.needsUpdate=!0),u.value=w>0;for(let E=0;E<f.length;E++)f[E].geometry.instanceCount=0;for(let E=0;E<w;E++){let x=c.cars[E],S=f[Math.min(x.shape,2)].geometry,A=S.instanceCount++;S.attributes.aPose.setXYZW(A,x.x,x.z,x.dx,x.dz),S.attributes.aStyle.setXYZ(A,x.kind,x.lift,+(x.shape===3))}w&&(d.needsUpdate=!0);for(let E=0;E<f.length;E++){let x=f[E],S=x.geometry;x.visible=S.instanceCount>0,x.visible&&(S.attributes.aPose.needsUpdate=!0,S.attributes.aStyle.needsUpdate=!0)}}return{meshes:f,update:g,routes:s,roadUniforms:{...i,uFlow:{value:d},uFleet:{value:h},uLocalTraffic:u}}}var Nw=0,Uw=3,Rg=`
  uniform float uHaze,uCity;
  ${ua}
  const vec3 SUN=normalize(vec3(-.60,.075,.80));
  vec3 lightOutdoors(vec3 color,vec3 n,float y){
    float facing=.5+.5*dot(n.xz,SUN.xz),lit=max(dot(n,SUN),0.)*smoothstep(4.,34.,y);
    vec3 ambient=vec3(.112,.107,.136)+vec3(.085,.052,.030)*facing+vec3(.150,.140,.158)*max(n.y,0.);
    return color*(ambient*mix(.55,1.,smoothstep(0.,14.,y))+vec3(.74,.39,.22)*lit);
  }
`,zw=`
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
`,Bw=`
  varying vec2 vUv;
  varying vec3 vWorldPosition;
  varying vec3 vNormal,vColor;
  varying vec4 vHouse;
  ${ar}
  ${Ut}
  ${Rg}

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
`,Hw=`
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
`,kw=`
  varying vec3 vWorldPosition;
  varying vec3 vNormal;
  varying vec4 vPaint;
  ${ar}
  ${Ut}
  ${Rg}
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
`,Al=(t,e,i)=>new Hi(t,e,i);function Gw({wallEnds:t,wallHeights:e,wallPaint:i,wallMarks:r},a,n){let o=new ia,s=l=>l.subarray(a*4,(a+n)*4);return o.setAttribute("position",new Ne([0,0,0,1,0,0,1,1,0,0,1,0],3)),o.setIndex([1,0,3,1,3,2]),o.setAttribute("aEnds",Al(s(t),4)),o.setAttribute("aHeights",Al(s(e),4)),o.setAttribute("aPaint",Al(s(i),4,!0)),o.setAttribute("aMarks",Al(s(r),4)),o.instanceCount=n,o}function Vw(t,e,i,r,a){let n=new ht,o=s=>s.subarray(e*4,(e+i)*4);return n.setAttribute("aPoint",new ft(o(t.solidPoints),4)),n.setAttribute("aPaint",new ft(o(t.solidPaint),4,!0)),n.setAttribute("aNormal",new ft(o(t.solidNormals),4,!0)),n.setIndex(new ft(t.solidIndex.subarray(r,r+a),1)),n}function Ww(t,...e){let i=new ti,r=new O;for(let[a,n,o,s]of e)for(let l=0;l<a.length;l+=4)i.expandByPoint(r.set(a[l+n]*t,o===null?0:a[l+o]*.1-10,a[l+s]*t));return i.isEmpty()?new ki:(i.max.y=Math.max(i.max.y,400),i.getBoundingSphere(new ki))}async function Ag(t,e,i,r){let a=[[zw,Bw],[Hw,kw]].map(([h,d])=>new tt({uniforms:i,vertexShader:h,fragmentShader:d})),n=[],o=[],[s,l,c]=[0,0,0];for(let[h,d]of e.parts.entries()){await r();let u=Gw(e,s,d.walls),p=Vw(e,l,d.solidPoints,c,d.solidIndex),f=u.attributes.aEnds.array,v=Ww(t.grid,[f,0,null,1],[p.attributes.aPoint.array,0,1,2]);[u,p].forEach((g,m)=>{g.boundingSphere=v;let y=new Ze(g,a[m]);y.renderOrder=Uw,n.push(y),h===Nw&&o.push(y)}),s+=d.walls,l+=d.solidPoints,c+=d.solidIndex}return{meshes:n,reflected:o}}function Cg({wallEnds:t,wallHeights:e},i){let r=new Map;for(let a=0;a<t.length;a+=4){let n=e[a+2]>e[a+1]?1:0,o=t[a+2*n]*i,s=t[a+2*n+1]*i,l=e[a+1+n]/10-10,c=Math.floor(o/80)*65536+Math.floor(s/80),h=r.get(c);(!h||h.h<l)&&r.set(c,{point:[o,s,0,0],h:l})}return[...r.values()]}function Pg(t,e,i,r,a,n){let[o,s]=e,c=t([-o*400,-s*400,0,0],0)[1]*a-n;if(!i)return c;for(let{point:h,h:d}of i){let u=-(h[0]*o+h[1]*s);if(u<0)continue;let p=h[0]*s-h[1]*o;if(p<-900||p>u*.55+2600)continue;let[f,v]=t(h,d),g=Math.max(0,Math.abs(f*a-r)-14);c=Math.min(c,v*a-n+g*g/(a*100))}return c}var Ri=95,da=6,Na=t=>t===2||t===7;function Do(t){return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Cl(t){let e=[];for(let i=0;i<t.length;i+=2){let r=(i+2)%t.length,a=t[r+1]-t[i+1],n=t[i]-t[r];if(!a&&!n)continue;let o=1/0,s=-1/0;for(let l=0;l<t.length;l+=2){let c=a*t[l]+n*t[l+1];o=Math.min(o,c),s=Math.max(s,c)}e.push({x:a,z:n,lo:o,hi:s})}return{points:t,axes:e}}function Xw(t,e,i){for(let r of t.axes){let a=e*r.x+i*r.z;if(a<r.lo-1e-7||a>r.hi+1e-7)return!1}return t.axes.length>=3}function Lg({axes:t},{points:e}){for(let{x:i,z:r,lo:a,hi:n}of t){let o=!0,s=!0;for(let l=0;l<e.length;l+=2){let c=i*e[l]+r*e[l+1];c>=a&&(o=!1),c<=n&&(s=!1)}if(o||s)return!0}return!1}function Pl(t,e,i,r,a,n,o){let s=r*n/2,l=a*n/2,c=-a*o/2,h=r*o/2;return{kind:t,x:e,z:i,dx:r,dz:a,length:n,width:o,...Cl([e-s-c,i-l-h,e+s-c,i+l-h,e+s+c,i+l+h,e-s+c,i-l+h])}}function Ll(){let t=new Map;function e(o,s){return Math.floor(o/da)*65536+Math.floor(s/da)}function i(o,s=3.1){let{points:l}=o,c=1/0,h=-1/0,d=1/0,u=-1/0;for(let p=0;p<l.length;p+=2)c=Math.min(c,l[p]),h=Math.max(h,l[p]),d=Math.min(d,l[p+1]),u=Math.max(u,l[p+1]);if(!(c-s>Ri||h+s<-Ri||d-s>Ri||u+s<-Ri))for(let p=Math.floor(Math.max(-Ri,c-s)/da);p<=Math.floor(Math.min(Ri,h+s)/da);p++)for(let f=Math.floor(Math.max(-Ri,d-s)/da);f<=Math.floor(Math.min(Ri,u+s)/da);f++){let v=e(p*da,f*da);t.has(v)||t.set(v,[]),t.get(v).push(o)}}let r=[];function a(o,s){return t.get(e(o,s))||r}function n(o,s=!1){for(let l of a(o.x,o.z)){if(l.ring){if(jw(o.x,o.z,l.points))return!0;continue}if(!(s&&l.layer===3&&o.kind==="stone")&&!Lg(o,l)&&!Lg(l,o))return!0}return!1}return{at:a,add:i,blocked:n}}function Iu(t,e,i,r,a,n){return Math.min(t,i,a)<=Ri&&Math.max(t,i,a)>=-Ri&&Math.min(e,r,n)<=Ri&&Math.max(e,r,n)>=-Ri}function jw(t,e,i){let r=!1;for(let a=0,n=i.length-2;a<i.length;n=a,a+=2){let o=i[a+1],s=i[n+1];o>e!=s>e&&t<i[a]+(i[n]-i[a])*(e-o)/(s-o)&&(r=!r)}return r}async function qw(t,{wallEnds:e,solidPoints:i,solidIndex:r,parts:a},n,o){let s=0;for(let h=0;h<e.length;h+=4){if(h%32768===0&&await o(),h>0&&(e[h]!==e[h-2]||e[h+1]!==e[h-1])&&(s=h),e[s]===e[h+2]&&e[s+1]===e[h+3]){if(h-s>=8){let v=[];for(let g=s;g<=h;g+=4)v.push(e[g]*t,e[g+1]*t);n.add({points:v,ring:!0},0)}s=h+4}let d=e[h]*t,u=e[h+1]*t,p=e[h+2]*t,f=e[h+3]*t;Iu(d,u,p,f,d,u)&&n.add(Cl([d,u,p,f]))}let l=0,c=0;for(let h of a){await o();for(let d=c;d<c+h.solidIndex;d+=3){let u=l+r[d]*4,p=l+r[d+1]*4,f=l+r[d+2]*4,v=i[u]*t,g=i[u+2]*t,m=i[p]*t,y=i[p+2]*t,M=i[f]*t,_=i[f+2]*t;Iu(v,g,m,y,M,_)&&n.add(Cl([v,g,m,y,M,_]))}c+=h.solidIndex,l+=h.solidPoints*4}}async function Yw({grid:t,ground:e},i,r,a){let n=Ll(),o=Ll(),s=[];async function l(h,d){let u=h[d+"Points"],p=h[d+"Marks"],f=h[d+"Index"];if(f)for(let v=0;v<f.length;v+=3){v%24576===0&&await a();let g=f[v]*2,m=f[v+1]*2,y=f[v+2]*2,M=u[g]*t,_=u[g+1]*t,b=u[m]*t,w=u[m+1]*t,E=u[y]*t,x=u[y+1]*t;if(!Iu(M,_,b,w,E,x))continue;let S=(b-M)*(x-_)-(w-_)*(E-M);if(Math.abs(S)<1e-6)continue;let A=d==="water"?4:p[g*2],R={layer:A,...Cl([M,_,b,w,E,x])};if(n.add(R,0),A!==1&&A!==0&&o.add(R),!(!Na(A)&&A!==3))for(let D=0;D<6;D+=2){let B=(D+2)%6,N=R.points,F=4*f[v+D/2],G=4*f[v+B/2];if(p[F+1]!==p[G+1])continue;let W=N[D],X=N[D+1],k=N[B]-W,H=N[B+1]-X,V=Math.hypot(k,H),q=S>0?-1:1,J=k/V*q,he=H/V*q,ce=((W+N[B])*J+(X+N[B+1])*he)*.5,z=Math.max(-Ri,ce-V/2),Z=Math.min(Ri,ce+V/2);Z<=z||s.push({x:W+(z-W*J-X*he)*J,z:X+(z-W*J-X*he)*he,dx:J,dz:he,length:Z-z,k:A})}}}await l(e,"water"),await l(e,"ground"),await l(i,"streets"),await l(e,"site");function c(h,d){let u=n.at(h,d);for(let p=u.length-1;p>=0;p--)if(Xw(u[p],h,d))return u[p].layer;return-1}o.add(Pl("tower",0,0,1,0,28,24)),await qw(t,r,o,a);for(let h of[i.lamps,i.trees])for(let d=0;d<h.length;d+=4){let u=h[d]*t,p=h[d+1]*t;if(Math.abs(u)>Ri+10||Math.abs(p)>Ri+10)continue;let f=h===i.trees?Math.max(1.6,h[d+2]*.052):.85;o.add(Pl("plant",u,p,1,0,f,f))}return{edges:s,layer:c,obstacles:o}}async function Ig(t,e,i,r,a){let{edges:n,layer:o,obstacles:s}=await Yw(t,e,i,a),l=[],c=[],h=[];await a();let d=Do(923),u=r?{car:6,bench:10,bin:10,hedge:21}:{car:14,bench:18,bin:18,hedge:42},p=r?72:89;function f(w,E,x,S,A,R){let{x:D,z:B,dx:N,dz:F}=w;return Pl(S,D+N*E-F*x,B+F*E+N*x,N,F,A,R)}function v(w){if(!u[w.kind]||Math.hypot(w.x,w.z)>p-3||o(w.x,w.z)!==1||s.blocked(w))return!1;for(let E=0;E<8;E+=2)if(o(w.points[E],w.points[E+1])!==1)return!1;return l.push(w),s.add(w),u[w.kind]--,!0}let g=[],m=Ll();for(let w of n){let E=Math.max(0,Math.min(w.length,-w.x*w.dx-w.z*w.dz));w.distance=Math.hypot(w.x+w.dx*E,w.z+w.dz*E)}n.sort((w,E)=>w.distance-E.distance);for(let[w,E]of n.entries()){w%48===0&&await a();let x=Math.ceil(E.length/1.05),S=E.length/x,A=!1;for(let R=0;R<x;R++){let D=(R+.5)*S;if(S<.08)continue;let B=f(E,D,.105,Na(E.k)?"stone":"rim",S-.012,.196),{x:N,z:F,dx:G,dz:W}=B;if(Math.hypot(N,F)>p||o(N+.15*W,F-.15*G)!==E.k)continue;let X=o(N,F);if(!(Na(E.k)&&Na(o(N-.24*W,F+.24*G)))&&!(X<0||X===4||Na(X)||!Na(E.k)&&(X===3||X===5))&&(!Na(E.k)&&X===1&&(A=!0),!(c.length>=(r?950:2100)||s.blocked(B,!0))))if(m.blocked(B)){let k=f(E,D,.105,B.kind,S*.84,.196);if(m.blocked(k))continue;m.add(k,.6),c.push(k)}else m.add(B,.6),c.push(B)}A&&g.push(E)}for(let w of c)s.add(w);await a();let y=g.map(w=>({edge:w,rank:d()})).sort((w,E)=>w.rank-E.rank);for(let{edge:w}of y)for(let E=Math.min(w.length/2,3);E<w.length;E+=5.65){let x=f(w,E,1.66,"car",5.45,2.64),{x:S,z:A,dx:R,dz:D}=x;o(S+4*D,A-4*R)===2&&v(x)}for(let w of g)for(let E=Math.min(w.length/2,8.5);E<w.length;E+=12+d()*5){let x=f(w,E,.83,"bench",2.24,1.02);l.some(S=>S.kind==="bench"&&Math.hypot(S.x-x.x,S.z-x.z)<11)||v(x)&&(v(f(w,E+1.68,.78,"bin",.72,.72))||v(f(w,E-1.68,.78,"bin",.72,.72)))}for(let w of g)for(let E=Math.min(w.length/2,2.1);E<w.length;E+=4.4+d()*2.2){if(d()<.18)continue;let x=f(w,E,.98,"hedge",3.65+d()*.64,1.28);v(x)||v(f(w,E,.91,"hedge",2.25,1.1))}await a();let M=Ll(),_=r?2900:12500;function b(w,E,x){if(h.length>=_||w*w+E*E>6084||o(w,E)!==1)return;let S=x?.19:.135,A=Pl("tuft",w,E,1,0,S*2,S*2);s.blocked(A)||M.blocked(A)||(M.add(A,.2),A.scale=x?1:.69,h.push(A))}for(let w of g)for(let E=d();E<w.length;E+=.22+d()*.48){let x=.45+d()**2*1.1;b(w.x+w.dx*E-w.dz*x,w.z+w.dz*E+w.dx*x,!0)}for(let w=0;w<_*4&&h.length<_;w++){w%2048===2047&&await a();let E=d()*128-64,x=d()*128-64;b(E,x,d()<.08)}return{items:l,curbs:c,grass:h}}async function Dg({items:t,curbs:e},i,r){let a=[],n=[],o=[],s=[],l=[],c=Do(137),h=Do(183),d;function u(S,A,R,D,B=1){let{x:N,z:F,dx:G,dz:W}=d;a.push(N+G*S-W*R,A,F+W*S+G*R),o.push(N,F);for(let X=0;X<3;X++)n.push(Math.round(Math.min(1,D[X]*B)*255));return n.push(d.kind==="hedge"?255:0),a.length/3-1}function p(S,A,R,D){s.push(S,A,R,S,R,D)}function f(S,A,R,D,B,N,F){let G=D/2,W=N/2,X=a.length/3;for(let H of[0,B])for(let V of[-G,G])for(let q of[-W,W])u(S+V,A+H,R+q,F,H?1:.52);let k=X;p(k,k+2,k+6,k+4),p(k+1,k+3,k+7,k+5),p(k,k+1,k+5,k+4),p(k+2,k+3,k+7,k+6),p(k+4,k+5,k+7,k+6)}function v(){let S=d.kind==="stone",A=S?.145:.084,R=S?.096:.069,D=d.length*.5,B=.88+c()*.1,N=a.length/3;for(let F of[-D,D])u(F,0,-R,[.17,.145,.12]),u(F,A-.028,-R,[.56,.48,.39],B),u(F,A,-R+.025,[.94,.83,.68],B),u(F,A,R,[.73,.65,.56],B),u(F,0,R,[.24,.21,.18]);for(let F=N;F<N+4;F++)p(F,F+1,F+6,F+5);for(let F of[N,N+5])p(F,F+1,F+3,F+4)}let g=[.19,.175,.16],m=[.68,.34,.15];function y(){for(let S of[-.74,.74]){for(let A of[-.19,.19])f(S,0,A,.074,.4,.075,g);f(S,.34,0,.088,.08,.54,g),f(S,.4,.258,.065,.51,.06,g),f(S,.4,-.17,.05,.22,.05,g),f(S,.6,.02,.067,.045,.45,g)}for(let S=-1;S<=1;S++)f(0,.42,S*.164,1.98,.058,.15,m);for(let S of[.64,.79])f(0,S,.19,1.98,.126,.055,m)}function M(){f(0,0,0,.45,.69,.45,g);for(let S of[-1,1]){for(let A=-2;A<=2;A++)f(A*.09,.1,S*.236,.072,.53,.024,[.44,.24,.14]);f(0,.7,S*.22,.54,.045,.1,g),f(S*.22,.7,0,.1,.045,.34,g)}f(0,.69,0,.34,.02,.34,[.045,.04,.035])}function _(){let S=Math.floor(d.length/.55),A=i?6:9,R=i?3:5,D=.68+.34*c();for(let B=0;B<S;B++){let N=(B+.5-S/2)*(d.length-.94)/(S-1),F=D*(.84+.16*c()),G=.68+.32*c(),W=c()*Math.PI,X=a.length/3;for(let H=0;H<R;H++){let V=H/(R-1)*2.65-1.22;for(let q=0;q<A;q++){let J=W+q*2*Math.PI/A,he=Math.pow(Math.cos(V),.64)*(.74+.26*c()),ce=(.464+.479*Math.sin(V)+.086*h())*F,z=Math.cos(J)*(-.6*d.dx+.8*d.dz)+Math.sin(J)*(.6*d.dz+.8*d.dx),Z=(.31+.69*ce/F)*(.69+.44*c()),K=Math.max(0,z)**4*he;if(u(N+.46*he*Math.cos(J),ce,.49*he*Math.sin(J),[.091+.157*K,.164+.064*K,.074+.013*K],G*Z),H){let de=X+H*A+q,be=X+H*A+(q+1)%A;p(de-A,be-A,be,de)}}}let k=u(N,F,0,[.116,.177,.084],G);for(let H=0;H<A;H++)s.push(k,k-A+H,k-A+(H+1)%A);for(let H=0;H<(i?7:28);H++){let V=h()*Math.PI*2,q=.392*Math.sqrt(h()),J=N+q*Math.cos(V),he=q*Math.sin(V),ce=F*(.97-.28*q/.45+.16*h()),z=[.112,.185,.079],Z=G*(.72+.5*h()),K=u(J-.06,ce-.11,he,z,Z*.72);u(J+.06,ce-.12,he+.06,z,Z*.76),u(J,ce+.066,he-.03,z,Z),s.push(K,K+1,K+2)}}}let b=[[.74,.68,.57],[.12,.18,.26],[.43,.47,.49],[.49,.12,.08],[.12,.12,.14],[.22,.32,.31]];function w(){f(0,0,0,5.32,.023,2.53,[.31,.29,.26]);for(let V of[-1,1])f(2.51*V,.023,0,.074,.006,2.13,[.59,.52,.45]);let S=[.074,.07,.068],A=[.31,.29,.26],R=a.length/3;for(let[V,q]of[[-1,-1],[1,-1],[1,1],[-1,1]])u(V*2.39,.025,q*1.22,A),u(V*1.92,.025,q*.77,S);for(let V=0;V<8;V+=2){let q=R+V,J=R+(V+2)%8;p(q,q+1,J+1,J)}p(R+1,R+3,R+5,R+7);let D=Math.floor(c()*4),B=l[D]??=Io(D,1,!0),{position:N,normal:F,aPart:G}=B.attributes,W=b[Math.floor(c()*b.length)],X=c()<.5?1:-1,k=[W,[.158,.205,.26],[.12,.12,.13],[.067,.063,.06],[.58,.55,.49],[.43,.39,.33],[.38,.046,.023],W],H=a.length/3;for(let V=0;V<N.count;V++){let q=F.getX(V)*X,J=F.getZ(V)*X,he=(d.dx*q-d.dz*J)*Mo[0]+(d.dz*q+d.dx*J)*Mo[2],ce=N.getY(V),z=G.getX(V),Z=.56+.37*Math.max(0,F.getY(V))+.31*Math.max(0,he);u(N.getX(V)*X,ce+.028,N.getZ(V)*X,z===1?[.082+.24*he*he*ce,.115+.13*ce,.16+.12*ce]:k[z],Z*Math.min(1,.48+ce))}for(let V of B.index.array)s.push(H+V)}for(let[S,A]of e.entries())S%450===449&&await r(),d=A,v();let E={car:w,hedge:_,bin:M,bench:y};for(let[S,A]of t.entries())S%6===0&&await r(),d=A,E[A.kind]();let x=new ht;return x.setAttribute("position",new Ne(a,3)),x.setAttribute("aColor",new Os(n,4,!0)),x.setAttribute("aCentre",new Ne(o,2)),x.setIndex(s),x}function Fg(t,e){let i=new ia,r=Do(29),a=[],n=[],o=[],s=e?8:11;for(let h=0;h<s;h++){let d=2.4*h,u=.018+.072*r(),p=.014+.01*r(),f=Math.cos(d),v=Math.sin(d);a.push(u*f-p*v,0,u*v+p*f,u*f+p*v,0,u*v-p*f,.155*f,.23-u,.155*v)}let l=[],c=e?4:5;for(let h=0;h<c;h++){let d=h*2*Math.PI/c,u=(h+1)*2*Math.PI/c;l.push(.154*Math.cos(d),0,.154*Math.sin(d),.154*Math.cos(u),0,.154*Math.sin(u),0,.064,0)}l.push(...a.slice(l.length)),i.setAttribute("aSod",new Ne(l,3));for(let h of t){let d=r()*Math.PI*2;n.push(h.x,h.z,Math.cos(d),Math.sin(d)),o.push(h.scale*(.49+.51*r()),r())}return i.setAttribute("position",new Ne(a,3)),i.setAttribute("aPose",new Hi(new Float32Array(n),4)),i.setAttribute("aSize",new Hi(new Float32Array(o),2)),i.instanceCount=t.length,i}function Zw({siteIndex:t,sitePoints:e,siteMarks:i},r,a,n){let o=new Map;for(let l=0;l<t.length;l+=3)if(i[t[l]*4]===1)for(let c=0;c<3;c++){let h=t[l+c],d=t[l+(c+1)%3],u=Math.min(h,d)*e.length+Math.max(h,d);o.delete(u)||o.set(u,[h,d])}let s=192/n;for(let[l,c]of o.values()){let h=e[2*l]*r,d=e[2*l+1]*r,u=e[2*c]*r,p=e[2*c+1]*r,f=u-h,v=p-d,g=f*f+v*v;if(!g)continue;let m=b=>Math.max(0,Math.floor((b+96-4)/s)),y=b=>Math.min(n,Math.ceil((b+96+4)/s)),M=y(Math.max(h,u)),_=y(Math.max(d,p));for(let b=m(Math.min(d,p));b<_;b++){let w=(b+.5)*s-96-d;for(let E=m(Math.min(h,u));E<M;E++){let x=(E+.5)*s-96-h,S=Math.max(0,Math.min(1,(x*f+w*v)/g)),A=Math.sqrt((x-f*S)**2+(w-v*S)**2),R=2*(b*n+E)+1;a[R]=Math.max(a[R],255*(1-A/4))}}}}function $w({items:t,curbs:e},i,{grid:r,ground:a}){let o=new Uint8Array(524288);Zw(a,r,o,512);function s(c,h,d,u,p,f,v){let g=(p+f)*.5,m=(c+96)*512/192,y=(h+96)*512/192,M=Math.ceil(g*512/192);for(let _=Math.max(0,Math.floor(y)-M);_<=Math.min(511,y+M);_++)for(let b=Math.max(0,Math.floor(m)-M);b<=Math.min(511,m+M);b++){let w=(b+.5-m)*192/512,E=(_+.5-y)*192/512,x=(w*d+E*u)*2/p,S=(E*d-w*u)*2/f,A=Math.max(0,1-x*x-S*S),R=2*(_*512+b);o[R]=Math.max(o[R],v*A*A)}}for(let c of t)s(c.x+.14,c.z-.18,c.dx,c.dz,c.length*1.65,c.width*2.35,190);for(let c of e)s(c.x,c.z,c.dx,c.dz,2,.81,88);for(let c=0;c<i.length;c+=4){let h=i[c]*r,d=i[c+1]*r,u=i[c+2]/10;Math.abs(h)>100||Math.abs(d)>100||!u||(s(h+u*.16,d-u*.22,.6,-.8,u*1.25,u*.83,97),s(h,d,1,0,2.4,2.4,151))}let l=new Kt(o,512,512,Bi);return l.generateMipmaps=!0,l.minFilter=$t,l.magFilter=At,l.needsUpdate=!0,l}function Og(t,e,i){let r=new tt({uniforms:e,side:pt,vertexShader:`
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
        float d=distance(cameraPosition.xz,aCentre);
        float k=uDetail*(1.-smoothstep(64.,87.,d));
        vWorld=position;
        vWorld.xz=mix(aCentre,position.xz,smoothstep(0.,.24,k));
        vWorld.y*=k;
        vHedge=aColor.a;
        vColor=aColor.rgb*vec3(.126,.116,.103);
        `}
        gl_Position=k<=0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vWorld,1.);
      }
    `,fragmentShader:`
      uniform float uHaze;
      varying vec3 vColor,vWorld;
      ${Ut}
      ${i?"":ar+"varying float vHedge;"}
      void main(){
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
    `}),a=new Ze(t,r);return a.frustumCulled=!1,a.renderOrder=15,a}async function Ng(t,e,i,r,a,n,o){let s=performance.now();async function l(){performance.now()-s<4||(await o(),s=performance.now())}let c=await Ig(t,e,i,n,l),h=a.uDetail??{value:0},d={...a,uDetail:h,uShade:{value:$w(c,e.trees,t)}};await o();let u=new Ze(r.geometry,Lo(d,!1,!0));u.renderOrder=r.renderOrder,u.frustumCulled=!1;let p=Og(await Dg(c,n,l),d,!1);await o();let f=Fg(c.grass,n),v=(n?6e4:25e4)*3-p.geometry.index.count;f.instanceCount=Math.min(f.instanceCount,Math.max(0,Math.floor(v/f.attributes.position.count)));let g=Og(f,d,!0),m=[u,p,g],y=wt(15);function M(_,b){let w=_.x*_.x+_.z*_.z,E=b&&_.y<y&&w<1600;r.visible=!E,u.visible=E,p.visible=E&&p.geometry.index.count>0,g.visible=E&&g.geometry.instanceCount>0,h.value=E?Math.min(1,(y-_.y)/10,(40-Math.sqrt(w))/11):0}return{meshes:m,update:M}}function Ug({ground:{waterPoints:t,waterIndex:e},grid:i,waterLevel:r}){let a=new qi,n=new Float64Array(t.length/2),o=new Float64Array(n.length);for(let u=0;u<n.length;u++)n[u]=t[u*2]*i,o[u]=t[u*2+1]*i;let s=new Float64Array(18),l=new Float64Array(18),c=new Uint8Array(n.length),h=.01,d=new Uint8Array(n.length);for(let u of e)d[u]=1;return u=>{let{planes:p}=a.setFromProjectionMatrix(u),f=63;for(let v=0;v<n.length;v++){let g=0;for(let m=0;m<6;m++){let{normal:y,constant:M}=p[m];y.x*n[v]+y.y*r+y.z*o[v]+M<-h&&(g|=1<<m)}if(!g&&d[v])return!0;c[v]=g,f&=g}if(f)return!1;for(let v=0;v<e.length;v+=3){let g=e[v],m=e[v+1],y=e[v+2];if(c[g]&c[m]&c[y])continue;s[0]=n[g],s[1]=o[g],s[2]=n[m],s[3]=o[m],s[4]=n[y],s[5]=o[y];let M=6;for(let{normal:_,constant:b}of p){let w=_.y*r+b+h,E=0,x=s[M-2],S=s[M-1],A=_.x*x+_.z*S+w;for(let D=0;D<M;D+=2){let B=s[D],N=s[D+1],F=_.x*B+_.z*N+w;if(A<0!=F<0){let G=A/(A-F);l[E++]=x+(B-x)*G,l[E++]=S+(N-S)*G}F>=0&&(l[E++]=B,l[E++]=N),x=B,S=N,A=F}if(!E){M=0;break}M=E;let R=s;s=l,l=R}if(M)return!0}return!1}}var Kw=lt?[512,256]:[1024,512];function zg(t,e){let{waterPoints:i,waterIndex:r}=t.ground,a=new ht;a.setAttribute("aPoint",new ft(i,2)),a.setIndex(new ft(r,1));let n=new Ct(...Kw,{samples:4,type:Gt,generateMipmaps:!0,minFilter:$t}),o=new Ke;Object.assign(e,{uMirror:{value:n.texture},uMirrorMatrix:{value:o}});let s=new Ze(a,new tt({uniforms:e,side:pt,depthWrite:!1,vertexShader:`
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
      `}));return s.frustumCulled=!1,s.renderOrder=11,{mesh:s,updateMirror:Jw(t,n,o,e.uPixelSize)}}function Jw(t,e,i,r){let{waterLevel:a}=t,n=Ug(t),o=new ea,s=new Er,l=new Ke,c=new Ke,h=!1,d=0,u=new it;return{add(...p){for(let{geometry:f,material:v}of p){let g=new Ze(f,v);g.frustumCulled=!1,o.add(g)}h=!1},render(p,f){if(f.updateMatrixWorld(),l.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),h&&l.equals(c)&&r.value===d||!n(l))return;let v=r.value;s.aim(f,a,i);let g=p.getRenderTarget(),m=p.getClearAlpha();p.getClearColor(u);let{autoClear:y}=p;h=!1;try{p.setClearColor(0,0),p.setRenderTarget(e),p.autoClear=!0,r.value=2*Math.tan(f.fov*Math.PI/360)/e.height,p.render(o,s.camera),c.copy(l),d=v,h=!0}finally{r.value=v,p.autoClear=y,p.setRenderTarget(g),p.setClearColor(u,m)}}}}function Qw({grid:t},{trees:e},i){let r=[];for(let n=0;n<e.length;n+=4){let[o,s,l,c]=e.subarray(n,n+4),h=l/10,d=Math.abs(o*31+s*17)%97/97;r.push([o*t,-.1,s*t,h*.95,h,c,d,0])}let{mesh:a}=wu(r,i,!0);return a.renderOrder=4,a}function Bg(t,e){Object.assign(e,{uDetail:{value:0},uGrid:{value:t.grid},uHaze:{value:t.haze},uEdge:{value:t.edge},uWaterLevel:{value:t.waterLevel}});let i=new Ht,r=zg(t,e),a,n,o,s,l=Lo(e),c=Rl("site",t.ground,l);return i.add(Rl("ground",t.ground,l),c,r.mesh),{group:i,async createStreets(h,d){let u=await t.readStreets(h);if(!u)return null;await h(),o=u;let p=Tg(u,t.grid,e,d),f=Rl("streets",u,Lo(p.roadUniforms,!0));return f.geometry.setAttribute("aRoute",new ft(p.routes,1)),await h(),{roads:f,cars:p.meshes,startTraffic(v){v?f.onAfterRender=()=>{a=p,f.onAfterRender=()=>{}}:a=p},lamps:wg(u.lamps,e),trees:Qw(t,u,e)}},reflect:(...h)=>r.updateMirror.add(...h),async createBuildings(h){let d=await t.readBuildings(h);return s=d,d&&(t.roofs=Cg(d,t.grid)),d&&Ag(t,d,e,h)},async createCourtyard(h,d){let u=o,p=s;if(o=s=null,!u||!p)return null;let f=await Ng(t,u,p,c,e,d,h);return{meshes:f.meshes,start(v){if(!v)n=f;else{let g=f.meshes[0];g.onAfterRender=()=>{n=f,g.onAfterRender=()=>{}}}}}},beforeDraw(h,d,u){a?.update(d.position,u),n?.update(d.position,u),r.updateMirror.render(h,d)}}}function Hg(t,e,i){let r=new Ct(e,e/2,{...cr(t),generateMipmaps:!0,minFilter:$t,magFilter:At,wrapS:zi,depthBuffer:!1}),a=new Ze(new Yi(2,2),new tt({vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",uniforms:{uPhotoSunset:{value:i&&i[0]},uPhotoEast:{value:i&&i[1]}},fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uPhotoSunset,uPhotoEast;
        ${Tm}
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
      `,depthTest:!1,toneMapped:!1}));a.frustumCulled=!1;let n=new ea;n.add(a);let o=t.getRenderTarget();return t.setRenderTarget(r),t.render(n,new Ta),t.setRenderTarget(o),r.texture.colorSpace=pn,r.texture.mapping=eo,r.texture}function kg(t){let e=new Ze(new Xh(1,48,16,0,2*Math.PI,0,1.63),new tt({uniforms:{uSkyMap:{value:t}},side:Mi,depthWrite:!1,vertexShader:`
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
      `}));return e.frustumCulled=!1,e.renderOrder=10,e}function Gg(t,e,i){let r=i?120:176,a=new Ei(.15,1,.46),n=new fo(a,new tt({uniforms:e,vertexShader:`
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
        `}),r),o=new Di;for(let s=0;s<r;s++){let l=s/r*Qe,[c,h,d,u]=hr(l),p=l/Qe*2*Math.PI,f=6.2+3*Math.sin(2*p+9)+1.1*Math.sin(3*p-4.6),v=Dt(l,37)*.55;o.position.set(c+d*v,rm-.05+f/2,h+u*v),o.rotation.y=Math.atan2(d,u),o.scale.set(1,f,1),o.updateMatrix(),n.setMatrixAt(s,o.matrix)}t.add(n)}function Vg(t,e,i){let r=[],a=[],n=[],o=[],s=[],l=i?72:104;for(let h=1;h<=36;h++){let d=wt(h)-.04,u=h===1?6.3:3.28,p=null,f=[];for(let v=0;v<=l;v++)f.push(v/l*Qe);f.push(20),f.sort((v,g)=>v-g);for(let v of f){let[g,m,y,M]=hr(Math.min(v,Qe-1e-4)),_=r.length/3;r.push(g,d,m,g,d+u,m),a.push(y,0,M,y,0,M),n.push(v,0,v,u),o.push(h,h),p!==null&&s.push(p,_,p+1,_,_+1,p+1),p=_}}let c=oa(r,null,s,{aFloor:[o,1],aGlassCoords:[n,2]});c.setAttribute("normal",new Ne(a,3)),t.add(new Ze(c,new tt({uniforms:e,vertexShader:`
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
          `})))}function Wg(t,e,i){let r=i?120:208,a=[1,.6,.3],n=[],o=[],s=[],l=[],c=(f,v,g,m,y)=>(n.push(f,v,g),o.push(...m),s.push(y),n.length/3-1),h={positions:[],floors:[],indices:[],sides:[]},d={positions:[],floors:[],indices:[],sides:[],stations:[]};for(let f=2;f<=37;f++){let v=wt(f)-.04,g=v-.3,m=f===37,y=null,M=null,_=null;for(let b=0;b<=r;b++){let w=b/r*Qe,[E,x,S,A]=hr(w),R=Dt(w,f)*(m?1.12:1),D=V=>E+S*V,B=V=>x+A*V,N=[.8,.76,.72],F=js(S,0,A).map((V,q)=>V*N[q]),G=V=>a.map(q=>q*.62*Math.exp(-V/2.1)),W=V=>js(0,1,0).map((q,J)=>(q*.8+G(V)[J]*.4)*N[J]*.75),X=V=>js(S*.3,-1,A*.3).map((q,J)=>(q*.3+G(V)[J]*.55)*N[J]),k=[c(D(m?-12:-.4),v,B(m?-12:-.4),W(0),f),c(D(R*.45),v,B(R*.45),W(R*.45),f),c(D(R-.07),v,B(R-.07),W(R),f),c(D(R),v-.07,B(R),F,f),c(D(R),g+.09,B(R),F,f),c(D(R-.1),g,B(R-.1),X(R),f),c(D(R*.5),g,B(R*.5),X(R*.5),f),c(D(-.4),g,B(-.4),X(0),f)];if(y)for(let V=0;V<7;V++)l.push(y[V],y[V+1],k[V],k[V],y[V+1],k[V+1]);y=k;let H=h.positions.length/3;if(h.positions.push(D(R+.012),g+.08,B(R+.012),D(R+.012),g+.08,B(R+.012)),h.floors.push(f,f),h.sides.push(1,-1),M!==null&&h.indices.push(M,M+1,H,H,M+1,H+1),M=H,!m){let V=d.positions.length/3;d.positions.push(D(R-.12),v,B(R-.12),D(R-.12),v+1.05,B(R-.12)),d.floors.push(f,f),d.sides.push(0,1),d.stations.push(w,w),_!==null&&d.indices.push(_,V,_+1,V,V+1,_+1),_=V}}}let u=`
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
    `;t.add(new Ze(oa(n,o,l,{aFloor:[s,1]}),new tt({uniforms:e,vertexColors:!0,vertexShader:p,fragmentShader:u,side:pt}))),t.add(new Ze(oa(h.positions,null,h.indices,{aFloor:[h.floors,1],aSide:[h.sides,1]}),new tt({uniforms:e,side:pt,transparent:!0,depthWrite:!1,vertexShader:`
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
          `}))),t.add(new Ze(oa(d.positions,null,d.indices,{aFloor:[d.floors,1],aSide:[d.sides,1],aStation:[d.stations,1]}),new tt({uniforms:e,side:pt,transparent:!0,depthWrite:!1,vertexShader:`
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
          `})))}var qt=t=>Number(t).toFixed(4);function Xg(t,e){let i=rr.floor,[r,a,n]=rr.cutout,[o,s]=rr.doubleHeight,l=1.5*Math.PI,c=wt(i+1),h=rr.openDepths.map(k=>l+k-3);e.uPenthouseFloor={value:i},e.uUpperOpen={value:0};let d=`uniform float uPenthouseFloor,uUpperOpen;float ownFloor(float f,float u){return max(1.-step(.5,abs(f-u)),(1.-step(.5,abs(u-uPenthouseFloor)))*(1.-step(.5,abs(f-u-1.))));}
`;e.uOpenSpan={value:new Ee},e.uChosenSpan={value:new Ee(0,Qe)};let u=`uniform vec2 uChosenSpan;
    float selected(float s){
      if(s>uChosenSpan.y&&uChosenSpan.x<0.)s-=${qt(Qe)};
      return step(uChosenSpan.x,s)*step(s,uChosenSpan.y);
    }
`,p=[],f=(k,H,V,q)=>{if(!k[H].includes(V)){p.push(V.slice(0,60));return}k[H]=k[H].split(V).join(q)},v=(k,H)=>{k[H]=d+k[H]},g=null,m=null,y={};t.traverse(k=>{let H=k.material;if(!H||!H.isShaderMaterial)return;let V=k.geometry.attributes;if(V.aFloor&&V.color&&!k.isInstancedMesh)g=H,y.slabs=1,v(H,"fragmentShader"),f(H,"fragmentShader","max(1.-step(.5,abs(vFloor-uHotFloor)),1.-step(.5,abs(vFloor-uHotFloor-1.)))","max(ownFloor(vFloor,uHotFloor),ownFloor(vFloor-1.,uHotFloor))"),f(H,"fragmentShader","void main(){",`
          void main(){
            if(abs(vFloor-uPenthouseFloor-1.)<.5&&vWorldPosition.x>${qt(r-10)}&&vWorldPosition.x<${qt(a-10)}&&vWorldPosition.z>${qt(11-.5)}){
              float t=(vWorldPosition.x+10.)/${qt(Qe)}*6.2831853,wd=2.5+2.9*pow(.5+.5*sin(2.*t+${qt(i+1)}*.235+.4),1.25)+1.1*(.5+.5*sin(3.*t-${qt(i+1)}*.16+1.2));
              if(vWorldPosition.z<${qt(11-n)}+wd)discard;
            }
        `);else if(V.aSide&&V.aStation)m=H,y.railing=1,f(H,"fragmentShader","void main(){",`
          void main(){
            if(vWorldPosition.y>${qt(c-.2)}&&vWorldPosition.y<${qt(c+1.2)}&&vStation>${qt(r)}&&vStation<${qt(a)})discard;
        `);else if(V.aSide&&V.aFloor)y.lightLine=1,v(H,"fragmentShader"),f(H,"fragmentShader","max(1.-step(.5,abs(vFloor-uHotFloor)),1.-step(.5,abs(vFloor-uHotFloor-1.)))","max(ownFloor(vFloor,uHotFloor),ownFloor(vFloor-1.,uHotFloor))");else if(V.aGlassCoords){y.glass=1,v(H,"fragmentShader"),f(H,"fragmentShader","if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;",`if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;if(abs(uOpenFloor-uPenthouseFloor)<.5){float sv=vUv.x>${qt(Qe/2)}?vUv.x-${qt(Qe)}:vUv.x;if(abs(fl-uPenthouseFloor)<.5&&sv>${qt(-h[0])}&&sv<${qt(20+h[0])})discard;if(abs(fl-uPenthouseFloor-1.)<.5&&(sv>${qt(o)}&&sv<${qt(s)}||uUpperOpen>.5&&sv>${qt(-h[1])}&&sv<${qt(20+h[1])}))discard;}`),H.fragmentShader=`uniform vec2 uOpenSpan;
`+H.fragmentShader;let q="if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;",J=`if(abs(fl-uOpenFloor)<.5){
        float s=uOpenSpan.x<0.&&vUv.x>${qt(Qe/2)}?vUv.x-${qt(Qe)}:vUv.x;
        if(abs(uOpenFloor-uPenthouseFloor)<.5){if(vUv.x>.0&&vUv.x<20.)discard;}
        else if(s>uOpenSpan.x&&s<uOpenSpan.y)discard;
      }`;f(H,"fragmentShader",q,J),f(H,"fragmentShader","float hot=1.-step(.5,abs(fl-uHotFloor));","float hot=ownFloor(fl,uHotFloor)*selected(vUv.x);")}else V.aTree?(y.shrubs=1,v(H,"vertexShader"),f(H,"vertexShader","abs(aTree.z-uOpenFloor)<.5","ownFloor(aTree.z,uOpenFloor)>.5&&abs(uOpenFloor-uPenthouseFloor)<.5")):V.aFloor&&k.isInstancedMesh&&(y.planters=1,v(H,"vertexShader"),f(H,"vertexShader","abs(aFloor-uOpenFloor)<.5?0.:1.","ownFloor(aFloor,uOpenFloor)>.5&&abs(uOpenFloor-uPenthouseFloor)<.5?0.:1."))}),t.traverse(k=>{let H=k.material;if(!H?.isShaderMaterial)return;let V=k.geometry.attributes;if(V.aGlassCoords&&(H.fragmentShader=u+H.fragmentShader),H!==g&&(!V.aSide||!V.aFloor||V.aStation))return;let q=V.position.count,J=H===g?8:2,he=q/(J*36),ce=Float32Array.from({length:q},(Z,K)=>Math.floor(K/J)%he*Qe/(he-1));k.geometry.setAttribute("station",new ft(ce,1)),H.vertexShader=`attribute float station;varying float vStation;
`+H.vertexShader,f(H,"vertexShader","void main(){","void main(){vStation=station;"),H.fragmentShader=u+`varying float vStation;
`+H.fragmentShader;let z="max(ownFloor(vFloor,uHotFloor),ownFloor(vFloor-1.,uHotFloor))";f(H,"fragmentShader",z,z+"*selected(vStation)")});for(let k of["slabs","railing","lightLine","glass","shrubs","planters"])y[k]||p.push("нет слоя "+k);p.length;let M=[],_=[],b=[],w=[],E=c-.34,x=c-.04,S=[.3,.215,.165],A=[.36,.27,.215],R=(k,H)=>{k.forEach(([V,q],J)=>{let he=M.length/3;M.push(V,E,q,V,x,q),_.push(...H.map(ce=>ce*.8),...H),b.push(i+1,i+1),J&&w.push(he-2,he,he-1,he,he+1,he-1)})},D=k=>Dt(k,i+1),B=r-10,N=a-10,F=[];for(let k=0;k<=48;k++){let H=r+(a-r)*k/48;F.push([H-10,11+D(H)-n])}R([[B,11-.4],[B,11+D(r)-n]],S),R(F,A),R([[N,11+D(a)-n],[N,11-.4]],S);let G=(k,H,V)=>{let q=new ht;q.setAttribute("position",new Ne(k,3));for(let J in H)q.setAttribute(J,new Ne(H[J][0],H[J][1]));return q.setIndex(V),q},W=k=>{let H=Object.create(k);H.uniforms={};let V=new tt().copy(H);return V.uniforms=e,V};if(g&&t.add(new Ze(G(M,{color:[_,3],aFloor:[b.map(()=>-9),1]},w),W(g))),m){let k=[],H=[],V=[],q=[],J=[];for(let[he,ce]of[[B,r],[N,a]]){let z=D(ce)-.12,Z=k.length/3;for(let[K,de]of[[11,0],[11+z,z]])k.push(he,x,K,he,x+1.05,K),H.push(i+1,i+1),V.push(0,1),q.push(200+de,200+de);J.push(Z,Z+2,Z+1,Z+2,Z+3,Z+1)}t.add(new Ze(G(k,{aFloor:[H,1],aSide:[V,1],aStation:[q,1]},J),W(m)))}let X=new Ze(new Yi(N-B,.4),new tt({uniforms:e,vertexShader:"uniform float uOpenFloor,uPenthouseFloor;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position*(abs(uOpenFloor-uPenthouseFloor)<.5?0.:1.),1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.030,.027,.030,1.);}"}));X.position.set((B+N)/2,c-.19,11+.012),t.add(X)}var Fo=56;function eE(){let t=[],e=[];for(let i=2;i<=36;i++){let r=wt(i)-.34,a=t.length/3;for(let n=0;n<=Fo;n++){let[o,s,l,c]=hr(n/Fo*Qe-1e-4*(n===Fo)),h=Dt(n/Fo*Qe,i);if(t.push(o,r,s,o+l*h,r,s+c*h,o+l*h,r+1.45,s+c*h,o,r+1.45,s,o,r+3.6,s),n)for(let d=0;d<4;d++){let u=a+(n-1)*5+d,p=u+5;e.push(u,p,u+1,p,p+1,u+1)}}}return new Ze(oa(t,null,e,{}),new wi({side:pt}))}function jg(t,e){let i=new Ht,r={uSkyMap:{value:t},uOpenFloor:{value:-1},uHotFloor:{value:-1},uSelected:{value:-1},uTime:{value:0},uGlowPower:{value:1},uPixelSize:{value:.001},uPlantAtlas:{value:null}};return Wg(i,r,e),Vg(i,r,e),Gg(i,r,e),gg(i,r,e),i.children.forEach(a=>{!a.renderOrder&&!a.material.transparent&&(a.renderOrder=a===i.userData.plants?2:1)}),Xg(i,r),{root:i,uniforms:r,pickMesh:eE(),floorOfFace:a=>2+Math.floor(a/(Fo*8))}}var qg=7e3,Fu=t=>En(`assets/42127434de/environment/${t}.webp`).then(e=>(e.colorSpace=ci,e.anisotropy=8,e),()=>null);function Il(...t){let e=new Set;for(let i of t)i.traverse(({material:r})=>r?.isShaderMaterial&&e.add(r));for(let i of e){i.uniforms.uCompress=pi;let r=i.fragmentShader.replace(/\}\s*$/,"");i.fragmentShader=`uniform float uCompress;
${r}
if(any(isnan(gl_FragColor))||any(isinf(gl_FragColor)))gl_FragColor=vec4(0.,0.,0.,1.);
gl_FragColor.rgb=clamp(gl_FragColor.rgb,0.,40.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}}function tE(t){t.frustumCulled&&(t.frustumCulled=!1,t.onAfterRender=()=>{t.frustumCulled=!0,t.onAfterRender=()=>{}})}async function Yg(t,e,i,r){let{renderer:a,scene:n}=t,[o,s,l]=await Promise.all([r.track("sunset",bn(Fu("sky-sunset"),qg)),r.track("east",bn(Fu("sky-east"),qg)),r.track("sections",mg(ug,r))]),c=Hg(a,lt?2048:4096,o&&s&&[o,s]);r.done("sky"),await t.nextStep();let h=jg(c,lt);r.done("tower"),await t.nextStep();let d=pg(h.uniforms,i,Et),u=Bg(l,h.uniforms);h.root.add(u.group),r.done("surroundings"),h.place=l,h.metersAboveWater=E=>Math.max(0,Math.round(E-l.waterLevel)),h.beforeDraw=E=>{d.beforeDraw(),h.root.userData.sortPlants(E.position);let x=t.app.mode;u.beforeDraw(a,E,x==="apartment"||x==="flight")},o?.dispose(),s?.dispose();let p=async(E,x)=>{e()?await t.drawBeforeShow(E):E.forEach(tE);for(let S of E)S.visible=!0;x?d.show(x):i()},f=()=>e()?t.nextStep():Aa(0),v=async(E,x)=>{for(let S of E)S.visible=!1;u.group.add(...E),await p(E,x)},g=async()=>{let E=await u.createStreets(f,lt);if(!E)return null;let{roads:x,lamps:S,trees:A,cars:R}=E;Il(x,S,A,...R);let D=!e();return await v([x,S,...R],"streets"),E.startTraffic(D),u.reflect(S),r.done("streets"),A},m=async E=>{await l.cityFiles;let x=await Fu("plants");if(!x)return;e()&&(await t.nextStep(),await Pn(a,lt).upload(x,t.nextStep)),h.uniforms.uPlantAtlas.value=x,await p([h.root.userData.plants],"plants");let S=await E;S&&(await v([S],"trees"),r.done("trees"))},y=async()=>{let E=await u.createBuildings(f);E&&(Il(...E.meshes),await v(E.meshes,"buildings"),u.reflect(...E.reflected),r.done("buildings"))};n.add(kg(c),h.root),n.environment=null,Il(n),r.done("scene");let M=g(),_=async()=>{let E=await u.createCourtyard(f,lt);if(E){Il(...E.meshes);let x=!e();await v(E.meshes),E.start(x)}},b=dg(y(),M).then(async E=>{if(E.every(x=>x.status==="fulfilled"))try{await _()}catch{}return E}),w=Promise.allSettled([b,m(M)]);return{building:h,lateImages:w,nearCity:b,city:d}}var ot=(t,e,i)=>Math.min(i,Math.max(e,t)),bt=(t,e,i)=>t+(e-t)*i,Cr=t=>t*t*t*(t*(t*6-15)+10),Dl=(t,e)=>(t<e?t*t/(2*e):t-e/2)/(1-e/2),$i=t=>(t=ot(t,0,1),t*t*t*t*(35+t*(-84+t*(70-20*t)))),vi=(t,e)=>{let i=(e-t)%(2*Math.PI);return i>Math.PI&&(i-=2*Math.PI),i<-Math.PI&&(i+=2*Math.PI),i},Fi=(t,e,i,r,a,n,o)=>{let s=2/a,l=Math.exp(-s*o),c=ot(t[e]-r,-n*a,n*a),h=t[e]-c,d=(t[i]+s*c)*o;t[i]=(t[i]-s*d)*l,t[e]=h+(c+d)*l},Ou=(t,e,i,r)=>{let a=ot(r/i,0,1);return t*Cr(a)+e*i*a*(1-a*a*(6-a*(8-3*a)))};var Zg,Ki=(t,e=5200)=>{let i=Me("#hint");i.textContent=t,i.classList.add("active"),clearTimeout(Zg),Zg=setTimeout(Ji,e)},Ji=()=>Me("#hint").classList.remove("active");function $g(t,e,i,r,a=!1){let o=[oi(0,0,0)],s=Math.acos(ot(e.dot(i),-1,1)),l=e.clone().cross(i).normalize(),c=u=>u<.06?u*u/.12:u-.03;for(let u=0;u<96;u++){let p=u/95,f=a?p<.5?c(p)/.94:1-c(1-p)/.94:p*p*(3-2*p);o.push(o[u].clone().add(e.clone().applyAxisAngle(l,s*f)))}let h=e.clone().add(i).length()*r/o[96].length(),d=t.clone().addScaledVector(e,-r);for(let u of o)u.multiplyScalar(h).add(d);return o.unshift(d.clone().addScaledVector(e,-h)),o.push(o[97].clone().addScaledVector(i,h)),{len:96*h,at:u=>{let p=ot(u/h,0,96),f=Math.min(95,Math.floor(p)),v=p-f,g=1-v;return o[f].clone().multiplyScalar(g*g*g/6).addScaledVector(o[f+1],(4-6*v*v+3*v*v*v)/6).addScaledVector(o[f+2],(4-6*g*g+3*g*g*g)/6).addScaledVector(o[f+3],v*v*v/6)}}}function Fl(t,e){let i=t.viewpoints.currentEntrance(),r=i.facing,a=r<0?Math.PI:0,n=xe=>oi(r*xe.x,xe.y,r*xe.z),o=xe=>{let ye=t.orbit.getView({...xe,azimuth:xe.azimuth+a});return{...ye,position:n(ye.position),target:n(ye.target)}},s=e?Math.abs(t.orbit.azimuthSpeed):0,l=vi(a,t.orbit.azimuth),c=e&&(s||t.orbit.elevationSpeed||t.orbit.zoomSpeed)?Math.min(.45,1.15/s):0,h=Math.min(c,.01/Math.abs(t.orbit.zoomSpeed)),d=vi(0,l+c*t.orbit.azimuthSpeed),u=ot(t.orbit.elevation+h*t.orbit.elevationSpeed,t.orbit.lowestElevation,.34),p=ot(t.orbit.zoom+h*t.orbit.zoomSpeed,.42,1),f=o({...t.orbit,azimuth:l}),v=c?o({...t.orbit,azimuth:d,elevation:u,zoom:p}):f,g=t.viewpoints.landingView(),m=n(t.viewpoints.toWorld(...g.position,g.eyeHeight??1.55)),y=Co(m,n(t.viewpoints.toWorld(...g.lookAt))),M=oi(m.x,m.y,11+Dt(i.station,t.selectedFloor)-.12),_=v.position.clone().sub(M),b=_.y;_.y=0;let w=Math.atan2(_.x,_.z),E=Cr(ot((Math.abs(d)-.9)/.67,0,1)),x=Cr(ot((Math.abs(d)-1.57)/1.57,0,1)),S=Math.sign(w),A=Cr(ot((1-p)/.55,0,1)),R=1.35*x*A;M.z+=R,_.z-=R;let D=Math.min(Math.abs(w),.94);for(let xe of sa(t.selectedFloor)){let ye=xe-(r<0?Qe/2:0);if(ye<0||ye>20)continue;let[je,ke,gt]=Tr(xe,t.selectedFloor,.36),ut=je*r,Bt=ke*r,si=S*(ut-M.x),Ai=Bt-M.z;if(!(si<0))for(;D>0&&si*Math.cos(D)-Ai*Math.sin(D)-1.1*Math.abs(Math.cos(gt-S*D))-.6*Math.abs(Math.sin(gt-S*D))<1.34;)D-=.01}let B=S*Math.max(D,.7*x),N=oi(Math.sin(B),0,Math.cos(B)),F=43-21*x,G=_.clone().addScaledVector(N,-F),W=oi(0,0,0),X=Math.min(40,G.length()*.45),k=Math.max(x,E*A),H=X;if(k)for(let xe=0;xe<12;xe++){W.copy(G).addScaledVector(N,-H).normalize();let ye=Math.acos(ot(N.dot(W),-1,1));H=bt(X,25*(Math.tan(ye/2)+ye*.038),k)}let V=F+H,q=M.clone().addScaledVector(N,V);G.addScaledVector(N,-H),W.copy(G).normalize();let J=$g(q,N,W,H,!0),he=F+J.len+G.length()-H,ce=b/he,z=Math.hypot(1,ce),Z=N.clone().setY(ce).normalize(),K=oi(0,0,1),de=2.25,be=$g(M,K,Z,de),le=M.z-m.z-de,Ae=le+be.len+he*z-de,oe=7+E*9,ae=Math.log1p(Ae/oe),me=e?3:(e?3.1:2.7)+E*(e?.8:.65)+x*(e?.9:.8),Ce=xe=>{if(xe<le)return m.clone().addScaledVector(K,xe);if(xe-=le,xe<be.len)return be.at(xe);let ye=(xe-be.len+de)/z,je=ye-V+H;return(je<0?M.clone().addScaledVector(N,ye):je<J.len?J.at(je):q.clone().addScaledVector(W,H+je-J.len)).setY(M.y+ce*ye)},Le=(xe,ye)=>xe<=0?0:xe>=ye?xe-ye/2:ye*(xe/ye)**3*(1-xe/ye/2),De=(xe,ye)=>(Le(xe,ye)-Le(xe-1+ye,ye))/(1-ye),Ue=new Ii().setFromQuaternion(Co(f.position,f.target),"YXZ"),L=new Ii().setFromQuaternion(y,"YXZ"),U=bt(B,S*.94,x),P=d+vi(d,U),Q=vi(d,Ue.y),ue=1e-6,_e=c?o({...t.orbit,azimuth:d,elevation:t.orbit.elevation+ue*t.orbit.elevationSpeed,zoom:t.orbit.zoom+ue*t.orbit.zoomSpeed}):f,C=f.position.clone().applyAxisAngle(Ao,-Q).sub(v.position),T=_e.position.clone().sub(v.position).sub(C).multiplyScalar(h/ue).add(C),j=c?(new Ii().setFromQuaternion(Co(_e.position,_e.target),"YXZ").x-Ue.x)/ue:0,ie=.36+.07*Math.log(_.length()/280),se=oi(m.x,m.y,6),fe=n(t.viewpoints.windowPoint()),Se=oi(0,0,0),Y=new ei,we=g.lens?t.viewpoints.lensToFov(g.lens):t.walker.interiorFov(),Pe=(xe,ye,je)=>(Se.subVectors(fe,xe).applyQuaternion(Y.copy(ye).invert()),Se.multiplyScalar(-t.stage.height/(2*Se.z*Math.tan(je*Math.PI/360)))),He=Pe(f.position,Co(f.position,f.target),f.fov).y+f.offsetY,ge=-Math.atan(ce),Ie=new Ii(0,0,0,"YXZ"),We=.58-.12*E-.03*x+.025*(1-E)*Cr(ot((Math.abs(B)-.55)/.3,0,1)),et=ot(1.5-s,0,1),dt=2+Cr(ot((s-1.5)/1.8,0,1)),$=dt*c,ve=xe=>xe>=1?0:(1-xe)**3*(1+(3-dt)*xe+2*xe*xe*et),Te=.32-.08*E,Ve=.52+(.06+.06*(1-p))*x,Xe=xe=>{let ye=xe*me,je=De(xe,Te),ke=oe*Math.expm1(ae*(1-je)),gt=Ce(ke),ut=ye<$?ve(ye/$):0,Bt=Q*ut;if(ut){let Xr=h===c?ut:ve(ye/(dt*h));gt.addScaledVector(C,Xr).addScaledVector(T,Xr*(1-Xr)).applyAxisAngle(Ao,Bt)}if(s&&ye<.9){let Xr=1-.02*(Q*(1-ut))**2*(1-Cr(ye/.9));gt.x*=Xr,gt.z*=Xr}let si=De(ot(xe/.4,0,1),.38),Ai=De(ot((xe-ie)/Ve+.5,0,1),.29-.025*x),yi=De(ot(1-(1-xe)/We,0,1),.35-.04*x),Ci=Math.atan2(se.y-gt.y,Math.hypot(se.x-gt.x,se.z-gt.z)),ui=bt(d,P,bt(si,Ai,E))+(L.y-U)*yi+Bt,fr=j?Ue.x+j*(xe*me-Le(xe*me,.32)):Ue.x,Wr=bt(bt(fr,bt(Ci,ge,.33*x),si),L.x,yi),Oi=new ei().setFromEuler(Ie.set(Wr,ui,0)),zn=$i((je-.12*(1-x))/(.8-.33*x)),fa=bt(f.fov,we,zn),Ha=$i((ke-4)/11),Bn=Ha?Pe(gt,Oi,fa):Se.set(0,0,0),Jl=f.offsetX*(1-si)+(.25+.36*x)*E*si*Ha*Bn.x,Ql=(He*(1-si)-Bn.y)*Ha;return r<0&&(gt.x=-gt.x,gt.z=-gt.z,Oi.premultiply(new ei().setFromAxisAngle(Ao,a))),{position:gt,rotation:Oi,interiorWeight:zn,view:{fov:fa,offsetX:Jl,offsetY:Ql}}},Re=t.stage.camera.position.clone(),Be=t.stage.camera.quaternion.clone(),te=Xe(e?0:1);return{release:$,pose:Xe,finalAzimuth:d+a,finalElevation:u,finalZoom:p,progress:0,duration:Et?.01:me,isInward:e,positionOffset:Re.sub(te.position),rotationOffset:Be.multiply(te.rotation.clone().invert()),startAzimuth:t.orbit.azimuth}}var iE=.7,Kg=1.2,Ol=class{constructor(e){this.stage=e,this.picture=document.createElement("canvas"),this.picture.id="last-frame"}capture(){let{picture:e,stage:i}=this,{camera:r,canvas:a}=i;if(this.fading?.cancel(),e.width=a.width,e.height=a.height,!Et){let{elements:n}=r.projectionMatrix;for(let o of[0,1,4,5,8,9,12,13])n[o]/=Kg;r.projectionMatrixInverse.copy(r.projectionMatrix).invert()}i.drawFrame(),e.getContext("2d",{alpha:!1}).drawImage(a,0,0),r.updateProjectionMatrix(),this.show(0),document.body.append(e),Et&&(this.fading=e.animate([{opacity:1},{opacity:0}],{duration:500,fill:"both"}),this.fading.onfinish=()=>this.remove())}show(e){if(!this.picture.width)return;let i=e/iE;if(i>=1){this.remove();return}let r=i*i*(3-2*i);this.picture.style.opacity=1-(i+r)/2,Et||(this.picture.style.transform=`scale(${Kg**(1-Dl(i,.4))})`)}remove(){this.picture.remove(),this.picture.width=this.picture.height=0}};function Jg(t){let e=null,i=new ei,r=new ei,a=()=>{let n=t.view;return n&&n.enabled?[n.offsetX/n.fullWidth,n.offsetY/n.fullHeight]:[0,0]};return{reset(){e=null},keep(){let[n,o]=a();e={position:t.position.clone(),rotation:t.quaternion.clone(),fov:t.fov,x:n,y:o,elapsed:0,duration:0}},apply(n,o,s,l){if(!e)return;let[c,h]=a();e.duration||(e.position.sub(t.position),e.rotation.multiply(t.quaternion.clone().invert()),e.fov-=t.fov,e.x-=c,e.y-=h,e.duration=Math.max(.05,Math.min(.7,o))),e.elapsed+=n;let d=1-Cr(Math.min(1,e.elapsed/e.duration));if(d<=0){e=null;return}t.position.addScaledVector(e.position,d),t.quaternion.premultiply(r.copy(i).slerp(e.rotation,d)),t.fov+=e.fov*d,t.setViewOffset(s,l,(c+e.x*d)*s,(h+e.y*d)*l,s,l)}}}var rE=6,aE=2.8,nE=.3,Nl=class{constructor(e){this.app=e,this.waiting=null,this.lastFrame=new Ol(e.stage),this.veil=new Ze(new Yi(20,3.24),new tt({uniforms:{uCompress:pi,uOpacity:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=vec2(uv.x*20.,uv.y*3.24);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
    `})),this.veil.renderOrder=6,this.veil.visible=!1,e.stage.scene.add(this.veil),this.scratchRotation=new ei,this.facing=new Ke,this.levelAngles=new Ii(0,0,0,"YXZ"),this.rotationSmoother=Jg(e.stage.camera),addEventListener("resize",()=>{if(e.mode!=="flight"||!e.flight)return;e.orbit.measureLayout(),e.viewpoints.updateRoomViews(),this.rotationSmoother.keep();let{pose:i,release:r,finalAzimuth:a,finalElevation:n,finalZoom:o}=Fl(e,e.flight.isInward);Object.assign(e.flight,{pose:i,release:r,finalAzimuth:a,finalElevation:n,finalZoom:o})})}get isHolding(){return this.isWaiting&&Math.abs(this.app.orbit.azimuthSpeed)<.004}async enter(){let{app:e}=this,{loader:i,card:r}=e;if(e.mode!=="tower"||this.isWaiting||r.shownFloor!==e.selectedFloor)return;let{visit:a}=e.selection;if(clearTimeout(i.preloadTimer),!i.isReady(a)){let n=this.waiting={elapsed:0};e.orbit.isTurning=!1,i.state={...a,hasFailed:!1},r.updateEnterButton(),e.pageControls.syncHistory();let o=await i.request(a);if(this.waiting!==n)return;if(!o||e.mode!=="tower"||!i.isReady(a)){this.cancelWaiting();return}this.waiting=null}this.takeOff()}get isWaiting(){return!!this.waiting}cancelWaiting(){this.waiting&&(this.waiting=null,this.app.card.updateEnterButton(),this.app.pageControls.syncHistory())}stepWaiting(e){let{loader:i,selection:r,card:a}=this.app,{visit:n}=r;!this.waiting||i.cache.get(n.layoutId)?.isDownloading||(this.waiting.elapsed+=e,!(this.waiting.elapsed<15)&&(i.giveUp(n),this.cancelWaiting(),a.updateEnterButton()))}takeOff(){let{app:e}=this;e.floors.hover(-1),e.building.uniforms.uHotFloor.value=-1,e.viewpoints.updateRoomViews(),e.walker.path=null,e.walker.isSettling=!1,e.walker.onArrival=null,e.isLeaving=!1,e.orbit.apply(),e.orbit.isTurning=!1,e.flight=Fl(e,!0),Object.assign(e.flight,{elapsed:0,glow:0,pace:1}),e.setMode("flight"),Me("#apartment-card").classList.remove("active")}setVeilGlow(e){let{app:i}=this,r=i.viewpoints.currentEntrance(),[a,n]=r.span,o=Math.max(0,a-(r.facing<0?Qe/2:0)),s=Math.min(20,n-(r.facing<0?Qe/2:0));this.veil.scale.x=(s-o)/20,this.veil.rotation.y=r.facing<0?Math.PI:0,this.veil.visible=e>.003,this.veil.material.uniforms.uOpacity.value=e,this.veil.position.copy(i.viewpoints.toWorld(r.facing*((o+s)/2-10),r.y-.28*r.facing,1.6))}reveal(){let{app:e}=this;e.building.uniforms.uOpenSpan.value.set(...e.viewpoints.currentEntrance().span),e.building.uniforms.uOpenFloor.value=e.selectedFloor,e.apartment.root.visible=!0}turnBack(){if(this.isWaiting)return this.cancelWaiting(),!0;let{flight:e}=this.app;return e?.isInward?(e.isReturning=!0,e.pace=Math.min(0,e.pace),!0):!1}advanceEntry(e,i){if(e.elapsed+=i,e.isReturning){let r=-Math.min(1,(e.progress+.004)/.09),a=e.progress<.12?.12:.45;e.pace+=(r-e.pace)*(1-Math.exp(-i/a))}return this.advanceVeil(e,i),i/e.duration*e.pace}advanceVeil(e,i){e.isReturning?e.glow*=Math.exp(-i/.25):e.isRevealed?e.glow=Math.max(0,e.glow-i/.8):(e.glow=Et?0:Math.min(1,e.glow+i/.32),(Et||e.glow===1)&&(e.isRevealed=!0,this.reveal())),this.setVeilGlow(e.isRevealed?e.glow*e.glow*(3-2*e.glow):e.glow)}leave(e){let{app:i}=this,{walker:r,navigation:a,orbit:n}=i;if(i.mode!=="apartment"||i.isLeaving)return;r.stopWalk(),i.input.pressedKeys.clear(),i.input.cancelGesture(),Ji(),r.apply(),this.lastFrame.capture(),a.isTwoLevel&&(a.currentZone=0),r.land(i.viewpoints.landingView()),r.cancelWelcome(),r.apply(),n.targetZoom=n.zoom,n.targetAzimuth=n.azimuth,n.targetElevation=n.elevation,n.azimuthSpeed=n.elevationSpeed=n.zoomSpeed=0;let o=i.flight=Fl(i,!1),s=i.viewpoints.windowPoint();for(;o.progress<.6&&o.pose(1-o.progress).position.distanceTo(s)<rE;)o.progress+=.005;o.positionOffset.set(0,0,0),Object.assign(o,{start:o.progress,elapsed:0,onFinish:typeof e=="function"?e:null}),i.setMode("flight")}departure(e,i){if(Et)return 1;e.elapsed+=i,this.lastFrame.show(e.elapsed);let r=Math.min(1,e.elapsed/aE);return bt(e.start,1,Dl(r,nE))}step(e){let{app:i}=this,r=i.flight;r.progress=r.isInward?ot(r.progress+this.advanceEntry(r,e),0,1):this.departure(r,e);let a=r.pose(r.isInward?r.progress:1-r.progress),n=r.isInward?1-$i(r.progress/.4):1-$i((r.progress-r.start)/.2);if(i.stage.camera.position.copy(a.position).addScaledVector(r.positionOffset,n),i.stage.camera.quaternion.copy(a.rotation),r.isInward)n&&Math.abs(r.rotationOffset.w)<1-1e-12&&(this.levelAngles.setFromQuaternion(i.stage.camera.quaternion.premultiply(this.scratchRotation.identity().slerp(r.rotationOffset,n))),this.levelAngles.z=0,i.stage.camera.quaternion.setFromEuler(this.levelAngles));else{let{position:l,up:c,quaternion:h}=i.stage.camera;this.facing.lookAt(l,i.viewpoints.windowPoint(),c),h.slerp(this.scratchRotation.setFromRotationMatrix(this.facing),n)}let o=i.stage.camera.position.distanceTo(i.viewpoints.windowPoint(1.5));i.stage.camera.near=ot(o*.06,.06,4);let s=a.interiorWeight;if(i.stage.camera.fov=a.view.fov,i.stage.camera.setViewOffset(i.stage.width,i.stage.height,a.view.offsetX,a.view.offsetY,i.stage.width,i.stage.height),i.stage.setInteriorExposure(s),r.isNearWindow=o<34,Me("#altitude b").textContent=i.building.metersAboveWater(i.stage.camera.position.y-1.55*s),i.framesToDraw=2,r.isReturning&&r.progress<.0025){i.flight=null,this.setVeilGlow(0),i.orbit.azimuthSpeed=i.orbit.elevationSpeed=i.orbit.zoomSpeed=0,i.orbit.targetAzimuth=i.orbit.azimuth,i.orbit.targetElevation=i.orbit.elevation,i.orbit.targetZoom=i.orbit.zoom,i.orbit.idleTime=0,i.stage.setInteriorExposure(0),i.setMode("tower"),i.building.uniforms.uHotFloor.value=i.selectedFloor,i.card.show(i.selectedFloor);return}if(r.progress>=1)if(i.flight=null,this.setVeilGlow(0),r.isInward){i.orbit.azimuth=i.orbit.targetAzimuth=r.finalAzimuth,i.orbit.elevation=r.finalElevation,i.orbit.zoom=r.finalZoom,i.orbit.azimuthSpeed=i.orbit.elevationSpeed=i.orbit.zoomSpeed=0,i.orbit.targetElevation=i.orbit.elevation,i.orbit.targetZoom=i.orbit.zoom,i.stage.camera.clearViewOffset();let l=i.viewpoints.landingView();if(i.walker.land(l),i.setMode("apartment"),i.panel.showRoom(i.viewpoints.currentEntrance().room??i.navigation.roomAt(i.walker.x,i.walker.y)),!Hr&&!Mn()){let c=i.apartment,h=i.navigation.roomAt?.(...i.viewpoints.welcomeView().position);setTimeout(()=>c.sharpen(i.stage.nextStep,()=>i.apartment===c&&i.mode==="apartment",h),700)}this.isWalkExplained||Ki(Sn?"Ведите пальцем, чтобы осмотреться. Нажмите на пол, чтобы подойти":"Тяните мышью, чтобы осмотреться. Нажмите на пол, чтобы подойти"),this.isWalkExplained=!0}else i.building.uniforms.uOpenFloor.value=-1,i.apartment.root.visible=!1,i.orbit.azimuth=i.orbit.targetAzimuth,i.setMode("tower"),i.floors.select(i.selectedFloor),r.onFinish&&r.onFinish()}};function Nu(t,e){let i=t/e;return i<.8?.54075:i<1.25?.42:.63}function Qg({position:t,target:e,fov:i}){let r=t.x-e.x,a=t.z-e.z,n=t.y-e.y,o=Math.hypot(r,a),s=Math.hypot(o,n),l=1600/Math.tan(i*Math.PI/360);return([c,h,d,u],p,f=0)=>{let v=c+d*f-e.x,g=h+u*f-e.z,m=(v*r+g*a)/o,y=l/(s-(m*o+(p-e.y)*n)/s);return[Math.round(y*(v*a-g*r)/o),Math.round(1600-y*((p-e.y)*o-m*n)/s)]}}var Ul=class{constructor(e){this.app=e;let i=Nu(e.stage.width,e.stage.height),r=e.building.place.orbitElevation;if(this.lowestElevation=r-.03,Object.assign(this,{azimuth:i,elevation:r,targetAzimuth:i,targetElevation:r,zoom:1,targetZoom:1,idleTime:1,azimuthSpeed:0,elevationSpeed:0,zoomSpeed:0,direction:1,isTurning:!1}),this.upVector=oi(0,0,0),this.forwardVector=oi(0,0,0),this.scratchPoint=oi(0,0,0),this.cardTop=1e9,this.titleBottom=0,this.floorSpeed=0,window.ResizeObserver){let a=new ResizeObserver(()=>this.measureLayout());a.observe(Me("#apartment-card")),a.observe(Me("#intro"))}addEventListener("resize",()=>this.measureLayout()),this.measureLayout(),this.SPIN_SPEED=.105}orbitPoint(e,i,r,a){return oi(Math.sin(e)*Math.cos(i)*r,Math.max(4,a+Math.sin(i)*r),Math.cos(e)*Math.cos(i)*r)}projectTowerEnds(e,i,r,a,n=[0,142]){return this.forwardVector.copy(i).sub(e).normalize(),this.upVector.set(0,1,0).addScaledVector(this.forwardVector,-this.forwardVector.y).normalize(),n.map(o=>(this.scratchPoint.set(Math.sin(a)*12,o,Math.cos(a)*12).sub(e),this.scratchPoint.dot(this.upVector)/this.scratchPoint.dot(this.forwardVector)/r))}measureLayout(){let{app:e}=this,i=Me("#intro");this.cardTop=Me("#apartment-card").offsetTop-26,this.titleBottom=i.offsetTop+i.offsetHeight+12,e.framesToDraw=2}getView(e=this){let{app:i}=this,r=i.stage.width/i.stage.height<.8,a=Qh.matches,n=Math.tan((r?36:35)*Math.PI/360),o=r?.54:i.stage.width/i.stage.height<1.25?.74:.85,s=ot((1-e.zoom)*1.5,0,1),l=bt(13,wt(i.selectedFloor)+2,s),c=142/(2*n*o),h=oi(0,13,0),d=()=>{let[_,b]=this.projectTowerEnds(this.orbitPoint(e.azimuth,e.elevation,c,13),h,n,e.azimuth);return(b-_)/2/o};for(let _=0;_<3;_++)c*=d();let{orbitRadius:u=1/0}=i.building.place;if(c>u){c=u;for(let _=0;_<3;_++)n*=d()}let p=this.orbitPoint(e.azimuth,e.elevation,c*e.zoom,l),f=oi(0,l,0),[v,g]=this.projectTowerEnds(p,f,n,e.azimuth),m=-(v+g)/2*(1-s)*i.stage.height/2,y=this.projectTowerEnds(p,f,n,e.azimuth,[wt(2)+(e.floor-2)*3.6])[0],M=a?Math.max(m+i.stage.height*.005,(1-y)*i.stage.height/2-this.cardTop):m-i.stage.height*.012*(1-s);return{position:p,target:f,fov:Math.atan(n)*360/Math.PI,offsetX:a?0:eu.matches?i.stage.width*.065:-i.stage.width*.05,offsetY:M,crownY:(1-g)*i.stage.height/2-M}}apply(){let{app:e}=this;e.opening&&(this.azimuth=this.targetAzimuth=Nu(e.stage.width,e.stage.height),this.floor=e.selectedFloor);let i=this.getView();(e.mode==="tower"||e.opening)&&e.floors?.scale.update(i,e.stage.width,e.stage.height),e.opening&&startupGuard.loader?.setView(i,e.stage.width,e.stage.height),document.body.classList.toggle("close-up",Qh.matches?i.crownY<this.titleBottom:eu.matches&&this.zoom<.85),e.stage.camera.position.copy(i.position),e.stage.camera.fov=i.fov,e.stage.camera.near=4,e.stage.camera.setViewOffset(e.stage.width,e.stage.height,i.offsetX,i.offsetY,e.stage.width,e.stage.height),e.stage.camera.lookAt(i.target)}turn(e){let{app:i}=this;this.targetAzimuth=(this.isTurning?this.targetAzimuth:this.azimuth)+e*Math.PI/4,this.isTurning=!0,this.idleTime=0,this.direction=e,i.framesToDraw=2}step(e){let{app:i}=this;if(this.idleTime+=e,this.isHeld)Fi(this,"azimuth","azimuthSpeed",this.targetAzimuth,.07,14,e);else if(this.isTurning)Fi(this,"azimuth","azimuthSpeed",this.targetAzimuth,.45,9,e),Math.abs(this.targetAzimuth-this.azimuth)<.002&&Math.abs(this.azimuthSpeed)<.004&&(this.isTurning=!1);else{let a=lt?1-$i((this.idleTime-120)/4):1,n=Et||i.input.drag||i.flights.isWaiting?0:this.direction*this.SPIN_SPEED*$i((this.idleTime+.25)/1.1)*a,o=i.flights.isWaiting?.12:.8,s=Math.exp(-e/o);this.azimuth+=n*e+(this.azimuthSpeed-n)*o*(1-s),this.azimuthSpeed=n+(this.azimuthSpeed-n)*s,lt&&i.flights.isHolding&&!i.input.drag&&(this.azimuthSpeed=0),this.targetAzimuth=this.azimuth}let r=this.isHeld?.07:.3;return Fi(this,"elevation","elevationSpeed",this.targetElevation,r,9,e),Fi(this,"zoom","zoomSpeed",this.targetZoom,.28,9,e),Et?this.floor=i.selectedFloor:Fi(this,"floor","floorSpeed",i.selectedFloor,.2,99,e),Math.abs(this.azimuthSpeed)+Math.abs(this.elevationSpeed)+Math.abs(this.zoomSpeed)+Math.abs(this.floorSpeed)>4e-4}start(){this.floor=this.app.selectedFloor,this.idleTime=2,this.azimuthSpeed=0}};var Fn=Math.PI/3,za=59*Math.PI/180,Oo=10*Math.PI/180,n0=.8,Uu=[1.45,1.6],oE=7.6,sE=290*Math.PI/180,zu=.48,e0=.05,Dn=1/120,lE=1,t0=.7,cE=.37,xi=120,Ua=2*Math.PI/xi,i0=20,pa={turn:.3,hurry:.03,slow:.1,side:.1,stand:1.5,stair:1.6,back:1},o0=t=>$i((t-Uu[0])/(Uu[1]-Uu[0])),zl=(t,e,i)=>{let r=1;for(;r<t.length-1&&e[r]<i;)r++;let a=ot((i-e[r-1])/Math.max(1e-9,e[r]-e[r-1]),0,1);return[bt(t[r-1][0],t[r][0],a),bt(t[r-1][1],t[r][1],a),r]};function hE(t,e,i){let r=[0];for(let l=1;l<t.length;l++){let[c,h]=[t[l-1],t[l]];r.push(r[l-1]+Math.hypot(h[0]-c[0],h[1]-c[1]))}let a=r.at(-1),n=Math.max(1,Math.ceil((a-i)/cE)),o=(a-i)/n,s=[];for(let l=0;l<n;l++){let c=i+l*o,h=zl(t,r,c-.2),d=zl(t,r,c+o+.2),u=zl(t,r,c+o),p=e[u[2]];for(let f=zl(t,r,c)[2];f<u[2];f++)p=Math.min(p,e[f]);s.push({length:o,speed:p,end:c+o,point:u,isStair:t[u[2]][2]===2,heading:Math.atan2(d[0]-h[0],d[1]-h[1])})}return{sections:s,total:a}}function uE(t,e,i){let r=t.length,a=new Int8Array((r+1)*xi),n=(pa.turn+(1+pa.stand)/za)*Ua,o=new Float64Array(xi).fill(1/0);o[0]=0;let s=new Float64Array(xi),l=new Float64Array(xi*2),c=new Float64Array(xi*2);t.forEach(({length:p,speed:f,heading:v,isStair:g},m)=>{s.fill(1/0);let y=vi(e,v)/Ua;for(let _=0;_<xi*2;_++){let b=Math.abs(vi(0,(_/2-y)*Ua)),w=o0(b);l[_]=p/bt(f,Math.min(f,n0),w),c[_]=(g?pa.stair:pa.side)*b*b,c[_]=c[_]*l[_]+pa.back*p*w}for(let _=-i0;_<=i0;_++){let b=Math.abs(_)*Ua,w=b/za,E=pa.turn*b,x=pa.hurry*b*b/(za*za);for(let S=0;S<xi;S++){let A=(2*S-_+2*xi)%(2*xi),R=Math.max(l[A],w),D=o[(S-_+xi)%xi]+R+E+x/R+pa.slow*R*R/p+c[A];D<s[S]&&(s[S]=D,a[(m+1)*xi+S]=_)}}let M=o;o=s,s=M});let h=0,d=1/0;for(let p=0;p<xi;p++){let f=i===void 0?0:Math.abs(vi(e+p*Ua,i))/Ua;o[p]+f*n<d&&(d=o[p]+f*n,h=p)}let u=[];for(let p=r;p>0;p--){let f=a[p*xi+h];u.unshift(f*Ua),h=(h-f+xi)%xi}return u}function dE(t,e,i){let r=e;return t.map(({length:a,speed:n,heading:o},s)=>{let l=Math.abs(vi(r+i[s]/2,o));r+=i[s];let c=bt(n,Math.min(n,n0),o0(l));return Math.max(a/c,Math.abs(i[s])/za)})}function pE(t,e,i){let r=[i,...t.map((n,o)=>e[o].length/n)],a=[0,...t];for(let n=2;n<r.length;n++){let o=r[n-1],s=a[n-1];for(let l=n-2;l>=0&&s<lE;l--)o<t0*Math.min(r[l],r[n])&&(r[n]=o/t0,a[n]=e[n-1].length/r[n]),o=Math.min(o,r[l]),s+=a[l]}return a.slice(1)}function fE(t,e,i,r){let a=[e];for(let n=1;n<t.length;n++){let o=Oo*(t[n].time-t[n-1].time);a.push(ot(i[n],a[n-1]-o,a[n-1]+o))}a[a.length-1]=r;for(let n=t.length-2;n>0;n--){let o=Oo*(t[n+1].time-t[n].time);a[n]=ot(a[n],a[n+1]-o,a[n+1]+o)}return a}function r0(t,e){let i=Math.round(e/Dn/2),r=[0];for(let n of t)r.push(r.at(-1)+n);let a=t.length-1;return t.map((n,o)=>{let s=o-i,l=o+i,c=r[Math.min(a,l)+1]-r[Math.max(0,s)];for(let h=s;h<0;h++)c+=t[0]+(t[1]-t[0])*h;return l>a&&(c+=t[a]*(l-a)),c/(2*i+1)})}function s0(t){let e=a0(t,zu);return e.window<.9*zu?a0(t,e.window):e}function a0({points:t,limits:e,pitches:i,start:r,end:a,aims:n},o){let s=(o+e0)/2,l=t.reduce((x,S,A)=>A?x+Math.hypot(S[0]-t[A-1][0],S[1]-t[A-1][1]):0,0),c=Math.min(r.speed*s,l*.98),{sections:h,total:d}=hE(t,e,c),u=r.yaw+r.yawSpeed*s,p=r.pitch+ot(r.pitchSpeed,-Oo,Oo)*s,f=[{time:0,s:0,yaw:r.yaw},{time:s,s:c,yaw:u}],v=[r.pitch,p],g=(x,S,A,R)=>{f.push({time:f.at(-1).time+x,s:S,yaw:A}),v.push(R)};if(n){let x=n(t[0]);for(let{length:S,speed:A,end:R,point:D}of h){let B=n(D),N=Math.hypot(vi(x[0],B[0]),B[1]-x[1]);g(Math.max(S/A,N/za),R,u,p),x=B}}else{let x=uE(h,u,a?.[0]),S=dE(h,u,x);pE(S,h,r.speed).forEach((F,G)=>{let{end:W,point:X}=h[G];g(F,W,f.at(-1).yaw+x[G],i[X[2]])});let{yaw:A,s:R}=f.at(-1),D=a?vi(A,a[0]):0,B=a?.[1]??v.at(-1),N=Math.abs(B-p)/Oo-(f.at(-1).time-s);g(Math.max(Math.abs(D)/za,N,Dn),R,A+D,B)}let m=fE(f,r.pitch,v,v.at(-1)),y=f.at(-1).time+s,M={s:[],yaw:[],pitch:[]};for(let x=0,S=1;x*Dn<y+Dn;x++){let A=x*Dn;for(;S<f.length-1&&f[S].time<A;)S++;let[R,D]=[f[S-1],f[S]],B=ot((A-R.time)/Math.max(1e-9,D.time-R.time),0,1);M.s.push(bt(R.s,D.s,B)),M.yaw.push(bt(R.yaw,D.yaw,B)),M.pitch.push(bt(m[S-1],m[S],B))}for(let x of Object.keys(M))M[x]=r0(r0(M[x],o),e0);let[_,b,w]=[r.speed,0,0];for(let x=1;x<f.length;x++){let S=Math.max(1e-9,f[x].time-f[x-1].time);_=Math.max(_,(f[x].s-f[x-1].s)/S),b=Math.min(b,(f[x].yaw-f[x-1].yaw)/S),w=Math.max(w,(f[x].yaw-f[x-1].yaw)/S)}let E=Math.max(_/oE,(w-b)/sE);return{window:Math.min(zu,E),duration:y,length:d,yaw:f.at(-1).yaw,pitch:m.at(-1),at(x,S){let A=M[S],R=ot(x/Dn,0,A.length-1),D=Math.min(A.length-2,Math.floor(R));return bt(A[D],A[D+1],R-D)}}}var l0=(t,e,i)=>{for(let r=e-1;r<=e&&r+1<t.length;r++)if(!i(t[r],t[r+1],t[r][2]))return!1;for(let r=2;r<=3;r++)for(let a=Math.max(0,e-r);a<=e&&a+r<t.length;a++){let[n,o]=[t[a],t[a+r]];if(n[2]===o[2]&&!i(n,o,n[2]))return!1}return!0};function c0(t,e){if(t.length<2)return t.slice();let i=[t[0].slice()];for(let a=1;a<t.length;a++){let n=t[a-1],o=t[a],s=Math.ceil(Math.hypot(o[0]-n[0],o[1]-n[1])/.06);if(n[2]===o[2])for(let l=1;l<s;l++){let c=n.slice();c[0]+=(o[0]-n[0])*l/s,c[1]+=(o[1]-n[1])*l/s,i.push(c)}i.push(o.slice())}let r=new Uint8Array(i.length);for(let a=1;a<=36;a++){let n=!1;for(let o=1;o<i.length-1;o++){if(r[o-1]<a-1&&r[o+1]<a-1)continue;let s=i[o-1],l=i[o],c=i[o+1];if(s[2]!==l[2])continue;let h=c[2]!==l[2]?i[o+1]:null,d=h?i[o+2]??c:c,u=(s[0]+d[0])/2,p=h?l[1]:(s[1]+c[1])/2;Math.abs(u-l[0])+Math.abs(p-l[1])<1e-4||(i[o]=[u,p,...l.slice(2)],h&&(i[o+1]=[u,h[1],h[2]]),l0(i,o,e)&&(!h||l0(i,o+1,e))?(r[o]=a,h&&(r[o+1]=a),n=!0):(i[o]=l,h&&(i[o+1]=h)))}if(!n)break}return i}function No(t,e,i){let r=0;for(let a of i)r+=Math.hypot(a[0]-t,a[1]-e),[t,e]=a;return r}var Bu=3.6-1e-10,mE=1.9,gE=2.1,h0=.32,vE=5,u0=.4,d0=1.1,xE=3.2,yE=2.45,Hu=.12,On=.3,_E=Math.PI/2,SE=.12,ME=.65,bE=.35,Bl=class{constructor(e){this.app=e,Object.assign(this,{x:1.5,y:.7,uprightness:0,uprightTarget:0,uprightSpeed:0,lensWeight:1,eyeOffset:0,eyeLift:0,yaw:0,pitch:0,targetYaw:0,targetPitch:0,path:null,lookTarget:null,yawSpeed:0,pitchSpeed:0,isSettling:!1,cameraX:1.5,cameraY:.7,cameraSpeedX:0,cameraSpeedY:0,speedUpX:0,speedUpY:0,wheelSpeed:0,turnSpeed:0,turnChange:0,nudge:0,coast:null,followTime:On,carriedYaw:0,carriedPitch:0});for(let i of["pointerdown","mousedown","wheel","keydown","touchstart"])addEventListener(i,()=>this.cancelWelcome(),{capture:!0,passive:!0})}land(e){this.moveTo(...e.position),this.eyeOffset=this.eyeLift=0,this[this.heightKey]=(e.eyeHeight??1.55)-1.55,this.lens=e.lens,this.lensWeight=this.lens?1:0,this.uprightTarget=this.uprightness=this.uprightSpeed=0,[this.yaw,this.pitch]=this.lookAngles(e.position,e.lookAt,e.eyeHeight),this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.welcoming=!Et,this.welcomeDelay=.8}refreshWelcome(){if(!(!this.welcoming||this.welcomeDelay>0)&&(this.view=this.app.viewpoints.welcomeView(),this.lookTarget=this.view.lookAt,!this.path)){let[e,i]=this.lookAngles([this.x,this.y],this.lookTarget,this.view.eyeHeight);this.targetYaw=this.yaw+vi(this.yaw,e),this.targetPitch=i}}cancelWelcome(){this.welcoming&&(this.welcoming=!1,!(this.welcomeDelay>0)&&this.stopWalk())}coastLook(e=0){let[i,r]=e?[this.targetYaw-this.yaw,this.targetPitch-this.pitch]:[0,0],a=On/2-e;this.targetYaw=this.yaw+i+this.yawSpeed*a,this.targetPitch=ot(this.pitch+r+this.pitchSpeed*a,-.9,.8),this.coast={elapsed:0,yaw:[this.targetYaw-this.yaw,this.yawSpeed],pitch:[this.targetPitch-this.pitch,this.pitchSpeed]}}stepCoast(e){let{coast:i}=this,{elapsed:r}=i;i.elapsed+=e;for(let[a,n]of[["yaw","yawSpeed"],["pitch","pitchSpeed"]]){let o=Ou(...i[a],On,i.elapsed)-Ou(...i[a],On,r);this[a]+=o,this[n]=o/e}i.elapsed<On||(this.yawSpeed=this.pitchSpeed=0,this.coast=null)}stopWalk(){this.welcoming=!1,this.path=this.plan=this.onArrival=this.view=this.lookTarget=null,this.isSettling=!1,this.uprightTarget=this.uprightness,this.uprightSpeed=0,this.isLookingFreely||this.coastLook(),this.app.framesToDraw=2}freeLook(){this.isLookingFreely||this.coastLook(),this.isLookingFreely=!0,this.isSettling=!1,this.uprightTarget=0}drag(e,i,r){this.followTime=r,this.isDragging||(this.freeLook(),this.carriedYaw=this.yawSpeed,this.carriedPitch=this.pitchSpeed,this.yawSpeed=this.pitchSpeed=0,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.coast=null,this.isDragging=!0),this.targetYaw+=e,this.targetPitch=ot(this.targetPitch+i,-.9,.8)}release(){this.isDragging=!1,this.isLookingFreely&&this.coastLook(this.followTime)}fadeCarried(e){if(!this.carriedYaw&&!this.carriedPitch)return;let i=Math.exp(-e/Hu),r=this.carriedYaw*Hu*(1-i),a=this.carriedPitch*Hu*(1-i);this.yaw+=r,this.targetYaw+=r,this.pitch+=a,this.targetPitch+=a,this.carriedYaw=Math.abs(this.carriedYaw)>.002?this.carriedYaw*i:0,this.carriedPitch=Math.abs(this.carriedPitch)>.002?this.carriedPitch*i:0}pressTurn(e){this.freeLook(),this.nudge=e*SE}lookAngles(e,i,r=1.55){return[Math.atan2(i[0]-e[0],i[1]-e[1]),Math.atan2(i[2]-r,Math.hypot(i[0]-e[0],i[1]-e[1]))]}interiorFov(){let{app:e}=this;return e.stage.width/e.stage.height<.8?74:e.stage.width/e.stage.height<1.3?66:58}apply(){let{app:e}=this,{camera:i,width:r,height:a}=e.stage;i.position.copy(e.viewpoints.toWorld(this.cameraX,this.cameraY,1.55+this.eyeOffset+this.eyeLift)),i.fov=this.lens?bt(this.interiorFov(),e.viewpoints.lensToFov(this.lens),this.lensWeight):this.interiorFov(),i.near=.06;let n=ot(this.pitch,-.25,.25)*this.uprightness,o=this.pitch-n,s=Math.cos(o);if(i.lookAt(i.position.x+Math.sin(this.yaw)*s,i.position.y+Math.sin(o),i.position.z-Math.cos(this.yaw)*s),n){let l=a/2*Math.tan(n)/Math.tan(i.fov*Math.PI/360);i.setViewOffset(r,a,0,-l,r,a)}else i.clearViewOffset()}moveTo(e,i){this.placeAt(e,i),this.path=this.plan=this.coast=this.onArrival=this.view=this.lookTarget=null,this.isSettling=this.isLookingFreely=this.isDragging=this.welcoming=!1,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.uprightTarget=this.uprightness,this.yawSpeed=this.pitchSpeed=this.uprightSpeed=this.nudge=0}placeAt(e,i){this.waitingForDoor=!1,this.x=this.cameraX=e,this.y=this.cameraY=i,this.cameraZone=this.app.navigation.currentZone,this.cameraSpeedX=this.cameraSpeedY=0,this.speedUpX=this.speedUpY=this.wheelSpeed=this.turnSpeed=this.turnChange=0,this.carriedYaw=this.carriedPitch=0}canReach(e,i){let r=this.app.navigation;return r.crossesClosedDoor?.(e,i)?!1:(r.clearStep??r.isClear)(e,i,e[2])}drift(e){let i=this.app.navigation,r=this.app.input.pressedKeys,a=Number(r.has("d"))-Number(r.has("a")),n=Number(r.has("w"))-Number(r.has("s")),o=(this.cameraZone===2?yE:xE)/Math.max(1,Math.hypot(a,n));this.wheelSpeed*=Math.exp(-e/h0);let s=n*o+this.wheelSpeed,[l,c]=[Math.sin(this.yaw),Math.cos(this.yaw)],h=[l*s+c*a*o,c*s-l*a*o],d=[this.x,this.y,this.cameraZone];for(let[u,p,f]of[[0,"cameraSpeedX","speedUpX"],[1,"cameraSpeedY","speedUpY"]]){Fi(this,p,f,h[u],h0,1/0,e),this[p]+=ot(h[u]-this[p],-u0*e,u0*e);let v=this.roomAhead(d,u,Math.sign(this[p]));Math.abs(this[p])>v&&(this[p]=Math.sign(this[p])*v,this[f]=0);let g=[this.x,this.y];g[u]+=this[p]*e;let m=[...g,i.zoneOf?.(...g,this.cameraZone)];i.isFree(...g)&&this.canReach([this.x,this.y,this.cameraZone],m)&&this.canReach(d,m)?([this.x,this.y]=g,this.cameraZone=i.updateZone?.(...g)):this[p]=this[f]=0}return this.cameraX=this.x,this.cameraY=this.y,Math.hypot(this.cameraSpeedX,this.cameraSpeedY)>.002||!!a||!!n}roomAhead(e,i,r){if(!r)return 1/0;let a=this.app.navigation,n=l=>{let c=[e[0],e[1]];return c[i]+=r*l,this.canReach(e,[...c,a.zoneOf?.(...c,e[2])])};if(n(d0))return 1/0;let[o,s]=[0,d0];for(let l=0;l<6;l++){let c=(o+s)/2;n(c)?o=c:s=c}return Math.min(Math.sqrt(2*vE*o),o/.14)}walkTo(e,i,r,a){let{app:n}=this;a||this.cancelWelcome(),this.cameraZone??=n.navigation.currentZone;let o=n.navigation.findPath([this.cameraX,this.cameraY,this.cameraZone],e);if(!o){this.stopWalk();return}if(n.navigation.isTwoLevel&&(n.navigation.currentZone=this.cameraZone),this.isSettling=!1,this.view=a??(r&&Object.values(n.roomViews).find(s=>s.lookAt===r)),r&&(this.uprightTarget=1),this.view&&(this.lens??=this.view.lens,this.lensSpeed=this.weightSpeed=this.heightSpeed=0,this.viewTime=ot(.35+No(this.x,this.y,o)/10,.35,1.2)),this.onArrival=i,this.lookTarget=r||null,this.isLookingFreely=!1,this.coast=null,n.framesToDraw=2,Et&&(!n.navigation.isTwoLevel||n.navigation.isUpperOpen)){if(n.navigation.isTwoLevel&&o.length){let[s,l,c]=o.at(-1);n.navigation.currentZone=c,this.eyeOffset=n.navigation.floorHeightAt(s,l,c),this.eyeOffsetSpeed=0}this.placeAt(...o.at(-1)||[this.x,this.y]),this.path=[]}else this.path=c0(o,n.navigation.clearStep??n.navigation.isClear),this.path.shift(),this.joinRoad(),this.planRoad()}get heightKey(){return this.app.navigation.isTwoLevel?"eyeLift":"eyeOffset"}frameView(e){Et&&(this.uprightness=this.uprightTarget),Fi(this,"uprightness","uprightSpeed",this.uprightTarget,.6,3,e);let i=Math.abs(this.uprightness-this.uprightTarget)>1e-4;if(i||(this.uprightness=this.uprightTarget,this.uprightSpeed=0),!this.view)return i;let r=(a,n,o)=>{Et||Fi(this,a,n,o,this.viewTime,1/0,e),Et||Math.abs(this[a]-o)<1e-4?(this[a]=o,this[n]=0):i=!0};return this.view.lens&&r("lens","lensSpeed",this.view.lens),r("lensWeight","weightSpeed",this.view.lens?1:0),!this.lensWeight&&!this.view.lens&&(this.lens=void 0),r(this.heightKey,"heightSpeed",(this.view.eyeHeight??1.55)-1.55),i}joinRoad(){let e=Math.hypot(this.cameraSpeedX,this.cameraSpeedY);if(e<.05||this.path.length<2)return;let i=[this.x,this.y,this.cameraZone],r=Math.min(1.3,e*.4,No(this.x,this.y,this.path));for(let a=r;a>.12;a*=.5){let n=[],o=0,s=i,l=i;for(let c of this.path){if(o+=Math.hypot(c[0]-s[0],c[1]-s[1]),c[2]!==i[2])break;let h=c.slice(),d=$i(o/a);if(h[0]=bt(this.x+o*this.cameraSpeedX/e,c[0],d),h[1]=bt(this.y+o*this.cameraSpeedY/e,c[1],d),!this.canReach(l,h))break;if(d===1){this.path.splice(0,n.length,...n);return}n.push(h),l=h,s=c}}}planRoad(){let e=this.app.navigation,i=[[this.x,this.y,this.cameraZone]];this.stop=0;for(let l of this.path){if(!e.isUpperOpen&&e.crossesClosedDoor?.(i.at(-1),l)){let[c,h]=i.at(-1);this.stop=No(c,h,this.path.slice(i.length-1));break}i.push(l)}for(let l=bE;this.stop&&i.length>1&&l>0;){let c=i.pop(),h=Math.hypot(c[0]-i.at(-1)[0],c[1]-i.at(-1)[1]);this.stop+=h,l-=h}if(this.plan=null,i.length<2)return;let r=new Uint8Array(i.length);for(let l=1;l<i.length-1;l++){let c=i[l-1],h=i[l+1];c[2]===h[2]&&!this.canReach(c,h)&&r.fill(1,Math.max(0,l-3),l+4)}let a=i.map((l,c)=>{let[h,d]=[i[c-1],i[c+1]],u=this.welcoming?mE:l[2]===2?gE:Bu;if(!h||!d)return u;let p=vi(Math.atan2(l[0]-h[0],l[1]-h[1]),Math.atan2(d[0]-l[0],d[1]-l[1])),f=Math.abs(p)/Math.max(.01,Math.hypot(d[0]-l[0],d[1]-l[1]));return(r[c]?ME:1)*(u/(1+.022*Math.min(f,9)))}),n=new Array(i.length),o;for(let l=i.length-1;l>=0;l--){let c=i[l];c[2]!==2&&(o=c),n[l]=this.app.twoLevel.stairPitch(c,o,i.at(-1))}let s=l=>this.lookAngles(l,this.lookTarget,this.view?.eyeHeight);this.plan=s0({points:i,limits:a,pitches:n,start:{speed:Math.min(Bu,Math.hypot(this.cameraSpeedX,this.cameraSpeedY)),yaw:this.yaw,yawSpeed:ot(this.yawSpeed,-Fn,Fn),pitch:this.pitch,pitchSpeed:this.pitchSpeed},end:this.lookTarget&&!this.stop?s(i.at(-1)):void 0,aims:this.welcoming?s:void 0}),this.planTime=0}advanceRoad(e,i){let r=[this.x,this.y,this.cameraZone],a=this.app.navigation,n=o=>this.canReach(r,o);for(;e>0&&this.path.length;){let[o]=this.path,{x:s,y:l}=this,c=Math.hypot(o[0]-s,o[1]-l),h=y=>{let[M,_]=[bt(s,o[0],y),bt(l,o[1],y)];return[M,_,a.zoneOf?.(M,_,this.cameraZone)]},[d,u]=[s-r[0],l-r[1]],p=((o[0]-s)*d+(o[1]-l)*u)/Math.max(c,1e-9),f=Math.sqrt(Math.max(0,e**2-d**2-u**2+p**2))-p,v=c>f?Math.max(0,f)/c:1,g=v===1?o:h(v),m=(r[0]!==s||r[1]!==l)&&!n(g);if(m){let y=0;for(let M=v,_=0;_<6;_++){let b=(y+M)/2;n(h(b))?y=b:M=b}g=h(y)}if([this.x,this.y]=g,m||v<1)break;this.path.shift()}this.cameraZone=a.updateZone?.(this.x,this.y),this.cameraSpeedX=(this.x-r[0])/i,this.cameraSpeedY=(this.y-r[1])/i,this.cameraX=this.x,this.cameraY=this.y}stepRoad(e){let i=this.app.navigation;if(!this.path.length||e<=0)return;this.stop&&i.isUpperOpen&&this.planRoad();let{plan:r}=this,a=!r||this.planTime+e>=r.duration;if(this.waitingForDoor=a&&!!this.stop,this.waitingForDoor){this.cameraSpeedX=this.cameraSpeedY=0,this.app.twoLevel.warnClosedDoor();return}if(a&&!r){this.path.length=0;return}let n=No(this.x,this.y,this.path)-this.stop,o=r.at(this.planTime,"s"),s=r.at(this.planTime+e,"s")-o,l=r.length-n-o,c=s-l*(1-Math.exp(-e/.1));if(this.advanceRoad(a?n:ot(c,0,Bu*e),e),a&&n<.001&&(this.path.length=0),this.welcoming){let h=[this.x,this.y],[d,u]=this.lookAngles(h,this.lookTarget,this.view?.eyeHeight);this.targetYaw=this.yaw+vi(this.yaw,d),this.targetPitch=u}}lookAlongPlan(e){let i=this.plan.at(this.planTime,"yaw"),r=this.plan.at(this.planTime,"pitch");this.yawSpeed=(i-this.yaw)/e,this.pitchSpeed=(r-this.pitch)/e,this.yaw=i,this.pitch=r,this.targetYaw=this.plan.yaw,this.targetPitch=this.plan.pitch}turnByKeys(e){let i=this.app.input.pressedKeys,a=Number(i.has("right"))-Number(i.has("left"))||Math.sign(this.nudge);return this.nudge=Math.sign(this.nudge)*Math.max(0,Math.abs(this.nudge)-e),!a&&Math.abs(this.turnSpeed)<.001?(this.turnSpeed=this.turnChange=0,!1):(Fi(this,"turnSpeed","turnChange",a*_E,.3,1/0,e),this.yaw+=this.turnSpeed*e,this.targetYaw+=this.turnSpeed*e,!0)}step(e){if(!Number.isFinite(e)||e<.001)return!1;let{app:i}=this;if(this.welcoming&&globalThis.document?.hidden)return!1;if(this.welcoming&&this.welcomeDelay>0){if(this.welcomeDelay-=e,this.welcomeDelay>0)return!0;let d=i.viewpoints.welcomeView();this.walkTo(d.position,()=>{this.welcoming=!1},d.lookAt,d)}let r=i.input.pressedKeys;["w","a","s","d"].some(d=>r.has(d))&&(this.path||this.isSettling)&&this.stopWalk();let n=this.frameView(e);if(this.cameraZone??=i.navigation.currentZone,this.path){if(this.stepRoad(e),!this.path)return!0;if(this.waitingForDoor||(n=!0),!this.path.length&&(this.cameraSpeedX=this.cameraSpeedY=0,this.path=null,this.isSettling=!this.isLookingFreely,this.lookTarget&&!this.isLookingFreely&&(this.welcoming||!this.plan))){let[d,u]=this.lookAngles([this.x,this.y],this.lookTarget,this.view?.eyeHeight);this.targetYaw=this.yaw+vi(this.yaw,d),this.targetPitch=u}}if(this.isSettling&&!this.path){let d=Math.abs(this.targetYaw-this.yaw)+Math.abs(this.targetPitch-this.pitch);if(this.welcoming?d<25e-5:d<.03&&Math.hypot(this.yawSpeed,this.pitchSpeed)<.045){this.isSettling=!1;let u=this.onArrival;if(this.onArrival=null,u)return u(),!0}}if(!this.path&&e>0&&this.drift(e)&&(n=!0),n&&i.mode==="apartment"){let d=i.navigation.isTwoLevel?i.navigation.levelRoomAt(this.cameraX,this.cameraY,this.cameraZone):i.navigation.roomAt(this.cameraX,this.cameraY);d!==i.currentRoom&&i.panel.showRoom(d)}i.navigation.isTwoLevel&&i.twoLevel.updateEyeHeight(e)&&(n=!0);let o=this.yaw,s=this.pitch,l=!this.isLookingFreely,c=l&&(this.path||this.isSettling)?.34:this.isDragging?this.followTime:On,h=l?Fn:14;if(this.fadeCarried(e),this.turnByKeys(e)&&(n=!0),this.plan&&l&&!this.welcoming&&e>0?(this.planTime=Math.min(this.planTime+e,this.plan.duration),this.lookAlongPlan(e),!this.path&&this.planTime>=this.plan.duration&&(this.plan=null)):(this.plan&&(this.planTime+=e),this.path||(this.plan=null),this.coast&&e>0?this.stepCoast(e):(Fi(this,"yaw","yawSpeed",this.targetYaw,c,h,e),Fi(this,"pitch","pitchSpeed",this.targetPitch,c,h,e))),l&&e>0){let d=Math.hypot(this.yaw-o,this.pitch-s);if(d>Fn*e){let u=Fn*e/d;this.yaw=bt(o,this.yaw,u),this.pitch=bt(s,this.pitch,u),this.yawSpeed*=u,this.pitchSpeed*=u}}return Math.abs(this.yaw-o)+Math.abs(this.pitch-s)>5e-5&&(n=!0),n}};var wE=.0012,p0=.05;function f0(){let t=.016666666666666666,e=0;return i=>{let r=ot(i,.001,p0),a=Math.max(1,Math.round(r/t)),n=r-a*t;return Math.abs(n)<wE?(e=0,t+=.05*n/a,Math.min(p0,a*t)):(++e>8&&r<.03&&(t=r),r)}}function m0(){let t=0,e=1,i=0,r=0,a=()=>{let n=r/i;i>30&&n>.0185&&!(n>.031&&n<.036)&&(e=Math.max(.65,e*.85)),i=r=0};return(n,o,s,l)=>n==="flight"?(t=0,l<.05&&(i++,r+=l),1.15*e):(i&&a(),t=o?0:t+s,t>.6?9:n==="apartment"?1.3*e:1.4)}function g0(){let t=null;return(e,i,r)=>{if(!i||!e){for(let[a,n]of t??[])a.layers.mask=n;t=null;return}t||(t=[],e.root.traverse(a=>{let n=a.userData.part||"";!a.isMesh||!e.isHiddenInFlight(n,r)||(t.push([a,a.layers.mask]),a.layers.set(31))}))}}var v0={time:6,pixels:1e6,steps:5};function ku({waitFrame:t,isPaused:e,isCovered:i,getInterval:r,getPortion:a}){let n=[],o=0,s=performance.now(),l=0,c=0,h=0;function d(){if(s=performance.now(),c=0,h=0,e()){t().then(d);return}++o>=r()&&(o=0,l=3,n.shift()()),n.length&&t().then(d)}let u=()=>{let{time:m,pixels:y,steps:M=1/0}=a();return performance.now()-s<m&&c<y&&h<M},p=(m=0,y=!1)=>(h++,c+=m,!y&&i()&&!e()&&u()?Promise.resolve():new Promise(M=>{n.push(M),n.length===1&&t().then(d)}));return{nextStep:p,nextPortion:()=>p(0,!0),isBusy:()=>n.length>0||performance.now()-s<250,extraTime:()=>i()?a().time:0,isAfterStep:()=>l>0&&l-- >0}}function x0(){let a={},n=null,o=0,s=0,l=0,c=[],h=!0,d=0,u=0,p=()=>{o=s=l=0,d=u=0,c=[]},f=m=>m>=.02,v=m=>{let y=c.map(M=>!f(M)||M<=m.mean*.92);return y.every(M=>M===y[0])?y[0]:null};return{judge:(m,y,M,_=!1)=>{let b=a[M]??={ratio:y,trial:null,isSettled:!1};if(b!==n)return n=b,p(),b.ratio;if(b.ratio=y,l+=m,!_)d=u=0;else if(h&&l>=.5&&(d+=m,u++,d>=2)){if(f(d/u))return h=!1,p(),y;d=u=0}if(b.isSettled||l<.5||(o++,s+=m,s<2)||(c=[...c,s/o].slice(-2),o=s=0,c.length<2))return y;if(b.trial){let w=v(b.trial);if(w===null)return y;if(!w)return b.isSettled=!0,b.ratio=b.trial.ratio;b.trial=null}return!c.every(f)||y<=.85?y:(b.trial={mean:c.reduce((w,E)=>w+E)/c.length,ratio:y},p(),b.ratio=Math.max(.8,y*.82))},restart:p,get mirrorsEnabled(){return h}}}var y0=60,Hl=class{constructor(e){this.app=e,this.walkIdleTime=0;for(let i of["pointerdown","pointermove","wheel","keydown","resize","visibilitychange"])addEventListener(i,()=>this.wake(),{passive:!0});this.isOddFrame=!1,this.smoothedDelta=1/60,this.lastFrameTime=performance.now(),this.ratioGuard=x0(),this.frameClock=f0()}wake(){this.walkIdleTime=0}step(e){let{app:i}=this,r=(e-this.lastFrameTime)/1e3;this.lastFrameTime=e,this.smoothedDelta=r>.06?Math.min(r,.05):this.smoothedDelta*.8+r*.2;let a=this.smoothedDelta;if(startupGuard.isStopped)return;if(Me("#request-dialog").open){this.keepFrame();return}i.stage.needsResize&&(i.stage.needsResize=!1,i.stage.resize()),i.stage.isBusyFrame=i.mode==="flight";let{hasMoved:n,needsCamera:o}=this.move(e,a,r);if(i.stage.isBusyFrame||=i.mode==="flight",lt&&this.limitPhoneLoad(n,a,r),lt&&i.mode==="tower"&&i.flights.isHolding&&!n&&i.stage.hasFrame&&i.stage.findFrameWork(!1)<0){this.ratioGuard.restart(),i.stage.doFrameWork(!0);return}let s=this.updateApartment(o,a),l=this.checkCalm(r);this.updateIdleTime(s,a);let c=this.isSleeping();if(!this.shouldDraw(e,s,c))return;let h=!c&&(s||i.mode==="tower");i.building.uniforms.uTime.value+=Math.min(.05,h?a:a*2),i.stage.drawFrame(),i.onHouseFrame&&i.mode==="tower"&&i.onHouseFrame(),i.framesToDraw=Math.max(0,i.framesToDraw-1),s&&l&&this.adjustSharpness(r)}keepFrame(){let{app:e}=this;e.stage.hasFrame||(e.mode==="apartment"?e.walker.apply():e.mode==="tower"&&e.orbit.apply(),e.stage.drawFrame())}move(e,i,r){let{app:a}=this;if(a.mode==="flight"){a.flights.step(i);let{flight:s,flights:l,stage:c}=a;if(s){let h=(s.isReturning?s.progress:1-s.progress)*s.duration;l.rotationSmoother.apply(i,h,c.width,c.height)}else l.rotationSmoother.reset();return{hasMoved:!1,needsCamera:!0}}if(a.mode==="tower"){if(a.opening)return(a.framesToDraw||!a.stage.hasFrame)&&a.orbit.apply(),{hasMoved:!1,needsCamera:!a.stage.hasFrame};a.selection.updateNearestApartment(e),a.flights.stepWaiting(i);let s=a.orbit.step(i);return!s&&!a.framesToDraw?{hasMoved:!1,needsCamera:!1}:(a.orbit.apply(),{hasMoved:s,needsCamera:!0})}if(a.mode!=="apartment")return{hasMoved:!1,needsCamera:!1};let n=this.frameClock(r),o=a.walker.step(n);return a.input.updateMarker(o),!o&&!a.framesToDraw?{hasMoved:o,needsCamera:!1}:(a.walker.apply(),a.panel.moveMarker(a.walker),{hasMoved:o,needsCamera:!0})}limitPhoneLoad(e,i,r){let{app:a}=this,{stage:n,flight:o,apartment:s}=a,l=n.getRatioCap(a.mode,e,i,r);l!==n.ratioCap&&(n.ratioCap=l,n.needsResize=!0);let c=a.mode==="flight",h=c&&(o.isInward&&!o.isReturning||!o.isNearWindow);n.cullFlight(s,h,a.viewpoints.currentEntrance().room),c&&(a.building.uniforms.uUpperOpen.value=h||!s.upperLevelReady?0:1)}updateApartment(e,i){let{app:r}=this,{apartment:a}=r,n=r.mode==="apartment";if(a?.fire?.step(i,r.stage.camera,n?r.navigation.isVisible:null),a&&a.tick(i))return!0;if(a?.reflections?.pending&&a.isComplete){let o=r.mode==="tower"&&!r.input.drag&&a.floor===r.selectedFloor;(n?!e:o)&&r.loader.captureReflections(a)&&(r.framesToDraw=2,this.ratioGuard.restart())}return e}updateIdleTime(e,i){let{app:r}=this,a=r.mode==="apartment"&&!e&&!r.framesToDraw&&!r.input.pressedKeys.size&&(!r.walker.path||r.walker.waitingForDoor);this.isOddFrame=!this.isOddFrame,this.walkIdleTime=a?this.walkIdleTime+i:0}isApartmentIdle(){return this.walkIdleTime>=y0&&!this.app.apartment?.fire?.inView}isSleeping(){let{app:e}=this;return e.mode==="tower"&&!lt&&e.orbit.idleTime>y0||this.isApartmentIdle()}shouldDraw(e,i,r){let{app:a}=this;return!a.stage.hasFrame||a.stage.hasFrameWork?!0:r&&this.isOddFrame?!1:i||a.framesToDraw>0?!0:a.onHouseFrame?!1:!lt&&!Et&&(a.mode==="tower"||this.isApartmentIdle()||this.isOddFrame)?!0:(lt||Et)&&a.mode==="apartment"&&a.apartment.fire&&a.apartment.fire.needsDraw(e,a.stage.camera,a.navigation.isVisible)}checkCalm(e){let{app:i}=this,r=e<.2&&i.mode!=="flight"&&!i.loader.currentLoad&&!i.stage.isPreparing();return r||this.ratioGuard.restart(),!i.stage.isAfterQuietStep()&&r}adjustSharpness(e){let{app:i}=this,r=this.ratioGuard.judge(e,i.stage.pixelRatio,i.mode,i.apartment?.mirrors?.active);r!==i.stage.pixelRatio&&(i.stage.pixelRatio=r,i.stage.needsResize=!0)}start(){let e=i=>{requestAnimationFrame(e),this.step(i)};requestAnimationFrame(e)}};var Gu=null,_0=new Set,EE=new ii,Vu={},S0=t=>{if(!Vu[t]){let e=Vu[t]=new Kt(new Uint8Array([255,255,255,255]),1,1);e.channel=t,e.needsUpdate=!0}return Vu[t]},kl=async(t,e,i=20,r=()=>!1)=>{let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),n=0;t.flush();do await e();while(++n<i&&!r()&&t.clientWaitSync(a,0,0)===t.TIMEOUT_EXPIRED);return t.deleteSync(a),n};async function M0(t,e,i){Gu??=[Pa(t,!1),new Ct(4,4,cr(t)),new Ct(4,4,{type:Gt})];let r=t.getContext();await kl(r,i);let a=performance.now(),n=0,o=1;for(let s of e){let l=s.material,c=s.geometry;if(!l||Array.isArray(l))continue;let h=t.properties.get(l).currentProgram;if(!h)continue;let d=[h.id,l.side,l.transparent,l.depthWrite,l.depthTest,l.blending,...Object.entries(c.attributes).map(([u,p])=>u+p.itemSize+p.array.constructor.name+p.normalized)].join();if(!_0.has(d)){_0.add(d);for(let u of s.layers.isEnabled(So)?Gu:Gu.slice(0,2)){let p=t.getRenderTarget(),f=s.frustumCulled,v=s.visible,g=[];for(let m of["map","normalMap","lightMap"])l[m]&&(g.push([l,m,l[m]]),l[m]=S0(l[m].channel));if(l.uniforms)for(let m of["uColorMap","uNormalMap","uRoughnessMap","uLightmap"])l.uniforms[m]&&(g.push([l.uniforms[m],"value",l.uniforms[m].value]),l.uniforms[m].value=S0(0));s.frustumCulled=!1,s.visible=!0,t.setRenderTarget(u),t.render(s,EE),t.setRenderTarget(p),s.frustumCulled=f,s.visible=v;for(let[m,y,M]of g)m[y]=M;if(++n>=o){let m=await kl(r,i),y=performance.now();o=m<2&&y-a<24?Math.min(4,o+1):1,a=y,n=0}}}}}var TE=new xt,E0=new Set,T0=new WeakMap,RE=t=>{let e=[];return t.traverse(i=>{(i.isMesh||i.isPoints)&&e.push(i)}),e},R0=({geometry:t})=>[t.index,...Object.values(t.attributes)].reduce((e,i)=>`${e},${i?.version??i?.data?.version??""}`,t.id);function AE(t,e,i){let r=t.getRenderTarget(),{autoClear:a}=t,{frustumCulled:n,visible:o}=e,s=t.getScissorTest(),l=t.getScissor(TE);try{e.frustumCulled=!1,e.visible=!0,t.autoClear=!1,t.setRenderTarget(null),t.setScissorTest(!0),t.setScissor(0,0,1,1),t.render(e,i)}finally{t.setScissor(l),t.setScissorTest(s),t.setRenderTarget(r),t.autoClear=a,e.frustumCulled=n,e.visible=o}}var b0=null;function w0(t,e,i,r){let a=t.getRenderTarget(),{frustumCulled:n,visible:o}=e;e.frustumCulled=!1,e.visible=!0,t.setRenderTarget(r),t.render(e,i),t.setRenderTarget(a),e.frustumCulled=n,e.visible=o}function CE(t,e){let i=new Map;for(let r of e)for(let a of[].concat(r.material)){let{programs:n}=t.properties.get(a);if(!n)continue;let o=[...n.values()].map(s=>s.id).sort().join();!E0.has(o)&&!i.has(o)&&i.set(o,r)}return i}var PE=t=>t.filter(e=>T0.get(e)!==R0(e));async function Wu(t,e,{countLimit:i,timeLimit:r,nextStep:a,runPortion:n,isStale:o,opening:s,cold:l}){let c=0;for(;c<t.length;){if(await a(),o())return;await n(h=>{s&&(h=0);let d=performance.now(),u=0;for(;c<t.length&&!o();){let p=l?.has(t[c]);if(p&&u||(e(t[c++]),p||s&&u>=5))return;let f=performance.now()-d;if(f>Math.max(r,h)||++u>=i&&f>=h)return}})}}async function A0({renderer:t,roots:e,camera:i,isPhone:r,opening:a,nextStep:n,inFrame:o,afterFrame:s,isStale:l=()=>!1}){let c=e.flatMap(RE),h={nextStep:n,isStale:l,opening:a},d=()=>{let v=PE(c);if(a){let g=new Map;for(let m of v)for(let y of[].concat(m.material))!g.has(y)&&!t.properties.get(y).programs?.size&&g.set(y,m);h.cold=new Set(g.values())}return v},u=new ii,p=v=>g=>{v(g),T0.set(g,R0(g))};if(r){if(await Wu([...CE(t,c)],([v,g])=>{b0??=Pa(t,!0),w0(t,g,i,b0),E0.add(v)},{...h,runPortion:s,countLimit:1,timeLimit:0}),l())return;await Wu(d(),p(v=>AE(t,v,u)),{...h,runPortion:o,countLimit:28,timeLimit:6});return}if(await M0(t,c,n),l())return;let f=new Ct(4,4,cr(t));await Wu(d(),p(v=>w0(t,v,u,f)),{...h,runPortion:v=>v(0),countLimit:28,timeLimit:6}),f.dispose()}var LE=600,IE={time:lt?8:12,pixels:12e5},DE={time:lt?30:12,pixels:1/0},FE=6,Gl=class{constructor(e){this.app=e,this.canvas=Me("#scene");try{this.renderer=new Df({canvas:this.canvas,antialias:lt,powerPreference:"high-performance"})}catch(n){throw document.body.dataset.mode="no-webgl",startupGuard.stop(),n}this.renderer.toneMapping=Ls,this.renderer.toneMappingExposure=1.12,this.renderer.debug.checkShaderErrors=!1,this.canvas.addEventListener("webglcontextlost",n=>{n.preventDefault();let o;try{e.mode!=="loading"&&(o=e.selectedFloor)}catch{}startupGuard.handleContextLoss(o)}),this.scene=new ea,this.camera=new ii(30,1,1,9e3),this.postProcessing=lt?null:Xf(this.renderer),this.width=0,this.height=0,this.pixelRatio=Math.min(devicePixelRatio||1,lt?1.5:Hr?1.25:1.5),startupGuard.isReduced&&(this.pixelRatio=Math.min(this.pixelRatio,1)),this.ratioCap=9,this.getRatioCap=m0(),this.cullFlight=g0(),addEventListener("resize",()=>this.resize()),this.frameWork=[],this.isBusyFrame=!1,this.hasFrame=!1,this.resize();let i=()=>e.mode==="flight"||this.isBusyFrame,r=ku({waitFrame:lt?()=>new Promise(requestAnimationFrame):aa,isPaused:i,isCovered:()=>e.opening||lt&&!window.READY||e.flights?.isHolding,getInterval:()=>lt&&window.READY&&e.mode==="tower"&&!e.flights.isHolding?4:1,getPortion:()=>e.opening?v0:window.READY?IE:DE});this.isOccupied=()=>document.hidden||startupGuard.isStopped||i()||e.mode!=="tower"||!!e.loader.currentLoad||!!e.input.drag||r.isBusy(),this.untilQuiet=async()=>{for(;this.isOccupied();)await aa()};let a=ku({waitFrame:lt?()=>new Promise(requestAnimationFrame):aa,isPaused:this.isOccupied,isCovered:()=>!1,getInterval:()=>FE});this.nextQuietStep=a.nextStep,this.isAfterQuietStep=a.isAfterStep,this.nextStep=r.nextStep,this.nextPortion=r.nextPortion,this.isPreparing=r.isBusy,this.extraTime=r.extraTime,this.needsResize=!1}currentRatio(){return Math.min(this.pixelRatio,this.ratioCap)}resize(){let{app:e}=this;this.renderer.setPixelRatio(this.currentRatio()),(this.width!==innerWidth||this.height!==innerHeight)&&(this.width=innerWidth,this.height=innerHeight,this.renderer.setSize(this.width,this.height,!1)),this.hasFrame=!1,this.postProcessing&&this.postProcessing.size(Math.floor(this.width*this.pixelRatio),Math.floor(this.height*this.pixelRatio)),e.apartment&&this.prepareReflections(e.apartment),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),e.framesToDraw=2}async compileForScreen(e,i){let r=new Map;e.traverse(n=>{n.material&&r.set(n.material,n)}),await i();let a=performance.now();for(let n of r.values()){let o=this.renderer.info.programs.length;this.renderer.compile(n,this.camera,this.scene),(this.renderer.info.programs.length!==o||performance.now()-a>3)&&(await i(),a=performance.now())}await bn(this.renderer.compileAsync(e,this.camera,this.scene),15e3)}async compileShaders(e=this.scene,{isQuiet:i=!1}={}){let r=i?this.nextQuietStep:this.nextStep;if(lt&&e!==this.scene&&window.READY)return this.compileForScreen(e,r);let a=this.postProcessing?this.postProcessing.target:null;if(e!==this.scene&&window.READY){let o=new Map;e.traverse(c=>{c.material&&o.set(c.material,c)}),await r();let s=this.renderer.info.programs.length,l=performance.now();for(let c of o.values())this.renderer.setRenderTarget(a),this.renderer.compile(c,this.camera,this.scene),this.renderer.setRenderTarget(null),(this.renderer.info.programs.length>s||performance.now()-l>3)&&(await r(),s=this.renderer.info.programs.length,l=performance.now())}this.renderer.setRenderTarget(a);let n=this.renderer.compileAsync(e,this.camera,this.scene);this.renderer.setRenderTarget(null),await bn(n,15e3)}drawBeforeShow(e,i,{isQuiet:r=!1}={}){return A0({renderer:this.renderer,roots:e,camera:this.camera,isPhone:lt,opening:this.app.opening,nextStep:r?this.nextQuietStep:this.app.opening&&!lt?this.nextPortion:this.nextStep,inFrame:a=>this.inFrame(a,r),afterFrame:a=>this.afterFrame(a,r),isStale:i})}finishGpuWork(e){return kl(this.renderer.getContext(),aa,LE,e)}prepareReflections(e){e.mirrors?.resize(this.width*this.pixelRatio,this.height*this.pixelRatio),e.resizeReflections(this.width*this.pixelRatio,this.height*this.pixelRatio)}setInteriorExposure(e){this.renderer.toneMappingExposure=bt(1.12,.86,e),this.postProcessing&&(this.postProcessing.strength=bt(.34,.13,e))}inFrame(e,i=!1){return this.addFrameWork({work:e,isQuiet:i,isLate:!1})}afterFrame(e,i=!1){return this.addFrameWork({work:e,isQuiet:i,isLate:!0})}addFrameWork(e){return this.app.framesToDraw=Math.max(this.app.framesToDraw,1),new Promise((i,r)=>{this.frameWork.push({...e,resolve:i,reject:r})})}findFrameWork(...e){return this.frameWork.findIndex(({isQuiet:i,isLate:r})=>e.includes(r)&&(!i||!this.isOccupied()))}get hasFrameWork(){return!this.isBusyFrame&&this.findFrameWork(!1,!0)>=0}doFrameWork(e){if(!this.frameWork.length||this.isBusyFrame||this.app.mode==="flight")return!1;let i=this.findFrameWork(e);if(i<0)return!1;let[{work:r,resolve:a,reject:n}]=this.frameWork.splice(i,1);try{a(r(this.extraTime()))}catch(o){n(o)}return this.frameWork.length&&(this.app.framesToDraw=Math.max(this.app.framesToDraw,2)),!0}drawFrame(){let{app:e}=this,i=this.doFrameWork(!1);e.apartment&&e.apartment.fire&&e.apartment.root.visible&&e.apartment.fire.prepareDraw(this.renderer,this.camera,e.mode==="apartment"?e.navigation.isVisible:null),e.building.uniforms.uPixelSize.value=2*Math.tan(this.camera.fov*Math.PI/360)/(this.height*this.currentRatio()),e.building.beforeDraw(this.camera),!lt&&e.apartment&&e.apartment.root.visible&&(e.mode==="apartment"||e.mode==="flight"&&e.flight&&e.flight.isNearWindow)&&e.apartment.reflect(this.scene,this.camera,e.building.root,this.width*this.pixelRatio,this.height*this.pixelRatio);let r=e.apartment?.mirrors;if(r){let a=e.mode==="apartment"&&e.apartment.root.visible&&(!lt||e.loop.ratioGuard.mirrorsEnabled),n=this.currentRatio();r.render(this.scene,this.camera,e.apartment.root,e.navigation?.isVisible,this.width*n,this.height*n,a)&&(e.framesToDraw=Math.max(e.framesToDraw,2))}try{this.postProcessing?this.postProcessing.render(this.scene,this.camera):this.renderer.render(this.scene,this.camera)}finally{r?.reset()}this.hasFrame=!0,!i&&this.findFrameWork(!0)>=0&&Aa(0).then(()=>this.doFrameWork(!0))}};function C0(t){let e=document.querySelector("#apartment-card"),i=e.querySelector("#card-summary"),[r,a]=i.querySelectorAll("b,span"),n=document.createElement("span");r.append(n,i.querySelector("svg"));let o=h=>{e.classList.toggle("open",h),i.setAttribute("aria-expanded",h)};i.addEventListener("click",()=>o(!e.classList.contains("open"))),t.addEventListener("pointerdown",()=>o(!1)),addEventListener("keydown",h=>{h.key==="Escape"&&o(!1)}),new MutationObserver(()=>{document.body.dataset.mode!=="tower"&&o(!1)}).observe(document.body,{attributes:!0,attributeFilter:["data-mode"]}),e.setAttribute("aria-live","off");let s=document.createElement("span");s.id="choice-status",s.setAttribute("role","status"),document.body.append(s);let l=document.createElement("span");l.className="availability";let c=document.createElement("strong");return i.append(l,c),(h,d,u,p,f)=>{n.textContent="«"+d.name+"»",a.textContent=d.area+" м² · "+u,l.textContent=h===35?"":f,i.setAttribute("aria-label",[h===35?"35–36":h,d.name,a.textContent,l.textContent,p].filter(Boolean).join(", ")),c.textContent=p}}var Vl=class{constructor(e){this.app=e,this.shownFloor=0,this.updatePhoneCard=C0(e.stage.canvas)}show(e){let{app:i}=this;this.shownFloor=e;let r=i.selection.layoutOf(e),a=Nt[r],n=i.selection.unitOn(e),o=i.building.metersAboveWater(wt(e)),s=n.isAvailable?r==="penthouse"?"Свободен":"Свободна":r==="penthouse"?"Продан":"Продана",l=i.loader.details[r]?_l(e,i.selection.terraceAreaOn(e),r):n.area+" м²",c=lg(e);Me("#card-floor").textContent=Oa(e)+", "+o+" "+cg(o,"метр","метра","метров")+" над водой",Me("#card-availability").textContent=c,Me("#card-layout").textContent="«"+a.name+"», "+a.summary.replace(/^./,d=>d.toLocaleLowerCase("ru"));let h=n.isAvailable?i.selection.priceOn(e):"";Me("#card-price").textContent=l+`
`+[s,h].filter(Boolean).join(" · "),this.updatePhoneCard(e,a,s,h,c),i.building.uniforms.uChosenSpan.value.set(...r==="penthouse"?[0,Qe]:hi[r].span),Me("#apartment-card").classList.add("active"),this.updateEnterButton()}updateEnterButton(){let{app:e}=this,i=Me("#enter-button"),r=e.selection.layoutOf(e.selectedFloor),a=e.flights.isWaiting;i.disabled=this.shownFloor!==e.selectedFloor,i.setAttribute("aria-busy",a&&!i.disabled),i.textContent=i.disabled?"Выбрать этаж":a?"Готовим квартиру":e.loader.state.hasFailed&&e.loader.state.floor===e.selectedFloor&&e.loader.state.layoutId===r?"Повторить":"Зайти в квартиру"}};function P0(t,e,i,r){t.replaceChildren(),t.setAttribute("viewBox",e.facesCity?e.entry.position[0]>0?"-4 -29.3 24 17.5":"-20 -29.3 24 15":e.entry.position[0]>0?"-4 -14.3 24 21.6":"-20 -18.4 18 25.6");let a=(l,c)=>{let h=document.createElementNS(t.namespaceURI,l);for(let[d,u]of Object.entries(c))h.setAttribute(d,u);return t.append(h),h},n=([l,c,h,d],u)=>a("rect",{x:l,y:-d,width:c-l,height:d-h,fill:"#fff4ea",opacity:u}),o=i.outline.map(([l,c])=>[l,-c].join(",")).join(" ");a("polygon",{points:o,fill:"#ffc9b8",opacity:.21});for(let l of Object.values(e.rooms)){for(let h of l.bounds)n(h,.11);let c=a("title",{});c.textContent=l.name+" · "+l.description,t.lastChild.previousSibling.append(c)}for(let l of[...e.obstacles,...i.planters])n(l,.34);for(let l of e.walls)n(l,1);for(let[l,c,h,d]of e.glass)a("line",{x1:l,y1:-c,x2:h,y2:-d,stroke:"#ffc9b8","stroke-width":.12});t.onclick=l=>{let c=new DOMPoint(l.clientX,l.clientY).matrixTransform(t.getScreenCTM().inverse());r(i.nearestFree(c.x,-c.y))};let s=a("g",{});return s.innerHTML='<path d="M0 0L-1-2Q0-2.5 1-2Z" fill="#ffc9b8"/><circle r=".42" fill="#fff"/>',s}var Wl=class{constructor(e){this.app=e,this.finishIndex=0,this.connectRoomScroll(),new ResizeObserver(([i])=>{let r=i.contentRect.height;document.body.style.setProperty("--caption-height",Math.ceil(r)+"px")}).observe(Me("#room-caption")),new ResizeObserver(([i])=>{let r=i.borderBoxSize?.[0]?.blockSize||i.target.offsetHeight;document.body.style.setProperty("--map-height",Math.ceil(r)+"px")}).observe(Me("#floor-plan")),this.roomTextTimer=null,Rr.forEach((i,r)=>{let a=document.createElement("button");a.innerHTML=`<i style="background:conic-gradient(${i.swatches[0]} 0 33%,${i.swatches[1]} 0 66%,${i.swatches[2]} 0)"></i><span>${i.name}</span>`,a.setAttribute("aria-label","Отделка: "+i.name),a.title=i.name,a.onclick=()=>{e.mode!=="apartment"||e.isLeaving||e.apartment.details.grid||(this.finishIndex=e.selection.chosenFinishes[e.selection.paletteOf(e.apartment.layoutId)]=r,e.apartment.finish(r),this.markFinish(),getComputedStyle(a.lastChild).display==="none"&&Ki(`Отделка «${this.finishName(r)}»`,2e3),e.framesToDraw=2)},Me("#finish-buttons").append(a)}),this.planMarker=null}connectRoomScroll(){let e=Me("#room-buttons"),i=Me("#room-bar"),r=Me("#rooms-previous"),a=Me("#rooms-next"),n=()=>{let o=e.scrollWidth-e.clientWidth;r.disabled=e.scrollLeft<1,a.disabled=e.scrollLeft>=o-1,i.classList.toggle("scrolling",o>1)};for(let[o,s]of[[r,-1],[a,1]])o.onclick=()=>e.scrollBy({left:s*e.clientWidth*.8,behavior:Et?"instant":"smooth"});e.addEventListener("scroll",n,{passive:!0}),new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{childList:!0}),document.fonts.ready.then(n)}showRoom(e){let{app:i}=this;i.currentRoom=e,i.apartment?.stream?.setFocus(e);let r=i.roomViews[e],a=()=>{Me("#room-address").textContent=`${Oa(i.selectedFloor)}, «${Nt[i.apartment.layoutId].name}», ${i.selection.unitOn(i.selectedFloor).area} м²`,Me("#room-address").dataset.floor=i.selectedFloor,Me("#room-name").textContent=r.name,Me("#room-description").textContent=r.description,Me("#room-caption").classList.remove("switching")};clearTimeout(this.roomTextTimer),!Et&&i.mode==="apartment"&&Me("#room-address").dataset.floor===String(i.selectedFloor)&&Me("#room-name").textContent&&Me("#room-name").textContent!==r.name?(Me("#room-caption").classList.add("switching"),this.roomTextTimer=setTimeout(a,240)):a(),document.querySelectorAll("#room-buttons button").forEach(n=>{let o=n.dataset.room===e;n.classList.toggle("active",o),n.setAttribute("aria-pressed",o),o&&Me("#room-buttons").scrollWidth>Me("#room-buttons").clientWidth&&Me("#room-buttons").scrollTo({left:n.offsetLeft-(Me("#room-buttons").clientWidth-n.offsetWidth)/2,behavior:Et?"instant":"smooth"})}),this.updateOffer()}roomPriority(e){let{app:i}=this;if(e==="terrace")return 3;let r=i.roomViews[e].name;return r==="Гостиная"?0:r.startsWith("Кухня")?1:2}renderRoomButtons(){let{app:e}=this;if(e.apartment.details.levels)return e.twoLevel.openRoomButtons();e.twoLevel.clear();let i=Me("#room-buttons");i.innerHTML="";let r=Object.keys(e.roomViews).filter(a=>!/коридор|холл|прихожая|гардероб/i.test(e.roomViews[a].name)).sort((a,n)=>this.roomPriority(a)-this.roomPriority(n));for(let a of r){if(!e.roomViews[a])continue;let n=document.createElement("button");n.textContent=e.roomViews[a].name,n.dataset.room=a,n.onclick=()=>{e.isLeaving||(e.walker.walkTo(e.roomViews[a].position,null,e.roomViews[a].lookAt),Ji())},i.append(n)}}labelFinishes(){let{app:e}=this;return[...Me("#finish-buttons").children].forEach((i,r)=>{let a=e.apartment.details.interior?.finishes?.[r]||Rr[r];i.lastChild.textContent=a.name,i.title=a.name,i.setAttribute("aria-label","Отделка: "+a.name),i.firstChild.style.background=`conic-gradient(${a.swatches[0]} 0 33%,${a.swatches[1]} 0 66%,${a.swatches[2]} 0)`})}finishName(e){let{app:i}=this;return(i.apartment.details.interior?.finishes?.[e]||Rr[e]).name}markFinish(){return[...Me("#finish-buttons").children].forEach((e,i)=>{e.classList.toggle("active",this.finishIndex===i),e.setAttribute("aria-pressed",this.finishIndex===i)})}updateOffer(){let{app:e}=this,i=!e.selection.unitOn(e.selectedFloor).isAvailable,r=i?e.selection.nearestAvailableFloor():0,a=Me("#request-button");e.pageControls.priceLine.textContent=i?"Продана":e.selection.priceOn(e.selectedFloor),a.disabled=i&&!r,r?a.innerHTML=`<b>Посмотреть на ${r}-м этаже</b> <small>${e.selection.priceOn(r)}</small>`:a.textContent=i?"Нет свободных квартир":"Хочу эту квартиру"}moveToFloor(e){let{app:i}=this;!e||i.mode!=="apartment"||i.isLeaving||(i.isLeaving=!0,i.input.pressedKeys.clear(),i.input.cancelGesture(),Ji(),i.pageControls.fadeThrough(()=>{i.isLeaving=!1,i.mode==="apartment"&&(i.floors.buttons[i.selectedFloor].classList.remove("active"),i.selectedFloor=i.orbit.floor=e,i.floors.buttons[e].classList.add("active"),Me("#floor-slider").value=e,Me("#floor-slider").setAttribute("aria-valuetext",Oa(e)),Me("#floor-display").textContent=e,i.selection.chosenFinishes[i.selection.paletteOf(i.apartment.layoutId)]??=this.finishIndex,i.useApartment(i.apartment),i.building.uniforms.uOpenFloor.value=e,i.walker.moveTo(...i.navigation.nearestFree(i.walker.x,i.walker.y)),this.showRoom(i.viewpoints.roomAt(i.walker.x,i.walker.y)),i.framesToDraw=3,Ki(`Вы на ${e}-м этаже`,2600))}))}drawPlan(){let{app:e}=this;if(e.apartment.details.levels){this.planMarker=e.twoLevel.openPlan();return}this.planMarker=P0(Me("#floor-plan svg"),e.apartment.details,e.navigation,i=>{e.isLeaving||(e.walker.walkTo(i),Ji())})}moveMarker({cameraX:e,cameraY:i,yaw:r}){let a=(r*180/Math.PI).toFixed(1);this.planMarker?.setAttribute("transform",`translate(${e.toFixed(2)} ${(-i).toFixed(2)}) rotate(${a})`)}};var Xl=class{constructor(e){this.mask=document.createElement("div"),this.mask.id="city-mask",this.mask.setAttribute("aria-hidden","true"),this.layer=document.createElement("div"),this.layer.id="city-marks",this.marks={};for(let i of e.children){let r=document.createElement("span");r.textContent=i.textContent,r.className=i.className,this.marks[i.textContent]=r,this.layer.append(r)}this.mask.append(this.layer),e.after(this.mask),new MutationObserver(i=>{for(let{target:r}of i)this.marks[r.textContent].className=r.className}).observe(e,{subtree:!0,attributes:!0,attributeFilter:["class"]})}move(e,i){let r=Math.round(i)-12;r===this.edge&&e===this.left||(this.mask.style.transform="translate("+e+"px,"+r+"px)",this.layer.style.transform="translateY("+-r+"px)",this.edge=r,this.left=e)}};var jl=class{constructor(e,i,r,a,n){this.ink=a,this.place=n,this.column=e,this.buttons=i,this.slider=r,this.rows=[]}update(e,i,r){let{position:a,target:n,fov:o,offsetX:s,offsetY:l}=e,c=[i,r,a.x,a.y,a.z,n.x,n.y,n.z,o,s,l,this.place?.roofs];if(this.key&&c.every((_,b)=>_===this.key[b]))return;this.key=c;let h=Qg(e),d=Math.hypot(a.x-n.x,a.z-n.z),u=[12*(a.x-n.x)/d,12*(a.z-n.z)/d,0,0],p=i/r,f=Math.round(Math.min(i-(i<=760?106:102),i/2-s+r*(p<.8?.1:p<1.25?.14:.16)));f!==this.left&&(this.column.style.transform="translateX("+f+"px)"),this.left=f;let v=r/3200,g=[r,o,l,a.y,n.y,n.x,n.z],m=this.profile&&g.every((_,b)=>_===this.profile[b])&&n.x===0&&n.z===0&&Math.abs(d-this.radius)<1e-9;if(this.ink){let _=f-i/2+s+18,b=this.place.roofs;(!m||this.roofs!==b||_!==this.columnX||Math.hypot(u[0]-this.front[0],u[1]-this.front[1])>.04)&&(this.roofs=b,this.columnX=_,this.front=u,this.edge=Pg(h,u,b,_,v,l)),this.ink.move(f,this.edge)}if(!m){this.radius=d,this.profile=g;for(let _=2;_<=36;_++){let b=h(u,wt(_))[1]*v-l;if(this.rows[_]===b)continue;this.rows[_]=b;let w="translateY("+b+"px) translateY(-50%)";this.buttons[_].style.transform=w,this.ink&&(this.ink.marks[_].style.transform=w)}}let y=this.rows[36]-12,M="translate("+(f-10)+"px,"+y+"px) scaleY("+(this.rows[2]+12-y)/r+")";this.range!==M&&(this.slider.style.transform=M),this.range=M}nearest(e){let i=2;for(let r=3;r<=36;r++)Math.abs(e-this.rows[r])<Math.abs(e-this.rows[i])&&(i=r);return i}};var ql=class{constructor(e){this.app=e,this.hoveredFloor=-1;let i=matchMedia("(max-width:760px),(max-height:500px),(pointer:coarse)");this.buttons={};{let o=Me("#floor-buttons");for(let s=36;s>=2;s--){let l=document.createElement("button");l.textContent=s,l.setAttribute("aria-label",xl(s)==="penthouse"?`Этаж ${s}, единый пентхаус на ${yl(s)} этажах`:`Этаж ${s}`),Gr[s].freeCount||(l.className="sold"),l.onpointermove=()=>{!i.matches&&!this.gridOpen&&this.hover(s)},l.onmouseleave=()=>this.hover(-1),l.onclick=()=>{this.select(s),this.gridOpen&&this.setGrid(!1,!0)},o.append(l),this.buttons[s]=l}}let r=Me("#floor-slider"),a=Me("#floor-buttons");this.scale=new jl(a,this.buttons,r,new Xl(a),e.building.place);let n=Me("#floor-toggle");i.addEventListener("change",()=>{this.gridOpen&&this.setGrid(!1)}),this.setGrid=(o,s=!1)=>{this.gridOpen=o,Me("#floor-panel").classList.toggle("open",o),n.setAttribute("aria-expanded",o),s&&(o?this.buttons[e.selectedFloor]:n).focus({preventScroll:!0})},n.onclick=()=>this.setGrid(!this.gridOpen,!0),addEventListener("keydown",o=>{o.key==="Escape"&&this.gridOpen&&(o.stopImmediatePropagation(),this.setGrid(!1,!0))},!0),addEventListener("pointerdown",o=>{this.gridOpen&&!Me("#floor-panel").contains(o.target)&&this.setGrid(!1)},!0),new MutationObserver(()=>{this.gridOpen&&e.mode!=="tower"&&this.setGrid(!1)}).observe(document.body,{attributes:!0,attributeFilter:["data-mode"]}),r.max=ha(36),r.oninput=o=>this.select(+o.target.value),Me("#floor-up").onclick=()=>this.select(e.selectedFloor+1),Me("#floor-down").onclick=()=>this.select(e.selectedFloor-1)}hover(e){let{app:i}=this;e=e>0?ha(e):e,e!==this.hoveredFloor&&(this.buttons[this.hoveredFloor]&&this.buttons[this.hoveredFloor].classList.remove("hovered"),this.hoveredFloor=e,this.buttons[e]&&this.buttons[e].classList.add("hovered"),i.building.uniforms.uHotFloor.value=e>0?e:i.selectedFloor,Me("#floor-display").textContent=i.twoLevel.floorText(e>0?e:i.selectedFloor),i.twoLevel.highlightButtons(this.buttons,i.selectedFloor),lt||i.card.show(e>0?e:i.selectedFloor),i.framesToDraw=2)}select(e){let{app:i}=this;if(i.mode==="flight"||i.mode==="apartment"){Me("#floor-slider").value=i.selectedFloor;return}e=ha(ot(e,2,36)),i.twoLevel.highlightButtons(this.buttons,e),this.buttons[i.selectedFloor]&&this.buttons[i.selectedFloor].classList.remove("active"),e!==i.selectedFloor&&i.flights.cancelWaiting(),i.selectedFloor=e,i.selection.updateDoor(),this.buttons[e].classList.add("active"),Me("#floor-slider").value=e,Me("#floor-slider").setAttribute("aria-valuetext",Oa(e)),Me("#floor-display").textContent=i.twoLevel.floorText(e),i.building.uniforms.uHotFloor.value=e,i.card.show(e),i.orbit.idleTime=Math.max(i.orbit.idleTime,0),i.orbit.isTurning=!1,i.loader.schedulePreload(),i.framesToDraw=2}};var Ba=t=>{let e=/^#\d+$/.test(location.hash)?+location.hash.slice(1):0;return e>=2&&e<=t?e:0},L0=(t,e)=>Ba(t)||e;function I0({floorButtons:t,topFloor:e,reducedMotion:i,getFloor:r,getMode:a,getFlight:n,isLeaving:o,isWaiting:s,leaveApartment:l,enterApartment:c,turnBack:h,selectFloor:d,closeFacade:u}){let p=Me("#request-dialog"),f=()=>!!history.state?.isApartment,v=()=>document.body.classList.toggle("leaving",a()==="apartment"&&o()),g=()=>{l(),v()},m=()=>{if(Ba(e)!==r())try{history.replaceState(history.state,"","#"+r())}catch{}},y=()=>{m();try{history.pushState({isApartment:1},"","#"+r())}catch{}},M=Ba(e),_=f(),b=!1,w=!1,E=()=>s()||a()==="apartment"||a()==="flight"&&n()?.isInward&&!n().isReturning;_&&history.back();let x=()=>{w||_||(E()?f()||y():f()&&(w=!0,history.back()))};addEventListener("popstate",()=>{if(_){if(_=!1,M)try{history.replaceState(null,"","#"+M)}catch{}return}if(w){w=!1,E()&&!f()?y():a()==="tower"&&m();return}let F=a();if(p.open){p.close(),!f()&&F==="apartment"&&y();return}if(f())F==="tower"&&(Ba(e)&&d(Ba(e)),c());else if(F==="apartment")o()?b=!0:g();else{h();let G=Ba(e);F==="tower"&&G&&G!==r()&&d(G)}});let S=F=>Me(F).focus({preventScroll:!0});new MutationObserver(F=>{let G=a(),W=F[0].oldValue;v(),!(G==="loading"||G==="no-webgl"||G===W)&&(x(),G==="tower"&&(u(),b=!1,W==="flight"&&(m(),requestAnimationFrame(()=>{a()==="tower"&&S("#enter-button")}))),G==="apartment"&&S("#room-name"))}).observe(document.body,{attributes:!0,attributeFilter:["data-mode"],attributeOldValue:!0});let A=Me("#floor-buttons");for(let F in t)t[F].classList.contains("sold")&&t[F].setAttribute("aria-label",`Этаж ${F}, продано`);let R,D=()=>{for(let F in t){let G=t[F].classList.contains("active");t[F].getAttribute("aria-pressed")!==String(G)&&t[F].setAttribute("aria-pressed",G),t[F].tabIndex=G&&+F===r()?0:-1}clearTimeout(R),a()==="apartment"?m():R=setTimeout(()=>{a()==="tower"&&(Ba(e)||r()!==ra)&&m()},400)};new MutationObserver(D).observe(A,{subtree:!0,attributes:!0,attributeFilter:["class"]}),D(),A.addEventListener("keydown",F=>{let G=A.parentElement.classList.contains("open")?7:1,W={ArrowUp:G,ArrowDown:-G,ArrowLeft:1,ArrowRight:-1}[F.key];if(!W||a()!=="tower")return;F.preventDefault(),F.stopPropagation();let X=Math.min(e,Math.max(2,Number(F.target.textContent)+W));d(X),t[X].focus()}),addEventListener("keydown",F=>{F.key!=="Escape"||p.open||(h(),v())}),Me("#exit-button").addEventListener("click",v),Me(".logo").addEventListener("click",F=>{if(!(F.metaKey||F.ctrlKey||F.shiftKey)){if(a()==="apartment")g();else if(!h())return;F.preventDefault()}}),Me("#room-name").tabIndex=Me("#request-dialog .success-message").tabIndex=-1;let B=document.createElement("p");B.id="room-price",Me("#room-address").after(B);let N=document.createElement("div");return N.id="shade",document.body.append(N),{priceLine:B,syncHistory:x,fadeThrough(F){let G=()=>{F(),b?(b=!1,g()):a()==="apartment"&&S("#room-name")};if(i){G();return}N.classList.add("active"),setTimeout(()=>{G(),setTimeout(()=>N.classList.remove("active"),90)},260)}}}var Yl=class{constructor(e){this.app=e;let i=Me("#phone-input"),r=a=>{i.setCustomValidity(a),i.ariaInvalid=String(!!a),Me("#phone-error").textContent=a};Me("#request-button").onclick=()=>{if(!(e.mode!=="apartment"||e.isLeaving)){if(!e.selection.unitOn(e.selectedFloor).isAvailable){e.panel.moveToFloor(e.selection.nearestAvailableFloor());return}Me("#request-summary").innerHTML="";for(let[a,n]of[[Nt[e.apartment.layoutId].floors?"Этажи":"Этаж",yl(e.selectedFloor)],["Планировка",`${Nt[e.apartment.layoutId].name}, ${Nt[e.apartment.layoutId].summary}`],["Площадь",_l(e.selectedFloor,e.selection.terraceAreaOn(e.selectedFloor),e.apartment.layoutId)],...e.apartment.details.interior?.finishes?.length>1?[["Отделка",e.panel.finishName(e.panel.finishIndex)]]:[],["Цена",e.selection.priceOn(e.selectedFloor)]]){let o=document.createElement("dt"),s=document.createElement("dd");o.textContent=a,s.textContent=n,Me("#request-summary").append(o,s)}Me("#request-dialog form").reset(),r(""),e.input.pressedKeys.clear(),Me("#request-dialog").classList.remove("sent"),Me("#request-dialog").showModal()}},Me("#request-dialog").addEventListener("close",()=>{Me("#phone-input").value="",e.framesToDraw=2}),Me("#request-dialog .close-button").onclick=()=>Me("#request-dialog").close(),i.oninput=()=>r(""),Me("#request-dialog form").onsubmit=a=>{a.preventDefault();let n=i.value.replace(/\D/g,"");if(n.length<10||n.length>15||!/^\s*\+?[\d\s()–-]+$/.test(i.value)){r("Введите номер полностью, от 10 до 15 цифр"),i.focus();return}i.value="",Me("#request-dialog").classList.add("sent"),Me("#request-dialog .success-message").focus()}}};var Zl=96,Xu=new WeakMap,ju=new Ke,Nn=new ir,D0=new ki;function OE({attributes:{position:t},index:e}){let{array:i,itemSize:r}=t,a=e?e.array:Uint32Array.from({length:t.count},(o,s)=>s),n=new Float32Array(Math.ceil(a.length/(3*Zl))*6);for(let o=0;o<n.length;o+=6)n.fill(1/0,o,o+3),n.fill(-1/0,o+3,o+6);for(let o=0;o<a.length;o++){let s=Math.floor(o/(3*Zl))*6,l=a[o]*r;for(let c=0;c<3;c++){let h=i[l+c];h<n[s+c]&&(n[s+c]=h),h>n[s+3+c]&&(n[s+3+c]=h)}}return{indices:a,packs:n}}function NE(t,e,i){let{array:r,itemSize:a}=e.attributes.position;Xu.has(e)||Xu.set(e,OE(e));let{indices:n,packs:o}=Xu.get(e),{x:s,y:l,z:c}=Nn.origin,{x:h,y:d,z:u}=Nn.direction,[p,f,v]=[1/h,1/d,1/u],g=t.material.side===pt,m=null;for(let y=0,M=0;y<o.length;y+=6,M+=3*Zl){let _=(o[y]-s)*p,b=(o[y+3]-s)*p,w=(o[y+1]-l)*f,E=(o[y+4]-l)*f,x=(o[y+2]-c)*v,S=(o[y+5]-c)*v,A=Math.max(Math.min(_,b),Math.min(w,E),Math.min(x,S),0),R=Math.min(Math.max(_,b),Math.max(w,E),Math.max(x,S),i);if(A>R)continue;let D=Math.min(M+3*Zl,n.length);for(let B=M;B<D;B+=3){let N=n[B]*a,F=n[B+1]*a,G=n[B+2]*a,[W,X,k]=[r[N],r[N+1],r[N+2]],H=r[F]-W,V=r[F+1]-X,q=r[F+2]-k,J=r[G]-W,he=r[G+1]-X,ce=r[G+2]-k,z=V*ce-q*he,Z=q*J-H*ce,K=H*he-V*J,de=-(h*z+d*Z+u*K);if(g?de===0:de<=0)continue;let be=s-W,le=l-X,Ae=c-k,oe=(be*z+le*Z+Ae*K)/de;if(oe<0||oe>=i)continue;let ae=le*u-Ae*d,me=Ae*h-be*u,Ce=be*d-le*h,Le=(J*ae+he*me+ce*Ce)/de,De=-(H*ae+V*me+q*Ce)/de;Le<0||De<0||Le+De>1||(i=oe,m={distance:oe,normal:[z,Z,K]})}}return m}function Uo(t,e){let i=null,r=a=>{if(!a.visible)return;let{geometry:n,material:o}=a;if(a.isMesh&&!o.transparent&&(n.boundingSphere||n.computeBoundingSphere(),D0.copy(n.boundingSphere).applyMatrix4(a.matrixWorld),t.intersectsSphere(D0))){ju.copy(a.matrixWorld).invert(),Nn.origin.copy(t.origin).applyMatrix4(ju),Nn.direction.copy(t.origin).add(t.direction).applyMatrix4(ju),Nn.direction.sub(Nn.origin);let s=NE(a,n,i?.distance??1/0);s&&(i={...s,object:a})}for(let s of a.children)r(s)};return r(e),i?{object:i.object,distance:i.distance,point:t.at(i.distance,new O),normal:new O(...i.normal).transformDirection(i.object.matrixWorld)}:null}var UE={turn:1.25,follow:.072},zE={turn:1.5,follow:.03},BE=new O(0,-1,0),$l=6,F0=10,qu=8,HE=.75,O0=1.55,kE=.3,Kl=class{constructor(e){this.app=e,this.pressedKeys=new Set,this.WALK_KEYS={KeyW:"w",ArrowUp:"w",KeyS:"s",ArrowDown:"s",KeyA:"a",KeyD:"d"},this.TURN_KEYS={ArrowLeft:"left",ArrowRight:"right"},addEventListener("keydown",a=>{if(e.opening||Me("#request-dialog").open||a.metaKey||a.ctrlKey)return;let n=a.target===Me("#floor-slider");if(e.mode==="apartment"){if(e.isLeaving)return;this.WALK_KEYS[a.code]&&(this.pressedKeys.add(this.WALK_KEYS[a.code]),a.preventDefault());let o=this.TURN_KEYS[a.code];o&&!a.repeat&&(this.pressedKeys.add(o),e.walker.pressTurn(o==="left"?-1:1)),a.code==="Escape"&&e.flights.leave(),e.framesToDraw=2}else e.mode==="tower"&&!n&&(a.code==="ArrowUp"&&e.floors.select(e.selectedFloor+1),a.code==="ArrowDown"&&e.floors.select(e.selectedFloor-1),a.code==="ArrowLeft"&&e.orbit.turn(-1),a.code==="ArrowRight"&&e.orbit.turn(1),a.code==="Enter"&&a.target===document.body&&(e.floors.hoveredFloor>0&&e.floors.hoveredFloor!==e.selectedFloor&&e.floors.select(e.floors.hoveredFloor),e.flights.enter()))}),addEventListener("keyup",a=>this.pressedKeys.delete(this.WALK_KEYS[a.code]??this.TURN_KEYS[a.code])),addEventListener("blur",()=>this.pressedKeys.clear()),this.raycaster=new wf,this.pointerPosition=new Ee,this.floorMarker=new Ze(new Wh(.13,.165,48),new wi({color:new it(2,1.6,1.4),transparent:!0,opacity:.85,depthWrite:!1})),this.floorMarker.rotation.x=-Math.PI/2,this.floorMarker.visible=!1,this.floorMarker.renderOrder=6,e.stage.scene.add(this.floorMarker),e.building.pickMesh.updateMatrixWorld(),this.drag=null,this.pointers=new Map,this.pinchDistance=0,this.hover=null,this.isMarkerStale=!1;let{canvas:i}=e.stage,r=Me("#floor-slider");r.addEventListener("touchstart",a=>a.preventDefault(),{passive:!1});for(let a of[i,r]){a.addEventListener("pointerdown",n=>{n.button||(a===r&&n.preventDefault(),a.setPointerCapture(n.pointerId),this.beginDrag(n,a===r))}),a.addEventListener("pointermove",n=>{this.pointers.has(n.pointerId)&&this.drag?this.moveGesture(n):a===i&&!Sn&&!this.drag&&this.moveHover(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(n,o=>this.endDrag(o))}i.addEventListener("pointerleave",()=>{e.mode==="tower"&&!this.drag&&e.floors.hover(-1),this.hover=null,this.showMarker(null)}),e.stage.canvas.addEventListener("wheel",a=>{a.preventDefault(),e.mode==="tower"?(e.orbit.targetZoom=ot(e.orbit.targetZoom*(1+a.deltaY*.0011),.42,1),e.orbit.idleTime=0):e.mode==="apartment"&&!e.isLeaving&&((e.walker.path||e.walker.isSettling)&&e.walker.stopWalk(),e.walker.wheelSpeed=ot(e.walker.wheelSpeed-a.deltaY*.012,-2.1,2.1)),e.framesToDraw=2},{passive:!1})}beginDrag(e,i=!1){this.drag?.axis!=="floor"&&(this.pointers.set(e.pointerId,e),this.app.stage.canvas.classList.add("dragging"),this.app.mode==="apartment"&&Ji(),this.drag??={owner:e.pointerId,movement:0,axis:i?"pending":"scene"},this.pointers.size!==1&&(this.drag.axis="scene",this.drag.movement=Math.max(this.drag.movement,$l),this.pinchDistance=this.spread()))}scrub(e){let{app:i}=this;if(i.mode!=="tower")return;let r=ha(i.floors.scale.nearest(e));r!==i.selectedFloor&&i.floors.select(r)}spread(){let[e,i]=[...this.pointers.values()];return Math.hypot(e.clientX-i.clientX,e.clientY-i.clientY)}moveGesture(e){let{app:i,drag:r}=this,a=this.pointers.get(e.pointerId),n=e.clientX-a.clientX,o=e.clientY-a.clientY;if(r.axis==="pending"){if(Math.hypot(n,o)<$l)return;r.axis=Math.abs(n)>=Math.abs(o)?"scene":"floor"}if(this.pointers.set(e.pointerId,e),r.axis==="floor"){this.scrub(e.clientY);return}if(this.pointers.size>1&&i.mode==="tower"){let s=this.spread();s>0&&this.pinchDistance>0&&(i.orbit.targetZoom=ot(i.orbit.targetZoom*this.pinchDistance/s,.42,1)),this.pinchDistance=s,i.framesToDraw=2;return}if(e.pointerId===r.owner&&(r.movement+=Math.abs(n)+Math.abs(o),!(r.movement<$l))){if(i.mode==="tower"){let{orbit:s}=i;s.targetAzimuth=ot(s.targetAzimuth-n*Math.max(.0046,4.6/i.stage.width),s.azimuth-1.1,s.azimuth+1.1),s.targetElevation=ot(s.targetElevation+o*.0022,s.lowestElevation,.34),s.idleTime=0,s.isHeld=!0,s.isTurning=!1}else if(i.mode==="apartment"&&!i.isLeaving){let{turn:s,follow:l}=e.pointerType==="touch"?zE:UE,c=i.stage.camera.fov/i.stage.height*Math.PI*s/180;i.walker.drag(-n*c,o*c,l)}i.framesToDraw=2}}moveHover(e){let{app:i}=this;if(i.mode==="tower"){let r=this.floorUnderPointer(e);i.floors.hover(r),i.stage.canvas.classList.toggle("clickable",r>0)}else i.mode==="apartment"&&(this.hover=e,this.isMarkerStale||this.showMarker(this.spotUnderPointer(e)))}showMarker(e){let{app:i,floorMarker:r}=this;if(e)this.placeMarker(e);else if(!r.visible)return;r.visible=!!e,i.stage.canvas.classList.toggle("clickable",!!e),i.framesToDraw=2}updateMarker(e){e?(this.isMarkerStale=!0,this.showMarker(null)):this.isMarkerStale&&(this.isMarkerStale=!1,this.hover&&!this.drag&&this.showMarker(this.spotUnderPointer(this.hover)))}castRay(e){let{app:i}=this;this.pointerPosition.set(e.clientX/i.stage.width*2-1,1-e.clientY/i.stage.height*2),i.stage.camera.updateMatrixWorld(),this.raycaster.setFromCamera(this.pointerPosition,i.stage.camera)}floorUnderPointer(e){let{app:i}=this;this.castRay(e);let r=this.raycaster.intersectObject(i.building.pickMesh)[0];return r?ha(i.building.floorOfFace(r.faceIndex)):-1}spotUnderPointer(e){let{app:i}=this;this.castRay(e);let r=Uo(this.raycaster.ray,i.apartment.root);if(!r)return null;let{navigation:a}=i,{x:n,y:o,z:s}=r.point,l=[n,11-s,o-wt(i.selectedFloor)];return(r.normal.y<.7?null:a.standAt(...l))??a.stairSpot?.(...l)??null}canSee([e,i,,r=0],a){let{app:n}=this,o=n.viewpoints.toWorld(e,i,r+O0),s=o.distanceTo(a),l=new ir(o,a.clone().sub(o).normalize()),c=Uo(l,n.apartment.root);return!c||c.distance>s-kE}approach(e){let{app:i}=this,{walker:r}=i;this.castRay(e);let a=Uo(this.raycaster.ray,i.apartment.root);if(!a||a.normal.y<-.7&&a.point.y>i.stage.camera.position.y)return;let n=a.point.x,o=11-a.point.z,s=a.point.y-wt(i.selectedFloor),l=[r.cameraX,r.cameraY,r.cameraZone],c=i.navigation.placeNear(l,n,o,s,u=>this.canSee(u,a.point));if(!c)return;let[,,,h=0]=c,d=O0-HE*Math.hypot(c[0]-n,c[1]-o);r.walkTo(c.slice(0,3),null,[n,o,Math.max(s-h,d)])}spotUnderFinger(e){let i=this.spotUnderPointer(e);if(i)return i;let{cameraX:r,cameraY:a}=this.app.walker,n=[];for(let s=0;s<qu;s++){let l=s/qu*Math.PI*2,c=this.spotUnderPointer({clientX:e.clientX+F0*Math.cos(l),clientY:e.clientY+F0*Math.sin(l)});c&&n.push(c)}if(n.length<=qu/2)return null;let o=([s,l])=>Math.hypot(s-r,l-a);return n.sort((s,l)=>o(s)-o(l))[n.length>>1]}placeMarker([e,i,,r=0]){let{app:a}=this,n=a.viewpoints.toWorld(e,i,r+.4),o=Uo(new ir(n,BE),a.apartment.root),s=o?.4-o.distance:0;this.floorMarker.position.copy(n),this.floorMarker.position.y+=(Math.abs(s)<.2?s:0)-.37}cancelGesture(){let{app:e}=this;this.pointers.clear(),this.finishDrag(),e.walker.isDragging=!1,this.hover=null,this.showMarker(null),e.stage.canvas.classList.remove("clickable")}finishDrag(){let{orbit:e,stage:i}=this.app;this.drag=null,i.canvas.classList.remove("dragging"),e.isHeld&&(e.isHeld=!1,e.idleTime=0,Math.abs(e.azimuthSpeed)>.15&&(e.direction=Math.sign(e.azimuthSpeed)))}endDrag(e){let{app:i,drag:r}=this;if(!(!this.pointers.delete(e.pointerId)||!r)){if(!Sn&&i.mode==="apartment"&&(this.hover=e),this.pointers.size){e.pointerId===r.owner&&([r.owner]=this.pointers.keys()),this.pointers.size>1&&(this.pinchDistance=this.spread());return}if(this.finishDrag(),r.axis==="floor"||r.axis==="pending"){e.type==="pointerup"&&this.scrub(e.clientY);return}if(r.movement>=$l){i.mode==="apartment"&&i.walker.release();return}e.type==="pointerup"&&this.tap(e)}}tap(e){let{app:i}=this;if(i.mode==="tower"){let r=this.floorUnderPointer(e);r>0&&(ha(r)===i.selectedFloor?i.flights.enter():i.floors.select(r))}else if(i.mode==="apartment"&&!i.isLeaving){let a=e.pointerType==="touch"?this.spotUnderFinger(e):this.spotUnderPointer(e);a?i.walker.walkTo(a.slice(0,3)):this.approach(e),Ji()}}};var GE="http://www.w3.org/2000/svg",Un=1.5*Math.PI;function N0(t,e,i,r){let a=e.levels[i],n=a.floor,o=M=>M.toFixed(2);t.innerHTML="",t.setAttribute("viewBox","-20 -12.4 40 19.2");let s=(M,_)=>{let b=document.createElementNS(GE,M);for(let w in _)b.setAttribute(w,_[w]);return t.append(b),b},l=(M,_,b,w,E,x=1,S=0)=>s("rect",{x:M,y:-w,width:_-M,height:w-b,fill:E,opacity:x,rx:S}),c=(M,_)=>{let b="",w=-Un-(_-3),E=20+Un+(_-3);for(let x=0;x<=120;x++){let S=w+(E-w)*x/120,[A,R]=VE(S,typeof M=="function"?M(S):M);b+=(x?"L":"M")+o(A)+" "+o(-R)}return b+"Z"};if(s("path",{d:c(M=>Dt((M+Qe)%Qe,n)-.1,a.innerDepth),fill:"#ffc9b8",opacity:.17}),s("path",{d:c(0,a.innerDepth),fill:"#fff4ea",opacity:.1}),a.void){let[M,_,b,w]=a.void,[E,x,S]=a.cutout,A=`M${E-10} 0`;for(let R=0;R<=16;R++){let D=E+(x-E)*R/16;A+=`L${o(D-10)} ${o(Dt(D,n)-S)}`}s("path",{d:A+`L${x-10} 0Z`,fill:"#1d1720",opacity:.75}),l(M,_,b,w,"#1d1720",.75),s("path",{d:`M${M} ${-w}L${_} ${-b}M${_} ${-w}L${M} ${-b}`,stroke:"#fff4ea","stroke-width":.07,opacity:.35})}for(let M of e.obstacles)(M[4]||1)===i+1&&l(M[0],M[1],M[2],M[3],"#fff4ea",.26,.12);for(let[M,_,b]of r)s("rect",{x:-.85,y:-.3,width:1.7,height:.6,rx:.12,fill:"#fff4ea",opacity:.3,transform:`translate(${o(M)} ${o(-_)}) rotate(${o(-b*180/Math.PI)})`});let h=e.stair,[d,u]=h.x,[p,f]=h.y;l(d,u,p,f,"#ffc9b8",.22);let v="";for(let M=1;M<h.profile.length;M++){let[_,b]=h.profile[M-1],[w,E]=h.profile[M];if(E>b)for(let x=0;x<=9;x+=1.5)v+=`M${d} ${o(-(_+(w-_)*x/9))}H${u}`}s("path",{d:v,stroke:"#fff4ea","stroke-width":.07,opacity:.6});let g=(d+u)/2;s("path",{d:`M${g} ${-p-.4}V${-f+.5}m-.4 .55l.4 -.55l.4 .55`,fill:"none",stroke:"#ffc9b8","stroke-width":.16});for(let M of e.walls.concat(e.lockedDoorways??[]))(M[4]||1)===i+1&&l(M[0],M[1],M[2],M[3],"#fff4ea",.95);for(let{start:M,end:_,y:b}of An(a))l(Math.min(M,_),Math.max(M,_),b-.1,b+.1,"#fff4ea");let m="";for(let M of e.glass)M[6]===i+1&&M[4]<=a.height+1&&(m+=`M${o(M[0])} ${o(-M[1])}L${o(M[2])} ${o(-M[3])}`);s("path",{d:m,stroke:"#ffc9b8","stroke-width":.16,"stroke-linecap":"round"});let y=s("g",{});return y.innerHTML='<path d="M0 0L-2.1-3.8A4.3 4.3 0 0 1 2.1-3.8Z" fill="#ffc9b8" opacity=".55"/><circle r=".62" fill="#ffc9b8"/>',y}var VE=(t,e)=>{if(t<0){if(t<=-Un)return[-13-e,3+(-Un-t)];let a=-t/3;return[-10-Math.sin(a)*(3+e),3-Math.cos(a)*(3+e)]}if(t<=20)return[t-10,-e];if(t>=20+Un)return[13+e,3+t-20-Un];let r=(t-20)/3;return[10+Math.sin(r)*(3+e),3-Math.cos(r)*(3+e)]};function U0(t){let e=t.walker,i=()=>t.stage.nextStep(),r=x=>t.stage.compileShaders(x),a=0,n=0,o=null,s=null;e.eyeOffset=e.eyeOffsetSpeed=0;let l=()=>t.navigation,c=()=>l()&&l().isTwoLevel,h=()=>{let x=document.createElement("div");return x.className="level-switch",x.setAttribute("role","group"),x.setAttribute("aria-label","Этаж квартиры"),t.apartment.details.levels.forEach((S,A)=>{let R=document.createElement("button");if(R.type="button",!Number.isSafeInteger(S.floor))throw new TypeError("Неверный номер этажа");let D=document.createElement("b");D.textContent=String(S.floor);let B=document.createElement("span");B.textContent=" этаж",R.append(D,B),R.setAttribute("aria-label",S.name),R.dataset.level=A,R.onclick=N=>{N.stopPropagation(),d(A)},x.append(R)}),x};function d(x){a=x,p(),v(),t.framesToDraw=2}let u=()=>document.querySelectorAll(".level-switch button").forEach(x=>{let S=+x.dataset.level===a;x.classList.toggle("active",S),x.setAttribute("aria-pressed",S),x.classList.toggle("current",+x.dataset.level===n)});function p(){let x=Me("#room-buttons");x.innerHTML="";for(let[S,A]of Object.entries(t.roomViews)){if(!A.shortName||A.level-1!==a)continue;let R=document.createElement("button");R.textContent=A.shortName,R.dataset.room=S;let D=S===t.currentRoom;R.classList.toggle("active",D),R.setAttribute("aria-pressed",D),R.onclick=()=>{if(!t.isLeaving){if(y===t.apartment&&A.level===2){Ki(_);return}e.walkTo(t.roomViews[S].position,null,t.roomViews[S].lookAt),Ji()}},x.append(R)}x.scrollLeft=0,u()}function f(){Me("#room-bar .level-switch")||Me("#room-bar").prepend(h()),a=n=l().currentZone===1?1:0,p()}function v(){let x=Me("#floor-plan svg"),S=t.apartment.details,A=S.levels[a];o=N0(x,S,a,l().planters[a]),o.style.display=a===n?"":"none",x.onclick=R=>{if(t.isLeaving)return;let D=x.getScreenCTM().inverse(),B=new DOMPoint(R.clientX,R.clientY).matrixTransform(D);if(y===t.apartment&&a===1){Ki(_);return}if(A.void){let[G,W,X,k]=A.void;if(B.x>G&&B.x<W&&-B.y>X&&-B.y<k){Ki("Здесь второй свет над гостиной",2600);return}}if(Fa(A,B.x,-B.y))return;if(l().doorAt(B.x,-B.y,a)){Ki("Помещение закрыто для осмотра",2600);return}let F=l().nearestFree(B.x,-B.y,a);if(!F||Math.hypot(B.x-F[0],-B.y-F[1])>1.4){Ki("Нажмите на свободное место внутри плана",2600);return}e.walkTo(F),Ji()},u()}function g(){return s===null&&(s=Me("#floor-plan svg").getAttribute("viewBox")),Me("#floor-plan .level-switch")||Me("#floor-plan").append(h()),v(),{setAttribute:(x,S)=>o&&o.setAttribute(x,S)}}function m(){document.querySelectorAll(".level-switch").forEach(x=>x.remove()),s!==null&&Me("#floor-plan svg").setAttribute("viewBox",s)}let y=null,M=0,_="Верхний этаж не загрузился. Выйдите к дому и зайдите снова.",b=x=>{if(t.building.uniforms.uUpperOpen.value=x.upperLevelReady?1:0,c()){let S=l(),A=S.isUpperOpen&&!x.upperLevelReady;S.isUpperOpen=!!x.upperLevelReady,A&&S.currentZone!==0&&t.mode==="apartment"&&(S.currentZone=0,e.moveTo(...t.viewpoints.landingView().position),e.eyeOffset=e.eyeOffsetSpeed=0)}t.framesToDraw=2};async function w(){let x=t.apartment;if(!x||!x.loadUpperLevel)return;x.stream&&(x.stream.limitSharpness(Hr),x.stream.redraw=()=>{t.apartment===x&&(t.framesToDraw=2)});let S=M,A=()=>M===S&&t.apartment===x&&t.mode==="apartment";for(let R=0;R<3&&!x.upperLevelReady;R++){try{await x.loadUpperLevel(i,r)}catch{if(!A())return;R<2&&await new Promise(B=>setTimeout(B,1500*(R+1)))}if(!A())return}if(A()){if(b(x),!x.upperLevelReady){y=x,!t.isLeaving&&e.path&&e.path.some(R=>R[2]===1)&&e.stopWalk(),Ki(_);return}(x.stream||!Hr)&&await x.sharpen(i,A).catch(R=>{})}}let E;return{openRoomButtons:f,openPlan:g,clear:m,showLevel:d,loadRest:w,get shownLevel(){return a},getRoomViews(x,S){let A={};for(let[R,D]of Object.entries(x.rooms))l()?.lockedRooms?.has(R)||(A[R]={...D,position:Object.assign([...D.position],{level:D.level}),lookAt:S?D.lookAtPortrait:D.lookAt});return A},highlightButtons(x,S){let A=x[rr.floor+1];A&&A.classList.toggle("active",S===rr.floor)},floorText(x){return Me("#floor-display").classList.toggle("wide",x===rr.floor),x===rr.floor?`${rr.floor}–${rr.floor+1}`:x},onModeChange(x){if(++M,y=null,clearTimeout(E),x==="tower"){t.apartment?.stream&&t.apartment.soften(),e.eyeOffset=e.eyeOffsetSpeed=0,t.apartment&&(t.apartment.reflectionHeight=0);return}!t.apartment||!t.apartment.details.levels||(b(t.apartment),x==="apartment"&&(e.cameraZone=l().currentZone=0,e.eyeOffset=e.eyeOffsetSpeed=0,n=a=0,p(),v(),E=setTimeout(w,0)))},warnClosedDoor(){Ki(y===t.apartment?_:"Открываем верхний этаж…")},stairPitch(x,S,A){return x[2]!==2?-.05:(S?S[2]===1:A[1]>x[1])?.1:-.34},updateEyeHeight(x){let S=l(),A=e.eyeOffset;Fi(e,"eyeOffset","eyeOffsetSpeed",S.cameraFloorHeightAt(e.cameraX,e.cameraY,e.cameraZone??S.currentZone),.092,6,x);let R=S.currentZone===2?e.eyeOffset>1.8?1:0:S.currentZone;return R!==n&&(n=a=R,p(),v()),t.apartment.reflectionHeight=S.currentZone===1?S.details.levels[1].height:0,Math.abs(e.eyeOffset-A)>5e-5}}}if(!startupGuard.loader)throw new Error("Не удалось запустить показ дома");var{progress:pr}=startupGuard;pr.done("modules");var Oe=new bl;Oe.opening=!0;Oe.stage=new Gl(Oe);pr.done("renderer");Oe.loader=new ml(Oe);var Yu=()=>{Oe.framesToDraw=2},{building:B0,lateImages:WE,nearCity:H0,city:k0}=await Yg(Oe.stage,()=>Oe.mode!=="loading",Yu,pr);Oe.building=B0;Oe.loader.nearCity=H0;startupGuard.cancel=()=>{k0.stop(),pr.stop()};Oe.orbit=new Ul(Oe);Oe.selection=new Sl(Oe);Oe.viewpoints=new Ml(Oe);Oe.walker=new Bl(Oe);Oe.twoLevel=U0(Oe);Oe.floors=new ql(Oe);Oe.card=new Vl(Oe);Oe.panel=new Wl(Oe);Oe.flights=new Nl(Oe);Oe.input=new Kl(Oe);Oe.form=new Yl(Oe);Oe.pageControls=I0({floorButtons:Oe.floors.buttons,topFloor:36,reducedMotion:Et,getFloor:()=>Oe.selectedFloor,getMode:()=>Oe.mode,getFlight:()=>Oe.flight,isLeaving:()=>Oe.isLeaving,isWaiting:()=>Oe.flights.isWaiting,leaveApartment:()=>Oe.flights.leave(),enterApartment:()=>Oe.flights.enter(),turnBack:()=>Oe.flights.turnBack(),selectFloor:t=>Oe.floors.select(t),closeFacade(){B0.uniforms.uOpenFloor.value=-1,Oe.apartment&&(Oe.apartment.root.visible=!1)}});Me("#turn-left").onclick=()=>Oe.orbit.turn(-1);Me("#turn-right").onclick=()=>Oe.orbit.turn(1);Me("#enter-button").onclick=()=>Oe.flights.enter();Me("#exit-button").onclick=()=>Oe.flights.leave();Oe.rehearsal=new gl(Oe);Oe.loop=new Hl(Oe);pr.done("controls");lt?(Dm(Oe.stage.renderer),pr.done("reflections")):await pr.track("post",Oe.stage.postProcessing.warm());await pr.track("shaders",Oe.stage.compileShaders());Oe.floors.select(L0(36,ra));Oe.setMode("tower");Oe.orbit.apply();pr.done("camera");var z0=!0;Oe.onHouseFrame=()=>{startupGuard.isStopped||(z0&&(z0=!1,pr.done("frame"),H0.then(()=>{startupGuard.isStopped||(jE(),Oe.loader.loadAllDetails())})),k0.afterDraw(XE))};function XE(){if(Oe.onHouseFrame=null,startupGuard.isStopped)return;let t=pr.finish();startupGuard.present(),t.then(()=>{startupGuard.isStopped||(Oe.opening=!1,Oe.orbit.start(),startupGuard.release(),Yu())})}Oe.loop.start();lt||WE.then(()=>Oe.loader.refreshReflections());async function jE(){let{visit:t}=Oe.selection,e=Oe.loader.isReady(t)||await Oe.loader.request(t);Oe.card.show(Oe.card.shownFloor||Oe.selectedFloor),Yu(),window.READY=e?1:2,Oe.rehearsal.start();let{state:i}=Oe.loader,r=i.hasFailed&&i.floor===Oe.selectedFloor;!Oe.loader.isReady(Oe.selection.visit)&&!r&&Oe.loader.schedulePreload()}addEventListener("resize",()=>{Oe.loader.details[Oe.selection.layoutOf(Oe.selectedFloor)]&&(Oe.viewpoints.updateRoomViews(),Oe.walker.refreshWelcome())});
