var S0=0,Uu=1,M0=2;var ro=1,b0=2,Wn=3,Ur=0,Mi=1,mt=2,Or=0,qn=1,zu=2,Bu=3,Hu=4,fh=5;var Kr=100,w0=101,E0=102,T0=103,R0=104,A0=200,mh=201,C0=202,P0=203,Kd=204,_o=205,L0=206,I0=207,D0=208,F0=209,O0=210,N0=211,U0=212,z0=213,B0=214,Mc=0,bc=1,wc=2,Kn=3,Ec=4,Tc=5,Rc=6,Ac=7,Jd=0,H0=1,k0=2,vr=0,Qd=1,ep=2,tp=3,So=4,ip=5,rp=6,ap=7;var np=300,ya=301,nn=302,Yn=303,Bl=304,Mo=306,Ui=1e3,Ni=1001,Jn=1002,di=1003,G0=1004;var Rs=1005;var It=1006,Hl=1007;var ti=1008;var Ji=1009,sp=1010,op=1011,Qn=1012,gh=1013,xr=1014,Vi=1015,kt=1016,vh=1017,xh=1018,es=1020,lp=35902,bo=35899,cp=1021,wo=1022,ii=1023,zr=1026,va=1027,yr=1028,yh=1029,Qi=1030,_h=1031;var Sh=1033,ao=33776,no=33777,so=33778,oo=33779,Cc=35840,Pc=35841,Lc=35842,Ic=35843,Dc=36196,Fc=37492,Oc=37496,Nc=37488,Uc=37489,po=37490,zc=37491,Bc=37808,Hc=37809,kc=37810,Gc=37811,Vc=37812,Wc=37813,Xc=37814,jc=37815,qc=37816,Yc=37817,Zc=37818,$c=37819,Kc=37820,Jc=37821,Qc=36492,eh=36494,th=36495,ih=36283,rh=36284,fo=36285,ah=36286;var mo=2300,nh=2301,kl=2302,ku=2303,Gu=2400,Vu=2401,Wu=2402;var V0=3200;var sh=0,W0=1,ci="",Zt="srgb",sn="srgb-linear",go="linear",Rt="srgb";var Gl=7680;var X0=519,j0=512,q0=513,Y0=514,Mh=515,Z0=516,$0=517,bh=518,K0=519,J0=35044,hp=35048;var Xu="300 es",nr=2e3,vo=2001;function Q0(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ev(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function ts(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function tv(){let t=ts("canvas");return t.style.display="block",t}var ju={},on=null;function qu(...t){let e="THREE."+t.shift();on&&on("log",e,...t)}function up(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let i=t[1];i&&i.isStackTrace?t[0]+=" "+i.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function at(...t){t=up(t);let e="THREE."+t.shift();if(on)on("warn",e,...t);else{let i=t[0];i&&i.isStackTrace}}function nt(...t){t=up(t);let e="THREE."+t.shift();if(on)on("error",e,...t);else{let i=t[0];i&&i.isStackTrace}}function rn(...t){let e=t.join(" ");e in ju||(ju[e]=!0,at(...t))}function iv(t,e,i){return new Promise(function(r,a){function n(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var rv={[Mc]:bc,[wc]:Rc,[Ec]:Ac,[Kn]:Tc,[bc]:Mc,[Rc]:wc,[Ac]:Ec,[Tc]:Kn},Sa=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,t);t.target=null}}},_i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lo=Math.PI/180,oh=180/Math.PI;function hn(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(_i[t&255]+_i[t>>8&255]+_i[t>>16&255]+_i[t>>24&255]+"-"+_i[e&255]+_i[e>>8&255]+"-"+_i[e>>16&15|64]+_i[e>>24&255]+"-"+_i[i&63|128]+_i[i>>8&255]+"-"+_i[i>>16&255]+_i[i>>24&255]+_i[r&255]+_i[r>>8&255]+_i[r>>16&255]+_i[r>>24&255]).toLowerCase()}function vt(t,e,i){return Math.max(e,Math.min(i,t))}function av(t,e){return(t%e+e)%e}function Vl(t,e,i){return(1-i)*t+i*e}function On(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:case Uint8ClampedArray:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Oi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var dp=class{constructor(e=0,i=0){this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let i=this.x,r=this.y,a=e.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=vt(this.x,e.x,i.x),this.y=vt(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=vt(this.x,e,i),this.y=vt(this.y,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(e)/i;return Math.acos(vt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-e.x,s=this.y-e.y;return this.x=n*r-s*a+e.x,this.y=n*a+s*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dp.prototype.isVector2=!0;var Ee=dp,Jt=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],d=a[n+0],u=a[n+1],p=a[n+2],g=a[n+3];if(h!==g||o!==d||l!==u||c!==p){let v=o*d+l*u+c*p+h*g;v<0&&(d=-d,u=-u,p=-p,g=-g,v=-v);let m=1-s;if(v<.9995){let f=Math.acos(v),x=Math.sin(f);m=Math.sin(m*f)/x,s=Math.sin(s*f)/x,o=o*m+d*s,l=l*m+u*s,c=c*m+p*s,h=h*m+g*s}else{o=o*m+d*s,l=l*m+u*s,c=c*m+p*s,h=h*m+g*s;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=a[n],d=a[n+1],u=a[n+2],p=a[n+3];return t[e]=s*p+c*h+o*u-l*d,t[e+1]=o*p+c*d+l*h-s*u,t[e+2]=l*p+c*u+s*d-o*h,t[e+3]=c*p-s*h-o*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,a=t._z,n=t._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(a/2),d=o(i/2),u=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"YXZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"ZXY":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"ZYX":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"YZX":this._x=d*c*h+l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h-d*u*p;break;case"XZY":this._x=d*c*h-l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h+d*u*p;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],a=e[8],n=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10],d=i+s+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-o)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>s&&i>h){let u=2*Math.sqrt(1+i-s-h);this._w=(c-o)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(s>h){let u=2*Math.sqrt(1+s-i-h);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-i-s);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,a=t._z,n=t._w,s=e._x,o=e._y,l=e._z,c=e._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,a=t._z,n=t._w,s=this.dot(t);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-e;if(s<.9995){let l=Math.acos(s),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+i*e,this._y=this._y*o+r*e,this._z=this._z*o+a*e,this._w=this._w*o+n*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+r*e,this._z=this._z*o+a*e,this._w=this._w*o+n*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pp=class{constructor(e=0,i=0,r=0){this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Yu.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Yu.setFromAxisAngle(e,i))}applyMatrix3(e){let i=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let i=this.x,r=this.y,a=this.z,n=e.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(e){let i=this.x,r=this.y,a=this.z,n=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*a-o*r),h=2*(o*i-n*a),d=2*(n*r-s*i);return this.x=i+l*c+s*d-o*h,this.y=r+l*h+o*c-n*d,this.z=a+l*d+n*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let i=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=vt(this.x,e.x,i.x),this.y=vt(this.y,e.y,i.y),this.z=vt(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=vt(this.x,e,i),this.y=vt(this.y,e,i),this.z=vt(this.z,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){let r=e.x,a=e.y,n=e.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(e){let i=e.lengthSq();if(i===0)return this.set(0,0,0);let r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(e)/i;return Math.acos(vt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return i*i+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){let a=Math.sin(i)*e;return this.x=a*Math.sin(r),this.y=Math.cos(i)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){let i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pp.prototype.isVector3=!0;var F=pp,Wl=new F,Yu=new Jt,fp=class{constructor(e,i,r,a,n,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,a,n,s,o,l,c)}set(e,i,r,a,n,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=i,h[4]=n,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let r=e.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],d=r[7],u=r[2],p=r[5],g=r[8],v=a[0],m=a[3],f=a[6],x=a[1],S=a[4],_=a[7],b=a[2],w=a[5],T=a[8];return n[0]=s*v+o*x+l*b,n[3]=s*m+o*S+l*w,n[6]=s*f+o*_+l*T,n[1]=c*v+h*x+d*b,n[4]=c*m+h*S+d*w,n[7]=c*f+h*_+d*T,n[2]=u*v+p*x+g*b,n[5]=u*m+p*S+g*w,n[8]=u*f+p*_+g*T,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return i*s*h-i*o*c-r*n*h+r*o*l+a*n*c-a*s*l}invert(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*s-o*c,u=o*l-h*n,p=c*n-s*l,g=i*d+r*u+a*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(a*c-h*r)*v,e[2]=(o*r-a*s)*v,e[3]=u*v,e[4]=(h*i-a*l)*v,e[5]=(a*n-o*i)*v,e[6]=p*v,e[7]=(r*l-c*i)*v,e[8]=(s*i-r*n)*v,this}transpose(){let e,i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,a,n,s,o){let l=Math.cos(n),c=Math.sin(n);return this.set(r*l,r*c,-r*(l*s+c*o)+s+e,-a*c,a*l,-a*(-c*s+l*o)+o+i,0,0,1),this}scale(e,i){return rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(e,i)),this}rotate(e){return rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-e)),this}translate(e,i){return rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){let i=this.elements,r=e.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){let r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fp.prototype.isMatrix3=!0;var pt=fp,Xl=new pt,Zu=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nv(){let t={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Rt&&(a.r=Nr(a.r),a.g=Nr(a.g),a.b=Nr(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Rt&&(a.r=an(a.r),a.g=an(a.g),a.b=an(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ci?go:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return rn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return rn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(a,n)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return t.define({[sn]:{primaries:e,whitePoint:r,transfer:go,toXYZ:Zu,fromXYZ:$u,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:r,transfer:Rt,toXYZ:Zu,fromXYZ:$u,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),t}var _t=nv();function Nr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function an(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Na,sv=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Na===void 0&&(Na=ts("canvas")),Na.width=t.width,Na.height=t.height;let r=Na.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Na}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ts("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Nr(a[n]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Nr(e[i]/255)*255):e[i]=Nr(e[i]);return{data:e,width:t.width,height:t.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ov=0,wh=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ov++}),this.uuid=hn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(jl(r[n].image)):a.push(jl(r[n]))}else a=jl(r);i.url=a}return e||(t.images[this.uuid]=i),i}};function jl(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?sv.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var lv=0,ql=new F,bi=class co extends Sa{constructor(e=co.DEFAULT_IMAGE,i=co.DEFAULT_MAPPING,r=Ni,a=Ni,n=It,s=ti,o=ii,l=Ji,c=co.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lv++}),this.uuid=hn(),this.name="",this.source=new wh(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let i in e){let r=e[i];if(r===void 0){at(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){at(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(e){let i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==np)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ui:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case Jn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ui:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case Jn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bi.DEFAULT_IMAGE=null;bi.DEFAULT_MAPPING=np;bi.DEFAULT_ANISOTROPY=1;var mp=class{constructor(e=0,i=0,r=0,a=1){this.x=e,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,a){return this.x=e,this.y=i,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let i=this.x,r=this.y,a=this.z,n=this.w,s=e.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,a,n,s=e.elements,o=s[0],l=s[4],c=s[8],h=s[1],d=s[5],u=s[9],p=s[2],g=s[6],v=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(u-g)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(u+g)<.1&&Math.abs(o+d+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,x=(d+1)/2,S=(v+1)/2,_=(l+h)/4,b=(c+p)/4,w=(u+g)/4;return f>x&&f>S?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=_/r,n=b/r):x>S?x<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(x),r=_/a,n=w/a):S<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(S),r=b/n,a=w/n),this.set(r,a,n,i),this}let m=Math.sqrt((g-u)*(g-u)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(g-u)/m,this.y=(c-p)/m,this.z=(h-l)/m,this.w=Math.acos((o+d+v-1)/2),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=vt(this.x,e.x,i.x),this.y=vt(this.y,e.y,i.y),this.z=vt(this.z,e.z,i.z),this.w=vt(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=vt(this.x,e,i),this.y=vt(this.y,e,i),this.z=vt(this.z,e,i),this.w=vt(this.w,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(vt(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mp.prototype.isVector4=!0;var xt=mp,cv=class extends Sa{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:It,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xt(0,0,t,e),this.scissorTest=!1,this.viewport=new xt(0,0,t,e),this.textures=[];let r={width:t,height:e,depth:i.depth},a=new bi(r),n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:It,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new wh(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},At=class extends cv{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},gp=class extends bi{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=di,this.minFilter=di,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ss=class extends bi{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=di,this.minFilter=di,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var vp=class xp{constructor(e,i,r,a,n,s,o,l,c,h,d,u,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,a,n,s,o,l,c,h,d,u,p,g,v,m)}set(e,i,r,a,n,s,o,l,c,h,d,u,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xp().fromArray(this.elements)}copy(e){let i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){let i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){let i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return this.determinantAffine()===0?(e.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let i=this.elements,r=e.elements,a=1/Ua.setFromMatrixColumn(e,0).length(),n=1/Ua.setFromMatrixColumn(e,1).length(),s=1/Ua.setFromMatrixColumn(e,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){let i=this.elements,r=e.x,a=e.y,n=e.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){let u=s*h,p=s*d,g=o*h,v=o*d;i[0]=l*h,i[4]=-l*d,i[8]=c,i[1]=p+g*c,i[5]=u-v*c,i[9]=-o*l,i[2]=v-u*c,i[6]=g+p*c,i[10]=s*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,v=c*d;i[0]=u+v*o,i[4]=g*o-p,i[8]=s*c,i[1]=s*d,i[5]=s*h,i[9]=-o,i[2]=p*o-g,i[6]=v+u*o,i[10]=s*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,v=c*d;i[0]=u-v*o,i[4]=-s*d,i[8]=g+p*o,i[1]=p+g*o,i[5]=s*h,i[9]=v-u*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(e.order==="ZYX"){let u=s*h,p=s*d,g=o*h,v=o*d;i[0]=l*h,i[4]=g*c-p,i[8]=u*c+v,i[1]=l*d,i[5]=v*c+u,i[9]=p*c-g,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(e.order==="YZX"){let u=s*l,p=s*c,g=o*l,v=o*c;i[0]=l*h,i[4]=v-u*d,i[8]=g*d+p,i[1]=d,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=p*d+g,i[10]=u-v*d}else if(e.order==="XZY"){let u=s*l,p=s*c,g=o*l,v=o*c;i[0]=l*h,i[4]=-d,i[8]=c*h,i[1]=u*d+v,i[5]=s*h,i[9]=p*d-g,i[2]=g*d-p,i[6]=o*h,i[10]=v*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hv,e,uv)}lookAt(e,i,r){let a=this.elements;return Hi.subVectors(e,i),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),jr.crossVectors(r,Hi),jr.lengthSq()===0&&(Math.abs(r.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),jr.crossVectors(r,Hi)),jr.normalize(),As.crossVectors(Hi,jr),a[0]=jr.x,a[4]=As.x,a[8]=Hi.x,a[1]=jr.y,a[5]=As.y,a[9]=Hi.y,a[2]=jr.z,a[6]=As.z,a[10]=Hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let r=e.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],d=r[5],u=r[9],p=r[13],g=r[2],v=r[6],m=r[10],f=r[14],x=r[3],S=r[7],_=r[11],b=r[15],w=a[0],T=a[4],y=a[8],M=a[12],I=a[1],R=a[5],D=a[9],B=a[13],U=a[2],N=a[6],k=a[10],W=a[14],j=a[3],V=a[7],H=a[11],q=a[15];return n[0]=s*w+o*I+l*U+c*j,n[4]=s*T+o*R+l*N+c*V,n[8]=s*y+o*D+l*k+c*H,n[12]=s*M+o*B+l*W+c*q,n[1]=h*w+d*I+u*U+p*j,n[5]=h*T+d*R+u*N+p*V,n[9]=h*y+d*D+u*k+p*H,n[13]=h*M+d*B+u*W+p*q,n[2]=g*w+v*I+m*U+f*j,n[6]=g*T+v*R+m*N+f*V,n[10]=g*y+v*D+m*k+f*H,n[14]=g*M+v*B+m*W+f*q,n[3]=x*w+S*I+_*U+b*j,n[7]=x*T+S*R+_*N+b*V,n[11]=x*y+S*D+_*k+b*H,n[15]=x*M+S*B+_*W+b*q,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){let e=this.elements,i=e[0],r=e[4],a=e[8],n=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15],x=l*p-c*u,S=o*p-c*d,_=o*u-l*d,b=s*p-c*h,w=s*u-l*h,T=s*d-o*h;return i*(v*x-m*S+f*_)-r*(g*x-m*b+f*w)+a*(g*S-v*b+f*T)-n*(g*_-v*w+m*T)}determinantAffine(){let e=this.elements,i=e[0],r=e[4],a=e[8],n=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return i*(s*h-o*c)-r*(n*h-o*l)+a*(n*c-s*l)}transpose(){let e=this.elements,i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=i,a[14]=r),this}invert(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],x=i*o-r*s,S=i*l-a*s,_=i*c-n*s,b=r*l-a*o,w=r*c-n*o,T=a*c-n*l,y=h*v-d*g,M=h*m-u*g,I=h*f-p*g,R=d*m-u*v,D=d*f-p*v,B=u*f-p*m,U=x*B-S*D+_*R+b*I-w*M+T*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/U;return e[0]=(o*B-l*D+c*R)*N,e[1]=(a*D-r*B-n*R)*N,e[2]=(v*T-m*w+f*b)*N,e[3]=(u*w-d*T-p*b)*N,e[4]=(l*I-s*B-c*M)*N,e[5]=(i*B-a*I+n*M)*N,e[6]=(m*_-g*T-f*S)*N,e[7]=(h*T-u*_+p*S)*N,e[8]=(s*D-o*I+c*y)*N,e[9]=(r*I-i*D-n*y)*N,e[10]=(g*w-v*_+f*x)*N,e[11]=(d*_-h*w-p*x)*N,e[12]=(o*M-s*R-l*y)*N,e[13]=(i*R-r*M+a*y)*N,e[14]=(v*S-g*b-m*x)*N,e[15]=(h*b-d*S+u*x)*N,this}scale(e){let i=this.elements,r=e.x,a=e.y,n=e.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){let i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=e.x,o=e.y,l=e.z,c=n*s,h=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+r,h*l-a*s,0,c*l-a*o,h*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,a,n,s){return this.set(1,r,n,0,e,1,s,0,i,a,1,0,0,0,0,1),this}compose(e,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,h=s+s,d=o+o,u=n*c,p=n*h,g=n*d,v=s*h,m=s*d,f=o*d,x=l*c,S=l*h,_=l*d,b=r.x,w=r.y,T=r.z;return a[0]=(1-(v+f))*b,a[1]=(p+_)*b,a[2]=(g-S)*b,a[3]=0,a[4]=(p-_)*w,a[5]=(1-(u+f))*w,a[6]=(m+x)*w,a[7]=0,a[8]=(g+S)*T,a[9]=(m-x)*T,a[10]=(1-(u+v))*T,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,i,r){let a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=Ua.set(a[0],a[1],a[2]).length(),o=Ua.set(a[4],a[5],a[6]).length(),l=Ua.set(a[8],a[9],a[10]).length();n<0&&(s=-s),ir.copy(this);let c=1/s,h=1/o,d=1/l;return ir.elements[0]*=c,ir.elements[1]*=c,ir.elements[2]*=c,ir.elements[4]*=h,ir.elements[5]*=h,ir.elements[6]*=h,ir.elements[8]*=d,ir.elements[9]*=d,ir.elements[10]*=d,i.setFromRotationMatrix(ir),r.x=s,r.y=o,r.z=l,this}makePerspective(e,i,r,a,n,s,o=nr,l=!1){let c=this.elements,h=2*n/(i-e),d=2*n/(r-a),u=(i+e)/(i-e),p=(r+a)/(r-a),g,v;if(l)g=n/(s-n),v=s*n/(s-n);else if(o===nr)g=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===vo)g=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,i,r,a,n,s,o=nr,l=!1){let c=this.elements,h=2/(i-e),d=2/(r-a),u=-(i+e)/(i-e),p=-(r+a)/(r-a),g,v;if(l)g=1/(s-n),v=s/(s-n);else if(o===nr)g=-2/(s-n),v=-(s+n)/(s-n);else if(o===vo)g=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let i=this.elements,r=e.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){let r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}};vp.prototype.isMatrix4=!0;var $e=vp,Ua=new F,ir=new $e,hv=new F(0,0,0),uv=new F(1,1,1),jr=new F,As=new F,Hi=new F,Ku=new $e,Ju=new Jt,Li=class yp{constructor(e=0,i=0,r=0,a=yp.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,a=this._order){return this._x=e,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){let a=e.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-vt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return Ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ku,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var Eh=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dv=0,Qu=new F,za=new Jt,Cr=new $e,Cs=new F,Nn=new F,pv=new F,fv=new Jt,ed=new F(1,0,0),td=new F(0,1,0),id=new F(0,0,1),rd={type:"added"},mv={type:"removed"},Ba={type:"childadded",child:null},Yl={type:"childremoved",child:null},Ii=class ho extends Sa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dv++}),this.uuid=hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ho.DEFAULT_UP.clone();let e=new F,i=new Li,r=new Jt,a=new F(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new $e},normalMatrix:{value:new pt}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=ho.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ho.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return za.setFromAxisAngle(e,i),this.quaternion.multiply(za),this}rotateOnWorldAxis(e,i){return za.setFromAxisAngle(e,i),this.quaternion.premultiply(za),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(id,e)}translateOnAxis(e,i){return Qu.copy(e).applyQuaternion(this.quaternion),this.position.add(Qu.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Cs.copy(e):Cs.set(e,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Nn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(Nn,Cs,this.up):Cr.lookAt(Cs,Nn,this.up),this.quaternion.setFromRotationMatrix(Cr),a&&(Cr.extractRotation(a.matrixWorld),za.setFromRotationMatrix(Cr),this.quaternion.premultiply(za.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rd),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(mv),Yl.child=e,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rd),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(e,i);if(n!==void 0)return n}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nn,e,pv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nn,fv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(e)}traverseAncestors(e){let i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let i=e.x,r=e.y,a=e.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i,r=!1){let a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}}toJSON(e){let i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];n(e.shapes,d)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(e.materials,this.material[l]));a.material=o}else a.material=n(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(e.animations,l))}}if(i){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),d=s(e.shapes),u=s(e.skeletons),p=s(e.animations),g=s(e.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),p.length>0&&(r.animations=p),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){let a=e.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ii.DEFAULT_UP=new F(0,1,0);Ii.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bt=class extends Ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},gv={type:"move"},Zl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){n=!0;for(let g of t.hand.values()){let v=e.getJointPose(g,i),m=this._getHandJoint(l,g);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));s!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(gv)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},_p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qr={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function $l(t,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?t+(e-t)*6*i:i<1/2?e:i<2/3?t+(e-t)*6*(2/3-i):t}var tt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Zt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_t.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=_t.workingColorSpace){return this.r=t,this.g=e,this.b=i,_t.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=_t.workingColorSpace){if(t=av(t,1),e=vt(e,0,1),i=vt(i,0,1),e===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+e):i+e-i*e,n=2*i-a;this.r=$l(n,a,t+1/3),this.g=$l(n,a,t),this.b=$l(n,a,t-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(t,e=Zt){function i(a){a!==void 0&&parseFloat(a)<1&&at("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:at("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(n===6)return this.setHex(parseInt(a,16),e);at("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Zt){let i=_p[t.toLowerCase()];return i!==void 0?this.setHex(i,e):at("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}copyLinearToSRGB(t){return this.r=an(t.r),this.g=an(t.g),this.b=an(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zt){return _t.workingToColorSpace(Si.copy(this),t),Math.round(vt(Si.r*255,0,255))*65536+Math.round(vt(Si.g*255,0,255))*256+Math.round(vt(Si.b*255,0,255))}getHexString(t=Zt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_t.workingColorSpace){_t.workingToColorSpace(Si.copy(this),e);let i=Si.r,r=Si.g,a=Si.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=c<=.5?h/(n+s):h/(2-n-s),n){case i:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-i)/h+2;break;case a:o=(i-r)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=_t.workingColorSpace){return _t.workingToColorSpace(Si.copy(this),e),t.r=Si.r,t.g=Si.g,t.b=Si.b,t}getStyle(t=Zt){_t.workingToColorSpace(Si.copy(this),t);let e=Si.r,i=Si.g,r=Si.b;return t!==Zt?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(qr),this.setHSL(qr.h+t,qr.s+e,qr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qr),t.getHSL(Ps);let i=Vl(qr.h,Ps.h,e),r=Vl(qr.s,Ps.s,e),a=Vl(qr.l,Ps.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new tt;tt.NAMES=_p;var Jr=class extends Ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},rr=new F,Pr=new F,Kl=new F,Lr=new F,Ha=new F,ka=new F,ad=new F,Jl=new F,Ql=new F,ec=new F,tc=new xt,ic=new xt,rc=new xt,Ja=class Qa{constructor(e=new F,i=new F,r=new F){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,a){a.subVectors(r,i),rr.subVectors(e,i),a.cross(rr);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(e,i,r,a,n){rr.subVectors(a,i),Pr.subVectors(r,i),Kl.subVectors(e,i);let s=rr.dot(rr),o=rr.dot(Pr),l=rr.dot(Kl),c=Pr.dot(Pr),h=Pr.dot(Kl),d=s*c-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,g=(s*h-o*l)*u;return n.set(1-p-g,g,p)}static containsPoint(e,i,r,a){return this.getBarycoord(e,i,r,a,Lr)===null?!1:Lr.x>=0&&Lr.y>=0&&Lr.x+Lr.y<=1}static getInterpolation(e,i,r,a,n,s,o,l){return this.getBarycoord(e,i,r,a,Lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Lr.x),l.addScaledVector(s,Lr.y),l.addScaledVector(o,Lr.z),l)}static getInterpolatedAttribute(e,i,r,a,n,s){return tc.setScalar(0),ic.setScalar(0),rc.setScalar(0),tc.fromBufferAttribute(e,i),ic.fromBufferAttribute(e,r),rc.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(tc,n.x),s.addScaledVector(ic,n.y),s.addScaledVector(rc,n.z),s}static isFrontFacing(e,i,r,a){return rr.subVectors(r,i),Pr.subVectors(e,i),rr.cross(Pr).dot(a)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,a){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,i,r,a){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rr.subVectors(this.c,this.b),Pr.subVectors(this.a,this.b),rr.cross(Pr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qa.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Qa.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,a,n){return Qa.getInterpolation(e,this.a,this.b,this.c,i,r,a,n)}containsPoint(e){return Qa.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qa.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){let r=this.a,a=this.b,n=this.c,s,o;Ha.subVectors(a,r),ka.subVectors(n,r),Jl.subVectors(e,r);let l=Ha.dot(Jl),c=ka.dot(Jl);if(l<=0&&c<=0)return i.copy(r);Ql.subVectors(e,a);let h=Ha.dot(Ql),d=ka.dot(Ql);if(h>=0&&d<=h)return i.copy(a);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),i.copy(r).addScaledVector(Ha,s);ec.subVectors(e,n);let p=Ha.dot(ec),g=ka.dot(ec);if(g>=0&&p<=g)return i.copy(n);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),i.copy(r).addScaledVector(ka,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return ad.subVectors(n,a),o=(d-h)/(d-h+(p-g)),i.copy(a).addScaledVector(ad,o);let f=1/(m+v+u);return s=v*f,o=u*f,i.copy(r).addScaledVector(Ha,s).addScaledVector(ka,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qt=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ar.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ar.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ar.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)t.isMesh===!0?t.getVertexPosition(n,ar):ar.fromBufferAttribute(a,n),ar.applyMatrix4(t.matrixWorld),this.expandByPoint(ar);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ls.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ls.copy(i.boundingBox)),Ls.applyMatrix4(t.matrixWorld),this.union(Ls)}let r=t.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ar),ar.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Un),Is.subVectors(this.max,Un),Ga.subVectors(t.a,Un),Va.subVectors(t.b,Un),Wa.subVectors(t.c,Un),Yr.subVectors(Va,Ga),Zr.subVectors(Wa,Va),da.subVectors(Ga,Wa);let e=[0,-Yr.z,Yr.y,0,-Zr.z,Zr.y,0,-da.z,da.y,Yr.z,0,-Yr.x,Zr.z,0,-Zr.x,da.z,0,-da.x,-Yr.y,Yr.x,0,-Zr.y,Zr.x,0,-da.y,da.x,0];return!ac(e,Ga,Va,Wa,Is)||(e=[1,0,0,0,1,0,0,0,1],!ac(e,Ga,Va,Wa,Is))?!1:(Ds.crossVectors(Yr,Zr),e=[Ds.x,Ds.y,Ds.z],ac(e,Ga,Va,Wa,Is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ar).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ar).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ir),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ir=[new F,new F,new F,new F,new F,new F,new F,new F],ar=new F,Ls=new Qt,Ga=new F,Va=new F,Wa=new F,Yr=new F,Zr=new F,da=new F,Un=new F,Is=new F,Ds=new F,pa=new F;function ac(t,e,i,r,a){for(let n=0,s=t.length-3;n<=s;n+=3){pa.fromArray(t,n);let o=a.x*Math.abs(pa.x)+a.y*Math.abs(pa.y)+a.z*Math.abs(pa.z),l=e.dot(pa),c=i.dot(pa),h=r.dot(pa);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Fr=vv();function vv(){let t=new ArrayBuffer(4),e=new Float32Array(t),i=new Uint32Array(t),r=new Uint32Array(512),a=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(r[l]=0,r[l|256]=32768,a[l]=24,a[l|256]=24):c<-14?(r[l]=1024>>-c-14,r[l|256]=1024>>-c-14|32768,a[l]=-c-1,a[l|256]=-c-1):c<=15?(r[l]=c+15<<10,r[l|256]=c+15<<10|32768,a[l]=13,a[l|256]=13):c<128?(r[l]=31744,r[l|256]=64512,a[l]=24,a[l|256]=24):(r[l]=31744,r[l|256]=64512,a[l]=13,a[l|256]=13)}let n=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,n[l]=c|h}for(let l=1024;l<2048;++l)n[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:i,baseTable:r,shiftTable:a,mantissaTable:n,exponentTable:s,offsetTable:o}}function xv(t){Math.abs(t)>65504&&at("DataUtils.toHalfFloat(): Value out of range."),t=vt(t,-65504,65504),Fr.floatView[0]=t;let e=Fr.uint32View[0],i=e>>23&511;return Fr.baseTable[i]+((e&8388607)>>Fr.shiftTable[i])}function yv(t){let e=t>>10;return Fr.uint32View[0]=Fr.mantissaTable[Fr.offsetTable[e]+(t&1023)]+Fr.exponentTable[e],Fr.floatView[0]}var Sp=class{static toHalfFloat(t){return xv(t)}static fromHalfFloat(t){return yv(t)}},Kt=new F,Fs=new Ee,_v=0,gt=class extends Sa{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_v++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=J0,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Fs.fromBufferAttribute(this,e),Fs.applyMatrix3(t),this.setXY(e,Fs.x,Fs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix3(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix4(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.applyNormalMatrix(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.transformDirection(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Oi(e,this.array),i=Oi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Oi(e,this.array),i=Oi(i,this.array),r=Oi(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=Oi(e,this.array),i=Oi(i,this.array),r=Oi(r,this.array),a=Oi(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Mp=class extends gt{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var bp=class extends gt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var wp=class extends gt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Be=class extends gt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Sv=new Qt,zn=new F,nc=new F,zi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Sv.setFromPoints(t).getCenter(i);let r=0;for(let a=0,n=t.length;a<n;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zn.subVectors(t,this.center);let e=zn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(zn,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zn.copy(t.center).add(nc)),this.expandByPoint(zn.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mv=0,Ki=new $e,sc=new Ii,Xa=new F,ki=new Qt,Bn=new Qt,li=new F,ut=class Ep extends Sa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mv++}),this.uuid=hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Q0(e)?wp:bp)(e,1):this.index=e,this}setIndirect(e,i=0){return this.indirect=e,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new pt().getNormalMatrix(e);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ki.makeRotationFromQuaternion(e),this.applyMatrix4(Ki),this}rotateX(e){return Ki.makeRotationX(e),this.applyMatrix4(Ki),this}rotateY(e){return Ki.makeRotationY(e),this.applyMatrix4(Ki),this}rotateZ(e){return Ki.makeRotationZ(e),this.applyMatrix4(Ki),this}translate(e,i,r){return Ki.makeTranslation(e,i,r),this.applyMatrix4(Ki),this}scale(e,i,r){return Ki.makeScale(e,i,r),this.applyMatrix4(Ki),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xa).negate(),this.translate(Xa.x,Xa.y,Xa.z),this}setFromPoints(e){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=e.length;a<n;a++){let s=e[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Be(r,3))}else{let r=Math.min(e.length,i.count);for(let a=0;a<r;a++){let n=e[a];i.setXYZ(a,n.x,n.y,n.z||0)}e.length>i.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qt);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];ki.setFromBufferAttribute(n),this.morphTargetsRelative?(li.addVectors(this.boundingBox.min,ki.min),this.boundingBox.expandByPoint(li),li.addVectors(this.boundingBox.max,ki.max),this.boundingBox.expandByPoint(li)):(this.boundingBox.expandByPoint(ki.min),this.boundingBox.expandByPoint(ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let r=this.boundingSphere.center;if(ki.setFromBufferAttribute(e),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Bn.setFromBufferAttribute(o),this.morphTargetsRelative?(li.addVectors(ki.min,Bn.min),ki.expandByPoint(li),li.addVectors(ki.max,Bn.max),ki.expandByPoint(li)):(ki.expandByPoint(Bn.min),ki.expandByPoint(Bn.max))}ki.getCenter(r);let a=0;for(let n=0,s=e.count;n<s;n++)li.fromBufferAttribute(e,n),a=Math.max(a,r.distanceToSquared(li));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)li.fromBufferAttribute(o,c),l&&(Xa.fromBufferAttribute(e,c),li.add(Xa)),a=Math.max(a,r.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new gt(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[];for(let y=0;y<r.count;y++)o[y]=new F,l[y]=new F;let c=new F,h=new F,d=new F,u=new Ee,p=new Ee,g=new Ee,v=new F,m=new F;function f(y,M,I){c.fromBufferAttribute(r,y),h.fromBufferAttribute(r,M),d.fromBufferAttribute(r,I),u.fromBufferAttribute(n,y),p.fromBufferAttribute(n,M),g.fromBufferAttribute(n,I),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[y].add(v),o[M].add(v),o[I].add(v),l[y].add(m),l[M].add(m),l[I].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let y=0,M=x.length;y<M;++y){let I=x[y],R=I.start,D=I.count;for(let B=R,U=R+D;B<U;B+=3)f(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new F,_=new F,b=new F,w=new F;function T(y){b.fromBufferAttribute(a,y),w.copy(b);let M=o[y];S.copy(M),S.sub(b.multiplyScalar(b.dot(M))).normalize(),_.crossVectors(w,M);let I=_.dot(l[y])<0?-1:1;s.setXYZW(y,S.x,S.y,S.z,I)}for(let y=0,M=x.length;y<M;++y){let I=x[y],R=I.start,D=I.count;for(let B=R,U=R+D;B<U;B+=3)T(e.getX(B+0)),T(e.getX(B+1)),T(e.getX(B+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new gt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,p=r.count;u<p;u++)r.setXYZ(u,0,0,0);let a=new F,n=new F,s=new F,o=new F,l=new F,c=new F,h=new F,d=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,m),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),c.fromBufferAttribute(r,m),o.add(h),l.add(h),c.add(h),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=i.count;u<p;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),r.setXYZ(u+0,h.x,h.y,h.z),r.setXYZ(u+1,h.x,h.y,h.z),r.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)li.fromBufferAttribute(e,i),li.normalize(),e.setXYZ(i,li.x,li.y,li.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new gt(u,h,d)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Ep,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,r);i.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(a[l]=h,n=!0)}n&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let a=e.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(i))}let n=e.morphAttributes;for(let c in n){let h=[],d=n[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yE=new F;var oc=new F,bv=new F,wv=new pt,Gi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=oc.subVectors(i,e).cross(bv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(oc),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let n=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:e.copy(t.start).addScaledVector(r,n)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wv.getNormalMatrix(t),r=this.coplanarPoint(oc).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ev=0,Qr=class extends Sa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ev++}),this.uuid=hn(),this.name="",this.type="Material",this.blending=qn,this.side=Ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kd,this.blendDst=_o,this.blendEquation=Kr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Kn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=X0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gl,this.stencilZFail=Gl,this.stencilZPass=Gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){at(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){at(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(e){let a=r(t.textures),n=r(t.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Gi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var _E=new F,SE=new F,ME=new F,bE=new Ee,wE=new Ee,EE=new $e,TE=new F,RE=new F,AE=new F,CE=new Ee,PE=new Ee,LE=new Ee;var IE=new F,DE=new F;var Dr=new F,lc=new F,Os=new F,Ns=new F,er=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dr.copy(this.origin).addScaledVector(this.direction,e),Dr.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){lc.copy(t).add(e).multiplyScalar(.5),Os.copy(e).sub(t).normalize(),Ns.copy(this.origin).sub(lc);let a=t.distanceTo(e)*.5,n=-this.direction.dot(Os),s=Ns.dot(this.direction),o=-Ns.dot(Os),l=Ns.lengthSq(),c=Math.abs(1-n*n),h,d,u,p;if(c>0)if(h=n*o-s,d=n*s-o,p=a*c,h>=0)if(d>=-p)if(d<=p){let g=1/c;h*=g,d*=g,u=h*(h+n*d+2*s)+d*(n*h+d+2*o)+l}else d=a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d=-a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d<=-p?(h=Math.max(0,-(-n*a+s)),d=h>0?-a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+l):d<=p?(h=0,d=Math.min(Math.max(-a,-o),a),u=d*(d+2*o)+l):(h=Math.max(0,-(n*a+s)),d=h>0?a:Math.min(Math.max(-a,-o),a),u=-h*h+d*(d+2*o)+l);else d=n>0?-a:a,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(lc).addScaledVector(Os,d),u}intersectSphere(t,e){if(t.radius<0)return null;Dr.subVectors(t.center,this.origin);let i=Dr.dot(this.direction),r=Dr.dot(Dr)-i*i,a=t.radius*t.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,e):this.at(s,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),c>=0?(a=(t.min.y-d.y)*c,n=(t.max.y-d.y)*c):(a=(t.max.y-d.y)*c,n=(t.min.y-d.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(s=(t.min.z-d.z)*h,o=(t.max.z-d.z)*h):(s=(t.max.z-d.z)*h,o=(t.min.z-d.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Dr)!==null}intersectTriangle(t,e,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,c=s.z,h=t.x-n.x,d=t.y-n.y,u=t.z-n.z,p=e.x-n.x,g=e.y-n.y,v=e.z-n.z,m=i.x-n.x,f=i.y-n.y,x=i.z-n.z,S=Math.abs(o),_=Math.abs(l),b=Math.abs(c),w,T,y,M,I,R,D,B,U,N,k,W;if(S>=_&&S>=b?(y=o,R=h,U=p,W=m,o>=0?(w=l,T=c,M=d,I=u,D=g,B=v,N=f,k=x):(w=c,T=l,M=u,I=d,D=v,B=g,N=x,k=f)):_>=b?(y=l,R=d,U=g,W=f,l>=0?(w=c,T=o,M=u,I=h,D=v,B=p,N=x,k=m):(w=o,T=c,M=h,I=u,D=p,B=v,N=m,k=x)):(y=c,R=u,U=v,W=x,c>=0?(w=o,T=l,M=h,I=d,D=p,B=g,N=m,k=f):(w=l,T=o,M=d,I=h,D=g,B=p,N=f,k=m)),y===0)return null;let j=w/y,V=T/y,H=1/y,q=M-j*R,Y=I-V*R,ie=D-j*U,pe=B-V*U,de=N-j*W,z=k-V*W,$=de*pe-z*ie,Q=q*z-Y*de,he=ie*Y-pe*q;if(r){if($<0||Q<0||he<0)return null}else if(($<0||Q<0||he<0)&&($>0||Q>0||he>0))return null;let we=$+Q+he;if(we===0)return null;let le=H*($*R+Q*U+he*W);return(we>0?le<0:le>0)?null:this.at(le/we,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wi=class extends Qr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=Jd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},nd=new $e,fa=new er,Us=new zi,sd=new F,zs=new F,Bs=new F,Hs=new F,cc=new F,ks=new F,od=new F,Gs=new F,Ke=class extends Ii{constructor(t=new ut,e=new wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let s=this.morphTargetInfluences;if(a&&s){ks.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let c=s[o],h=a[o];c!==0&&(cc.fromBufferAttribute(h,t),n?ks.addScaledVector(cc,c):ks.addScaledVector(cc.sub(e),c))}e.add(ks)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Us.copy(i.boundingSphere),Us.applyMatrix4(a),fa.copy(t.ray).recast(t.near),!(Us.containsPoint(fa.origin)===!1&&(fa.intersectSphere(Us,sd)===null||fa.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(nd.copy(a).invert(),fa.copy(t.ray).applyMatrix4(nd),!(i.boundingBox!==null&&fa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fa)))}_computeIntersections(t,e,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,g=d.length;p<g;p++){let v=d[p],m=n[v.materialIndex],f=Math.max(v.start,u.start),x=Math.min(s.count,Math.min(v.start+v.count,u.start+u.count));for(let S=f,_=x;S<_;S+=3){let b=s.getX(S),w=s.getX(S+1),T=s.getX(S+2);r=Vs(this,m,t,i,l,c,h,b,w,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),g=Math.min(s.count,u.start+u.count);for(let v=p,m=g;v<m;v+=3){let f=s.getX(v),x=s.getX(v+1),S=s.getX(v+2);r=Vs(this,n,t,i,l,c,h,f,x,S),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,g=d.length;p<g;p++){let v=d[p],m=n[v.materialIndex],f=Math.max(v.start,u.start),x=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let S=f,_=x;S<_;S+=3){let b=S,w=S+1,T=S+2;r=Vs(this,m,t,i,l,c,h,b,w,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let p=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let v=p,m=g;v<m;v+=3){let f=v,x=v+1,S=v+2;r=Vs(this,n,t,i,l,c,h,f,x,S),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}};function Tv(t,e,i,r,a,n,s,o){let l;if(e.side===Mi?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,e.side===Ur,o),l===null)return null;Gs.copy(o),Gs.applyMatrix4(t.matrixWorld);let c=i.ray.origin.distanceTo(Gs);return c<i.near||c>i.far?null:{distance:c,point:Gs.clone(),object:t}}function Vs(t,e,i,r,a,n,s,o,l,c){t.getVertexPosition(o,zs),t.getVertexPosition(l,Bs),t.getVertexPosition(c,Hs);let h=Tv(t,e,i,r,zs,Bs,Hs,od);if(h){let d=new F;Ja.getBarycoord(od,zs,Bs,Hs,d),a&&(h.uv=Ja.getInterpolatedAttribute(a,o,l,c,d,new Ee)),n&&(h.uv1=Ja.getInterpolatedAttribute(n,o,l,c,d,new Ee)),s&&(h.normal=Ja.getInterpolatedAttribute(s,o,l,c,d,new F),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new F,materialIndex:0};Ja.getNormal(zs,Bs,Hs,u.normal),h.face=u,h.barycoord=d}return h}var FE=new xt,OE=new xt,NE=new xt,UE=new xt,zE=new $e,BE=new F,HE=new zi,kE=new $e,GE=new er;var ni=class extends bi{constructor(t=null,e=1,i=1,r,a,n,s,o,l=di,c=di,h,d){super(null,n,s,o,l,c,r,a,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},VE=new $e,WE=new $e;var sr=class extends gt{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ja=new $e,ld=new $e,Ws=[],cd=new Qt,Rv=new $e,Hn=new Ke,kn=new zi,os=class extends Ke{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Rv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qt),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ja),cd.copy(t.boundingBox).applyMatrix4(ja),this.boundingBox.union(cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ja),kn.copy(t.boundingSphere).applyMatrix4(ja),this.boundingSphere.union(kn)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=t*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Hn.geometry=this.geometry,Hn.material=this.material,Hn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kn.copy(this.boundingSphere),kn.applyMatrix4(i),t.ray.intersectsSphere(kn)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ja),ld.multiplyMatrices(i,ja),Hn.matrixWorld=ld,Hn.raycast(t,Ws);for(let n=0,s=Ws.length;n<s;n++){let o=Ws[n];o.instanceId=a,o.object=this,e.push(o)}Ws.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ni(new Float32Array(r*this.count),r,this.count,yr,Vi));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*t;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ma=new zi,Av=new Ee(.5,.5),Xs=new F,Wi=class{constructor(t=new Gi,e=new Gi,i=new Gi,r=new Gi,a=new Gi,n=new Gi){this.planes=[t,e,i,r,a,n]}set(t,e,i,r,a,n){let s=this.planes;return s[0].copy(t),s[1].copy(e),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=nr,i=!1){let r=this.planes,a=t.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],h=a[5],d=a[6],u=a[7],p=a[8],g=a[9],v=a[10],m=a[11],f=a[12],x=a[13],S=a[14],_=a[15];if(r[0].setComponents(l-n,u-c,m-p,_-f).normalize(),r[1].setComponents(l+n,u+c,m+p,_+f).normalize(),r[2].setComponents(l+s,u+h,m+g,_+x).normalize(),r[3].setComponents(l-s,u-h,m-g,_-x).normalize(),i)r[4].setComponents(o,d,v,S).normalize(),r[5].setComponents(l-o,u-d,m-v,_-S).normalize();else if(r[4].setComponents(l-o,u-d,m-v,_-S).normalize(),e===nr)r[5].setComponents(l+o,u+d,m+v,_+S).normalize();else if(e===vo)r[5].setComponents(o,d,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ma.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ma.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ma)}intersectsSprite(t){ma.center.set(0,0,0);let e=Av.distanceTo(t.center);return ma.radius=.7071067811865476+e,ma.applyMatrix4(t.matrixWorld),this.intersectsSphere(ma)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Xs.x=r.normal.x>0?t.max.x:t.min.x,Xs.y=r.normal.y>0?t.max.y:t.min.y,Xs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hd=new $e,Cv=class Tp{constructor(){this.coordinateSystem=nr,this._frustums=[],this._count=0}setFromArrayCamera(e){let i=e.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];hd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Wi),r[a].setFromProjectionMatrix(hd,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}intersectsObject(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(e))return!0;return!1}containsPoint(e){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let i=this._frustums,r=e._frustums;for(let a=0;a<e._count;a++)i[a]===void 0&&(i[a]=new Wi),i[a].copy(r[a]);return this._count=e._count,this}clone(){return new Tp().copy(this)}};var Pv=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,i,r){let a=this.pool,n=this.list;this.index>=a.length&&a.push({start:-1,count:-1,z:-1,index:-1});let s=a[this.index];n.push(s),this.index++,s.start=t,s.count=e,s.z=i,s.index=r}reset(){this.list.length=0,this.index=0}},XE=new $e,jE=new tt(1,1,1),qE=new Wi,YE=new Cv,ZE=new Qt,$E=new zi,KE=new F,JE=new F,QE=new F,eT=new Pv,tT=new Ke;var iT=new F,rT=new F,aT=new $e,nT=new er,sT=new zi,oT=new F,lT=new F;var cT=new F,hT=new F;var Lv=class extends Qr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ud=new $e,lh=new er,js=new zi,qs=new F,Rp=class extends Ii{constructor(t=new ut,e=new Lv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,a=t.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere),js.applyMatrix4(r),js.radius+=a,t.ray.intersectsSphere(js)===!1)return;ud.copy(r).invert(),lh.copy(t.ray).applyMatrix4(ud);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,c=i.attributes.position;if(l!==null){let h=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=h,p=d;u<p;u++){let g=l.getX(u);qs.fromBufferAttribute(c,g),dd(qs,g,o,r,t,e,this)}}else{let h=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let u=h,p=d;u<p;u++)qs.fromBufferAttribute(c,u),dd(qs,u,o,r,t,e,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function dd(t,e,i,r,a,n,s){let o=lh.distanceSqToPoint(t);if(o<i){let l=new F;lh.closestPointToPoint(t,l),l.applyMatrix4(r);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;n.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var un=class extends bi{constructor(t=[],e=ya,i,r,a,n,s,o,l,c){super(t,e,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var is=class extends bi{constructor(t,e,i=xr,r,a,n,s=di,o=di,l,c=zr,h=1){if(c!==zr&&c!==va)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new wh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Iv=class extends is{constructor(t,e=xr,i=ya,r,a,n=di,s=di,o,l=zr){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,i,r,a,n,s,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ap=class extends bi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ei=class Cp extends ut{constructor(e=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,r,i,e,s,n,0),g("z","y","x",1,-1,r,i,-e,s,n,1),g("x","z","y",1,1,e,r,i,a,s,2),g("x","z","y",1,-1,e,r,-i,a,s,3),g("x","y","z",1,-1,e,i,r,a,n,4),g("x","y","z",-1,-1,e,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(d,2));function g(v,m,f,x,S,_,b,w,T,y,M){let I=_/T,R=b/y,D=_/2,B=b/2,U=w/2,N=T+1,k=y+1,W=0,j=0,V=new F;for(let H=0;H<k;H++){let q=H*R-B;for(let Y=0;Y<N;Y++){let ie=Y*I-D;V[v]=ie*x,V[m]=q*S,V[f]=U,c.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[f]=w>0?1:-1,h.push(V.x,V.y,V.z),d.push(Y/T),d.push(1-H/y),W+=1}}for(let H=0;H<y;H++)for(let q=0;q<T;q++){let Y=u+q+N*H,ie=u+q+N*(H+1),pe=u+(q+1)+N*(H+1),de=u+(q+1)+N*H;l.push(Y,ie,de),l.push(ie,pe,de),j+=6}o.addGroup(p,j,M),p+=j,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cp(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Dv=class Pp extends ut{constructor(e=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],c=[],h=i/2,d=Math.PI/2*e,u=i,p=2*d+u,g=r*2+n,v=a+1,m=new F,f=new F;for(let x=0;x<=g;x++){let S=0,_=0,b=0,w=0;if(x<=r){let M=x/r,I=M*Math.PI/2;_=-h-e*Math.cos(I),b=e*Math.sin(I),w=-e*Math.cos(I),S=M*d}else if(x<=r+n){let M=(x-r)/n;_=-h+M*i,b=e,w=0,S=d+M*u}else{let M=(x-r-n)/r,I=M*Math.PI/2;_=h+e*Math.sin(I),b=e*Math.cos(I),w=e*Math.sin(I),S=d+u+M*d}let T=Math.max(0,Math.min(1,S/p)),y=0;x===0?y=.5/a:x===g&&(y=-.5/a);for(let M=0;M<=a;M++){let I=M/a,R=I*Math.PI*2,D=Math.sin(R),B=Math.cos(R);f.x=-b*B,f.y=_,f.z=b*D,o.push(f.x,f.y,f.z),m.set(-b*B,w,b*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+y,T)}if(x>0){let M=(x-1)*v;for(let I=0;I<a;I++){let R=M+I,D=M+I+1,B=x*v+I,U=x*v+I+1;s.push(R,D,B),s.push(D,U,B)}}}this.setIndex(s),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pp(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Fv=class Lp extends ut{constructor(e=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],c=new F,h=new Ee;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=i;d++,u+=3){let p=r+d/i*a;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[u]/e+1)/2,h.y=(s[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(o,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lp(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Eo=class Ip extends ut{constructor(e=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),n=Math.floor(n);let h=[],d=[],u=[],p=[],g=0,v=[],m=r/2,f=0;x(),s===!1&&(e>0&&S(!0),i>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Be(d,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(p,2));function x(){let _=new F,b=new F,w=0,T=(i-e)/r;for(let y=0;y<=n;y++){let M=[],I=y/n,R=I*(i-e)+e;for(let D=0;D<=a;D++){let B=D/a,U=B*l+o,N=Math.sin(U),k=Math.cos(U);b.x=R*N,b.y=-I*r+m,b.z=R*k,d.push(b.x,b.y,b.z),_.set(N,T,k).normalize(),u.push(_.x,_.y,_.z),p.push(B,1-I),M.push(g++)}v.push(M)}for(let y=0;y<a;y++)for(let M=0;M<n;M++){let I=v[M][y],R=v[M+1][y],D=v[M+1][y+1],B=v[M][y+1];(e>0||M!==0)&&(h.push(I,R,B),w+=3),(i>0||M!==n-1)&&(h.push(R,D,B),w+=3)}c.addGroup(f,w,0),f+=w}function S(_){let b=g,w=new Ee,T=new F,y=0,M=_===!0?e:i,I=_===!0?1:-1;for(let D=1;D<=a;D++)d.push(0,m*I,0),u.push(0,I,0),p.push(.5,.5),g++;let R=g;for(let D=0;D<=a;D++){let B=D/a*l+o,U=Math.cos(B),N=Math.sin(B);T.x=M*N,T.y=m*I,T.z=M*U,d.push(T.x,T.y,T.z),u.push(0,I,0),w.x=U*.5+.5,w.y=N*.5*I+.5,p.push(w.x,w.y),g++}for(let D=0;D<a;D++){let B=b+D,U=R+D;_===!0?h.push(U,U+1,B):h.push(U+1,U,B),y+=3}c.addGroup(f,y,_===!0?1:2),f+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ip(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ov=class Dp extends Eo{constructor(e=1,i=1,r=32,a=1,n=!1,s=0,o=Math.PI*2){super(0,e,i,r,a,n,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:o}}static fromJSON(e){return new Dp(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ls=class Fp extends ut{constructor(e=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:r,detail:a};let n=[],s=[];o(a),c(r),h(),this.setAttribute("position",new Be(n,3)),this.setAttribute("normal",new Be(n.slice(),3)),this.setAttribute("uv",new Be(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new F,_=new F,b=new F;for(let w=0;w<i.length;w+=3)p(i[w+0],S),p(i[w+1],_),p(i[w+2],b),l(S,_,b,x)}function l(x,S,_,b){let w=b+1,T=[];for(let y=0;y<=w;y++){T[y]=[];let M=x.clone().lerp(_,y/w),I=S.clone().lerp(_,y/w),R=w-y;for(let D=0;D<=R;D++)D===0&&y===w?T[y][D]=M:T[y][D]=M.clone().lerp(I,D/R)}for(let y=0;y<w;y++)for(let M=0;M<2*(w-y)-1;M++){let I=Math.floor(M/2);M%2===0?(u(T[y][I+1]),u(T[y+1][I]),u(T[y][I])):(u(T[y][I+1]),u(T[y+1][I+1]),u(T[y+1][I]))}}function c(x){let S=new F;for(let _=0;_<n.length;_+=3)S.x=n[_+0],S.y=n[_+1],S.z=n[_+2],S.normalize().multiplyScalar(x),n[_+0]=S.x,n[_+1]=S.y,n[_+2]=S.z}function h(){let x=new F;for(let S=0;S<n.length;S+=3){x.x=n[S+0],x.y=n[S+1],x.z=n[S+2];let _=m(x)/2/Math.PI+.5,b=f(x)/Math.PI+.5;s.push(_,1-b)}g(),d()}function d(){for(let x=0;x<s.length;x+=6){let S=s[x+0],_=s[x+2],b=s[x+4],w=Math.max(S,_,b),T=Math.min(S,_,b);w>.9&&T<.1&&(S<.2&&(s[x+0]+=1),_<.2&&(s[x+2]+=1),b<.2&&(s[x+4]+=1))}}function u(x){n.push(x.x,x.y,x.z)}function p(x,S){let _=x*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function g(){let x=new F,S=new F,_=new F,b=new F,w=new Ee,T=new Ee,y=new Ee;for(let M=0,I=0;M<n.length;M+=9,I+=6){x.set(n[M+0],n[M+1],n[M+2]),S.set(n[M+3],n[M+4],n[M+5]),_.set(n[M+6],n[M+7],n[M+8]),w.set(s[I+0],s[I+1]),T.set(s[I+2],s[I+3]),y.set(s[I+4],s[I+5]),b.copy(x).add(S).add(_).divideScalar(3);let R=m(b);v(w,I+0,x,R),v(T,I+2,S,R),v(y,I+4,_,R)}}function v(x,S,_,b){b<0&&x.x===1&&(s[S]=x.x-1),_.x===0&&_.z===0&&(s[S]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fp(e.vertices,e.indices,e.radius,e.detail)}},Nv=class Op extends ls{constructor(e=1,i=0){let r=(1+Math.sqrt(5))/2,a=1/r,n=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-a,-r,0,-a,r,0,a,-r,0,a,r,-a,-r,0,-a,r,0,a,-r,0,a,r,0,-r,0,-a,r,0,-a,-r,0,a,r,0,a],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(n,s,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Op(e.radius,e.detail)}},Ys=new F,Zs=new F,hc=new F,$s=new Ja,Uv=class extends ut{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(lo*e),a=t.getIndex(),n=t.getAttribute("position"),s=a?a.count:n.count,o=[0,0,0],l=["a","b","c"],c=new Array(3),h={},d=[];for(let u=0;u<s;u+=3){a?(o[0]=a.getX(u),o[1]=a.getX(u+1),o[2]=a.getX(u+2)):(o[0]=u,o[1]=u+1,o[2]=u+2);let{a:p,b:g,c:v}=$s;if(p.fromBufferAttribute(n,o[0]),g.fromBufferAttribute(n,o[1]),v.fromBufferAttribute(n,o[2]),$s.getNormal(hc),c[0]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,c[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,c[2]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,!(c[0]===c[1]||c[1]===c[2]||c[2]===c[0]))for(let m=0;m<3;m++){let f=(m+1)%3,x=c[m],S=c[f],_=$s[l[m]],b=$s[l[f]],w=`${x}_${S}`,T=`${S}_${x}`;T in h&&h[T]?(hc.dot(h[T].normal)<=r&&(d.push(_.x,_.y,_.z),d.push(b.x,b.y,b.z)),h[T]=null):w in h||(h[w]={index0:o[m],index1:o[f],normal:hc.clone()})}}for(let u in h)if(h[u]){let{index0:p,index1:g}=h[u];Ys.fromBufferAttribute(n,p),Zs.fromBufferAttribute(n,g),d.push(Ys.x,Ys.y,Ys.z),d.push(Zs.x,Zs.y,Zs.z)}this.setAttribute("position",new Be(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},_r=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),a=0;e.push(0);for(let n=1;n<=t;n++)i=this.getPoint(n/t),a+=i.distanceTo(r),e.push(a),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,a=i.length,n;e?n=e:n=t*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let c=i[r],h=i[r+1]-c,d=(n-c)/h;return(r+d)/(a-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=e||(a.isVector2?new Ee:new F);return s.copy(n).sub(a).normalize(),s}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,r=[],a=[],n=[],s=new F,o=new $e;for(let u=0;u<=t;u++){let p=u/t;r[u]=this.getTangentAt(p,new F)}a[0]=new F,n[0]=new F;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let u=1;u<=t;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),s.crossVectors(r[u-1],r[u]),s.length()>Number.EPSILON){s.normalize();let p=Math.acos(vt(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(s,p))}n[u].crossVectors(r[u],a[u])}if(e===!0){let u=Math.acos(vt(a[0].dot(a[t]),-1,1));u/=t,r[0].dot(s.crossVectors(a[0],a[t]))>0&&(u=-u);for(let p=1;p<=t;p++)a[p].applyMatrix4(o.makeRotationAxis(r[p],u*p)),n[p].crossVectors(r[p],a[p])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Th=class extends _r{constructor(t=0,e=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(t,e=new Ee){let i=e,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+t*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return i.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zv=class extends Th{constructor(t,e,i,r,a,n){super(t,e,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function Rh(){let t=0,e=0,i=0,r=0;function a(n,s,o,l){t=n,e=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,c){a(s,o,c*(o-n),c*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,c,h,d){let u=(s-n)/c-(o-n)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+d)+(l-o)/d;u*=h,p*=h,a(s,o,u,p)},calc:function(n){let s=n*n,o=s*n;return t+e*n+i*s+r*o}}}var pd=new F,fd=new F,uc=new Rh,dc=new Rh,pc=new Rh,Bv=class extends _r{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new F){let i=e,r=this.points,a=r.length,n=(a-(this.closed?0:1))*t,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,c;this.closed||s>0?l=r[(s-1)%a]:(fd.subVectors(r[0],r[1]).add(r[0]),l=fd);let h=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?c=r[(s+2)%a]:(pd.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=pd),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),u),g=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(c),u);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),uc.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,p,g,v),dc.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,p,g,v),pc.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,p,g,v)}else this.curveType==="catmullrom"&&(uc.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),dc.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),pc.initCatmullRom(l.z,h.z,d.z,c.z,this.tension));return i.set(uc.calc(o),dc.calc(o),pc.calc(o)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new F().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function md(t,e,i,r,a){let n=(r-e)*.5,s=(a-i)*.5,o=t*t,l=t*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*t+i}function Hv(t,e){let i=1-t;return i*i*e}function kv(t,e){return 2*(1-t)*t*e}function Gv(t,e){return t*t*e}function Zn(t,e,i,r){return Hv(t,e)+kv(t,i)+Gv(t,r)}function Vv(t,e){let i=1-t;return i*i*i*e}function Wv(t,e){let i=1-t;return 3*i*i*t*e}function Xv(t,e){return 3*(1-t)*t*t*e}function jv(t,e){return t*t*t*e}function $n(t,e,i,r,a){return Vv(t,e)+Wv(t,i)+Xv(t,r)+jv(t,a)}var Np=class extends _r{constructor(t=new Ee,e=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Ee){let i=e,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set($n(t,r.x,a.x,n.x,s.x),$n(t,r.y,a.y,n.y,s.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},qv=class extends _r{constructor(t=new F,e=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new F){let i=e,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set($n(t,r.x,a.x,n.x,s.x),$n(t,r.y,a.y,n.y,s.y),$n(t,r.z,a.z,n.z,s.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Up=class extends _r{constructor(t=new Ee,e=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ee){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ee){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yv=class extends _r{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zp=class extends _r{constructor(t=new Ee,e=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ee){let i=e,r=this.v0,a=this.v1,n=this.v2;return i.set(Zn(t,r.x,a.x,n.x),Zn(t,r.y,a.y,n.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bp=class extends _r{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,r=this.v0,a=this.v1,n=this.v2;return i.set(Zn(t,r.x,a.x,n.x),Zn(t,r.y,a.y,n.y),Zn(t,r.z,a.z,n.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hp=class extends _r{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ee){let i=e,r=this.points,a=(r.length-1)*t,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],c=r[n>r.length-2?r.length-1:n+1],h=r[n>r.length-3?r.length-1:n+2];return i.set(md(s,o.x,l.x,c.x,h.x),md(s,o.y,l.y,c.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Ee().fromArray(r))}return this}},xo=Object.freeze({__proto__:null,ArcCurve:zv,CatmullRomCurve3:Bv,CubicBezierCurve:Np,CubicBezierCurve3:qv,EllipseCurve:Th,LineCurve:Up,LineCurve3:Yv,QuadraticBezierCurve:zp,QuadraticBezierCurve3:Bp,SplineCurve:Hp}),Zv=class extends _r{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?t*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?t*n.points.length:t,o=n.getPoints(s);for(let l=0;l<o.length;l++){let c=o[l];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new xo[r.type]().fromJSON(r))}return this}},gd=class extends Zv{constructor(t){super(),this.type="Path",this.currentPoint=new Ee,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Up(this.currentPoint.clone(),new Ee(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let a=new zp(this.currentPoint.clone(),new Ee(t,e),new Ee(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,a,n){let s=new Np(this.currentPoint.clone(),new Ee(t,e),new Ee(i,r),new Ee(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Hp(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+s,e+o,i,r,a,n),this}absarc(t,e,i,r,a,n){return this.absellipse(t,e,i,i,r,a,n),this}ellipse(t,e,i,r,a,n,s,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,i,r,a,n,s,o),this}absellipse(t,e,i,r,a,n,s,o){let l=new Th(t,e,i,r,a,n,s,o);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kp=class extends gd{constructor(t){super(t),this.uuid=hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new gd().fromJSON(r))}return this}};function $v(t,e,i=2){let r=e&&e.length,a=r?e[0]*i:t.length,n=Gp(t,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,c;if(r&&(n=t1(t,e,n,i)),t.length>80*i){o=t[0],l=t[1];let h=o,d=l;for(let u=i;u<a;u+=i){let p=t[u],g=t[u+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return rs(n,s,i,o,l,c,0),s}function Gp(t,e,i,r,a){let n;if(a===d1(t,e,i,r)>0)for(let s=e;s<i;s+=r)n=vd(s/r|0,t[s],t[s+1],n);else for(let s=i-r;s>=e;s-=r)n=vd(s/r|0,t[s],t[s+1],n);return n&&ln(n,n.next)&&(ns(n),n=n.next),n}function _a(t,e){if(!t)return t;e||(e=t);let i=t,r;do if(r=!1,!i.steiner&&(ln(i,i.next)||Ht(i.prev,i,i.next)===0)){if(ns(i),i=e=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==e);return e}function rs(t,e,i,r,a,n,s){if(!t)return;!s&&n&&s1(t,r,a,n);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(n?Jv(t,r,a,n):Kv(t)){e.push(l.i,t.i,c.i),ns(t),t=c.next,o=c.next;continue}if(t=c,t===o){s?s===1?(t=Qv(_a(t),e),rs(t,e,i,r,a,n,2)):s===2&&e1(t,e,i,r,a,n):rs(_a(t),e,i,r,a,n,1);break}}}function Kv(t){let e=t.prev,i=t,r=t.next;if(Ht(e,i,r)>=0)return!1;let a=e.x,n=i.x,s=r.x,o=e.y,l=i.y,c=r.y,h=Math.min(a,n,s),d=Math.min(o,l,c),u=Math.max(a,n,s),p=Math.max(o,l,c),g=r.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&Xn(a,o,n,l,s,c,g.x,g.y)&&Ht(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jv(t,e,i,r){let a=t.prev,n=t,s=t.next;if(Ht(a,n,s)>=0)return!1;let o=a.x,l=n.x,c=s.x,h=a.y,d=n.y,u=s.y,p=Math.min(o,l,c),g=Math.min(h,d,u),v=Math.max(o,l,c),m=Math.max(h,d,u),f=ch(p,g,e,i,r),x=ch(v,m,e,i,r),S=t.prevZ,_=t.nextZ;for(;S&&S.z>=f&&_&&_.z<=x;){if(S.x>=p&&S.x<=v&&S.y>=g&&S.y<=m&&S!==a&&S!==s&&Xn(o,h,l,d,c,u,S.x,S.y)&&Ht(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==a&&_!==s&&Xn(o,h,l,d,c,u,_.x,_.y)&&Ht(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=f;){if(S.x>=p&&S.x<=v&&S.y>=g&&S.y<=m&&S!==a&&S!==s&&Xn(o,h,l,d,c,u,S.x,S.y)&&Ht(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=x;){if(_.x>=p&&_.x<=v&&_.y>=g&&_.y<=m&&_!==a&&_!==s&&Xn(o,h,l,d,c,u,_.x,_.y)&&Ht(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Qv(t,e){let i=t;do{let r=i.prev,a=i.next.next;!ln(r,a)&&Wp(r,i,i.next,a)&&as(r,a)&&as(a,r)&&(e.push(r.i,i.i,a.i),ns(i),ns(i.next),i=t=a),i=i.next}while(i!==t);return _a(i)}function e1(t,e,i,r,a,n){let s=t;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&c1(s,o)){let l=Xp(s,o);s=_a(s,s.next),l=_a(l,l.next),rs(s,e,i,r,a,n,0),rs(l,e,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==t)}function t1(t,e,i,r){let a=[];for(let n=0,s=e.length;n<s;n++){let o=e[n]*r,l=n<s-1?e[n+1]*r:t.length,c=Gp(t,o,l,r,!1);c===c.next&&(c.steiner=!0),a.push(l1(c))}a.sort(i1);for(let n=0;n<a.length;n++)i=r1(a[n],i);return i}function i1(t,e){let i=t.x-e.x;if(i===0&&(i=t.y-e.y,i===0)){let r=(t.next.y-t.y)/(t.next.x-t.x),a=(e.next.y-e.y)/(e.next.x-e.x);i=r-a}return i}function r1(t,e){let i=a1(t,e);if(!i)return e;let r=Xp(i,t);return _a(r,r.next),_a(i,i.next)}function a1(t,e){let i=e,r=t.x,a=t.y,n=-1/0,s;if(ln(t,i))return i;do{if(ln(t,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&Vp(a<c?r:n,a,l,c,a<c?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);as(i,t)&&(d<h||d===h&&(i.x>s.x||i.x===s.x&&n1(s,i)))&&(s=i,h=d)}i=i.next}while(i!==o);return s}function n1(t,e){return Ht(t.prev,t,e.prev)<0&&Ht(e.next,t,t.next)<0}function s1(t,e,i,r){let a=t;do a.z===0&&(a.z=ch(a.x,a.y,e,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==t);a.prevZ.nextZ=null,a.prevZ=null,o1(a)}function o1(t){let e,i=1;do{let r=t,a;t=null;let n=null;for(e=0;r;){e++;let s=r,o=0;for(let c=0;c<i&&(o++,s=s.nextZ,!!s);c++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:t=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(e>1);return t}function ch(t,e,i,r,a){return t=(t-i)*a|0,e=(e-r)*a|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function l1(t){let e=t,i=t;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==t);return i}function Vp(t,e,i,r,a,n,s,o){return(a-s)*(e-o)>=(t-s)*(n-o)&&(t-s)*(r-o)>=(i-s)*(e-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function Xn(t,e,i,r,a,n,s,o){return!(t===s&&e===o)&&Vp(t,e,i,r,a,n,s,o)}function c1(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!h1(t,e)&&(as(t,e)&&as(e,t)&&u1(t,e)&&(Ht(t.prev,t,e.prev)||Ht(t,e.prev,e))||ln(t,e)&&Ht(t.prev,t,t.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(t,e,i){return(e.y-t.y)*(i.x-e.x)-(e.x-t.x)*(i.y-e.y)}function ln(t,e){return t.x===e.x&&t.y===e.y}function Wp(t,e,i,r){let a=Js(Ht(t,e,i)),n=Js(Ht(t,e,r)),s=Js(Ht(i,r,t)),o=Js(Ht(i,r,e));return!!(a!==n&&s!==o||a===0&&Ks(t,i,e)||n===0&&Ks(t,r,e)||s===0&&Ks(i,t,r)||o===0&&Ks(i,e,r))}function Ks(t,e,i){return e.x<=Math.max(t.x,i.x)&&e.x>=Math.min(t.x,i.x)&&e.y<=Math.max(t.y,i.y)&&e.y>=Math.min(t.y,i.y)}function Js(t){return t>0?1:t<0?-1:0}function h1(t,e){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==e.i&&i.next.i!==e.i&&Wp(i,i.next,t,e))return!0;i=i.next}while(i!==t);return!1}function as(t,e){return Ht(t.prev,t,t.next)<0?Ht(t,e,t.next)>=0&&Ht(t,t.prev,e)>=0:Ht(t,e,t.prev)<0||Ht(t,t.next,e)<0}function u1(t,e){let i=t,r=!1,a=(t.x+e.x)/2,n=(t.y+e.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r}function Xp(t,e){let i=hh(t.i,t.x,t.y),r=hh(e.i,e.x,e.y),a=t.next,n=e.prev;return t.next=e,e.prev=t,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function vd(t,e,i,r){let a=hh(t,e,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function ns(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function hh(t,e,i){return{i:t,x:e,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function d1(t,e,i,r){let a=0;for(let n=e,s=i-r;n<i;n+=r)a+=(t[s]-t[n])*(t[n+1]+t[s+1]),s=n;return a}var p1=class{static triangulate(t,e,i=2){return $v(t,e,i)}},xa=class jp{static area(e){let i=e.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=e[a].x*e[n].y-e[n].x*e[a].y;return r*.5}static isClockWise(e){return jp.area(e)<0}static triangulateShape(e,i){let r=[],a=[],n=[];xd(e),yd(r,e);let s=e.length;i.forEach(xd);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,yd(r,i[l]);let o=p1.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}};function xd(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function yd(t,e){for(let i=0;i<e.length;i++)t.push(e[i].x),t.push(e[i].y)}var f1=class qp extends ut{constructor(e=new kp([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:i},e=Array.isArray(e)?e:[e];let r=this,a=[],n=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];s(c)}this.setAttribute("position",new Be(a,3)),this.setAttribute("uv",new Be(n,2)),this.computeVertexNormals();function s(o){let l=[],c=i.curveSegments!==void 0?i.curveSegments:12,h=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,u=i.bevelEnabled!==void 0?i.bevelEnabled:!0,p=i.bevelThickness!==void 0?i.bevelThickness:.2,g=i.bevelSize!==void 0?i.bevelSize:p-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,f=i.extrudePath,x=i.UVGenerator!==void 0?i.UVGenerator:m1,S,_=!1,b,w,T,y;if(f){S=f.getSpacedPoints(h),_=!0,u=!1;let se=f.isCatmullRomCurve3?f.closed:!1;b=f.computeFrenetFrames(h,se),w=new F,T=new F,y=new F}u||(m=0,p=0,g=0,v=0);let M=o.extractPoints(c),I=M.shape,R=M.holes;if(!xa.isClockWise(I)){I=I.reverse();for(let se=0,ae=R.length;se<ae;se++){let me=R[se];xa.isClockWise(me)&&(R[se]=me.reverse())}}function D(se){let ae=10000000000000001e-36,me=se[0];for(let Ce=1;Ce<=se.length;Ce++){let Le=Ce%se.length,De=se[Le],Ne=De.x-me.x,P=De.y-me.y,O=Ne*Ne+P*P,C=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(me.x),Math.abs(me.y)),K=ae*C*C;if(O<=K){se.splice(Le,1),Ce--;continue}me=De}}D(I),R.forEach(D);let B=R.length,U=I;for(let se=0;se<B;se++){let ae=R[se];I=I.concat(ae)}function N(se,ae,me){return ae||nt("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(ae,me)}let k=I.length;function W(se,ae,me){let Ce,Le,De,Ne=se.x-ae.x,P=se.y-ae.y,O=me.x-se.x,C=me.y-se.y,K=Ne*Ne+P*P,ce=Ne*C-P*O;if(Math.abs(ce)>Number.EPSILON){let _e=Math.sqrt(K),A=Math.sqrt(O*O+C*C),E=ae.x-P/_e,G=ae.y+Ne/_e,te=me.x-C/A,oe=me.y+O/A,fe=((te-E)*C-(oe-G)*O)/(Ne*C-P*O);Ce=E+Ne*fe-se.x,Le=G+P*fe-se.y;let Se=Ce*Ce+Le*Le;if(Se<=2)return new Ee(Ce,Le);De=Math.sqrt(Se/2)}else{let _e=!1;Ne>Number.EPSILON?O>Number.EPSILON&&(_e=!0):Ne<-Number.EPSILON?O<-Number.EPSILON&&(_e=!0):Math.sign(P)===Math.sign(C)&&(_e=!0),_e?(Ce=-P,Le=Ne,De=Math.sqrt(K)):(Ce=Ne,Le=P,De=Math.sqrt(K/2))}return new Ee(Ce/De,Le/De)}let j=[];for(let se=0,ae=U.length,me=ae-1,Ce=se+1;se<ae;se++,me++,Ce++)me===ae&&(me=0),Ce===ae&&(Ce=0),j[se]=W(U[se],U[me],U[Ce]);let V=[],H,q=j.concat();for(let se=0,ae=B;se<ae;se++){let me=R[se];H=[];for(let Ce=0,Le=me.length,De=Le-1,Ne=Ce+1;Ce<Le;Ce++,De++,Ne++)De===Le&&(De=0),Ne===Le&&(Ne=0),H[Ce]=W(me[Ce],me[De],me[Ne]);V.push(H),q=q.concat(H)}let Y;if(m===0)Y=xa.triangulateShape(U,R);else{let se=[],ae=[];for(let me=0;me<m;me++){let Ce=me/m,Le=p*Math.cos(Ce*Math.PI/2),De=g*Math.sin(Ce*Math.PI/2)+v;for(let Ne=0,P=U.length;Ne<P;Ne++){let O=N(U[Ne],j[Ne],De);Q(O.x,O.y,-Le),Ce===0&&se.push(O)}for(let Ne=0,P=B;Ne<P;Ne++){let O=R[Ne];H=V[Ne];let C=[];for(let K=0,ce=O.length;K<ce;K++){let _e=N(O[K],H[K],De);Q(_e.x,_e.y,-Le),Ce===0&&C.push(_e)}Ce===0&&ae.push(C)}}Y=xa.triangulateShape(se,ae)}let ie=Y.length,pe=g+v;for(let se=0;se<k;se++){let ae=u?N(I[se],q[se],pe):I[se];_?(T.copy(b.normals[0]).multiplyScalar(ae.x),w.copy(b.binormals[0]).multiplyScalar(ae.y),y.copy(S[0]).add(T).add(w),Q(y.x,y.y,y.z)):Q(ae.x,ae.y,0)}for(let se=1;se<=h;se++)for(let ae=0;ae<k;ae++){let me=u?N(I[ae],q[ae],pe):I[ae];_?(T.copy(b.normals[se]).multiplyScalar(me.x),w.copy(b.binormals[se]).multiplyScalar(me.y),y.copy(S[se]).add(T).add(w),Q(y.x,y.y,y.z)):Q(me.x,me.y,d/h*se)}for(let se=m-1;se>=0;se--){let ae=se/m,me=p*Math.cos(ae*Math.PI/2),Ce=g*Math.sin(ae*Math.PI/2)+v;for(let Le=0,De=U.length;Le<De;Le++){let Ne=N(U[Le],j[Le],Ce);Q(Ne.x,Ne.y,d+me)}for(let Le=0,De=R.length;Le<De;Le++){let Ne=R[Le];H=V[Le];for(let P=0,O=Ne.length;P<O;P++){let C=N(Ne[P],H[P],Ce);_?Q(C.x,C.y+S[h-1].y,S[h-1].x+me):Q(C.x,C.y,d+me)}}}de(),z();function de(){let se=a.length/3;if(u){let ae=0,me=k*ae;for(let Ce=0;Ce<ie;Ce++){let Le=Y[Ce];he(Le[2]+me,Le[1]+me,Le[0]+me)}ae=h+m*2,me=k*ae;for(let Ce=0;Ce<ie;Ce++){let Le=Y[Ce];he(Le[0]+me,Le[1]+me,Le[2]+me)}}else{for(let ae=0;ae<ie;ae++){let me=Y[ae];he(me[2],me[1],me[0])}for(let ae=0;ae<ie;ae++){let me=Y[ae];he(me[0]+k*h,me[1]+k*h,me[2]+k*h)}}r.addGroup(se,a.length/3-se,0)}function z(){let se=a.length/3,ae=0;$(U,ae),ae+=U.length;for(let me=0,Ce=R.length;me<Ce;me++){let Le=R[me];$(Le,ae),ae+=Le.length}r.addGroup(se,a.length/3-se,1)}function $(se,ae){let me=se.length;for(;--me>=0;){let Ce=me,Le=me-1;Le<0&&(Le=se.length-1);for(let De=0,Ne=h+m*2;De<Ne;De++){let P=k*De,O=k*(De+1),C=ae+Ce+P,K=ae+Le+P,ce=ae+Le+O,_e=ae+Ce+O;we(C,K,ce,_e)}}}function Q(se,ae,me){l.push(se),l.push(ae),l.push(me)}function he(se,ae,me){le(se),le(ae),le(me);let Ce=a.length/3,Le=x.generateTopUV(r,a,Ce-3,Ce-2,Ce-1);Ae(Le[0]),Ae(Le[1]),Ae(Le[2])}function we(se,ae,me,Ce){le(se),le(ae),le(Ce),le(ae),le(me),le(Ce);let Le=a.length/3,De=x.generateSideWallUV(r,a,Le-6,Le-3,Le-2,Le-1);Ae(De[0]),Ae(De[1]),Ae(De[3]),Ae(De[1]),Ae(De[2]),Ae(De[3])}function le(se){a.push(l[se*3+0]),a.push(l[se*3+1]),a.push(l[se*3+2])}function Ae(se){n.push(se.x),n.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return g1(i,r,e)}static fromJSON(e,i){let r=[];for(let n=0,s=e.shapes.length;n<s;n++){let o=i[e.shapes[n]];r.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new xo[a.type]().fromJSON(a)),new qp(r,e.options)}},m1={generateTopUV:function(t,e,i,r,a){let n=e[i*3],s=e[i*3+1],o=e[r*3],l=e[r*3+1],c=e[a*3],h=e[a*3+1];return[new Ee(n,s),new Ee(o,l),new Ee(c,h)]},generateSideWallUV:function(t,e,i,r,a,n){let s=e[i*3],o=e[i*3+1],l=e[i*3+2],c=e[r*3],h=e[r*3+1],d=e[r*3+2],u=e[a*3],p=e[a*3+1],g=e[a*3+2],v=e[n*3],m=e[n*3+1],f=e[n*3+2];return Math.abs(o-h)<Math.abs(s-c)?[new Ee(s,1-l),new Ee(c,1-d),new Ee(u,1-g),new Ee(v,1-f)]:[new Ee(o,1-l),new Ee(h,1-d),new Ee(p,1-g),new Ee(m,1-f)]}};function g1(t,e,i){if(i.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let n=t[r];i.shapes.push(n.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},e),e.extrudePath!==void 0&&(i.options.extrudePath=e.extrudePath.toJSON()),i}var Ah=class Yp extends ls{constructor(e=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,e,i),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Yp(e.radius,e.detail)}},v1=class Zp extends ut{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=vt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],c=[],h=1/i,d=new F,u=new Ee,p=new F,g=new F,v=new F,m=0,f=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,f=e[x+1].y-e[x].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[x+1].x-e[x].x,f=e[x+1].y-e[x].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let x=0;x<=i;x++){let S=r+x*h*a,_=Math.sin(S),b=Math.cos(S);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*_,d.y=e[w].y,d.z=e[w].x*b,s.push(d.x,d.y,d.z),u.x=x/i,u.y=w/(e.length-1),o.push(u.x,u.y);let T=l[3*w+0]*_,y=l[3*w+1],M=l[3*w+0]*b;c.push(T,y,M)}}for(let x=0;x<i;x++)for(let S=0;S<e.length-1;S++){let _=S+x*e.length,b=_,w=_+e.length,T=_+e.length+1,y=_+1;n.push(b,w,y),n.push(T,y,w)}this.setIndex(n),this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(o,2)),this.setAttribute("normal",new Be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zp(e.points,e.segments,e.phiStart,e.phiLength)}},x1=class $p extends ls{constructor(e=1,i=0){let r=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],a=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(r,a,e,i),this.type="OctahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new $p(e.radius,e.detail)}},Xi=class Kp extends ut{constructor(e=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:a};let n=e/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,h=l+1,d=e/o,u=i/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let x=f*u-s;for(let S=0;S<c;S++){let _=S*d-n;g.push(_,-x,0),v.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let S=x+c*f,_=x+c*(f+1),b=x+1+c*(f+1),w=x+1+c*f;p.push(S,_,w),p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kp(e.width,e.height,e.widthSegments,e.heightSegments)}},Ch=class Jp extends ut{constructor(e=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let o=[],l=[],c=[],h=[],d=e,u=(i-e)/a,p=new F,g=new Ee;for(let v=0;v<=a;v++){for(let m=0;m<=r;m++){let f=n+m/r*s;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/i+1)/2,g.y=(p.y/i+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<a;v++){let m=v*(r+1);for(let f=0;f<r;f++){let x=f+m,S=x,_=x+r+1,b=x+r+2,w=x+1;o.push(S,_,w),o.push(_,b,w)}}this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jp(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},y1=class Qp extends ut{constructor(e=new kp([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),i=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:i};let r=[],a=[],n=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(r),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(n,3)),this.setAttribute("uv",new Be(s,2));function c(h){let d=a.length/3,u=h.extractPoints(i),p=u.shape,g=u.holes;xa.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let x=g[m];xa.isClockWise(x)===!0&&(g[m]=x.reverse())}let v=xa.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let x=g[m];p=p.concat(x)}for(let m=0,f=p.length;m<f;m++){let x=p[m];a.push(x.x,x.y,0),n.push(0,0,1),s.push(x.x,x.y)}for(let m=0,f=v.length;m<f;m++){let x=v[m],S=x[0]+d,_=x[1]+d,b=x[2]+d;r.push(S,_,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),i=this.parameters.shapes;return _1(i,e)}static fromJSON(e,i){let r=[];for(let a=0,n=e.shapes.length;a<n;a++){let s=i[e.shapes[a]];r.push(s)}return new Qp(r,e.curveSegments)}};function _1(t,e){if(e.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let a=t[i];e.shapes.push(a.uuid)}else e.shapes.push(t.uuid);return e}var Ph=class ef extends ut{constructor(e=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new F,u=new F,p=[],g=[],v=[],m=[];for(let f=0;f<=r;f++){let x=[],S=f/r,_=s+S*o,b=e*Math.cos(_),w=Math.sqrt(e*e-b*b),T=0;f===0&&s===0?T=.5/i:f===r&&l===Math.PI&&(T=-.5/i);for(let y=0;y<=i;y++){let M=y/i,I=a+M*n;d.x=-w*Math.cos(I),d.y=b,d.z=w*Math.sin(I),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(M+T,1-S),x.push(c++)}h.push(x)}for(let f=0;f<r;f++)for(let x=0;x<i;x++){let S=h[f][x+1],_=h[f][x],b=h[f+1][x],w=h[f+1][x+1];(f!==0||s>0)&&p.push(S,_,w),(f!==r-1||l<Math.PI)&&p.push(_,b,w)}this.setIndex(p),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ef(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},S1=class tf extends ls{constructor(e=1,i=0){let r=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],a=[2,1,0,0,3,2,1,3,0,2,3,1];super(r,a,e,i),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new tf(e.radius,e.detail)}},M1=class rf extends ut{constructor(e=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=new F,p=new F,g=new F;for(let v=0;v<=r;v++){let m=s+v/r*o;for(let f=0;f<=a;f++){let x=f/a*n;p.x=(e+i*Math.cos(m))*Math.cos(x),p.y=(e+i*Math.cos(m))*Math.sin(x),p.z=i*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),g.subVectors(p,u).normalize(),h.push(g.x,g.y,g.z),d.push(f/a),d.push(v/r)}}for(let v=1;v<=r;v++)for(let m=1;m<=a;m++){let f=(a+1)*v+m-1,x=(a+1)*(v-1)+m-1,S=(a+1)*(v-1)+m,_=(a+1)*v+m;l.push(f,x,_),l.push(x,S,_)}this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rf(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},b1=class af extends ut{constructor(e=1,i=.4,r=64,a=8,n=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:i,tubularSegments:r,radialSegments:a,p:n,q:s},r=Math.floor(r),a=Math.floor(a);let o=[],l=[],c=[],h=[],d=new F,u=new F,p=new F,g=new F,v=new F,m=new F,f=new F;for(let S=0;S<=r;++S){let _=S/r*n*Math.PI*2;x(_,n,s,e,p),x(_+.01,n,s,e,g),m.subVectors(g,p),f.addVectors(g,p),v.crossVectors(m,f),f.crossVectors(v,m),v.normalize(),f.normalize();for(let b=0;b<=a;++b){let w=b/a*Math.PI*2,T=-i*Math.cos(w),y=i*Math.sin(w);d.x=p.x+(T*f.x+y*v.x),d.y=p.y+(T*f.y+y*v.y),d.z=p.z+(T*f.z+y*v.z),l.push(d.x,d.y,d.z),u.subVectors(d,p).normalize(),c.push(u.x,u.y,u.z),h.push(S/r),h.push(b/a)}}for(let S=1;S<=r;S++)for(let _=1;_<=a;_++){let b=(a+1)*(S-1)+(_-1),w=(a+1)*S+(_-1),T=(a+1)*S+_,y=(a+1)*(S-1)+_;o.push(b,w,y),o.push(w,T,y)}this.setIndex(o),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2));function x(S,_,b,w,T){let y=Math.cos(S),M=Math.sin(S),I=b/_*S,R=Math.cos(I);T.x=w*(2+R)*.5*y,T.y=w*(2+R)*M*.5,T.z=w*Math.sin(I)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new af(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},w1=class nf extends ut{constructor(e=new Bp(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=e.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new F,l=new F,c=new Ee,h=new F,d=[],u=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Be(d,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(p,2));function v(){for(let S=0;S<i;S++)m(S);m(n===!1?i:0),x(),f()}function m(S){h=e.getPointAt(S/i,h);let _=s.normals[S],b=s.binormals[S];for(let w=0;w<=a;w++){let T=w/a*Math.PI*2,y=Math.sin(T),M=-Math.cos(T);l.x=M*_.x+y*b.x,l.y=M*_.y+y*b.y,l.z=M*_.z+y*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+r*l.x,o.y=h.y+r*l.y,o.z=h.z+r*l.z,d.push(o.x,o.y,o.z)}}function f(){for(let S=1;S<=i;S++)for(let _=1;_<=a;_++){let b=(a+1)*(S-1)+(_-1),w=(a+1)*S+(_-1),T=(a+1)*S+_,y=(a+1)*(S-1)+_;g.push(b,w,y),g.push(w,T,y)}}function x(){for(let S=0;S<=i;S++)for(let _=0;_<=a;_++)c.x=S/i,c.y=_/a,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new nf(new xo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},E1=class extends ut{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,r=new F,a=new F;if(t.index!==null){let n=t.attributes.position,s=t.index,o=t.groups;o.length===0&&(o=[{start:0,count:s.count,materialIndex:0}]);for(let l=0,c=o.length;l<c;++l){let h=o[l],d=h.start,u=h.count;for(let p=d,g=d+u;p<g;p+=3)for(let v=0;v<3;v++){let m=s.getX(p+v),f=s.getX(p+(v+1)%3);r.fromBufferAttribute(n,m),a.fromBufferAttribute(n,f),_d(r,a,i)===!0&&(e.push(r.x,r.y,r.z),e.push(a.x,a.y,a.z))}}}else{let n=t.attributes.position;for(let s=0,o=n.count/3;s<o;s++)for(let l=0;l<3;l++){let c=3*s+l,h=3*s+(l+1)%3;r.fromBufferAttribute(n,c),a.fromBufferAttribute(n,h),_d(r,a,i)===!0&&(e.push(r.x,r.y,r.z),e.push(a.x,a.y,a.z))}}this.setAttribute("position",new Be(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function _d(t,e,i){let r=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,a=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return i.has(r)===!0||i.has(a)===!0?!1:(i.add(r),i.add(a),!0)}var uT=Object.freeze({__proto__:null,BoxGeometry:Ei,CapsuleGeometry:Dv,CircleGeometry:Fv,ConeGeometry:Ov,CylinderGeometry:Eo,DodecahedronGeometry:Nv,EdgesGeometry:Uv,ExtrudeGeometry:f1,IcosahedronGeometry:Ah,LatheGeometry:v1,OctahedronGeometry:x1,PlaneGeometry:Xi,PolyhedronGeometry:ls,RingGeometry:Ch,ShapeGeometry:y1,SphereGeometry:Ph,TetrahedronGeometry:S1,TorusGeometry:M1,TorusKnotGeometry:b1,TubeGeometry:w1,WireframeGeometry:E1});function cn(t){let e={};for(let i in t){e[i]={};for(let r in t[i]){let a=t[i][r];if(Sd(a))a.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=a.clone();else if(Array.isArray(a))if(Sd(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();e[i][r]=n}else e[i][r]=a.slice();else e[i][r]=a}}return e}function Pi(t){let e={};for(let i=0;i<t.length;i++){let r=cn(t[i]);for(let a in r)e[a]=r[a]}return e}function Sd(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function T1(t){let e=[];for(let i=0;i<t.length;i++)e.push(t[i].clone());return e}function sf(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var R1={clone:cn,merge:Pi},A1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends Qr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cn(t.uniforms),this.uniformsGroups=T1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new xt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new pt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new $e().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},P1=class extends it{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sr=class extends Qr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var L1=class extends Qr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},I1=class extends Qr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qa(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function fc(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var cs=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],a=e[i-1];i:{e:{let n;t:{r:if(!(t<r)){for(let s=i+2;;){if(r===void 0){if(t<a)break r;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=e[++i],t<r)break e}n=e.length;break t}if(!(t>=a)){let s=e[1];t<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=e[--i-1],t>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;t<e[s]?n=s:i=s+1}if(r=e[i],a=e[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=t*r;for(let n=0;n!==r;++n)e[n]=i[a+n];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},D1=class extends cs{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gu,endingEnd:Gu}}intervalChanged_(t,e,i){let r=this.parameterPositions,a=t-2,n=t+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Vu:a=t,s=2*e-i;break;case Wu:a=r.length-2,s=e+r[a]-r[a+1];break;default:a=t,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Vu:n=t,o=2*i-e;break;case Wu:n=1,o=i+r[1]-r[0];break;default:n=t-1,o=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(r-e),g=p*p,v=g*p,m=-d*v+2*d*g-d*p,f=(1+d)*v+(-1.5-2*d)*g+(-.5+d)*p+1,x=(-1-u)*v+(1.5+u)*g+.5*p,S=u*v-u*g;for(let _=0;_!==s;++_)a[_]=m*n[c+_]+f*n[l+_]+x*n[o+_]+S*n[h+_];return a}},F1=class extends cs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,c=(i-e)/(r-e),h=1-c;for(let d=0;d!==s;++d)a[d]=n[l+d]*h+n[o+d]*c;return a}},O1=class extends cs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},N1=class extends cs{interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(i-e)/(r-e),g=1-p;for(let v=0;v!==s;++v)a[v]=n[l+v]*g+n[o+v]*p;return a}let d=s*2,u=t-1;for(let p=0;p!==s;++p){let g=n[l+p],v=n[o+p],m=u*d+p*2,f=h[m],x=h[m+1],S=t*d+p*2,_=c[S],b=c[S+1],w=z1(i,e,f,_,r);a[p]=of(w,g,x,b,v)}return a}};function of(t,e,i,r,a){let n=1-t;return n*n*n*e+3*n*n*t*i+3*n*t*t*r+t*t*t*a}function U1(t,e,i,r,a){let n=1-t;return 3*n*n*(i-e)+6*n*t*(r-i)+3*t*t*(a-r)}function z1(t,e,i,r,a){let n=(t-e)/(a-e);for(let s=0;s<8;s++){let o=of(n,e,i,r,a)-t;if(Math.abs(o)<1e-10)break;let l=U1(n,e,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var Mr=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qa(e,this.TimeBufferType),this.values=qa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:qa(t.times,Array),values:qa(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),fc(t.settings)&&(i.settings={inTangents:qa(t.settings.inTangents,Array),outTangents:qa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new O1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new F1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new D1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new N1(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case nh:e=this.InterpolantFactoryMethodLinear;break;case kl:e=this.InterpolantFactoryMethodSmooth;break;case ku:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return at("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return nh;case this.InterpolantFactoryMethodSmooth:return kl;case this.InterpolantFactoryMethodBezier:return ku}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;fc(this.settings)&&(Md(this.settings.inTangents,t),Md(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<t;)++a;for(;n!==-1&&i[n]>e;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,a=i.length;a===0&&(nt("KeyframeTrack: Track is empty.",this),t=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){nt("KeyframeTrack: Time is not a valid number.",this,s,o),t=!1;break}if(n!==null&&n>o){nt("KeyframeTrack: Out of order keys.",this,s,o,n),t=!1;break}n=o}if(r!==void 0&&ev(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,s,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===kl,a=t.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=t[s],c=t[s+1];if(l!==c&&(s!==1||l!==t[0]))if(r)o=!0;else{let h=s*i,d=h-i,u=h+i;for(let p=0;p!==i;++p){let g=e[h+p];if(g!==e[d+p]||g!==e[u+p]){o=!0;break}}}if(o){if(s!==n){t[n]=t[s];let h=s*i,d=n*i;for(let u=0;u!==i;++u)e[d+u]=e[h+u]}++n}}if(a>0){t[n]=t[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)e[o+l]=e[s+l];++n}return n!==t.length?(this.times=t.slice(0,n),this.values=e.slice(0,n*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,fc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Md(t,e){for(let i=0,r=t.length;i!==r;i+=2)t[i]*=e}Mr.prototype.ValueTypeName="";Mr.prototype.TimeBufferType=Float32Array;Mr.prototype.ValueBufferType=Float32Array;Mr.prototype.DefaultInterpolation=nh;var hs=class extends Mr{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=mo;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var B1=class extends Mr{constructor(t,e,i,r){super(t,e,i,r)}};B1.prototype.ValueTypeName="color";var H1=class extends Mr{constructor(t,e,i,r){super(t,e,i,r)}};H1.prototype.ValueTypeName="number";var k1=class extends cs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-e)/(r-e),l=t*s;for(let c=l+s;l!==c;l+=4)Jt.slerpFlat(a,0,n,l-s,n,l,o);return a}},lf=class extends Mr{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new k1(this.times,this.values,this.getValueSize(),t)}};lf.prototype.ValueTypeName="quaternion";lf.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Mr{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=mo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var G1=class extends Mr{constructor(t,e,i,r){super(t,e,i,r)}};G1.prototype.ValueTypeName="vector";var mc={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(bd(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!bd(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function bd(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var V1=class{constructor(t,e,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],p=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},W1=new V1,Lh=class{constructor(t){this.manager=t!==void 0?t:W1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,a){i.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ya=new WeakMap,X1=class extends Lh{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=this,n=mc.get(`image:${t}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(t),setTimeout(function(){e&&e(n),a.manager.itemEnd(t)},0);else{let h=Ya.get(n);h===void 0&&(h=[],Ya.set(n,h)),h.push({onLoad:e,onError:r})}return n}let s=ts("img");function o(){c(),e&&e(this);let h=Ya.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];u.onLoad&&u.onLoad(this)}Ya.delete(this),a.manager.itemEnd(t)}function l(h){c(),r&&r(h),mc.remove(`image:${t}`);let d=Ya.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onError&&p.onError(h)}Ya.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function c(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),mc.add(`image:${t}`,s),a.manager.itemStart(t),s.src=t,s}};var cf=class extends Lh{constructor(t){super(t)}load(t,e,i,r){let a=new bi,n=new X1(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(t,function(s){a.image=s,a.needsUpdate=!0,e!==void 0&&e(a)},i,r),a}};var dT=new $e,pT=new F,fT=new F;var Qs=new F,eo=new Jt,fr=new F,Ma=class extends Ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=nr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qs,eo,fr),fr.x===1&&fr.y===1&&fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qs,eo,fr.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Qs,eo,fr),fr.x===1&&fr.y===1&&fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qs,eo,fr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$r=new F,wd=new Ee,Ed=new Ee,ei=class extends Ma{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oh*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oh*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){$r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($r.x,$r.y).multiplyScalar(-t/$r.z),$r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($r.x,$r.y).multiplyScalar(-t/$r.z)}getViewSize(t,e){return this.getViewBounds(t,wd,Ed),e.subVectors(Ed,wd)}setViewOffset(t,e,i,r,a,n){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(lo*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,e-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=t*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hf=class extends Ma{constructor(t=-1,e=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-t,n=i+t,s=r+e,o=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var dn=class extends ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var mT=new $e,gT=new $e,vT=new $e;var Za=-90,$a=1,Ih=class extends Ii{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ei(Za,$a,t,e);r.layers=this.layers,this.add(r);let a=new ei(Za,$a,t,e);a.layers=this.layers,this.add(a);let n=new ei(Za,$a,t,e);n.layers=this.layers,this.add(n);let s=new ei(Za,$a,t,e);s.layers=this.layers,this.add(s);let o=new ei(Za,$a,t,e);o.layers=this.layers,this.add(o);let l=new ei(Za,$a,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,a,n,s,o]=e;for(let l of e)this.remove(l);if(t===nr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,n),t.setRenderTarget(i,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(h,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},j1=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var xT=new F,yT=new Jt,_T=new F,ST=new F,MT=new F;var bT=new F,wT=new Jt,ET=new F,TT=new F;var Dh="\\[\\]\\.:\\/",q1=new RegExp("["+Dh+"]","g"),Fh="[^"+Dh+"]",Y1="[^"+Dh.replace("\\.","")+"]",Z1=/((?:WC+[\/:])*)/.source.replace("WC",Fh),$1=/(WCOD+)?/.source.replace("WCOD",Y1),K1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),J1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Q1=new RegExp("^"+Z1+$1+K1+J1+"$"),ex=["material","materials","bones","map"],tx=class{constructor(t,e,i){let r=i||Xt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xt=class en{constructor(e,i,r){this.path=i,this.parsedPath=r||en.parseTrackName(i),this.node=en.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,i,r){return e&&e.isAnimationObjectGroup?new en.Composite(e,i,r):new en(e,i,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(q1,"")}static parseTrackName(e){let i=Q1.exec(e);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);ex.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,i){if(i===void 0||i===""||i==="."||i===-1||i===e.name||i===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(i);if(r!==void 0)return r}if(e.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,i){e[i]=this.targetObject[this.propertyName]}_getValue_array(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)e[i++]=r[a]}_getValue_arrayElement(e,i){e[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,i){this.resolvedProperty.toArray(e,i)}_setValue_direct(e,i){this.targetObject[this.propertyName]=e[i]}_setValue_direct_setNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++]}_setValue_array_setNeedsUpdate(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,i){this.resolvedProperty[this.propertyIndex]=e[i]}_setValue_arrayElement_setNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,i){this.resolvedProperty.fromArray(e,i)}_setValue_fromArray_setNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,i){this.bind(),this.getValue(e,i)}_setValue_unbound(e,i){this.bind(),this.setValue(e,i)}bind(){let e=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(e||(e=en.findNode(this.rootNode,i.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(c!==void 0){if(e[c]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[a];if(s===void 0){let c=i.nodeName;nt("PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xt.Composite=tx;Xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xt.prototype.GetterByBindingType=[Xt.prototype._getValue_direct,Xt.prototype._getValue_array,Xt.prototype._getValue_arrayElement,Xt.prototype._getValue_toArray];Xt.prototype.SetterByBindingTypeAndVersioning=[[Xt.prototype._setValue_direct,Xt.prototype._setValue_direct_setNeedsUpdate,Xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_array,Xt.prototype._setValue_array_setNeedsUpdate,Xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_arrayElement,Xt.prototype._setValue_arrayElement_setNeedsUpdate,Xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xt.prototype._setValue_fromArray,Xt.prototype._setValue_fromArray_setNeedsUpdate,Xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var RT=new Float32Array(1);var Td=new $e,uf=class{constructor(t,e,i=0,r=1/0){this.ray=new er(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Eh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):nt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Td.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Td),this}intersectObject(t,e=!0,i=[]){return uh(t,this,i,e),i.sort(Rd),i}intersectObjects(t,e=!0,i=[]){for(let r=0,a=t.length;r<a;r++)uh(t[r],this,i,e);return i.sort(Rd),i}};function Rd(t,e){return t.distance-e.distance}function uh(t,e,i,r){let a=!0;if(t.layers.test(e.layers)&&t.raycast(e,i)===!1&&(a=!1),a===!0&&r===!0){let n=t.children;for(let s=0,o=n.length;s<o;s++)uh(n[s],e,i,!0)}}var ix=class{constructor(e,i,r,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,i=0){for(let r=0;r<4;r++)this.elements[r]=e[r+i];return this}set(e,i,r,a){let n=this.elements;return n[0]=e,n[2]=i,n[1]=r,n[3]=a,this}};ix.prototype.isMatrix2=!0;var Ad=new Ee,df=class{constructor(t=new Ee(1/0,1/0),e=new Ee(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ad.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ad).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},CT=new F,PT=new F,LT=new F,IT=new F,DT=new F,FT=new F,OT=new F;var NT=new F;var UT=new F,zT=new $e,BT=new $e;var HT=new F,kT=new tt,GT=new tt;var VT=new F,WT=new F,XT=new F;var jT=new F,qT=new Ma;var YT=new Qt;var ZT=new F;function Cd(t,e,i,r){let a=rx(r);switch(i){case cp:return t*e;case yr:return t*e/a.components*a.byteLength;case yh:return t*e/a.components*a.byteLength;case Qi:return t*e*2/a.components*a.byteLength;case _h:return t*e*2/a.components*a.byteLength;case wo:return t*e*3/a.components*a.byteLength;case ii:return t*e*4/a.components*a.byteLength;case Sh:return t*e*4/a.components*a.byteLength;case ao:case no:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case so:case oo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Ic:return Math.max(t,16)*Math.max(e,8)/4;case Cc:case Lc:return Math.max(t,8)*Math.max(e,8)/2;case Dc:case Fc:case Nc:case Uc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Oc:case po:case zc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case kc:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case jc:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case qc:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Qc:case eh:case th:return Math.ceil(t/4)*Math.ceil(e/4)*16;case ih:case rh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case fo:case ah:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function rx(t){switch(t){case Ji:case sp:return{byteLength:1,components:1};case Qn:case op:case kt:return{byteLength:2,components:1};case vh:case xh:return{byteLength:2,components:4};case xr:case gh:case Vi:return{byteLength:4,components:1};case lp:case bo:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function pf(){let t=null,e=!1,i=null,r=null;function a(n,s){r=t.requestAnimationFrame(a),i(n,s)}return{start:function(){e!==!0&&i!==null&&t!==null&&(r=t.requestAnimationFrame(a),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(n){i=n},setContext:function(n){t=n}}}function ax(t){let e=new WeakMap;function i(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,c){let h=l.array,d=l.updateRanges;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];t.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:a,remove:n,update:s}}var nx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ux=`#ifdef USE_AOMAP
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
#endif`,dx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,px=`#ifdef USE_BATCHING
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
#endif`,fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xx=`#ifdef USE_IRIDESCENCE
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
#endif`,yx=`#ifdef USE_BUMPMAP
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
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Cx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Px=`vec3 transformedNormal = objectNormal;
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
#endif`,Lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,zx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jx=`#ifdef USE_GRADIENTMAP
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
}`,qx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,iy=`PhysicalMaterial material;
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
#endif`,ry=`uniform sampler2D dfgLUT;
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
}`,ay=`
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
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
#endif`,sy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oy=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,py=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,my=`#if defined( USE_POINTS_UV )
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
#endif`,gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sy=`#ifdef USE_MORPHTARGETS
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
#endif`,My=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ry=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ay=`#ifdef USE_NORMALMAP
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
#endif`,Cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ly=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wy=`float getShadowMask() {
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
}`,Xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jy=`#ifdef USE_SKINNING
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
#endif`,qy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yy=`#ifdef USE_SKINNING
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
#endif`,Zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qy=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,t_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s_=`uniform sampler2D t2D;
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
}`,o_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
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
}`,d_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,f_=`#define DISTANCE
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,__=`uniform vec3 diffuse;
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
}`,S_=`#define LAMBERT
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
}`,M_=`#define LAMBERT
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
}`,b_=`#define MATCAP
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
}`,w_=`#define MATCAP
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
}`,E_=`#define NORMAL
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
}`,T_=`#define NORMAL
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
}`,R_=`#define PHONG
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
}`,A_=`#define PHONG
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
}`,C_=`#define STANDARD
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
}`,P_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,I_=`#define TOON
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
}`,D_=`uniform float size;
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
}`,F_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,N_=`uniform vec3 color;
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
}`,U_=`uniform float rotation;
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
}`,z_=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:nx,alphahash_pars_fragment:sx,alphamap_fragment:ox,alphamap_pars_fragment:lx,alphatest_fragment:cx,alphatest_pars_fragment:hx,aomap_fragment:ux,aomap_pars_fragment:dx,batching_pars_vertex:px,batching_vertex:fx,begin_vertex:mx,beginnormal_vertex:gx,bsdfs:vx,iridescence_fragment:xx,bumpmap_pars_fragment:yx,clipping_planes_fragment:_x,clipping_planes_pars_fragment:Sx,clipping_planes_pars_vertex:Mx,clipping_planes_vertex:bx,color_fragment:wx,color_pars_fragment:Ex,color_pars_vertex:Tx,color_vertex:Rx,common:Ax,cube_uv_reflection_fragment:Cx,defaultnormal_vertex:Px,displacementmap_pars_vertex:Lx,displacementmap_vertex:Ix,emissivemap_fragment:Dx,emissivemap_pars_fragment:Fx,colorspace_fragment:Ox,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:zx,envmap_pars_fragment:Bx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:Kx,envmap_vertex:kx,fog_vertex:Gx,fog_pars_vertex:Vx,fog_fragment:Wx,fog_pars_fragment:Xx,gradientmap_pars_fragment:jx,lightmap_pars_fragment:qx,lights_lambert_fragment:Yx,lights_lambert_pars_fragment:Zx,lights_pars_begin:$x,lights_toon_fragment:Jx,lights_toon_pars_fragment:Qx,lights_phong_fragment:ey,lights_phong_pars_fragment:ty,lights_physical_fragment:iy,lights_physical_pars_fragment:ry,lights_fragment_begin:ay,lights_fragment_maps:ny,lights_fragment_end:sy,lightprobes_pars_fragment:oy,logdepthbuf_fragment:ly,logdepthbuf_pars_fragment:cy,logdepthbuf_pars_vertex:hy,logdepthbuf_vertex:uy,map_fragment:dy,map_pars_fragment:py,map_particle_fragment:fy,map_particle_pars_fragment:my,metalnessmap_fragment:gy,metalnessmap_pars_fragment:vy,morphinstance_vertex:xy,morphcolor_vertex:yy,morphnormal_vertex:_y,morphtarget_pars_vertex:Sy,morphtarget_vertex:My,normal_fragment_begin:by,normal_fragment_maps:wy,normal_pars_fragment:Ey,normal_pars_vertex:Ty,normal_vertex:Ry,normalmap_pars_fragment:Ay,clearcoat_normal_fragment_begin:Cy,clearcoat_normal_fragment_maps:Py,clearcoat_pars_fragment:Ly,iridescence_pars_fragment:Iy,opaque_fragment:Dy,packing:Fy,premultiplied_alpha_fragment:Oy,project_vertex:Ny,dithering_fragment:Uy,dithering_pars_fragment:zy,roughnessmap_fragment:By,roughnessmap_pars_fragment:Hy,shadowmap_pars_fragment:ky,shadowmap_pars_vertex:Gy,shadowmap_vertex:Vy,shadowmask_pars_fragment:Wy,skinbase_vertex:Xy,skinning_pars_vertex:jy,skinning_vertex:qy,skinnormal_vertex:Yy,specularmap_fragment:Zy,specularmap_pars_fragment:$y,tonemapping_fragment:Ky,tonemapping_pars_fragment:Jy,transmission_fragment:Qy,transmission_pars_fragment:e_,uv_pars_fragment:t_,uv_pars_vertex:i_,uv_vertex:r_,worldpos_vertex:a_,background_vert:n_,background_frag:s_,backgroundCube_vert:o_,backgroundCube_frag:l_,cube_vert:c_,cube_frag:h_,depth_vert:u_,depth_frag:d_,distance_vert:p_,distance_frag:f_,equirect_vert:m_,equirect_frag:g_,linedashed_vert:v_,linedashed_frag:x_,meshbasic_vert:y_,meshbasic_frag:__,meshlambert_vert:S_,meshlambert_frag:M_,meshmatcap_vert:b_,meshmatcap_frag:w_,meshnormal_vert:E_,meshnormal_frag:T_,meshphong_vert:R_,meshphong_frag:A_,meshphysical_vert:C_,meshphysical_frag:P_,meshtoon_vert:L_,meshtoon_frag:I_,points_vert:D_,points_frag:F_,shadow_vert:O_,shadow_frag:N_,sprite_vert:U_,sprite_frag:z_},Ue={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},gr={basic:{uniforms:Pi([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Pi([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Pi([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Pi([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Pi([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new tt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Pi([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Pi([Ue.points,Ue.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Pi([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Pi([Ue.common,Ue.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Pi([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Pi([Ue.sprite,Ue.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Pi([Ue.common,Ue.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Pi([Ue.lights,Ue.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};gr.physical={uniforms:Pi([gr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var to={r:0,b:0,g:0},B_=new $e,ff=new pt;ff.set(-1,0,0,0,1,0,0,0,1);function H_(t,e,i,r,a,n){let s=new tt(0),o=a===!0?0:1,l,c,h=null,d=0,u=null;function p(x){let S=x.isScene===!0?x.background:null;if(S&&S.isTexture){let _=x.backgroundBlurriness>0;S=e.get(S,_)}return S}function g(x){let S=!1,_=p(x);_===null?m(s,o):_&&_.isColor&&(m(_,1),S=!0);let b=t.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,n):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(t.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(x,S){let _=p(S);_&&(_.isCubeTexture||_.mapping===Mo)?(c===void 0&&(c=new Ke(new Ei(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:cn(gr.backgroundCube.uniforms),vertexShader:gr.backgroundCube.vertexShader,fragmentShader:gr.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B_.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ff),c.material.toneMapped=_t.getTransfer(_.colorSpace)!==Rt,(h!==_||d!==_.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=t.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ke(new Xi(2,2),new it({name:"BackgroundMaterial",uniforms:cn(gr.background.uniforms),vertexShader:gr.background.vertexShader,fragmentShader:gr.background.fragmentShader,side:Ur,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=_t.getTransfer(_.colorSpace)!==Rt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=t.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,S){x.getRGB(to,sf(t)),i.buffers.color.setClear(to.r,to.g,to.b,S,n)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,S=1){s.set(x),o=S,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(s,o)},render:g,addToRenderList:v,dispose:f}}function k_(t,e){let i=t.getParameter(t.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function o(R,D,B,U,N){let k=!1,W=d(R,U,B,D);n!==W&&(n=W,c(n.object)),k=p(R,U,B,N),k&&g(R,U,B,N),N!==null&&e.update(N,t.ELEMENT_ARRAY_BUFFER),(k||s)&&(s=!1,_(R,D,B,U),N!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return t.createVertexArray()}function c(R){return t.bindVertexArray(R)}function h(R){return t.deleteVertexArray(R)}function d(R,D,B,U){let N=U.wireframe===!0,k=r[D.id];k===void 0&&(k={},r[D.id]=k);let W=R.isInstancedMesh===!0?R.id:0,j=k[W];j===void 0&&(j={},k[W]=j);let V=j[B.id];V===void 0&&(V={},j[B.id]=V);let H=V[N];return H===void 0&&(H=u(l()),V[N]=H),H}function u(R){let D=[],B=[],U=[];for(let N=0;N<i;N++)D[N]=0,B[N]=0,U[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:U,object:R,attributes:{},index:null}}function p(R,D,B,U){let N=n.attributes,k=D.attributes,W=0,j=B.getAttributes();for(let V in j)if(j[V].location>=0){let H=N[V],q=k[V];if(q===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),H===void 0||H.attribute!==q||q&&H.data!==q.data)return!0;W++}return n.attributesNum!==W||n.index!==U}function g(R,D,B,U){let N={},k=D.attributes,W=0,j=B.getAttributes();for(let V in j)if(j[V].location>=0){let H=k[V];H===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(H=R.instanceColor));let q={};q.attribute=H,H&&H.data&&(q.data=H.data),N[V]=q,W++}n.attributes=N,n.attributesNum=W,n.index=U}function v(){let R=n.newAttributes;for(let D=0,B=R.length;D<B;D++)R[D]=0}function m(R){f(R,0)}function f(R,D){let B=n.newAttributes,U=n.enabledAttributes,N=n.attributeDivisors;B[R]=1,U[R]===0&&(t.enableVertexAttribArray(R),U[R]=1),N[R]!==D&&(t.vertexAttribDivisor(R,D),N[R]=D)}function x(){let R=n.newAttributes,D=n.enabledAttributes;for(let B=0,U=D.length;B<U;B++)D[B]!==R[B]&&(t.disableVertexAttribArray(B),D[B]=0)}function S(R,D,B,U,N,k,W){W===!0?t.vertexAttribIPointer(R,D,B,N,k):t.vertexAttribPointer(R,D,B,U,N,k)}function _(R,D,B,U){v();let N=U.attributes,k=B.getAttributes(),W=D.defaultAttributeValues;for(let j in k){let V=k[j];if(V.location>=0){let H=N[j];if(H===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),H!==void 0){let q=H.normalized,Y=H.itemSize,ie=e.get(H);if(ie===void 0)continue;let pe=ie.buffer,de=ie.type,z=ie.bytesPerElement,$=de===t.INT||de===t.UNSIGNED_INT||H.gpuType===gh;if(H.isInterleavedBufferAttribute){let Q=H.data,he=Q.stride,we=H.offset;if(Q.isInstancedInterleavedBuffer){for(let le=0;le<V.locationSize;le++)f(V.location+le,Q.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let le=0;le<V.locationSize;le++)m(V.location+le);t.bindBuffer(t.ARRAY_BUFFER,pe);for(let le=0;le<V.locationSize;le++)S(V.location+le,Y/V.locationSize,de,q,he*z,(we+Y/V.locationSize*le)*z,$)}else{if(H.isInstancedBufferAttribute){for(let Q=0;Q<V.locationSize;Q++)f(V.location+Q,H.meshPerAttribute);R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Q=0;Q<V.locationSize;Q++)m(V.location+Q);t.bindBuffer(t.ARRAY_BUFFER,pe);for(let Q=0;Q<V.locationSize;Q++)S(V.location+Q,Y/V.locationSize,de,q,Y*z,Y/V.locationSize*Q*z,$)}}else if(W!==void 0){let q=W[j];if(q!==void 0)switch(q.length){case 2:t.vertexAttrib2fv(V.location,q);break;case 3:t.vertexAttrib3fv(V.location,q);break;case 4:t.vertexAttrib4fv(V.location,q);break;default:t.vertexAttrib1fv(V.location,q)}}}}x()}function b(){M();for(let R in r){let D=r[R];for(let B in D){let U=D[B];for(let N in U){let k=U[N];for(let W in k)h(k[W].object),delete k[W];delete U[N]}}delete r[R]}}function w(R){if(r[R.id]===void 0)return;let D=r[R.id];for(let B in D){let U=D[B];for(let N in U){let k=U[N];for(let W in k)h(k[W].object),delete k[W];delete U[N]}}delete r[R.id]}function T(R){for(let D in r){let B=r[D];for(let U in B){let N=B[U];if(N[R.id]===void 0)continue;let k=N[R.id];for(let W in k)h(k[W].object),delete k[W];delete N[R.id]}}}function y(R){for(let D in r){let B=r[D],U=R.isInstancedMesh===!0?R.id:0,N=B[U];if(N!==void 0){for(let k in N){let W=N[k];for(let j in W)h(W[j].object),delete W[j];delete N[k]}delete B[U],Object.keys(B).length===0&&delete r[D]}}}function M(){I(),s=!0,n!==a&&(n=a,c(n.object))}function I(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:M,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function G_(t,e,i){let r;function a(l){r=l}function n(l,c){t.drawArrays(r,l,c),i.update(c,r,1)}function s(l,c,h){h!==0&&(t.drawArraysInstanced(r,l,c,h),i.update(c,r,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function V_(t,e,i,r){let a;function n(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(T){return!(T!==ii&&r.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let y=T===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Ji&&T!==Vi&&!y&&r.convert(T)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(T){if(T==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(at("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=i.logarithmicDepthBuffer===!0,u=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control");i.reversedDepthBuffer===!0&&u===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),b=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:_,maxSamples:b,samples:w}}function W_(t){let e=this,i=null,r=0,a=!1,n=!1,s=new Gi,o=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||r!==0||a;return a=u,r=d.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=t.get(d);if(!a||g===null||g.length===0||n&&!m)n?h(null):c();else{let x=n?0:r,S=x*4,_=f.clippingState||null;l.value=_,_=h(g,u,S,p);for(let b=0;b!==S;++b)_[b]=i[b];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function h(d,u,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,_=p;S!==v;++S,_+=4)s.copy(d[S]).applyMatrix4(x,o),s.normal.toArray(m,_),m[_+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var tn=4,X_=6,j_=20,q_=256,Gn=new hf,Pd=new tt,gc=null,vc=0,xc=0,yc=!1,Y_=new F,ga=new F,yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,r=100,a={}){let{size:n=256,position:s=Y_}=a;gc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,r,o,s),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(gc,vc,xc),this._renderer.xr.enabled=yc,t.scissorTest=!1,Ka(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ya||t.mapping===nn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:It,minFilter:It,generateMipmaps:!1,type:kt,format:ii,colorSpace:sn,depthBuffer:!1},r=Ld(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(t,e,i);let{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Z_(a)),this._blurMaterial=K_(a,t,e),this._ggxMaterial=$_(a,t,e)}return r}_compileMaterial(t){let e=new Ke(new ut,t);this._renderer.compile(e,Gn)}_sceneToCubeUV(t,e,i,r,a){let n=new ei(90,1,e,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Pd),l.toneMapping=vr,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ke(new Ei,new wi({name:"PMREM.Background",side:Mi,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,u=d.material,p=!1,g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,p=!0):(u.color.copy(Pd),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[v],a.y,a.z)):m===1?(n.up.set(0,0,s[v]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[v],a.z)):(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[v]));let f=this._cubeSize;Ka(r,m*f,v>2?f:0,f,f),l.setRenderTarget(r),p&&l.render(d,n),l.render(t,n)}l.toneMapping=h,l.autoClear=c,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===ya||t.mapping===nn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());let a=r?this._cubemapMaterial:this._equirectMaterial,n=this._lodMeshes[0];n.material=a;let s=a.uniforms;s.envMap.value=t;let o=this._cubeSize;Ka(e,0,0,3*o,2*o),i.setRenderTarget(e),i.render(n,Gn)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(t,a-1,a);e.autoClear=i}_applyGGXFilter(t,e,i){let r=this._renderer,a=this._pingPongRenderTarget,n=this._ggxMaterial,s=this._lodMeshes[i];s.material=n;let o=n.uniforms,l=i/(this._lodMeshes.length-1),c=e/(this._lodMeshes.length-1),h=Math.sqrt(l*l-c*c),d=l*1.25,u=h*d,{_lodMax:p}=this,g=this._sizeLods[i],v=3*g*(i>p-tn?i-p+tn:0),m=4*(this._cubeSize-g);o.envMap.value=t.texture,o.roughness.value=u,o.mipInt.value=p-e,Ka(a,v,m,3*g,2*g),r.setRenderTarget(a),r.render(s,Gn),o.envMap.value=a.texture,o.roughness.value=0,o.mipInt.value=p-i,Ka(t,v,m,3*g,2*g),r.setRenderTarget(t),r.render(s,Gn)}_blur(t,e,i,r){let a=this._pingPongRenderTarget,n=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(t,a,e,i,n),this._blurPass(a,t,i,i,n)}_blurPass(t,e,i,r,a){let n=this._renderer,s=this._blurMaterial,o=this._lodMeshes[r];o.material=s;let l=s.uniforms;l.envMap.value=t.texture,l.sigma.value=a,l.mipInt.value=this._lodMax-i;let c=this._sizeLods[r],h=3*c*(r>this._lodMax-tn?r-this._lodMax+tn:0),d=4*(this._cubeSize-c);Ka(e,h,d,3*c,2*c),n.setRenderTarget(e),n.render(o,Gn)}};function Z_(t){let e=[],i=[],r=t,a=t-tn+1+X_;for(let n=0;n<a;n++){let s=Math.pow(2,r);e.push(s);let o=1/(s-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,p=3,g=new Float32Array(p*u*d),v=new Float32Array(p*u*d);for(let f=0;f<d;f++){let x=f%3*2/3-1,S=f>2?0:-1,_=[x,S,0,x+2/3,S,0,x+2/3,S+1,0,x,S,0,x+2/3,S+1,0,x,S+1,0];g.set(_,p*u*f);for(let b=0;b<u;b++){let w=h[b*2]*2-1,T=h[b*2+1]*2-1;f===0?ga.set(1,T,w):f===1?ga.set(-w,1,-T):f===2?ga.set(-w,T,1):f===3?ga.set(-1,T,-w):f===4?ga.set(-w,-1,T):ga.set(w,T,-1),ga.toArray(v,(f*u+b)*p)}}let m=new ut;m.setAttribute("position",new gt(g,p)),m.setAttribute("outputDirection",new gt(v,p)),i.push(new Ke(m,null)),r>tn&&r--}return{lodMeshes:i,sizeLods:e}}function Ld(t,e,i){let r=new At(t,e,i);return r.texture.mapping=Mo,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Ka(t,e,i,r,a){t.viewport.set(e,i,r,a),t.scissor.set(e,i,r,a)}function $_(t,e,i){return new it({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:q_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:To(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function K_(t,e,i){return new it({name:"SphericalGaussianBlur",defines:{SAMPLES:j_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:To(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function Id(){return new it({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:To(),fragmentShader:`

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
		`,blending:Or,depthTest:!1,depthWrite:!1})}function Dd(){return new it({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:To(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Or,depthTest:!1,depthWrite:!1})}function To(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var pn=class extends At{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new un(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ei(5,5,5),a=new it({name:"CubemapFromEquirect",uniforms:cn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mi,blending:Or});a.uniforms.tEquirect.value=e;let n=new Ke(r,a),s=e.minFilter;return e.minFilter===ti&&(e.minFilter=It),new Ih(1,10,this).update(t,n),e.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let a=t.getRenderTarget();for(let n=0;n<6;n++)t.setRenderTarget(this,n),t.clear(e,i,r);t.setRenderTarget(a)}};function J_(t){let e=new WeakMap,i=new WeakMap,r=null;function a(u,p=!1){return u==null?null:p?s(u):n(u)}function n(u){if(u&&u.isTexture){let p=u.mapping;if(p===Yn||p===Bl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new pn(g.height);return v.fromEquirectangularTexture(t,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){let p=u.mapping,g=p===Yn||p===Bl,v=p===ya||p===nn;if(g||v){let m=i.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return r===null&&(r=new yo(t)),m=g?r.fromEquirectangular(u,m):r.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,i.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return g&&x&&x.height>0||v&&x&&l(x)?(r===null&&(r=new yo(t)),m=g?r.fromEquirectangular(u):r.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,i.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Yn?u.mapping=ya:p===Bl&&(u.mapping=nn),u}function l(u){let p=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=i.get(p);g!==void 0&&(i.delete(p),g.dispose())}function d(){e=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Q_(t){let e={};function i(r){if(e[r]!==void 0)return e[r];let a=t.getExtension(r);return e[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&rn("WebGLRenderer: "+r+" extension not supported."),a}}}function eS(t,e,i,r){let a={},n=new WeakMap;function s(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",s),delete a[u.id];let p=n.get(u);p&&(e.remove(p),n.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function o(d,u){return a[u.id]===!0||(u.addEventListener("dispose",s),a[u.id]=!0,i.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)e.update(u[p],t.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,v=0;if(g===void 0)return;if(p!==null){let x=p.array;v=p.version;for(let S=0,_=x.length;S<_;S+=3){let b=x[S+0],w=x[S+1],T=x[S+2];u.push(b,w,w,T,T,b)}}else{let x=g.array;v=g.version;for(let S=0,_=x.length/3-1;S<_;S+=3){let b=S+0,w=S+1,T=S+2;u.push(b,w,w,T,T,b)}}let m=new(g.count>=65535?wp:bp)(u,1);m.version=v;let f=n.get(d);f&&e.remove(f),n.set(d,m)}function h(d){let u=n.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return n.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function tS(t,e,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,u){t.drawElements(r,u,n,d*s),i.update(u,r,1)}function c(d,u,p){p!==0&&(t.drawElementsInstanced(r,u,n,d*s,p),i.update(u,r,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,p);let g=0;for(let v=0;v<p;v++)g+=u[v];i.update(g,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iS(t){let e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case t.TRIANGLES:i.triangles+=o*(n/3);break;case t.LINES:i.lines+=o*(n/2);break;case t.LINE_STRIP:i.lines+=o*(n-1);break;case t.LINE_LOOP:i.lines+=o*n;break;case t.POINTS:i.points+=o*n;break;default:nt("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:a,update:r}}function rS(t,e,i){let r=new WeakMap,a=new xt;function n(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=r.get(o);if(u===void 0||u.count!==d){let p=function(){y.dispose(),r.delete(o),o.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],_=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let b=o.attributes.position.count*_,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*w*4*d),y=new gp(T,b,w,d);y.type=Vi,y.needsUpdate=!0;let M=_*4;for(let I=0;I<d;I++){let R=f[I],D=x[I],B=S[I],U=b*w*4*I;for(let N=0;N<R.count;N++){let k=N*M;g===!0&&(a.fromBufferAttribute(R,N),T[U+k+0]=a.x,T[U+k+1]=a.y,T[U+k+2]=a.z,T[U+k+3]=0),v===!0&&(a.fromBufferAttribute(D,N),T[U+k+4]=a.x,T[U+k+5]=a.y,T[U+k+6]=a.z,T[U+k+7]=0),m===!0&&(a.fromBufferAttribute(B,N),T[U+k+8]=a.x,T[U+k+9]=a.y,T[U+k+10]=a.z,T[U+k+11]=B.itemSize===4?a.w:1)}}u={count:d,texture:y,size:new Ee(b,w)},r.set(o,u),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,i);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:n}}function aS(t,e,i,r,a){let n=new WeakMap;function s(c){let h=a.render.frame,d=c.geometry,u=e.get(c,d);if(n.get(u)!==h&&(e.update(u),n.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(i.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,t.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;n.get(p)!==h&&(p.update(),n.set(p,h))}return u}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:s,dispose:o}}var nS={[Qd]:"LINEAR_TONE_MAPPING",[ep]:"REINHARD_TONE_MAPPING",[tp]:"CINEON_TONE_MAPPING",[So]:"ACES_FILMIC_TONE_MAPPING",[rp]:"AGX_TONE_MAPPING",[ap]:"NEUTRAL_TONE_MAPPING",[ip]:"CUSTOM_TONE_MAPPING"};function sS(t,e,i,r,a,n){let s=new At(e,i,{type:t,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new ut;c.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Be([0,2,0,0,2,0],2));let h=new P1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(c,h),u=new hf(-1,1,1,-1,0,1),p=null,g=null,v=!1,m,f=null,x=[],S=!1;this.setSize=function(_,b){s.setSize(_,b),o!==null&&o.setSize(_,b),l!==null&&l.setSize(_,b);for(let w=0;w<x.length;w++){let T=x[w];T.setSize&&T.setSize(_,b)}},this.setEffects=function(_){x=_,S=x.length>0&&x[0].isRenderPass===!0;let b=s.width,w=s.height;x.length>0&&o===null&&(o=new At(b,w,{type:kt,depthBuffer:!1,stencilBuffer:!1}),l=new At(b,w,{type:kt,depthBuffer:!1,stencilBuffer:!1}));for(let T=0;T<x.length;T++){let y=x[T];y.setSize&&y.setSize(b,w)}},this.begin=function(_,b){if(v||_.toneMapping===vr&&x.length===0)return!1;if(f=b,b!==null){let w=b.width,T=b.height;(s.width!==w||s.height!==T)&&this.setSize(w,T)}return S===!1&&_.setRenderTarget(s),m=_.toneMapping,_.toneMapping=vr,!0},this.hasRenderPass=function(){return S},this.end=function(_,b){_.toneMapping=m,v=!0;let w=s,T=o;for(let y=0;y<x.length;y++){let M=x[y];M.enabled!==!1&&(M.render(_,T,w,b),M.needsSwap!==!1&&(w=T,T=T===o?l:o))}if(p!==_.outputColorSpace||g!==_.toneMapping){p=_.outputColorSpace,g=_.toneMapping,h.defines={},_t.getTransfer(p)===Rt&&(h.defines.SRGB_TRANSFER="");let y=nS[g];y&&(h.defines[y]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=w.texture,_.setRenderTarget(f),_.render(d,u),f=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var mf=new bi,dh=new is(1,1),gf=new gp,vf=new ss,xf=new un,Fd=[],Od=[],Nd=new Float32Array(16),Ud=new Float32Array(9),zd=new Float32Array(4);function fn(t,e,i){let r=t[0];if(r<=0||r>0)return t;let a=e*i,n=Fd[a];if(n===void 0&&(n=new Float32Array(a),Fd[a]=n),e!==0){r.toArray(n,0);for(let s=1,o=0;s!==e;++s)o+=i,t[s].toArray(n,o)}return n}function ri(t,e){if(t.length!==e.length)return!1;for(let i=0,r=t.length;i<r;i++)if(t[i]!==e[i])return!1;return!0}function ai(t,e){for(let i=0,r=e.length;i<r;i++)t[i]=e[i]}function Ro(t,e){let i=Od[e];i===void 0&&(i=new Int32Array(e),Od[e]=i);for(let r=0;r!==e;++r)i[r]=t.allocateTextureUnit();return i}function oS(t,e){let i=this.cache;i[0]!==e&&(t.uniform1f(this.addr,e),i[0]=e)}function lS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ri(i,e))return;t.uniform2fv(this.addr,e),ai(i,e)}}function cS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(ri(i,e))return;t.uniform3fv(this.addr,e),ai(i,e)}}function hS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ri(i,e))return;t.uniform4fv(this.addr,e),ai(i,e)}}function uS(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(ri(i,e))return;t.uniformMatrix2fv(this.addr,!1,e),ai(i,e)}else{if(ri(i,r))return;zd.set(r),t.uniformMatrix2fv(this.addr,!1,zd),ai(i,r)}}function dS(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(ri(i,e))return;t.uniformMatrix3fv(this.addr,!1,e),ai(i,e)}else{if(ri(i,r))return;Ud.set(r),t.uniformMatrix3fv(this.addr,!1,Ud),ai(i,r)}}function pS(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(ri(i,e))return;t.uniformMatrix4fv(this.addr,!1,e),ai(i,e)}else{if(ri(i,r))return;Nd.set(r),t.uniformMatrix4fv(this.addr,!1,Nd),ai(i,r)}}function fS(t,e){let i=this.cache;i[0]!==e&&(t.uniform1i(this.addr,e),i[0]=e)}function mS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ri(i,e))return;t.uniform2iv(this.addr,e),ai(i,e)}}function gS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ri(i,e))return;t.uniform3iv(this.addr,e),ai(i,e)}}function vS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ri(i,e))return;t.uniform4iv(this.addr,e),ai(i,e)}}function xS(t,e){let i=this.cache;i[0]!==e&&(t.uniform1ui(this.addr,e),i[0]=e)}function yS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(ri(i,e))return;t.uniform2uiv(this.addr,e),ai(i,e)}}function _S(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(ri(i,e))return;t.uniform3uiv(this.addr,e),ai(i,e)}}function SS(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(ri(i,e))return;t.uniform4uiv(this.addr,e),ai(i,e)}}function MS(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a);let n;this.type===t.SAMPLER_2D_SHADOW?(dh.compareFunction=i.isReversedDepthBuffer()?bh:Mh,n=dh):n=mf,i.setTexture2D(e||n,a)}function bS(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(e||vf,a)}function wS(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(e||xf,a)}function ES(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(e||gf,a)}function TS(t){switch(t){case 5126:return oS;case 35664:return lS;case 35665:return cS;case 35666:return hS;case 35674:return uS;case 35675:return dS;case 35676:return pS;case 5124:case 35670:return fS;case 35667:case 35671:return mS;case 35668:case 35672:return gS;case 35669:case 35673:return vS;case 5125:return xS;case 36294:return yS;case 36295:return _S;case 36296:return SS;case 35678:case 36198:case 36298:case 36306:case 35682:return MS;case 35679:case 36299:case 36307:return bS;case 35680:case 36300:case 36308:case 36293:return wS;case 36289:case 36303:case 36311:case 36292:return ES}}function RS(t,e){t.uniform1fv(this.addr,e)}function AS(t,e){let i=fn(e,this.size,2);t.uniform2fv(this.addr,i)}function CS(t,e){let i=fn(e,this.size,3);t.uniform3fv(this.addr,i)}function PS(t,e){let i=fn(e,this.size,4);t.uniform4fv(this.addr,i)}function LS(t,e){let i=fn(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,i)}function IS(t,e){let i=fn(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,i)}function DS(t,e){let i=fn(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,i)}function FS(t,e){t.uniform1iv(this.addr,e)}function OS(t,e){t.uniform2iv(this.addr,e)}function NS(t,e){t.uniform3iv(this.addr,e)}function US(t,e){t.uniform4iv(this.addr,e)}function zS(t,e){t.uniform1uiv(this.addr,e)}function BS(t,e){t.uniform2uiv(this.addr,e)}function HS(t,e){t.uniform3uiv(this.addr,e)}function kS(t,e){t.uniform4uiv(this.addr,e)}function GS(t,e,i){let r=this.cache,a=e.length,n=Ro(i,a);ri(r,n)||(t.uniform1iv(this.addr,n),ai(r,n));let s;this.type===t.SAMPLER_2D_SHADOW?s=dh:s=mf;for(let o=0;o!==a;++o)i.setTexture2D(e[o]||s,n[o])}function VS(t,e,i){let r=this.cache,a=e.length,n=Ro(i,a);ri(r,n)||(t.uniform1iv(this.addr,n),ai(r,n));for(let s=0;s!==a;++s)i.setTexture3D(e[s]||vf,n[s])}function WS(t,e,i){let r=this.cache,a=e.length,n=Ro(i,a);ri(r,n)||(t.uniform1iv(this.addr,n),ai(r,n));for(let s=0;s!==a;++s)i.setTextureCube(e[s]||xf,n[s])}function XS(t,e,i){let r=this.cache,a=e.length,n=Ro(i,a);ri(r,n)||(t.uniform1iv(this.addr,n),ai(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(e[s]||gf,n[s])}function jS(t){switch(t){case 5126:return RS;case 35664:return AS;case 35665:return CS;case 35666:return PS;case 35674:return LS;case 35675:return IS;case 35676:return DS;case 5124:case 35670:return FS;case 35667:case 35671:return OS;case 35668:case 35672:return NS;case 35669:case 35673:return US;case 5125:return zS;case 36294:return BS;case 36295:return HS;case 36296:return kS;case 35678:case 36198:case 36298:case 36306:case 35682:return GS;case 35679:case 36299:case 36307:return VS;case 35680:case 36300:case 36308:case 36293:return WS;case 36289:case 36303:case 36311:case 36292:return XS}}var qS=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=TS(e.type)}},YS=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jS(e.type)}},ZS=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(t,e[s.id],i)}}},_c=/(\w+)(\])?(\[|\.)?/g;function Bd(t,e){t.seq.push(e),t.map[e.id]=e}function $S(t,e,i){let r=t.name,a=r.length;for(_c.lastIndex=0;;){let n=_c.exec(r),s=_c.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){Bd(i,c===void 0?new qS(o,t,e):new YS(o,t,e));break}else{let h=i.map[o];h===void 0&&(h=new ZS(o),Bd(i,h)),i=h}}}var uo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);$S(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===t.SAMPLER_2D_SHADOW||n.type===t.SAMPLER_CUBE_SHADOW||n.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(t,e,i,r){let a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,n=e.length;a!==n;++a){let s=e[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(t,o.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,a=t.length;r!==a;++r){let n=t[r];n.id in e&&i.push(n)}return i}};function Hd(t,e,i){let r=t.createShader(e);return t.shaderSource(r,i),t.compileShader(r),r}var KS=37297,JS=0;function QS(t,e){let i=t.split(`
`),r=[],a=Math.max(e-6,0),n=Math.min(e+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===e?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var kd=new pt;function eM(t){_t._getMatrix(kd,_t.workingColorSpace,t);let e=`mat3( ${kd.elements.map(i=>i.toFixed(4))} )`;switch(_t.getTransfer(t)){case go:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Gd(t,e,i){let r=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+QS(t.getShaderSource(e),s)}else return a}function tM(t,e){let i=eM(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}var iM={[Qd]:"Linear",[ep]:"Reinhard",[tp]:"Cineon",[So]:"ACESFilmic",[rp]:"AgX",[ap]:"Neutral",[ip]:"Custom"};function rM(t,e){let i=iM[e];return i===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var io=new F;function aM(){_t.getLuminanceCoefficients(io);let t=io.x.toFixed(4),e=io.y.toFixed(4),i=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jn).join(`
`)}function sM(t){let e=[];for(let i in t){let r=t[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function oM(t,e){let i={},r=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=t.getActiveAttrib(e,a),s=n.name,o=1;n.type===t.FLOAT_MAT2&&(o=2),n.type===t.FLOAT_MAT3&&(o=3),n.type===t.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:t.getAttribLocation(e,s),locationSize:o}}return i}function jn(t){return t!==""}function Vd(t,e){let i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(t){return t.replace(lM,hM)}var cM=new Map;function hM(t,e){let i=ot[e];if(i===void 0){let r=cM.get(e);if(r!==void 0)i=ot[r],at('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ph(i)}var uM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(t){return t.replace(uM,dM)}function dM(t,e,i,r){let a="";for(let n=parseInt(e);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function jd(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}var pM={[ro]:"SHADOWMAP_TYPE_PCF",[Wn]:"SHADOWMAP_TYPE_VSM"};function fM(t){return pM[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mM={[ya]:"ENVMAP_TYPE_CUBE",[nn]:"ENVMAP_TYPE_CUBE",[Mo]:"ENVMAP_TYPE_CUBE_UV"};function gM(t){return t.envMap===!1?"ENVMAP_TYPE_CUBE":mM[t.envMapMode]||"ENVMAP_TYPE_CUBE"}var vM={[nn]:"ENVMAP_MODE_REFRACTION"};function xM(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":vM[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yM={[Jd]:"ENVMAP_BLENDING_MULTIPLY",[H0]:"ENVMAP_BLENDING_MIX",[k0]:"ENVMAP_BLENDING_ADD"};function _M(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":yM[t.combine]||"ENVMAP_BLENDING_NONE"}function SM(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function MM(t,e,i,r){let a=t.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=fM(i),c=gM(i),h=xM(i),d=_M(i),u=SM(i),p=nM(i),g=sM(n),v=a.createProgram(),m,f,x=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(jn).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(jn).join(`
`),f.length>0&&(f+=`
`)):(m=[jd(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jn).join(`
`),f=[jd(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==vr?"#define TONE_MAPPING":"",i.toneMapping!==vr?ot.tonemapping_pars_fragment:"",i.toneMapping!==vr?rM("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,tM("linearToOutputTexel",i.outputColorSpace),aM(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(jn).join(`
`)),s=ph(s),s=Vd(s,i),s=Wd(s,i),o=ph(o),o=Vd(o,i),o=Wd(o,i),s=Xd(s),o=Xd(o),i.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",i.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=x+m+s,_=x+f+o,b=Hd(a,a.VERTEX_SHADER,S),w=Hd(a,a.FRAGMENT_SHADER,_);a.attachShader(v,b),a.attachShader(v,w),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function T(R){if(t.debug.checkShaderErrors){let D=a.getProgramInfoLog(v)||"",B=a.getShaderInfoLog(b)||"",U=a.getShaderInfoLog(w)||"",N=D.trim(),k=B.trim(),W=U.trim(),j=!0,V=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(j=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,v,b,w);else{let H=Gd(a,b,"vertex"),q=Gd(a,w,"fragment");nt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+H+`
`+q)}else N!==""?at("WebGLProgram: Program Info Log:",N):(k===""||W==="")&&(V=!1);V&&(R.diagnostics={runnable:j,programLog:N,vertexShader:{log:k,prefix:m},fragmentShader:{log:W,prefix:f}})}a.deleteShader(b),a.deleteShader(w),y=new uo(a,v),M=oM(a,v)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let I=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(v,KS)),I},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=JS++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=w,this}var bM=0,wM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new EM(t),e.set(t,i)),i}},EM=class{constructor(t){this.id=bM++,this.code=t,this.usedTimes=0}};function TM(t){return t===Qi||t===po||t===fo}function RM(t,e,i,r,a,n){let s=new Eh,o=new wM,l=new Set,c=[],h=new Map,d=r.logarithmicDepthBuffer,u=r.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,M,I,R,D,B){let U=R.fog,N=D.geometry,k=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,j=e.get(y.envMap||k,W),V=j&&j.mapping===Mo?j.image.height:null,H=p[y.type];y.precision!==null&&(u=r.getMaxPrecision(y.precision),u!==y.precision&&at("WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Y=q!==void 0?q.length:0,ie=0;N.morphAttributes.position!==void 0&&(ie=1),N.morphAttributes.normal!==void 0&&(ie=2),N.morphAttributes.color!==void 0&&(ie=3);let pe,de,z,$;if(H){let xe=gr[H];pe=xe.vertexShader,de=xe.fragmentShader}else{pe=y.vertexShader,de=y.fragmentShader;let xe=o.getVertexShaderStage(y),ye=o.getFragmentShaderStage(y);o.update(y,xe,ye),z=xe.id,$=ye.id}let Q=t.getRenderTarget(),he=t.state.buffers.depth.getReversed(),we=D.isInstancedMesh===!0,le=D.isBatchedMesh===!0,Ae=!!y.map,se=!!y.matcap,ae=!!j,me=!!y.aoMap,Ce=!!y.lightMap,Le=!!y.bumpMap&&y.wireframe===!1,De=!!y.normalMap,Ne=!!y.displacementMap,P=!!y.emissiveMap,O=!!y.metalnessMap,C=!!y.roughnessMap,K=y.anisotropy>0,ce=y.clearcoat>0,_e=y.dispersion>0,A=y.retroreflectivity>0,E=y.iridescence>0,G=y.sheen>0,te=y.transmission>0,oe=K&&!!y.anisotropyMap,fe=ce&&!!y.clearcoatMap,Se=ce&&!!y.clearcoatNormalMap,X=ce&&!!y.clearcoatRoughnessMap,be=E&&!!y.iridescenceMap,Pe=E&&!!y.iridescenceThicknessMap,He=G&&!!y.sheenColorMap,ge=G&&!!y.sheenRoughnessMap,Ie=!!y.specularMap,We=!!y.specularColorMap,et=!!y.specularIntensityMap,dt=te&&!!y.transmissionMap,Z=te&&!!y.thicknessMap,ve=!!y.gradientMap,Te=!!y.alphaMap,Ve=y.alphaTest>0,Xe=!!y.alphaHash,Re=!!y.extensions,ze=vr;y.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ze=t.toneMapping);let ee={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:pe,fragmentShader:de,defines:y.defines,customVertexShaderID:z,customFragmentShaderID:$,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:le,batchingColor:le&&D._colorsTexture!==null,instancing:we,instancingColor:we&&D.instanceColor!==null,instancingMorph:we&&D.morphTexture!==null,outputColorSpace:Q===null?t.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ae,matcap:se,envMap:ae,envMapMode:ae&&j.mapping,envMapCubeUVHeight:V,aoMap:me,lightMap:Ce,bumpMap:Le,normalMap:De,displacementMap:Ne,emissiveMap:P,normalMapObjectSpace:De&&y.normalMapType===W0,normalMapTangentSpace:De&&y.normalMapType===sh,packedNormalMap:De&&y.normalMapType===sh&&TM(y.normalMap.format),metalnessMap:O,roughnessMap:C,anisotropy:K,anisotropyMap:oe,clearcoat:ce,clearcoatMap:fe,clearcoatNormalMap:Se,clearcoatRoughnessMap:X,dispersion:_e,retroreflection:A,iridescence:E,iridescenceMap:be,iridescenceThicknessMap:Pe,sheen:G,sheenColorMap:He,sheenRoughnessMap:ge,specularMap:Ie,specularColorMap:We,specularIntensityMap:et,transmission:te,transmissionMap:dt,thicknessMap:Z,gradientMap:ve,opaque:y.transparent===!1&&y.blending===qn&&y.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ve,alphaHash:Xe,combine:y.combine,mapUv:Ae&&g(y.map.channel),aoMapUv:me&&g(y.aoMap.channel),lightMapUv:Ce&&g(y.lightMap.channel),bumpMapUv:Le&&g(y.bumpMap.channel),normalMapUv:De&&g(y.normalMap.channel),displacementMapUv:Ne&&g(y.displacementMap.channel),emissiveMapUv:P&&g(y.emissiveMap.channel),metalnessMapUv:O&&g(y.metalnessMap.channel),roughnessMapUv:C&&g(y.roughnessMap.channel),anisotropyMapUv:oe&&g(y.anisotropyMap.channel),clearcoatMapUv:fe&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Se&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:He&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ge&&g(y.sheenRoughnessMap.channel),specularMapUv:Ie&&g(y.specularMap.channel),specularColorMapUv:We&&g(y.specularColorMap.channel),specularIntensityMapUv:et&&g(y.specularIntensityMap.channel),transmissionMapUv:dt&&g(y.transmissionMap.channel),thicknessMapUv:Z&&g(y.thicknessMap.channel),alphaMapUv:Te&&g(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(De||K),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Ae||Te),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&De===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ie,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:B.length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:ze,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&_t.getTransfer(y.map.colorSpace)===Rt,decodeVideoTextureEmissive:P&&y.emissiveMap.isVideoTexture===!0&&_t.getTransfer(y.emissiveMap.colorSpace)===Rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===mt,flipSided:y.side===Mi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Re&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&y.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function m(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(f(M,y),x(M,y),M.push(t.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function f(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){s.disableAll(),M.instancing&&s.enable(0),M.instancingColor&&s.enable(1),M.instancingMorph&&s.enable(2),M.matcap&&s.enable(3),M.envMap&&s.enable(4),M.normalMapObjectSpace&&s.enable(5),M.normalMapTangentSpace&&s.enable(6),M.clearcoat&&s.enable(7),M.iridescence&&s.enable(8),M.alphaTest&&s.enable(9),M.vertexColors&&s.enable(10),M.vertexAlphas&&s.enable(11),M.vertexUv1s&&s.enable(12),M.vertexUv2s&&s.enable(13),M.vertexUv3s&&s.enable(14),M.vertexTangents&&s.enable(15),M.anisotropy&&s.enable(16),M.alphaHash&&s.enable(17),M.batching&&s.enable(18),M.dispersion&&s.enable(19),M.retroreflection&&s.enable(24),M.batchingColor&&s.enable(20),M.gradientMap&&s.enable(21),M.packedNormalMap&&s.enable(22),M.vertexNormals&&s.enable(23),y.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reversedDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),M.numLightProbeGrids>0&&s.enable(22),M.hasPositionAttribute&&s.enable(23),y.push(s.mask)}function S(y){let M=p[y.type],I;if(M){let R=gr[M];I=R1.clone(R.uniforms)}else I=y.uniforms;return I}function _(y,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new MM(t,M,y,a),c.push(I),h.set(M,I)),I}function b(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:S,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:T}}function AM(){let t=new WeakMap;function e(s){return t.has(s)}function i(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function r(s){t.delete(s)}function a(s,o,l){t.get(s)[o]=l}function n(){t=new WeakMap}return{has:e,get:i,remove:r,update:a,dispose:n}}function CM(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function qd(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Yd(){let t=[],e=0,i=[],r=[],a=[];function n(){e=0,i.length=0,r.length=0,a.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,v,m,f){let x=t[e];return x===void 0?(x={id:u.id,object:u,geometry:p,material:g,materialVariant:s(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:f},t[e]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=g,x.materialVariant=s(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=m,x.group=f),e++,x}function l(u,p,g,v,m,f,x){x.reversedDepth===!0&&(m=-m);let S=o(u,p,g,v,m,f);g.transmission>0?r.push(S):g.transparent===!0?a.push(S):i.push(S)}function c(u,p,g,v,m,f){let x=o(u,p,g,v,m,f);g.transmission>0?r.unshift(x):g.transparent===!0?a.unshift(x):i.unshift(x)}function h(u,p){i.length>1&&i.sort(u||CM),r.length>1&&r.sort(p||qd),a.length>1&&a.sort(p||qd)}function d(){for(let u=e,p=t.length;u<p;u++){let g=t[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:c,finish:d,sort:h}}function PM(){let t=new WeakMap;function e(r,a){let n=t.get(r),s;return n===void 0?(s=new Yd,t.set(r,[s])):a>=n.length?(s=new Yd,n.push(s)):s=n[a],s}function i(){t=new WeakMap}return{get:e,dispose:i}}function LM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={direction:new F,color:new tt};break;case"SpotLight":i={position:new F,direction:new F,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new F,color:new tt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new F,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":i={color:new tt,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=i,i}}}function IM(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=i,i}}}var DM=0;function FM(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function OM(t){let e=new LM,i=IM(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new F);let a=new F,n=new $e,s=new $e;function o(c){let h=0,d=0,u=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,x=0,S=0,_=0,b=0,w=0,T=0,y=0,M=0,I=0;c.sort(FM);for(let D=0,B=c.length;D<B;D++){let U=c[D],N=U.color,k=U.intensity,W=U.distance,j=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Qi?j=U.shadow.map.texture:j=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=N.r*k,d+=N.g*k,u+=N.b*k;else if(U.isLightProbe){for(let V=0;V<9;V++)r.probe[V].addScaledVector(U.sh.coefficients[V],k);I++}else if(U.isSunLight){let V=e.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,q=i.get(U);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),r.sunShadow[g]=q,r.sunShadowMap[g]=j;let Y=H.getViewportCount();for(let ie=0;ie<Y;ie++)r.sunShadowMatrix[v+ie]=H.getMatrix(ie),r.sunShadowCascade[v+ie]=H._cascadeData[ie];v+=Y,g++}r.sun[p]=V,p++}else if(U.isDirectionalLight){let V=e.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,q=i.get(U);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,r.directionalShadow[m]=q,r.directionalShadowMap[m]=j,r.directionalShadowMatrix[m]=U.shadow.matrix,b++}r.directional[m]=V,m++}else if(U.isSpotLight){let V=e.get(U);V.position.setFromMatrixPosition(U.matrixWorld),V.color.copy(N).multiplyScalar(k),V.distance=W,V.coneCos=Math.cos(U.angle),V.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),V.decay=U.decay,r.spot[x]=V;let H=U.shadow;if(U.map&&(r.spotLightMap[y]=U.map,y++,H.updateMatrices(U),U.castShadow&&M++),r.spotLightMatrix[x]=H.matrix,U.castShadow){let q=i.get(U);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,r.spotShadow[x]=q,r.spotShadowMap[x]=j,T++}x++}else if(U.isRectAreaLight){let V=e.get(U);V.color.copy(N).multiplyScalar(k),V.halfWidth.set(U.width*.5,0,0),V.halfHeight.set(0,U.height*.5,0),r.rectArea[S]=V,S++}else if(U.isPointLight){let V=e.get(U);if(V.color.copy(U.color).multiplyScalar(U.intensity),V.distance=U.distance,V.decay=U.decay,U.castShadow){let H=U.shadow,q=i.get(U);q.shadowIntensity=H.intensity,q.shadowBias=H.bias,q.shadowNormalBias=H.normalBias,q.shadowRadius=H.radius,q.shadowMapSize=H.mapSize,q.shadowCameraNear=H.camera.near,q.shadowCameraFar=H.camera.far,r.pointShadow[f]=q,r.pointShadowMap[f]=j,r.pointShadowMatrix[f]=U.shadow.matrix,w++}r.point[f]=V,f++}else if(U.isHemisphereLight){let V=e.get(U);V.skyColor.copy(U.color).multiplyScalar(k),V.groundColor.copy(U.groundColor).multiplyScalar(k),r.hemi[_]=V,_++}}S>0&&(t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ue.LTC_FLOAT_1,r.rectAreaLTC2=Ue.LTC_FLOAT_2):(r.rectAreaLTC1=Ue.LTC_HALF_1,r.rectAreaLTC2=Ue.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=u;let R=r.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==f||R.spotLength!==x||R.rectAreaLength!==S||R.hemiLength!==_||R.numSunShadows!==g||R.numDirectionalShadows!==b||R.numPointShadows!==w||R.numSpotShadows!==T||R.numSpotMaps!==y||R.numLightProbes!==I)&&(r.sun.length=p,r.directional.length=m,r.spot.length=x,r.rectArea.length=S,r.point.length=f,r.hemi.length=_,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=v,r.sunShadowCascade.length=v,r.directionalShadow.length=b,r.directionalShadowMap.length=b,r.directionalShadowMatrix.length=b,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=T,r.spotShadowMap.length=T,r.spotLightMatrix.length=T+y-M,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=M,r.numLightProbes=I,R.sunLength=p,R.directionalLength=m,R.pointLength=f,R.spotLength=x,R.rectAreaLength=S,R.hemiLength=_,R.numSunShadows=g,R.numDirectionalShadows=b,R.numPointShadows=w,R.numSpotShadows=T,R.numSpotMaps=y,R.numLightProbes=I,r.version=DM++)}function l(c,h){let d=0,u=0,p=0,g=0,v=0,m=0,f=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let _=c[x];if(_.isSunLight){let b=r.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(f),d++}else if(_.isDirectionalLight){let b=r.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(f),u++}else if(_.isSpotLight){let b=r.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(f),g++}else if(_.isRectAreaLight){let b=r.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),s.identity(),n.copy(_.matrixWorld),n.premultiply(f),s.extractRotation(n),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),v++}else if(_.isPointLight){let b=r.point[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){let b=r.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:r}}function Zd(t){let e=new OM(t),i=[],r=[],a=[];function n(u){d.camera=u,i.length=0,r.length=0,a.length=0}function s(u){i.push(u)}function o(u){r.push(u)}function l(u){a.push(u)}function c(){e.setup(i)}function h(u){e.setupView(i,u)}let d={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:d,setupLights:c,setupLightsView:h,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function NM(t){let e=new WeakMap;function i(a,n=0){let s=e.get(a),o;return s===void 0?(o=new Zd(t),e.set(a,[o])):n>=s.length?(o=new Zd(t),s.push(o)):o=s[n],o}function r(){e=new WeakMap}return{get:i,dispose:r}}var UM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zM=`uniform sampler2D shadow_pass;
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
}`,BM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],HM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],$d=new $e,Vn=new F,Sc=new F;function kM(t,e,i){let r=new Wi,a=new Ee,n=new Ee,s=new xt,o=new L1,l=new I1,c={},h=i.maxTextureSize,d={[Ur]:Mi,[Mi]:Ur,[mt]:mt},u=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:UM,fragmentShader:zM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ut;g.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ke(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let f=this.type;this.render=function(w,T,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===b0&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let M=t.getRenderTarget(),I=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),D=t.state;D.setBlending(Or),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=f!==this.type;B&&T.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(N=>N.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,N=w.length;U<N;U++){let k=w[U],W=k.shadow;if(W===void 0){at("WebGLShadowMap:",k,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;a.copy(W.mapSize);let j=W.getFrameExtents();a.multiply(j),n.copy(W.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/j.x),a.x=n.x*j.x,W.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/j.y),a.y=n.y*j.y,W.mapSize.y=n.y));let V=t.state.buffers.depth.getReversed();if(W.camera._reversedDepth=V,W.map===null||B===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Wn){if(k.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new At(a.x,a.y,{format:Qi,type:kt,minFilter:It,magFilter:It,generateMipmaps:!1}),W.map.texture.name=k.name+".shadowMap",W.map.depthTexture=new is(a.x,a.y,Vi),W.map.depthTexture.name=k.name+".shadowMapDepth",W.map.depthTexture.format=zr,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=di,W.map.depthTexture.magFilter=di}else k.isPointLight?(W.map=new pn(a.x),W.map.depthTexture=new Iv(a.x,xr)):(W.map=new At(a.x,a.y),W.map.depthTexture=new is(a.x,a.y,xr)),W.map.depthTexture.name=k.name+".shadowMap",W.map.depthTexture.format=zr,this.type===ro?(W.map.depthTexture.compareFunction=V?bh:Mh,W.map.depthTexture.minFilter=It,W.map.depthTexture.magFilter=It):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=di,W.map.depthTexture.magFilter=di);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==a.x||W.map.height!==a.y)&&W.map.setSize(a.x,a.y);let H=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();k.isPointLight!==!0&&W.updateMatrices(k,y);for(let q=0;q<H;q++){let Y=W.getCamera(q);if(k.isPointLight){let ie=W.camera,pe=W.matrix,de=k.distance||ie.far;de!==ie.far&&(ie.far=de,ie.updateProjectionMatrix()),Vn.setFromMatrixPosition(k.matrixWorld),ie.position.copy(Vn),Sc.copy(ie.position),Sc.add(BM[q]),ie.up.copy(HM[q]),ie.lookAt(Sc),ie.updateMatrixWorld(),pe.makeTranslation(-Vn.x,-Vn.y,-Vn.z),$d.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),W._frustum.setFromProjectionMatrix($d,ie.coordinateSystem,ie.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)t.setRenderTarget(W.map,q),t.clear();else{q===0&&(t.setRenderTarget(W.map),t.clear());let ie=W.getViewport(q);s.set(n.x*ie.x,n.y*ie.y,n.x*ie.z,n.y*ie.w),D.viewport(s)}r=W.getFrustum(q),_(T,y,Y,k,this.type)}W.isPointLightShadow!==!0&&this.type===Wn&&x(W,y),W.needsUpdate=!1}f=this.type,m.needsUpdate=!1,t.setRenderTarget(M,I,R)};function x(w,T){let y=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new At(a.x,a.y,{format:Qi,type:kt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(T,null,y,u,v,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(T,null,y,p,v,null)}function S(w,T,y,M){let I=null,R=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)I=R;else if(I=y.isPointLight===!0?l:o,t.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let D=I.uuid,B=T.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let N=U[B];N===void 0&&(N=I.clone(),U[B]=N,T.addEventListener("dispose",b)),I=N}if(I.visible=T.visible,I.wireframe=T.wireframe,M===Wn?I.side=T.shadowSide!==null?T.shadowSide:T.side:I.side=T.shadowSide!==null?T.shadowSide:d[T.side],I.alphaMap=T.alphaMap,I.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,I.map=T.map,I.clipShadows=T.clipShadows,I.clippingPlanes=T.clippingPlanes,I.clipIntersection=T.clipIntersection,I.displacementMap=T.displacementMap,I.displacementScale=T.displacementScale,I.displacementBias=T.displacementBias,I.wireframeLinewidth=T.wireframeLinewidth,I.linewidth=T.linewidth,y.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let D=t.properties.get(I);D.light=y}return I}function _(w,T,y,M,I){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Wn)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let D=e.update(w),B=w.material;if(Array.isArray(B)){let U=D.groups;for(let N=0,k=U.length;N<k;N++){let W=U[N],j=B[W.materialIndex];if(j&&j.visible){let V=S(w,j,M,I);w.onBeforeShadow(t,w,T,y,D,V,W),t.renderBufferDirect(y,null,D,V,w,W),w.onAfterShadow(t,w,T,y,D,V,W)}}}else if(B.visible){let U=S(w,B,M,I);w.onBeforeShadow(t,w,T,y,D,U,null),t.renderBufferDirect(y,null,D,U,w,null),w.onAfterShadow(t,w,T,y,D,U,null)}}let R=w.children;for(let D=0,B=R.length;D<B;D++)_(R[D],T,y,M,I)}function b(w){w.target.removeEventListener("dispose",b);for(let T in c){let y=c[T],M=w.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}function GM(t,e){function i(){let Z=!1,ve=new xt,Te=null,Ve=new xt(0,0,0,0);return{setMask:function(Xe){Te!==Xe&&!Z&&(t.colorMask(Xe,Xe,Xe,Xe),Te=Xe)},setLocked:function(Xe){Z=Xe},setClear:function(Xe,Re,ze,ee,xe){xe===!0&&(Xe*=ee,Re*=ee,ze*=ee),ve.set(Xe,Re,ze,ee),Ve.equals(ve)===!1&&(t.clearColor(Xe,Re,ze,ee),Ve.copy(ve))},reset:function(){Z=!1,Te=null,Ve.set(-1,0,0,0)}}}function r(){let Z=!1,ve=!1,Te=null,Ve=null,Xe=null;return{setReversed:function(Re){if(ve!==Re){let ze=e.get("EXT_clip_control");Re?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ve=Re;let ee=Xe;Xe=null,this.setClear(ee)}},getReversed:function(){return ve},setTest:function(Re){Re?Q(t.DEPTH_TEST):he(t.DEPTH_TEST)},setMask:function(Re){Te!==Re&&!Z&&(t.depthMask(Re),Te=Re)},setFunc:function(Re){if(ve&&(Re=rv[Re]),Ve!==Re){switch(Re){case Mc:t.depthFunc(t.NEVER);break;case bc:t.depthFunc(t.ALWAYS);break;case wc:t.depthFunc(t.LESS);break;case Kn:t.depthFunc(t.LEQUAL);break;case Ec:t.depthFunc(t.EQUAL);break;case Tc:t.depthFunc(t.GEQUAL);break;case Rc:t.depthFunc(t.GREATER);break;case Ac:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Ve=Re}},setLocked:function(Re){Z=Re},setClear:function(Re){Xe!==Re&&(Xe=Re,ve&&(Re=1-Re),t.clearDepth(Re))},reset:function(){Z=!1,Te=null,Ve=null,Xe=null,ve=!1}}}function a(){let Z=!1,ve=null,Te=null,Ve=null,Xe=null,Re=null,ze=null,ee=null,xe=null;return{setTest:function(ye){Z||(ye?Q(t.STENCIL_TEST):he(t.STENCIL_TEST))},setMask:function(ye){ve!==ye&&!Z&&(t.stencilMask(ye),ve=ye)},setFunc:function(ye,je,ke){(Te!==ye||Ve!==je||Xe!==ke)&&(t.stencilFunc(ye,je,ke),Te=ye,Ve=je,Xe=ke)},setOp:function(ye,je,ke){(Re!==ye||ze!==je||ee!==ke)&&(t.stencilOp(ye,je,ke),Re=ye,ze=je,ee=ke)},setLocked:function(ye){Z=ye},setClear:function(ye){xe!==ye&&(t.clearStencil(ye),xe=ye)},reset:function(){Z=!1,ve=null,Te=null,Ve=null,Xe=null,Re=null,ze=null,ee=null,xe=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],v=null,m=!1,f=null,x=null,S=null,_=null,b=null,w=null,T=null,y=new tt(0,0,0),M=0,I=!1,R=null,D=null,B=null,U=null,N=null,k=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,V=t.getParameter(t.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=j>=2);let H=null,q={},Y=t.getParameter(t.SCISSOR_BOX),ie=t.getParameter(t.VIEWPORT),pe=new xt().fromArray(Y),de=new xt().fromArray(ie);function z(Z,ve,Te,Ve){let Xe=new Uint8Array(4),Re=t.createTexture();t.bindTexture(Z,Re),t.texParameteri(Z,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(Z,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ze=0;ze<Te;ze++)Z===t.TEXTURE_3D||Z===t.TEXTURE_2D_ARRAY?t.texImage3D(ve,0,t.RGBA,1,1,Ve,0,t.RGBA,t.UNSIGNED_BYTE,Xe):t.texImage2D(ve+ze,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Xe);return Re}let $={};$[t.TEXTURE_2D]=z(t.TEXTURE_2D,t.TEXTURE_2D,1),$[t.TEXTURE_CUBE_MAP]=z(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[t.TEXTURE_2D_ARRAY]=z(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),$[t.TEXTURE_3D]=z(t.TEXTURE_3D,t.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Q(t.DEPTH_TEST),s.setFunc(Kn),Le(!1),De(Uu),Q(t.CULL_FACE),me(Or);function Q(Z){h[Z]!==!0&&(t.enable(Z),h[Z]=!0)}function he(Z){h[Z]!==!1&&(t.disable(Z),h[Z]=!1)}function we(Z,ve){return u[Z]!==ve?(t.bindFramebuffer(Z,ve),u[Z]=ve,Z===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=ve),Z===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=ve),!0):!1}function le(Z,ve){let Te=g,Ve=!1;if(Z){Te=p.get(ve),Te===void 0&&(Te=[],p.set(ve,Te));let Xe=Z.textures;if(Te.length!==Xe.length||Te[0]!==t.COLOR_ATTACHMENT0){for(let Re=0,ze=Xe.length;Re<ze;Re++)Te[Re]=t.COLOR_ATTACHMENT0+Re;Te.length=Xe.length,Ve=!0}}else Te[0]!==t.BACK&&(Te[0]=t.BACK,Ve=!0);Ve&&t.drawBuffers(Te)}function Ae(Z){return v!==Z?(t.useProgram(Z),v=Z,!0):!1}let se={[Kr]:t.FUNC_ADD,[w0]:t.FUNC_SUBTRACT,[E0]:t.FUNC_REVERSE_SUBTRACT};se[T0]=t.MIN,se[R0]=t.MAX;let ae={[A0]:t.ZERO,[mh]:t.ONE,[C0]:t.SRC_COLOR,[Kd]:t.SRC_ALPHA,[O0]:t.SRC_ALPHA_SATURATE,[D0]:t.DST_COLOR,[L0]:t.DST_ALPHA,[P0]:t.ONE_MINUS_SRC_COLOR,[_o]:t.ONE_MINUS_SRC_ALPHA,[F0]:t.ONE_MINUS_DST_COLOR,[I0]:t.ONE_MINUS_DST_ALPHA,[N0]:t.CONSTANT_COLOR,[U0]:t.ONE_MINUS_CONSTANT_COLOR,[z0]:t.CONSTANT_ALPHA,[B0]:t.ONE_MINUS_CONSTANT_ALPHA};function me(Z,ve,Te,Ve,Xe,Re,ze,ee,xe,ye){if(Z===Or){m===!0&&(he(t.BLEND),m=!1);return}if(m===!1&&(Q(t.BLEND),m=!0),Z!==fh){if(Z!==f||ye!==I){if((x!==Kr||b!==Kr)&&(t.blendEquation(t.FUNC_ADD),x=Kr,b=Kr),ye)switch(Z){case qn:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case zu:t.blendFunc(t.ONE,t.ONE);break;case Bu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Hu:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:nt("WebGLState: Invalid blending: ",Z);break}else switch(Z){case qn:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case zu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Bu:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hu:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",Z);break}S=null,_=null,w=null,T=null,y.set(0,0,0),M=0,f=Z,I=ye}return}Xe=Xe||ve,Re=Re||Te,ze=ze||Ve,(ve!==x||Xe!==b)&&(t.blendEquationSeparate(se[ve],se[Xe]),x=ve,b=Xe),(Te!==S||Ve!==_||Re!==w||ze!==T)&&(t.blendFuncSeparate(ae[Te],ae[Ve],ae[Re],ae[ze]),S=Te,_=Ve,w=Re,T=ze),(ee.equals(y)===!1||xe!==M)&&(t.blendColor(ee.r,ee.g,ee.b,xe),y.copy(ee),M=xe),f=Z,I=!1}function Ce(Z,ve){Z.side===mt?he(t.CULL_FACE):Q(t.CULL_FACE);let Te=Z.side===Mi;ve&&(Te=!Te),Le(Te),Z.blending===qn&&Z.transparent===!1?me(Or):me(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),s.setFunc(Z.depthFunc),s.setTest(Z.depthTest),s.setMask(Z.depthWrite),n.setMask(Z.colorWrite);let Ve=Z.stencilWrite;o.setTest(Ve),Ve&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),P(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?Q(t.SAMPLE_ALPHA_TO_COVERAGE):he(t.SAMPLE_ALPHA_TO_COVERAGE)}function Le(Z){R!==Z&&(Z?t.frontFace(t.CW):t.frontFace(t.CCW),R=Z)}function De(Z){Z!==S0?(Q(t.CULL_FACE),Z!==D&&(Z===Uu?t.cullFace(t.BACK):Z===M0?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):he(t.CULL_FACE),D=Z}function Ne(Z){Z!==B&&(W&&t.lineWidth(Z),B=Z)}function P(Z,ve,Te){Z?(Q(t.POLYGON_OFFSET_FILL),(U!==ve||N!==Te)&&(U=ve,N=Te,s.getReversed()&&(ve=-ve),t.polygonOffset(ve,Te))):he(t.POLYGON_OFFSET_FILL)}function O(Z){Z?Q(t.SCISSOR_TEST):he(t.SCISSOR_TEST)}function C(Z){Z===void 0&&(Z=t.TEXTURE0+k-1),H!==Z&&(t.activeTexture(Z),H=Z)}function K(Z,ve,Te){Te===void 0&&(H===null?Te=t.TEXTURE0+k-1:Te=H);let Ve=q[Te];Ve===void 0&&(Ve={type:void 0,texture:void 0},q[Te]=Ve),(Ve.type!==Z||Ve.texture!==ve)&&(H!==Te&&(t.activeTexture(Te),H=Te),t.bindTexture(Z,ve||$[Z]),Ve.type=Z,Ve.texture=ve)}function ce(){let Z=q[H];Z!==void 0&&Z.type!==void 0&&(t.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function _e(){try{t.compressedTexImage2D(...arguments)}catch(Z){nt("WebGLState:",Z)}}function A(){try{t.compressedTexImage3D(...arguments)}catch(Z){nt("WebGLState:",Z)}}function E(){try{t.texSubImage2D(...arguments)}catch(Z){nt("WebGLState:",Z)}}function G(){try{t.texSubImage3D(...arguments)}catch(Z){nt("WebGLState:",Z)}}function te(){try{t.compressedTexSubImage2D(...arguments)}catch(Z){nt("WebGLState:",Z)}}function oe(){try{t.compressedTexSubImage3D(...arguments)}catch(Z){nt("WebGLState:",Z)}}function fe(){try{t.texStorage2D(...arguments)}catch(Z){nt("WebGLState:",Z)}}function Se(){try{t.texStorage3D(...arguments)}catch(Z){nt("WebGLState:",Z)}}function X(){try{t.texImage2D(...arguments)}catch(Z){nt("WebGLState:",Z)}}function be(){try{t.texImage3D(...arguments)}catch(Z){nt("WebGLState:",Z)}}function Pe(Z){return d[Z]!==void 0?d[Z]:t.getParameter(Z)}function He(Z,ve){d[Z]!==ve&&(t.pixelStorei(Z,ve),d[Z]=ve)}function ge(Z){pe.equals(Z)===!1&&(t.scissor(Z.x,Z.y,Z.z,Z.w),pe.copy(Z))}function Ie(Z){de.equals(Z)===!1&&(t.viewport(Z.x,Z.y,Z.z,Z.w),de.copy(Z))}function We(Z,ve){let Te=c.get(ve);Te===void 0&&(Te=new WeakMap,c.set(ve,Te));let Ve=Te.get(Z);Ve===void 0&&(Ve=t.getUniformBlockIndex(ve,Z.name),Te.set(Z,Ve))}function et(Z,ve){let Te=c.get(ve).get(Z);l.get(ve)!==Te&&(t.uniformBlockBinding(ve,Te,Z.__bindingPointIndex),l.set(ve,Te))}function dt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},H=null,q={},u={},p=new WeakMap,g=[],v=null,m=!1,f=null,x=null,S=null,_=null,b=null,w=null,T=null,y=new tt(0,0,0),M=0,I=!1,R=null,D=null,B=null,U=null,N=null,pe.set(0,0,t.canvas.width,t.canvas.height),de.set(0,0,t.canvas.width,t.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:Q,disable:he,bindFramebuffer:we,drawBuffers:le,useProgram:Ae,setBlending:me,setMaterial:Ce,setFlipSided:Le,setCullFace:De,setLineWidth:Ne,setPolygonOffset:P,setScissorTest:O,activeTexture:C,bindTexture:K,unbindTexture:ce,compressedTexImage2D:_e,compressedTexImage3D:A,texImage2D:X,texImage3D:be,pixelStorei:He,getParameter:Pe,updateUBOMapping:We,uniformBlockBinding:et,texStorage2D:fe,texStorage3D:Se,texSubImage2D:E,texSubImage3D:G,compressedTexSubImage2D:te,compressedTexSubImage3D:oe,scissor:ge,viewport:Ie,reset:dt}}function VM(t,e,i,r,a,n,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,d=new Set,u,p=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,E){return g?new OffscreenCanvas(A,E):ts("canvas")}function m(A,E,G){let te=1,oe=_e(A);if((oe.width>G||oe.height>G)&&(te=G/Math.max(oe.width,oe.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let fe=Math.floor(te*oe.width),Se=Math.floor(te*oe.height);u===void 0&&(u=v(fe,Se));let X=E?v(fe,Se):u;return X.width=fe,X.height=Se,X.getContext("2d").drawImage(A,0,0,fe,Se),at("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+fe+"x"+Se+")."),X}else return"data"in A&&at("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),A;return A}function f(A){return A.generateMipmaps}function x(A){t.generateMipmap(A)}function S(A){return A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?t.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(A,E,G,te,oe,fe=!1){if(A!==null){if(t[A]!==void 0)return t[A];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Se;te&&(Se=e.get("EXT_texture_norm16"),Se||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let X=E;if(E===t.RED&&(G===t.FLOAT&&(X=t.R32F),G===t.HALF_FLOAT&&(X=t.R16F),G===t.UNSIGNED_BYTE&&(X=t.R8),G===t.UNSIGNED_SHORT&&Se&&(X=Se.R16_EXT),G===t.SHORT&&Se&&(X=Se.R16_SNORM_EXT)),E===t.RED_INTEGER&&(G===t.UNSIGNED_BYTE&&(X=t.R8UI),G===t.UNSIGNED_SHORT&&(X=t.R16UI),G===t.UNSIGNED_INT&&(X=t.R32UI),G===t.BYTE&&(X=t.R8I),G===t.SHORT&&(X=t.R16I),G===t.INT&&(X=t.R32I)),E===t.RG&&(G===t.FLOAT&&(X=t.RG32F),G===t.HALF_FLOAT&&(X=t.RG16F),G===t.UNSIGNED_BYTE&&(X=t.RG8),G===t.UNSIGNED_SHORT&&Se&&(X=Se.RG16_EXT),G===t.SHORT&&Se&&(X=Se.RG16_SNORM_EXT)),E===t.RG_INTEGER&&(G===t.UNSIGNED_BYTE&&(X=t.RG8UI),G===t.UNSIGNED_SHORT&&(X=t.RG16UI),G===t.UNSIGNED_INT&&(X=t.RG32UI),G===t.BYTE&&(X=t.RG8I),G===t.SHORT&&(X=t.RG16I),G===t.INT&&(X=t.RG32I)),E===t.RGB_INTEGER&&(G===t.UNSIGNED_BYTE&&(X=t.RGB8UI),G===t.UNSIGNED_SHORT&&(X=t.RGB16UI),G===t.UNSIGNED_INT&&(X=t.RGB32UI),G===t.BYTE&&(X=t.RGB8I),G===t.SHORT&&(X=t.RGB16I),G===t.INT&&(X=t.RGB32I)),E===t.RGBA_INTEGER&&(G===t.UNSIGNED_BYTE&&(X=t.RGBA8UI),G===t.UNSIGNED_SHORT&&(X=t.RGBA16UI),G===t.UNSIGNED_INT&&(X=t.RGBA32UI),G===t.BYTE&&(X=t.RGBA8I),G===t.SHORT&&(X=t.RGBA16I),G===t.INT&&(X=t.RGBA32I)),E===t.RGB&&(G===t.UNSIGNED_SHORT&&Se&&(X=Se.RGB16_EXT),G===t.SHORT&&Se&&(X=Se.RGB16_SNORM_EXT),G===t.UNSIGNED_INT_5_9_9_9_REV&&(X=t.RGB9_E5),G===t.UNSIGNED_INT_10F_11F_11F_REV&&(X=t.R11F_G11F_B10F)),E===t.RGBA){let be=fe?go:_t.getTransfer(oe);G===t.FLOAT&&(X=t.RGBA32F),G===t.HALF_FLOAT&&(X=t.RGBA16F),G===t.UNSIGNED_BYTE&&(X=be===Rt?t.SRGB8_ALPHA8:t.RGBA8),G===t.UNSIGNED_SHORT&&Se&&(X=Se.RGBA16_EXT),G===t.SHORT&&Se&&(X=Se.RGBA16_SNORM_EXT),G===t.UNSIGNED_SHORT_4_4_4_4&&(X=t.RGBA4),G===t.UNSIGNED_SHORT_5_5_5_1&&(X=t.RGB5_A1)}return(X===t.R16F||X===t.R32F||X===t.RG16F||X===t.RG32F||X===t.RGBA16F||X===t.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function b(A,E){let G;return A?E===null||E===xr||E===es?G=t.DEPTH24_STENCIL8:E===Vi?G=t.DEPTH32F_STENCIL8:E===Qn&&(G=t.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xr||E===es?G=t.DEPTH_COMPONENT24:E===Vi?G=t.DEPTH_COMPONENT32F:E===Qn&&(G=t.DEPTH_COMPONENT16),G}function w(A,E){return f(A)===!0||A.isFramebufferTexture&&A.minFilter!==di&&A.minFilter!==It?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function T(A){let E=A.target;E.removeEventListener("dispose",T),M(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function y(A){let E=A.target;E.removeEventListener("dispose",y),R(E)}function M(A){let E=r.get(A);if(E.__webglInit===void 0)return;let G=A.source,te=p.get(G);if(te){let oe=te[E.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&I(A),Object.keys(te).length===0&&p.delete(G)}r.remove(A)}function I(A){let E=r.get(A);t.deleteTexture(E.__webglTexture);let G=A.source,te=p.get(G);delete te[E.__cacheKey],s.memory.textures--}function R(A){let E=r.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),r.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let oe=0;oe<E.__webglFramebuffer[te].length;oe++)t.deleteFramebuffer(E.__webglFramebuffer[te][oe]);else t.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)t.deleteFramebuffer(E.__webglFramebuffer[te]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&t.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&t.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&t.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let G=A.textures;for(let te=0,oe=G.length;te<oe;te++){let fe=r.get(G[te]);fe.__webglTexture&&(t.deleteTexture(fe.__webglTexture),s.memory.textures--),r.remove(G[te])}r.remove(A)}let D=0;function B(){D=0}function U(){return D}function N(A){D=A}function k(){let A=D;return A>=a.maxTextures&&at("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+a.maxTextures),D+=1,A}function W(A){let E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function j(A,E){let G=r.get(A);if(A.isVideoTexture&&K(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let te=A.image;if(te===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{he(G,A,E);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);i.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+E)}function V(A,E){let G=r.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){he(G,A,E);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);i.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+E)}function H(A,E){let G=r.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){he(G,A,E);return}i.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+E)}function q(A,E){let G=r.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&G.__version!==A.version){we(G,A,E);return}i.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+E)}let Y={[Ui]:t.REPEAT,[Ni]:t.CLAMP_TO_EDGE,[Jn]:t.MIRRORED_REPEAT},ie={[di]:t.NEAREST,[G0]:t.NEAREST_MIPMAP_NEAREST,[Rs]:t.NEAREST_MIPMAP_LINEAR,[It]:t.LINEAR,[Hl]:t.LINEAR_MIPMAP_NEAREST,[ti]:t.LINEAR_MIPMAP_LINEAR},pe={[j0]:t.NEVER,[K0]:t.ALWAYS,[q0]:t.LESS,[Mh]:t.LEQUAL,[Y0]:t.EQUAL,[bh]:t.GEQUAL,[Z0]:t.GREATER,[$0]:t.NOTEQUAL};function de(A,E){if(E.type===Vi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===It||E.magFilter===Hl||E.magFilter===Rs||E.magFilter===ti||E.minFilter===It||E.minFilter===Hl||E.minFilter===Rs||E.minFilter===ti)&&at("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(A,t.TEXTURE_WRAP_S,Y[E.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,Y[E.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,Y[E.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,ie[E.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,ie[E.minFilter]),E.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,pe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===di||E.minFilter!==Rs&&E.minFilter!==ti||E.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function z(A,E){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",T));let te=E.source,oe=p.get(te);oe===void 0&&(oe={},p.set(te,oe));let fe=W(E);if(fe!==A.__cacheKey){oe[fe]===void 0&&(oe[fe]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,G=!0),oe[fe].usedTimes++;let Se=oe[A.__cacheKey];Se!==void 0&&(oe[A.__cacheKey].usedTimes--,Se.usedTimes===0&&I(E)),A.__cacheKey=fe,A.__webglTexture=oe[fe].texture}return G}function $(A,E,G){return Math.floor(Math.floor(A/G)/E)}function Q(A,E,G,te){let oe=A.updateRanges;if(oe.length===0)i.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,G,te,E.data);else{oe.sort((Pe,He)=>Pe.start-He.start);let fe=0;for(let Pe=1;Pe<oe.length;Pe++){let He=oe[fe],ge=oe[Pe],Ie=He.start+He.count,We=$(ge.start,E.width,4),et=$(He.start,E.width,4);ge.start<=Ie+1&&We===et&&$(ge.start+ge.count-1,E.width,4)===We?He.count=Math.max(He.count,ge.start+ge.count-He.start):(++fe,oe[fe]=ge)}oe.length=fe+1;let Se=i.getParameter(t.UNPACK_ROW_LENGTH),X=i.getParameter(t.UNPACK_SKIP_PIXELS),be=i.getParameter(t.UNPACK_SKIP_ROWS);i.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let Pe=0,He=oe.length;Pe<He;Pe++){let ge=oe[Pe],Ie=Math.floor(ge.start/4),We=Math.ceil(ge.count/4),et=Ie%E.width,dt=Math.floor(Ie/E.width),Z=We;i.pixelStorei(t.UNPACK_SKIP_PIXELS,et),i.pixelStorei(t.UNPACK_SKIP_ROWS,dt),i.texSubImage2D(t.TEXTURE_2D,0,et,dt,Z,1,G,te,E.data)}A.clearUpdateRanges(),i.pixelStorei(t.UNPACK_ROW_LENGTH,Se),i.pixelStorei(t.UNPACK_SKIP_PIXELS,X),i.pixelStorei(t.UNPACK_SKIP_ROWS,be)}}function he(A,E,G){let te=t.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=t.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=t.TEXTURE_3D);let oe=z(A,E),fe=E.source;i.bindTexture(te,A.__webglTexture,t.TEXTURE0+G);let Se=r.get(fe);if(fe.version!==Se.__version||oe===!0){if(i.activeTexture(t.TEXTURE0+G),!(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)){let ve=_t.getPrimaries(_t.workingColorSpace),Te=E.colorSpace===ci?null:_t.getPrimaries(E.colorSpace),Ve=E.colorSpace===ci||ve===Te?t.NONE:t.BROWSER_DEFAULT_WEBGL;i.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}i.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let X=m(E.image,!1,a.maxTextureSize);X=ce(E,X);let be=n.convert(E.format,E.colorSpace),Pe=n.convert(E.type),He=_(E.internalFormat,be,Pe,E.normalized,E.colorSpace,E.isVideoTexture);de(te,E);let ge,Ie=E.mipmaps,We=E.isVideoTexture!==!0,et=Se.__version===void 0||oe===!0,dt=fe.dataReady,Z=w(E,X);if(E.isDepthTexture)He=b(E.format===va,E.type),et&&(We?i.texStorage2D(t.TEXTURE_2D,1,He,X.width,X.height):i.texImage2D(t.TEXTURE_2D,0,He,X.width,X.height,0,be,Pe,null));else if(E.isDataTexture)if(Ie.length>0){We&&et&&i.texStorage2D(t.TEXTURE_2D,Z,He,Ie[0].width,Ie[0].height);for(let ve=0,Te=Ie.length;ve<Te;ve++)ge=Ie[ve],We?dt&&i.texSubImage2D(t.TEXTURE_2D,ve,0,0,ge.width,ge.height,be,Pe,ge.data):i.texImage2D(t.TEXTURE_2D,ve,He,ge.width,ge.height,0,be,Pe,ge.data);E.generateMipmaps=!1}else We?(et&&i.texStorage2D(t.TEXTURE_2D,Z,He,X.width,X.height),dt&&Q(E,X,be,Pe)):i.texImage2D(t.TEXTURE_2D,0,He,X.width,X.height,0,be,Pe,X.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){We&&et&&i.texStorage3D(t.TEXTURE_2D_ARRAY,Z,He,Ie[0].width,Ie[0].height,X.depth);for(let ve=0,Te=Ie.length;ve<Te;ve++)if(ge=Ie[ve],E.format!==ii)if(be!==null)if(We){if(dt)if(E.layerUpdates.size>0){let Ve=Cd(ge.width,ge.height,E.format,E.type);for(let Xe of E.layerUpdates){let Re=ge.data.subarray(Xe*Ve/ge.data.BYTES_PER_ELEMENT,(Xe+1)*Ve/ge.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,Xe,ge.width,ge.height,1,be,Re)}}else i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,ge.width,ge.height,X.depth,be,ge.data)}else i.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ve,He,ge.width,ge.height,X.depth,0,ge.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?dt&&i.texSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,ge.width,ge.height,X.depth,be,Pe,ge.data):i.texImage3D(t.TEXTURE_2D_ARRAY,ve,He,ge.width,ge.height,X.depth,0,be,Pe,ge.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{We&&et&&i.texStorage2D(t.TEXTURE_2D,Z,He,Ie[0].width,Ie[0].height);for(let ve=0,Te=Ie.length;ve<Te;ve++)ge=Ie[ve],E.format!==ii?be!==null?We?dt&&i.compressedTexSubImage2D(t.TEXTURE_2D,ve,0,0,ge.width,ge.height,be,ge.data):i.compressedTexImage2D(t.TEXTURE_2D,ve,He,ge.width,ge.height,0,ge.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?dt&&i.texSubImage2D(t.TEXTURE_2D,ve,0,0,ge.width,ge.height,be,Pe,ge.data):i.texImage2D(t.TEXTURE_2D,ve,He,ge.width,ge.height,0,be,Pe,ge.data)}else if(E.isDataArrayTexture)if(We){if(et&&i.texStorage3D(t.TEXTURE_2D_ARRAY,Z,He,X.width,X.height,X.depth),dt)if(E.layerUpdates.size>0){let ve=Cd(X.width,X.height,E.format,E.type);for(let Te of E.layerUpdates){let Ve=X.data.subarray(Te*ve/X.data.BYTES_PER_ELEMENT,(Te+1)*ve/X.data.BYTES_PER_ELEMENT);i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Te,X.width,X.height,1,be,Pe,Ve)}E.clearLayerUpdates()}else i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,be,Pe,X.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,0,He,X.width,X.height,X.depth,0,be,Pe,X.data);else if(E.isData3DTexture)We?(et&&i.texStorage3D(t.TEXTURE_3D,Z,He,X.width,X.height,X.depth),dt&&i.texSubImage3D(t.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,be,Pe,X.data)):i.texImage3D(t.TEXTURE_3D,0,He,X.width,X.height,X.depth,0,be,Pe,X.data);else if(E.isFramebufferTexture){if(et)if(We)i.texStorage2D(t.TEXTURE_2D,Z,He,X.width,X.height);else{let ve=X.width,Te=X.height;for(let Ve=0;Ve<Z;Ve++)i.texImage2D(t.TEXTURE_2D,Ve,He,ve,Te,0,be,Pe,null),ve>>=1,Te>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in t){let ve=t.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),X.parentNode!==ve){ve.appendChild(X),d.add(E),ve.onpaint=Te=>{let Ve=Te.changedElements;for(let Xe of d)Ve.includes(Xe.image)&&(Xe.needsUpdate=!0)},ve.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,X);else{let Te=t.RGBA,Ve=t.RGBA,Xe=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Te,Ve,Xe,X)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(We&&et){let ve=_e(Ie[0]);i.texStorage2D(t.TEXTURE_2D,Z,He,ve.width,ve.height)}for(let ve=0,Te=Ie.length;ve<Te;ve++)ge=Ie[ve],We?dt&&i.texSubImage2D(t.TEXTURE_2D,ve,0,0,be,Pe,ge):i.texImage2D(t.TEXTURE_2D,ve,He,be,Pe,ge);E.generateMipmaps=!1}else if(We){if(et){let ve=_e(X);i.texStorage2D(t.TEXTURE_2D,Z,He,ve.width,ve.height)}dt&&i.texSubImage2D(t.TEXTURE_2D,0,0,0,be,Pe,X)}else i.texImage2D(t.TEXTURE_2D,0,He,be,Pe,X);f(E)&&x(te),Se.__version=fe.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function we(A,E,G){if(E.image.length!==6)return;let te=z(A,E),oe=E.source;i.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+G);let fe=r.get(oe);if(oe.version!==fe.__version||te===!0){i.activeTexture(t.TEXTURE0+G);let Se=_t.getPrimaries(_t.workingColorSpace),X=E.colorSpace===ci?null:_t.getPrimaries(E.colorSpace),be=E.colorSpace===ci||Se===X?t.NONE:t.BROWSER_DEFAULT_WEBGL;i.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Pe=E.isCompressedTexture||E.image[0].isCompressedTexture,He=E.image[0]&&E.image[0].isDataTexture,ge=[];for(let Re=0;Re<6;Re++)!Pe&&!He?ge[Re]=m(E.image[Re],!0,a.maxCubemapSize):ge[Re]=He?E.image[Re].image:E.image[Re],ge[Re]=ce(E,ge[Re]);let Ie=ge[0],We=n.convert(E.format,E.colorSpace),et=n.convert(E.type),dt=_(E.internalFormat,We,et,E.normalized,E.colorSpace),Z=E.isVideoTexture!==!0,ve=fe.__version===void 0||te===!0,Te=oe.dataReady,Ve=w(E,Ie);de(t.TEXTURE_CUBE_MAP,E);let Xe;if(Pe){Z&&ve&&i.texStorage2D(t.TEXTURE_CUBE_MAP,Ve,dt,Ie.width,Ie.height);for(let Re=0;Re<6;Re++){Xe=ge[Re].mipmaps;for(let ze=0;ze<Xe.length;ze++){let ee=Xe[ze];E.format!==ii?We!==null?Z?Te&&i.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze,0,0,ee.width,ee.height,We,ee.data):i.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze,dt,ee.width,ee.height,0,ee.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?Te&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze,0,0,ee.width,ee.height,We,et,ee.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze,dt,ee.width,ee.height,0,We,et,ee.data)}}}else{if(Xe=E.mipmaps,Z&&ve){Xe.length>0&&Ve++;let Re=_e(ge[0]);i.texStorage2D(t.TEXTURE_CUBE_MAP,Ve,dt,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(He){Z?Te&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ge[Re].width,ge[Re].height,We,et,ge[Re].data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,dt,ge[Re].width,ge[Re].height,0,We,et,ge[Re].data);for(let ze=0;ze<Xe.length;ze++){let ee=Xe[ze].image[Re].image;Z?Te&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze+1,0,0,ee.width,ee.height,We,et,ee.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze+1,dt,ee.width,ee.height,0,We,et,ee.data)}}else{Z?Te&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,We,et,ge[Re]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,dt,We,et,ge[Re]);for(let ze=0;ze<Xe.length;ze++){let ee=Xe[ze];Z?Te&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze+1,0,0,We,et,ee.image[Re]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze+1,dt,We,et,ee.image[Re])}}}f(E)&&x(t.TEXTURE_CUBE_MAP),fe.__version=oe.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function le(A,E,G,te,oe,fe){let Se=n.convert(G.format,G.colorSpace),X=n.convert(G.type),be=_(G.internalFormat,Se,X,G.normalized,G.colorSpace),Pe=r.get(E),He=r.get(G);if(He.__renderTarget=E,!Pe.__hasExternalTextures){let ge=Math.max(1,E.width>>fe),Ie=Math.max(1,E.height>>fe);oe===t.TEXTURE_3D||oe===t.TEXTURE_2D_ARRAY?i.texImage3D(oe,fe,be,ge,Ie,E.depth,0,Se,X,null):i.texImage2D(oe,fe,be,ge,Ie,0,Se,X,null)}i.bindFramebuffer(t.FRAMEBUFFER,A),C(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,te,oe,He.__webglTexture,0,O(E)):(oe===t.TEXTURE_2D||oe>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,te,oe,He.__webglTexture,fe),i.bindFramebuffer(t.FRAMEBUFFER,null)}function Ae(A,E,G){if(t.bindRenderbuffer(t.RENDERBUFFER,A),E.depthBuffer){let te=E.depthTexture,oe=te&&te.isDepthTexture?te.type:null,fe=b(E.stencilBuffer,oe),Se=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;C(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,O(E),fe,E.width,E.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,O(E),fe,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,fe,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Se,t.RENDERBUFFER,A)}else{let te=E.textures;for(let oe=0;oe<te.length;oe++){let fe=te[oe],Se=n.convert(fe.format,fe.colorSpace),X=n.convert(fe.type),be=_(fe.internalFormat,Se,X,fe.normalized,fe.colorSpace);C(E)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,O(E),be,E.width,E.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,O(E),be,E.width,E.height):t.renderbufferStorage(t.RENDERBUFFER,be,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function se(A,E,G){let te=E.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(t.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=r.get(E.depthTexture);if(oe.__renderTarget=E,(!oe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),te){if(oe.__webglInit===void 0&&(oe.__webglInit=!0,E.depthTexture.addEventListener("dispose",T)),oe.__webglTexture===void 0){oe.__webglTexture=t.createTexture(),i.bindTexture(t.TEXTURE_CUBE_MAP,oe.__webglTexture),de(t.TEXTURE_CUBE_MAP,E.depthTexture);let Pe=n.convert(E.depthTexture.format),He=n.convert(E.depthTexture.type),ge;E.depthTexture.format===zr?ge=t.DEPTH_COMPONENT24:E.depthTexture.format===va&&(ge=t.DEPTH24_STENCIL8);for(let Ie=0;Ie<6;Ie++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,ge,E.width,E.height,0,Pe,He,null)}}else j(E.depthTexture,0);let fe=oe.__webglTexture,Se=O(E),X=te?t.TEXTURE_CUBE_MAP_POSITIVE_X+G:t.TEXTURE_2D,be=E.depthTexture.format===va?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===zr)C(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,be,X,fe,0,Se):t.framebufferTexture2D(t.FRAMEBUFFER,be,X,fe,0);else if(E.depthTexture.format===va)C(E)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,be,X,fe,0,Se):t.framebufferTexture2D(t.FRAMEBUFFER,be,X,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ae(A){let E=r.get(A),G=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let te=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){let oe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",oe)};te.addEventListener("dispose",oe),E.__depthDisposeCallback=oe}E.__boundDepthTexture=te}if(A.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let te=0;te<6;te++)se(E.__webglFramebuffer[te],A,te);else{let te=A.texture.mipmaps;te&&te.length>0?se(E.__webglFramebuffer[0],A,0):se(E.__webglFramebuffer,A,0)}else if(G){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(i.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=t.createRenderbuffer(),Ae(E.__webglDepthbuffer[te],A,!1);else{let oe=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer[te];t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,fe)}}else{let te=A.texture.mipmaps;if(te&&te.length>0?i.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]):i.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),Ae(E.__webglDepthbuffer,A,!1);else{let oe=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,fe)}}i.bindFramebuffer(t.FRAMEBUFFER,null)}function me(A,E,G){let te=r.get(A);E!==void 0&&le(te.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),G!==void 0&&ae(A)}function Ce(A){let E=A.texture,G=r.get(A),te=r.get(E);A.addEventListener("dispose",y);let oe=A.textures,fe=A.isWebGLCubeRenderTarget===!0,Se=oe.length>1;if(Se||(te.__webglTexture===void 0&&(te.__webglTexture=t.createTexture()),te.__version=E.version,s.memory.textures++),fe){G.__webglFramebuffer=[];for(let X=0;X<6;X++)if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer[X]=[];for(let be=0;be<E.mipmaps.length;be++)G.__webglFramebuffer[X][be]=t.createFramebuffer()}else G.__webglFramebuffer[X]=t.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){G.__webglFramebuffer=[];for(let X=0;X<E.mipmaps.length;X++)G.__webglFramebuffer[X]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(Se)for(let X=0,be=oe.length;X<be;X++){let Pe=r.get(oe[X]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=t.createTexture(),s.memory.textures++)}if(A.samples>0&&C(A)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],i.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let X=0;X<oe.length;X++){let be=oe[X];G.__webglColorRenderbuffer[X]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[X]);let Pe=n.convert(be.format,be.colorSpace),He=n.convert(be.type),ge=_(be.internalFormat,Pe,He,be.normalized,be.colorSpace,A.isXRRenderTarget===!0),Ie=O(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ie,ge,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+X,t.RENDERBUFFER,G.__webglColorRenderbuffer[X])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=t.createRenderbuffer(),Ae(G.__webglDepthRenderbuffer,A,!0)),i.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fe){i.bindTexture(t.TEXTURE_CUBE_MAP,te.__webglTexture),de(t.TEXTURE_CUBE_MAP,E);for(let X=0;X<6;X++)if(E.mipmaps&&E.mipmaps.length>0)for(let be=0;be<E.mipmaps.length;be++)le(G.__webglFramebuffer[X][be],A,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,be);else le(G.__webglFramebuffer[X],A,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);f(E)&&x(t.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Se){for(let X=0,be=oe.length;X<be;X++){let Pe=oe[X],He=r.get(Pe),ge=t.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ge=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(ge,He.__webglTexture),de(ge,Pe),le(G.__webglFramebuffer,A,Pe,t.COLOR_ATTACHMENT0+X,ge,0),f(Pe)&&x(ge)}i.unbindTexture()}else{let X=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(X=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(X,te.__webglTexture),de(X,E),E.mipmaps&&E.mipmaps.length>0)for(let be=0;be<E.mipmaps.length;be++)le(G.__webglFramebuffer[be],A,E,t.COLOR_ATTACHMENT0,X,be);else le(G.__webglFramebuffer,A,E,t.COLOR_ATTACHMENT0,X,0);f(E)&&x(X),i.unbindTexture()}A.depthBuffer&&ae(A)}function Le(A){let E=A.textures;for(let G=0,te=E.length;G<te;G++){let oe=E[G];if(f(oe)){let fe=S(A),Se=r.get(oe).__webglTexture;i.bindTexture(fe,Se),x(fe),i.unbindTexture()}}}let De=[],Ne=[];function P(A){if(A.samples>0){if(C(A)===!1){let E=A.textures,G=A.width,te=A.height,oe=t.COLOR_BUFFER_BIT,fe=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=r.get(A),X=E.length>1;if(X)for(let Pe=0;Pe<E.length;Pe++)i.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,null),i.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,null,0);i.bindFramebuffer(t.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let be=A.texture.mipmaps;be&&be.length>0?i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Pe=0;Pe<E.length;Pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(oe|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(oe|=t.STENCIL_BUFFER_BIT)),X){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Se.__webglColorRenderbuffer[Pe]);let He=r.get(E[Pe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,He,0)}t.blitFramebuffer(0,0,G,te,0,0,G,te,oe,t.NEAREST),l===!0&&(De.length=0,Ne.length=0,De.push(t.COLOR_ATTACHMENT0+Pe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&(De.push(fe),Ne.push(fe),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ne)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,De))}if(i.bindFramebuffer(t.READ_FRAMEBUFFER,null),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),X)for(let Pe=0;Pe<E.length;Pe++){i.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.RENDERBUFFER,Se.__webglColorRenderbuffer[Pe]);let He=r.get(E[Pe]).__webglTexture;i.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Pe,t.TEXTURE_2D,He,0)}i.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let E=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function O(A){return Math.min(a.maxSamples,A.samples)}function C(A){let E=r.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function K(A){let E=s.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function ce(A,E){let G=A.colorSpace,te=A.format,oe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==sn&&G!==ci&&(_t.getTransfer(G)===Rt?(te!==ii||oe!==Ji)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",G)),E}function _e(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.getTextureUnits=U,this.setTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=V,this.setTexture3D=H,this.setTextureCube=q,this.rebindTextures=me,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=P,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=le,this.useMultisampledRTT=C,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function WM(t,e){function i(r,a=ci){let n,s=_t.getTransfer(a);if(r===Ji)return t.UNSIGNED_BYTE;if(r===vh)return t.UNSIGNED_SHORT_4_4_4_4;if(r===xh)return t.UNSIGNED_SHORT_5_5_5_1;if(r===lp)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===bo)return t.UNSIGNED_INT_10F_11F_11F_REV;if(r===sp)return t.BYTE;if(r===op)return t.SHORT;if(r===Qn)return t.UNSIGNED_SHORT;if(r===gh)return t.INT;if(r===xr)return t.UNSIGNED_INT;if(r===Vi)return t.FLOAT;if(r===kt)return t.HALF_FLOAT;if(r===cp)return t.ALPHA;if(r===wo)return t.RGB;if(r===ii)return t.RGBA;if(r===zr)return t.DEPTH_COMPONENT;if(r===va)return t.DEPTH_STENCIL;if(r===yr)return t.RED;if(r===yh)return t.RED_INTEGER;if(r===Qi)return t.RG;if(r===_h)return t.RG_INTEGER;if(r===Sh)return t.RGBA_INTEGER;if(r===ao||r===no||r===so||r===oo)if(s===Rt)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===ao)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===no)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===so)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===oo)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===ao)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===no)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===so)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===oo)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Cc||r===Pc||r===Lc||r===Ic)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Cc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Pc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Lc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ic)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Dc||r===Fc||r===Oc||r===Nc||r===Uc||r===po||r===zc)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Dc||r===Fc)return s===Rt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Oc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Nc)return n.COMPRESSED_R11_EAC;if(r===Uc)return n.COMPRESSED_SIGNED_R11_EAC;if(r===po)return n.COMPRESSED_RG11_EAC;if(r===zc)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Bc||r===Hc||r===kc||r===Gc||r===Vc||r===Wc||r===Xc||r===jc||r===qc||r===Yc||r===Zc||r===$c||r===Kc||r===Jc)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Bc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Hc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===kc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Gc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Vc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Wc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Xc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===jc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===qc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Yc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Zc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$c)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Kc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Jc)return s===Rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Qc||r===eh||r===th)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(r===Qc)return s===Rt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===eh)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===th)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ih||r===rh||r===fo||r===ah)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(r===ih)return n.COMPRESSED_RED_RGTC1_EXT;if(r===rh)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===fo)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ah)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===es?t.UNSIGNED_INT_24_8:t[r]!==void 0?t[r]:null}return{convert:i}}var XM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jM=`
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

}`,qM=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ap(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new it({vertexShader:XM,fragmentShader:jM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ke(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},YM=class extends Sa{constructor(t,e){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,p=null,g=typeof XRWebGLBinding<"u",v=new qM,m={},f=e.getContextAttributes(),x=null,S=null,_=[],b=[],w=new Ee,T=null,y=null,M=new ei;M.viewport=new xt;let I=new ei;I.viewport=new xt;let R=[M,I],D=new j1,B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=_[z];return $===void 0&&($=new Zl,_[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=_[z];return $===void 0&&($=new Zl,_[z]=$),$.getGripSpace()},this.getHand=function(z){let $=_[z];return $===void 0&&($=new Zl,_[z]=$),$.getHandSpace()};function N(z){let $=b.indexOf(z.inputSource);if($===-1)return;let Q=_[$];Q!==void 0&&(Q.update(z.inputSource,z.frame,l||n),Q.dispatchEvent({type:z.type,data:z.inputSource}))}function k(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",W);for(let z=0;z<_.length;z++){let $=b[z];$!==null&&(b[z]=null,_[z].disconnect($))}B=null,U=null,v.reset();for(let z in m)delete m[z];if(t.setRenderTarget(x),u=null,d=null,h=null,r=null,S=null,de.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),y!==null){let z=y.camera;z.fov=y.fov,z.zoom=y.zoom,z.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){a=z,i.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){s=z,i.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(x=t.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",k),r.addEventListener("inputsourceschange",W),f.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,Q=null,he=null;f.depth&&(he=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=f.stencil?va:zr,Q=f.stencil?es:xr);let we={colorFormat:e.RGBA8,depthFormat:he,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(we),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new At(d.textureWidth,d.textureHeight,{format:ii,type:Ji,depthTexture:new is(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let $={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,e,$),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new At(u.framebufferWidth,u.framebufferHeight,{format:ii,type:Ji,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),de.setContext(r),de.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(z){for(let $=0;$<z.removed.length;$++){let Q=z.removed[$],he=b.indexOf(Q);he>=0&&(b[he]=null,_[he].disconnect(Q))}for(let $=0;$<z.added.length;$++){let Q=z.added[$],he=b.indexOf(Q);if(he===-1){for(let le=0;le<_.length;le++)if(le>=b.length){b.push(Q),he=le;break}else if(b[le]===null){b[le]=Q,he=le;break}if(he===-1)break}let we=_[he];we&&we.connect(Q)}}let j=new F,V=new F;function H(z,$,Q){j.setFromMatrixPosition($.matrixWorld),V.setFromMatrixPosition(Q.matrixWorld);let he=j.distanceTo(V),we=$.projectionMatrix.elements,le=Q.projectionMatrix.elements,Ae=we[14]/(we[10]-1),se=we[14]/(we[10]+1),ae=(we[9]+1)/we[5],me=(we[9]-1)/we[5],Ce=(we[8]-1)/we[0],Le=(le[8]+1)/le[0],De=Ae*Ce,Ne=Ae*Le,P=he/(-Ce+Le),O=P*-Ce;if($.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(O),z.translateZ(P),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),we[10]===-1)z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let C=Ae+P,K=se+P,ce=De-O,_e=Ne+(he-O),A=ae*se/K*C,E=me*se/K*C;z.projectionMatrix.makePerspective(ce,_e,A,E,C,K),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function q(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let $=z.near,Q=z.far;v.texture!==null&&(v.depthNear>0&&($=v.depthNear),v.depthFar>0&&(Q=v.depthFar)),D.near=I.near=M.near=$,D.far=I.far=M.far=Q,(B!==D.near||U!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,U=D.far),D.layers.mask=z.layers.mask|6,M.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let he=z.parent,we=D.cameras;q(D,he);for(let le=0;le<we.length;le++)q(we[le],he);we.length===2?H(D,M,I):D.projectionMatrix.copy(M.projectionMatrix),y===null&&z.isPerspectiveCamera&&(y={camera:z,fov:z.fov,zoom:z.zoom}),Y(z,D,he)};function Y(z,$,Q){Q===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(Q.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=oh*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&u===null))return o},this.setFoveation=function(z){o=z,d!==null&&(d.fixedFoveation=z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(z){return m[z]};let ie=null;function pe(z,$){if(c=$.getViewerPose(l||n),p=$,c!==null){let Q=c.views;u!==null&&(t.setRenderTargetFramebuffer(S,u.framebuffer),t.setRenderTarget(S));let he=!1;Q.length!==D.cameras.length&&(D.cameras.length=0,he=!0);for(let le=0;le<Q.length;le++){let Ae=Q[le],se=null;if(u!==null)se=u.getViewport(Ae);else{let me=h.getViewSubImage(d,Ae);se=me.viewport,le===0&&(t.setRenderTargetTextures(S,me.colorTexture,me.depthStencilTexture),t.setRenderTarget(S))}let ae=R[le];ae===void 0&&(ae=new ei,ae.layers.enable(le),ae.viewport=new xt,R[le]=ae),ae.matrix.fromArray(Ae.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(Ae.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(se.x,se.y,se.width,se.height),le===0&&(D.matrix.copy(ae.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),he===!0&&D.cameras.push(ae)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let le=h.getDepthInformation(Q[0]);le&&le.isValid&&le.texture&&v.init(le,r.renderState)}if(we&&we.includes("camera-access")&&g){t.state.unbindTexture(),h=i.getBinding();for(let le=0;le<Q.length;le++){let Ae=Q[le].camera;if(Ae){let se=m[Ae];se||(se=new Ap,m[Ae]=se);let ae=h.getCameraImage(Ae);se.sourceTexture=ae}}}}for(let Q=0;Q<_.length;Q++){let he=b[Q],we=_[Q];he!==null&&we!==void 0&&we.update(he,$,l||n)}ie&&ie(z,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),p=null}let de=new pf;de.setAnimationLoop(pe),this.setAnimationLoop=function(z){ie=z},this.dispose=function(){}}},ZM=new $e,yf=new pt;yf.set(-1,0,0,0,1,0,0,0,1);function $M(t,e){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,sf(t)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,x,S,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?n(m,f):f.isMeshLambertMaterial?(n(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(n(m,f),d(m,f)):f.isMeshPhongMaterial?(n(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(n(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(n(m,f),g(m,f)):f.isMeshDepthMaterial?n(m,f):f.isMeshDistanceMaterial?(n(m,f),v(m,f)):f.isMeshNormalMaterial?n(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Mi&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Mi&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=e.get(f),S=x.envMap,_=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(ZM.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yf),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=S*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Mi&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let x=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function KM(t,e,i,r){let a={},n={},s=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let w=b.program;r.uniformBlockBinding(_,w)}function c(_,b){let w=a[_.id];w===void 0&&(m(_),w=h(_),a[_.id]=w,_.addEventListener("dispose",x));let T=b.program;r.updateUBOMapping(_,T);let y=e.render.frame;n[_.id]!==y&&(u(_),n[_.id]=y)}function h(_){let b=d();_.__bindingPointIndex=b;let w=t.createBuffer(),T=_.__size,y=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,w),t.bufferData(t.UNIFORM_BUFFER,T,y),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,w),w}function d(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return nt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let b=a[_.id],w=_.uniforms,T=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let y=0,M=w.length;y<M;y++){let I=w[y];if(Array.isArray(I))for(let R=0,D=I.length;R<D;R++)p(I[R],y,R,T);else p(I,y,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(_,b,w,T){if(v(_,b,w,T)===!0){let y=_.__offset,M=_.value;if(Array.isArray(M)){let I=0;for(let R=0;R<M.length;R++){let D=M[R],B=f(D);g(D,_.__data,I),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(I+=B.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(M,_.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,y,_.__data)}}function g(_,b,w){typeof _=="number"||typeof _=="boolean"?b[0]=_:_.isMatrix3?(b[0]=_.elements[0],b[1]=_.elements[1],b[2]=_.elements[2],b[3]=0,b[4]=_.elements[3],b[5]=_.elements[4],b[6]=_.elements[5],b[7]=0,b[8]=_.elements[6],b[9]=_.elements[7],b[10]=_.elements[8],b[11]=0):ArrayBuffer.isView(_)?b.set(new _.constructor(_.buffer,_.byteOffset,b.length)):_.toArray(b,w)}function v(_,b,w,T){let y=_.value,M=b+"_"+w;if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let I=T[M];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(I.equals(y)===!1)return I.copy(y),!0}}return!1}function m(_){let b=_.uniforms,w=0,T=16;for(let M=0,I=b.length;M<I;M++){let R=Array.isArray(b[M])?b[M]:[b[M]];for(let D=0,B=R.length;D<B;D++){let U=R[D],N=Array.isArray(U.value)?U.value:[U.value];for(let k=0,W=N.length;k<W;k++){let j=N[k],V=f(j),H=w%T,q=H%V.boundary,Y=H+q;w+=q,Y!==0&&T-Y<V.storage&&(w+=T-Y),U.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=w,w+=V.storage}}}let y=w%T;return y>0&&(w+=T-y),_.__size=w,_.__cache={},this}function f(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):at("WebGLRenderer: Unsupported uniform value type.",_),b}function x(_){let b=_.target;b.removeEventListener("dispose",x);let w=s.indexOf(b.__bindingPointIndex);s.splice(w,1),t.deleteBuffer(a[b.id]),delete a[b.id],delete n[b.id]}function S(){for(let _ in a)t.deleteBuffer(a[_]);s=[],a={},n={}}return{bind:l,update:c,dispose:S}}var JM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mr=null;function QM(){return mr===null&&(mr=new ni(JM,16,16,Qi,kt),mr.name="DFG_LUT",mr.minFilter=It,mr.magFilter=It,mr.wrapS=Ni,mr.wrapT=Ni,mr.generateMipmaps=!1,mr.needsUpdate=!0),mr}var _f=class{constructor(t={}){let{canvas:e=tv(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Ji}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let g=u,v=new Set([Sh,_h,yh]),m=new Set([Ji,xr,Qn,es,vh,xh]),f=new Uint32Array(4),x=new Int32Array(4),S=new F,_=null,b=null,w=[],T=[],y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,I=!1,R=null,D=null,B=null,U=null;this._outputColorSpace=Zt;let N=0,k=0,W=null,j=-1,V=null,H=new xt,q=new xt,Y=null,ie=new tt(0),pe=0,de=e.width,z=e.height,$=1,Q=null,he=null,we=new xt(0,0,de,z),le=new xt(0,0,de,z),Ae=!1,se=new Wi,ae=!1,me=!1,Ce=new $e,Le=new F,De=new xt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},P=!1;function O(){return W===null?$:1}let C=i;function K(L,J){return e.getContext(L,J)}let ce,_e,A,E,G,te,oe,fe,Se,X,be,Pe,He,ge,Ie,We,et,dt,Z,ve,Te,Ve,Xe;try{let L={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r186"),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",xe,!1),e.addEventListener("webglcontextcreationerror",ye,!1),C===null){let J="webgl2";if(C=K(J,L),C===null)throw K(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(L){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",ye,!1),nt("WebGLRenderer: "+L.message),L}function Re(){ce=new Q_(C),ce.init(),Te=new WM(C,ce),_e=new V_(C,ce,t,Te),A=new GM(C,ce),_e.reversedDepthBuffer&&d&&A.buffers.depth.setReversed(!0),D=C.createFramebuffer(),B=C.createFramebuffer(),U=C.createFramebuffer(),E=new iS(C),G=new AM,te=new VM(C,ce,A,G,_e,Te,E),oe=new J_(M),fe=new ax(C),Ve=new k_(C,fe),Se=new eS(C,fe,E,Ve),X=new aS(C,Se,fe,Ve,E),dt=new rS(C,_e,te),Ie=new W_(G),be=new RM(M,oe,ce,_e,Ve,Ie),Pe=new $M(M,G),He=new PM,ge=new NM(ce),et=new H_(M,oe,A,X,p,o),We=new kM(M,X,_e),Xe=new KM(C,E,_e,A),Z=new G_(C,ce,E),ve=new tS(C,ce,E),E.programs=be.programs,M.capabilities=_e,M.extensions=ce,M.properties=G,M.renderLists=He,M.shadowMap=We,M.state=A,M.info=E}g!==Ji&&(y=new sS(g,e.width,e.height,s,r,a));let ze=new YM(M,C);this.xr=ze,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let L=ce.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=ce.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(L){L!==void 0&&($=L,this.setSize(de,z,!1))},this.getSize=function(L){return L.set(de,z)},this.setSize=function(L,J,ue=!0){if(ze.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}de=L,z=J,e.width=Math.floor(L*$),e.height=Math.floor(J*$),ue===!0&&(e.style.width=L+"px",e.style.height=J+"px"),y!==null&&y.setSize(e.width,e.height),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(de*$,z*$).floor()},this.setDrawingBufferSize=function(L,J,ue){de=L,z=J,$=ue,e.width=Math.floor(L*ue),e.height=Math.floor(J*ue),this.setViewport(0,0,L,J)},this.setEffects=function(L){if(g===Ji){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let J=0;J<L.length;J++)if(L[J].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(H)},this.getViewport=function(L){return L.copy(we)},this.setViewport=function(L,J,ue,ne){L.isVector4?we.set(L.x,L.y,L.z,L.w):we.set(L,J,ue,ne),A.viewport(H.copy(we).multiplyScalar($).round())},this.getScissor=function(L){return L.copy(le)},this.setScissor=function(L,J,ue,ne){L.isVector4?le.set(L.x,L.y,L.z,L.w):le.set(L,J,ue,ne),A.scissor(q.copy(le).multiplyScalar($).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(L){A.setScissorTest(Ae=L)},this.setOpaqueSort=function(L){Q=L},this.setTransparentSort=function(L){he=L},this.getClearColor=function(L){return L.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(L=!0,J=!0,ue=!0){let ne=0;if(L){let re=!1;if(W!==null){let Fe=W.texture.format;re=v.has(Fe)}if(re){let Fe=W.texture.type,Ge=m.has(Fe),qe=et.getClearColor(),Ye=et.getClearAlpha(),rt=qe.r,yt=qe.g,St=qe.b;Ge?(f[0]=rt,f[1]=yt,f[2]=St,f[3]=Ye,C.clearBufferuiv(C.COLOR,0,f)):(x[0]=rt,x[1]=yt,x[2]=St,x[3]=Ye,C.clearBufferiv(C.COLOR,0,x))}else ne|=C.COLOR_BUFFER_BIT}J&&(ne|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(ne|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&C.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),R=L},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",xe,!1),e.removeEventListener("webglcontextcreationerror",ye,!1),et.dispose(),He.dispose(),ge.dispose(),G.dispose(),oe.dispose(),X.dispose(),Ve.dispose(),Xe.dispose(),be.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",Ri),ze.removeEventListener("sessionend",yi),Ai.stop()};function ee(L){L.preventDefault(),qu("WebGLRenderer: Context Lost."),I=!0}function xe(){qu("WebGLRenderer: Context Restored."),I=!1;let L=E.autoReset,J=We.enabled,ue=We.autoUpdate,ne=We.needsUpdate,re=We.type;Re(),E.autoReset=L,We.enabled=J,We.autoUpdate=ue,We.needsUpdate=ne,We.type=re}function ye(L){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function je(L){let J=L.target;J.removeEventListener("dispose",je),ke(J)}function ke(L){ft(L),G.remove(L)}function ft(L){let J=G.get(L).programs;J!==void 0&&(J.forEach(function(ue){be.releaseProgram(ue)}),L.isShaderMaterial&&be.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,ue,ne,re,Fe){J===null&&(J=Ne);let Ge=re.isMesh&&re.matrixWorld.determinantAffine()<0,qe=zl(L,J,ue,ne,re);A.setMaterial(ne,Ge);let Ye=ue.index,rt=1;if(ne.wireframe===!0){if(Ye=Se.getWireframeAttribute(ue),Ye===void 0)return;rt=2}let yt=ue.drawRange,St=ue.attributes.position,Je=yt.start*rt,Ct=(yt.start+yt.count)*rt;Fe!==null&&(Je=Math.max(Je,Fe.start*rt),Ct=Math.min(Ct,(Fe.start+Fe.count)*rt)),Ye!==null?(Je=Math.max(Je,0),Ct=Math.min(Ct,Ye.count)):St!=null&&(Je=Math.max(Je,0),Ct=Math.min(Ct,St.count));let $t=Ct-Je;if($t<0||$t===1/0)return;Ve.setup(re,ne,qe,ue,Ye);let Ft,Ot=Z;if(Ye!==null&&(Ft=fe.get(Ye),Ot=ve,Ot.setIndex(Ft)),re.isMesh)ne.wireframe===!0?(A.setLineWidth(ne.wireframeLinewidth*O()),Ot.setMode(C.LINES)):Ot.setMode(C.TRIANGLES);else if(re.isLine){let Wt=ne.linewidth;Wt===void 0&&(Wt=1),A.setLineWidth(Wt*O()),re.isLineSegments?Ot.setMode(C.LINES):re.isLineLoop?Ot.setMode(C.LINE_LOOP):Ot.setMode(C.LINE_STRIP)}else re.isPoints?Ot.setMode(C.POINTS):re.isSprite&&Ot.setMode(C.TRIANGLES);if(re.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))Ot.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Wt=re._multiDrawStarts,Ze=re._multiDrawCounts,Ci=re._multiDrawCount,ua=Ye?fe.get(Ye).bytesPerElement:1,$i=G.get(ne).currentProgram.getUniforms();for(let pr=0;pr<Ci;pr++)$i.setValue(C,"_gl_DrawID",pr),Ot.render(Wt[pr]/ua,Ze[pr])}else if(re.isInstancedMesh)Ot.renderInstances(Je,$t,re.count);else if(ue.isInstancedBufferGeometry){let Wt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Ze=Math.min(ue.instanceCount,Wt);Ot.renderInstances(Je,$t,Ze)}else Ot.render(Je,$t)};function ht(L,J,ue,ne){R!==null&&L.isNodeMaterial&&R.setObject(ne,L),ae===!0&&Ie.setState(L,ue,!1),L.transparent===!0&&L.side===mt&&L.forceSinglePass===!1?(L.side=Mi,L.needsUpdate=!0,ha(L,J,ne),L.side=Ur,L.needsUpdate=!0,ha(L,J,ne),L.side=mt):ha(L,J,ne)}this.compile=function(L,J,ue=null){ue===null&&(ue=L),R!==null&&R.renderStart(L,J,ue),b=ge.get(ue),b.init(J),T.push(b),ue.traverseVisible(function(re){re.isLight&&re.layers.test(J.layers)&&(b.pushLight(re),re.castShadow&&b.pushShadow(re))}),L!==ue&&L.traverseVisible(function(re){re.isLight&&re.layers.test(J.layers)&&(b.pushLight(re),re.castShadow&&b.pushShadow(re))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),me=this.localClippingEnabled,ae=Ie.init(this.clippingPlanes,me),ae===!0&&Ie.setGlobalState(this.clippingPlanes,J),R!==null&&We.render(b.state.shadowsArray,ue,J);let ne=new Set;return L.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Fe=re.material;if(Fe)if(Array.isArray(Fe))for(let Ge=0;Ge<Fe.length;Ge++){let qe=Fe[Ge];ht(qe,ue,J,re),ne.add(qe)}else ht(Fe,ue,J,re),ne.add(Fe)}),b=T.pop(),R!==null&&R.renderEnd(),ne},this.compileAsync=function(L,J,ue=null){let ne=this.compile(L,J,ue);return new Promise(re=>{function Fe(){if(ne.forEach(function(Ge){let qe=G.get(Ge).currentProgram;(qe===void 0||qe.isReady())&&ne.delete(Ge)}),ne.size===0){re(L);return}setTimeout(Fe,10)}ce.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let zt=null;function oi(L){zt&&zt(L)}function Ri(){Ai.stop()}function yi(){Ai.start()}let Ai=new pf;Ai.setAnimationLoop(oi),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(L){zt=L,ze.setAnimationLoop(L),L===null?Ai.stop():Ai.start()},ze.addEventListener("sessionstart",Ri),ze.addEventListener("sessionend",yi),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;R!==null&&R.renderStart(L,J);let ue=ze.enabled===!0&&ze.isPresenting===!0,ne=y!==null&&(W===null||ue)&&y.begin(M,W);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ze.enabled===!0&&ze.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(ze.cameraAutoUpdate===!0&&ze.updateCamera(J),J=ze.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,J,W),b=ge.get(L,T.length),b.init(J),b.state.textureUnits=te.getTextureUnits(),T.push(b),Ce.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),se.setFromProjectionMatrix(Ce,nr,J.reversedDepth),me=this.localClippingEnabled,ae=Ie.init(this.clippingPlanes,me),_=He.get(L,w.length),_.init(),w.push(_),ze.enabled===!0&&ze.isPresenting===!0){let Fe=M.xr.getDepthSensingMesh();Fe!==null&&ui(Fe,J,-1/0,M.sortObjects)}ui(L,J,0,M.sortObjects),_.finish(),R!==null&&R.updateLights(b.state.lightsArray),M.sortObjects===!0&&_.sort(Q,he),P=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,P&&et.addToRenderList(_,L),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ae===!0&&Ie.beginShadows();let re=b.state.shadowsArray;if(We.render(re,L,J),ae===!0&&Ie.endShadows(),(ne&&y.hasRenderPass())===!1){let Fe=_.opaque,Ge=_.transmissive;if(b.setupLights(),J.isArrayCamera){let qe=J.cameras;if(Ge.length>0)for(let Ye=0,rt=qe.length;Ye<rt;Ye++){let yt=qe[Ye];Gr(Fe,Ge,L,yt)}P&&et.render(L);for(let Ye=0,rt=qe.length;Ye<rt;Ye++){let yt=qe[Ye];dr(_,L,yt,yt.viewport)}}else Ge.length>0&&Gr(Fe,Ge,L,J),P&&et.render(L),dr(_,L,J)}W!==null&&k===0&&(te.updateMultisampleRenderTarget(W),te.updateRenderTargetMipmap(W)),ne&&y.end(M),L.isScene===!0&&L.onAfterRender(M,L,J),Ve.resetDefaultState(),j=-1,V=null,T.pop(),T.length>0?(b=T[T.length-1],te.setTextureUnits(b.state.textureUnits),ae===!0&&Ie.setGlobalState(M.clippingPlanes,b.state.camera)):b=null,w.pop(),w.length>0?_=w[w.length-1]:_=null,R!==null&&R.renderEnd()};function ui(L,J,ue,ne){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)ue=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLightProbeGrid)b.pushLightProbeGrid(L);else if(L.isLight)b.pushLight(L),L.castShadow&&b.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||L.intersectsFrustum(se)){ne&&De.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ce);let Fe=X.update(L),Ge=L.material;Ge.visible&&_.push(L,Fe,Ge,ue,De.z,null,J)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||L.intersectsFrustum(se))){let Fe=X.update(L),Ge=L.material;if(ne&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),De.copy(L.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),De.copy(Fe.boundingSphere.center)),De.applyMatrix4(L.matrixWorld).applyMatrix4(Ce)),Array.isArray(Ge)){let qe=Fe.groups;for(let Ye=0,rt=qe.length;Ye<rt;Ye++){let yt=qe[Ye],St=Ge[yt.materialIndex];St&&St.visible&&_.push(L,Fe,St,ue,De.z,yt,J)}}else Ge.visible&&_.push(L,Fe,Ge,ue,De.z,null,J)}}let re=L.children;for(let Fe=0,Ge=re.length;Fe<Ge;Fe++)ui(re[Fe],J,ue,ne)}function dr(L,J,ue,ne){let{opaque:re,transmissive:Fe,transparent:Ge}=L;b.setupLightsView(ue),ae===!0&&Ie.setGlobalState(M.clippingPlanes,ue),ne&&A.viewport(H.copy(ne)),re.length>0&&Fi(re,J,ue),Fe.length>0&&Fi(Fe,J,ue),Ge.length>0&&Fi(Ge,J,ue),A.buffers.depth.setTest(!0),A.buffers.depth.setMask(!0),A.buffers.color.setMask(!0),A.setPolygonOffset(!1)}function Gr(L,J,ue,ne){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ne.id]===void 0){let St=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ne.id]=new At(1,1,{generateMipmaps:!0,type:St?kt:Ji,minFilter:ti,samples:Math.max(4,_e.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let re=b.state.transmissionRenderTarget[ne.id],Fe=ne.viewport||H;re.setSize(Fe.z*M.transmissionResolutionScale,Fe.w*M.transmissionResolutionScale);let Ge=M.getRenderTarget(),qe=M.getActiveCubeFace(),Ye=M.getActiveMipmapLevel();M.setRenderTarget(re),M.getClearColor(ie),pe=M.getClearAlpha(),pe<1&&M.setClearColor(16777215,.5),M.clear(),P&&et.render(ue);let rt=M.toneMapping;M.toneMapping=vr;let yt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),b.setupLightsView(ne),ae===!0&&Ie.setGlobalState(M.clippingPlanes,ne),Fi(L,ue,ne),te.updateMultisampleRenderTarget(re),te.updateRenderTargetMipmap(re),ce.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let Je=0,Ct=J.length;Je<Ct;Je++){let $t=J[Je],{object:Ft,geometry:Ot,material:Wt,group:Ze}=$t;if(Wt.side===mt&&Ft.layers.test(ne.layers)){let Ci=Wt.side;Wt.side=Mi,Wt.needsUpdate=!0,In(Ft,ue,ne,Ot,Wt,Ze),Wt.side=Ci,Wt.needsUpdate=!0,St=!0}}St===!0&&(te.updateMultisampleRenderTarget(re),te.updateRenderTargetMipmap(re))}M.setRenderTarget(Ge,qe,Ye),M.setClearColor(ie,pe),yt!==void 0&&(ne.viewport=yt),M.toneMapping=rt}function Fi(L,J,ue){let ne=J.isScene===!0?J.overrideMaterial:null;for(let re=0,Fe=L.length;re<Fe;re++){let Ge=L[re],{object:qe,geometry:Ye,group:rt}=Ge,yt=Ge.material;yt.allowOverride===!0&&ne!==null&&(yt=ne),qe.layers.test(ue.layers)&&In(qe,J,ue,Ye,yt,rt)}}function In(L,J,ue,ne,re,Fe){R!==null&&re.isNodeMaterial&&R.setObject(L,re),L.onBeforeRender(M,J,ue,ne,re,Fe),L.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),re.onBeforeRender(M,J,ue,ne,L,Fe),re.transparent===!0&&re.side===mt&&re.forceSinglePass===!1?(re.side=Mi,re.needsUpdate=!0,M.renderBufferDirect(ue,J,ne,re,L,Fe),re.side=Ur,re.needsUpdate=!0,M.renderBufferDirect(ue,J,ne,re,L,Fe),re.side=mt):M.renderBufferDirect(ue,J,ne,re,L,Fe),L.onAfterRender(M,J,ue,ne,re,Fe)}function ha(L,J,ue){J.isScene!==!0&&(J=Ne);let ne=G.get(L),re=b.state.lights,Fe=b.state.shadowsArray,Ge=re.state.version,qe=be.getParameters(L,re.state,Fe,J,ue,b.state.lightProbeGridArray),Ye=be.getProgramCacheKey(qe),rt=ne.programs;ne.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?J.environment:null,ne.fog=J.fog;let yt=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ne.envMap=oe.get(L.envMap||ne.environment,yt),ne.envMapRotation=ne.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,rt===void 0&&(L.addEventListener("dispose",je),rt=new Map,ne.programs=rt);let St=rt.get(Ye);if(St!==void 0){if(ne.currentProgram===St&&ne.lightsStateVersion===Ge)return Dn(L,qe),St}else qe.uniforms=be.getUniforms(L),R!==null&&L.isNodeMaterial&&R.build(L,ue,qe),L.onBeforeCompile(qe,M),St=be.acquireProgram(qe,Ye),rt.set(Ye,St),ne.uniforms=qe.uniforms;let Je=ne.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Je.clippingPlanes=Ie.uniform),Dn(L,qe),ne.needsLights=_0(L),ne.lightsStateVersion=Ge,ne.needsLights&&(Je.ambientLightColor.value=re.state.ambient,Je.lightProbe.value=re.state.probe,Je.sunLights.value=re.state.sun,Je.sunLightShadows.value=re.state.sunShadow,Je.directionalLights.value=re.state.directional,Je.directionalLightShadows.value=re.state.directionalShadow,Je.spotLights.value=re.state.spot,Je.spotLightShadows.value=re.state.spotShadow,Je.rectAreaLights.value=re.state.rectArea,Je.ltc_1.value=re.state.rectAreaLTC1,Je.ltc_2.value=re.state.rectAreaLTC2,Je.pointLights.value=re.state.point,Je.pointLightShadows.value=re.state.pointShadow,Je.hemisphereLights.value=re.state.hemi,Je.sunShadowMatrix.value=re.state.sunShadowMatrix,Je.sunShadowCascade.value=re.state.sunShadowCascade,Je.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Je.spotLightMatrix.value=re.state.spotLightMatrix,Je.spotLightMap.value=re.state.spotLightMap,Je.pointShadowMatrix.value=re.state.pointShadowMatrix),ne.lightProbeGrid=b.state.lightProbeGridArray.length>0,ne.currentProgram=St,ne.uniformsList=null,St}function Da(L){if(L.uniformsList===null){let J=L.currentProgram.getUniforms();L.uniformsList=uo.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function Dn(L,J){let ue=G.get(L);ue.outputColorSpace=J.outputColorSpace,ue.batching=J.batching,ue.batchingColor=J.batchingColor,ue.instancing=J.instancing,ue.instancingColor=J.instancingColor,ue.instancingMorph=J.instancingMorph,ue.skinning=J.skinning,ue.morphTargets=J.morphTargets,ue.morphNormals=J.morphNormals,ue.morphColors=J.morphColors,ue.morphTargetsCount=J.morphTargetsCount,ue.numClippingPlanes=J.numClippingPlanes,ue.numIntersection=J.numClipIntersection,ue.vertexAlphas=J.vertexAlphas,ue.vertexTangents=J.vertexTangents,ue.toneMapping=J.toneMapping}function Ul(L,J){if(L.length===0)return null;if(L.length===1)return L[0].texture!==null?L[0]:null;S.setFromMatrixPosition(J.matrixWorld);for(let ue=0,ne=L.length;ue<ne;ue++){let re=L[ue];if(re.texture!==null&&re.boundingBox.containsPoint(S))return re}return null}function zl(L,J,ue,ne,re){J.isScene!==!0&&(J=Ne),te.resetTextureUnits();let Fe=J.fog,Ge=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?J.environment:null,qe=W===null?M.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:_t.workingColorSpace,Ye=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,rt=oe.get(ne.envMap||Ge,Ye),yt=ne.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,St=!!ue.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Je=!!ue.morphAttributes.position,Ct=!!ue.morphAttributes.normal,$t=!!ue.morphAttributes.color,Ft=vr;ne.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ft=M.toneMapping);let Ot=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Wt=Ot!==void 0?Ot.length:0,Ze=G.get(ne),Ci=b.state.lights;if(ae===!0&&(me===!0||L!==V)){let Lt=L===V&&ne.id===j;Ie.setState(ne,L,Lt)}let ua=!1;ne.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Ci.state.version||Ze.outputColorSpace!==qe||re.isBatchedMesh&&Ze.batching===!1||!re.isBatchedMesh&&Ze.batching===!0||re.isBatchedMesh&&Ze.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ze.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ze.instancing===!1||!re.isInstancedMesh&&Ze.instancing===!0||re.isSkinnedMesh&&Ze.skinning===!1||!re.isSkinnedMesh&&Ze.skinning===!0||re.isInstancedMesh&&Ze.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ze.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ze.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ze.instancingMorph===!1&&re.morphTexture!==null||Ze.envMap!==rt||ne.fog===!0&&Ze.fog!==Fe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Ie.numPlanes||Ze.numIntersection!==Ie.numIntersection)||Ze.vertexAlphas!==yt||Ze.vertexTangents!==St||Ze.morphTargets!==Je||Ze.morphNormals!==Ct||Ze.morphColors!==$t||Ze.toneMapping!==Ft||Ze.morphTargetsCount!==Wt||!!Ze.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(ua=!0):(ua=!0,Ze.__version=ne.version);let $i=Ze.currentProgram;ua===!0&&($i=ha(ne,J,re),R&&ne.isNodeMaterial&&R.onUpdateProgram(ne,$i,Ze));let pr=!1,Wr=!1,Fa=!1,Pt=$i.getUniforms(),Yt=Ze.uniforms;if(A.useProgram($i.program)&&(pr=!0,Wr=!0,Fa=!0),ne.id!==j&&(j=ne.id,Wr=!0),Ze.needsLights){let Lt=Ul(b.state.lightProbeGridArray,re);Ze.lightProbeGrid!==Lt&&(Ze.lightProbeGrid=Lt,Wr=!0)}if(pr||V!==L){A.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Pt.setValue(C,"projectionMatrix",L.projectionMatrix),Pt.setValue(C,"viewMatrix",L.matrixWorldInverse);let Lt=Pt.map.cameraPosition;Lt!==void 0&&Lt.setValue(C,Le.setFromMatrixPosition(L.matrixWorld)),_e.logarithmicDepthBuffer&&Pt.setValue(C,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Pt.setValue(C,"isOrthographic",L.isOrthographicCamera===!0),V!==L&&(V=L,Wr=!0,Fa=!0)}if(Ze.needsLights&&(Ci.state.sunShadowMap.length>0&&Pt.setValue(C,"sunShadowMap",Ci.state.sunShadowMap,te),Ci.state.directionalShadowMap.length>0&&Pt.setValue(C,"directionalShadowMap",Ci.state.directionalShadowMap,te),Ci.state.spotShadowMap.length>0&&Pt.setValue(C,"spotShadowMap",Ci.state.spotShadowMap,te),Ci.state.pointShadowMap.length>0&&Pt.setValue(C,"pointShadowMap",Ci.state.pointShadowMap,te)),re.isSkinnedMesh){Pt.setOptional(C,re,"bindMatrix"),Pt.setOptional(C,re,"bindMatrixInverse");let Lt=re.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),Pt.setValue(C,"boneTexture",Lt.boneTexture,te))}re.isBatchedMesh&&(Pt.setOptional(C,re,"batchingTexture"),Pt.setValue(C,"batchingTexture",re._matricesTexture,te),Pt.setOptional(C,re,"batchingIdTexture"),Pt.setValue(C,"batchingIdTexture",re._indirectTexture,te),Pt.setOptional(C,re,"batchingColorTexture"),re._colorsTexture!==null&&Pt.setValue(C,"batchingColorTexture",re._colorsTexture,te));let Xr=ue.morphAttributes;if((Xr.position!==void 0||Xr.normal!==void 0||Xr.color!==void 0)&&dt.update(re,ue,$i),(Wr||Ze.receiveShadow!==re.receiveShadow)&&(Ze.receiveShadow=re.receiveShadow,Pt.setValue(C,"receiveShadow",re.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&J.environment!==null&&(Yt.envMapIntensity.value=J.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=QM()),Wr){if(Pt.setValue(C,"toneMappingExposure",M.toneMappingExposure),Ze.needsLights&&Vr(Yt,Fa),Fe&&ne.fog===!0&&Pe.refreshFogUniforms(Yt,Fe),Pe.refreshMaterialUniforms(Yt,ne,$,z,b.state.transmissionRenderTarget[L.id]),Ze.needsLights&&Ze.lightProbeGrid){let Lt=Ze.lightProbeGrid;Yt.probesSH.value=Lt.texture,Yt.probesMin.value.copy(Lt.boundingBox.min),Yt.probesMax.value.copy(Lt.boundingBox.max),Yt.probesResolution.value.copy(Lt.resolution)}uo.upload(C,Da(Ze),Yt,te)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(uo.upload(C,Da(Ze),Yt,te),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Pt.setValue(C,"center",re.center),Pt.setValue(C,"modelViewMatrix",re.modelViewMatrix),Pt.setValue(C,"normalMatrix",re.normalMatrix),Pt.setValue(C,"modelMatrix",re.matrixWorld),ne.uniformsGroups!==void 0){let Lt=ne.uniformsGroups;for(let Fn=0,Oa=Lt.length;Fn<Oa;Fn++){let Nu=Lt[Fn];Xe.update(Nu,$i),Xe.bind(Nu,$i)}}return $i}function Vr(L,J){L.ambientLightColor.needsUpdate=J,L.lightProbe.needsUpdate=J,L.sunLights.needsUpdate=J,L.sunLightShadows.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function _0(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(L,J,ue){let ne=G.get(L);ne.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),G.get(L.texture).__webglTexture=J,G.get(L.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ue,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,J){let ue=G.get(L);ue.__webglFramebuffer=J,ue.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(L,J=0,ue=0){W=L,N=J,k=ue;let ne=null,re=!1,Fe=!1;if(L){let Ge=G.get(L);if(Ge.__useDefaultFramebuffer!==void 0){A.bindFramebuffer(C.FRAMEBUFFER,Ge.__webglFramebuffer),H.copy(L.viewport),q.copy(L.scissor),Y=L.scissorTest,A.viewport(H),A.scissor(q),A.setScissorTest(Y),j=-1;return}else if(Ge.__webglFramebuffer===void 0)te.setupRenderTarget(L);else if(Ge.__hasExternalTextures)te.rebindTextures(L,G.get(L.texture).__webglTexture,G.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let rt=L.depthTexture;if(Ge.__boundDepthTexture!==rt){if(rt!==null&&G.has(rt)&&(L.width!==rt.image.width||L.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(L)}}let qe=L.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Fe=!0);let Ye=G.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ye[J])?ne=Ye[J][ue]:ne=Ye[J],re=!0):L.samples>0&&te.useMultisampledRTT(L)===!1?ne=G.get(L).__webglMultisampledFramebuffer:Array.isArray(Ye)?ne=Ye[ue]:ne=Ye,H.copy(L.viewport),q.copy(L.scissor),Y=L.scissorTest}else H.copy(we).multiplyScalar($).floor(),q.copy(le).multiplyScalar($).floor(),Y=Ae;if(ue!==0&&(ne=D),A.bindFramebuffer(C.FRAMEBUFFER,ne)&&A.drawBuffers(L,ne),A.viewport(H),A.scissor(q),A.setScissorTest(Y),re){let Ge=G.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ge.__webglTexture,ue)}else if(Fe){let Ge=J;for(let qe=0;qe<L.textures.length;qe++){let Ye=G.get(L.textures[qe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+qe,Ye.__webglTexture,ue,Ge)}}else if(L!==null&&ue!==0){let Ge=G.get(L.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ge.__webglTexture,ue)}j=-1};function Ou(L){let J=G.get(L);return(J.__readFormat!==L.format||J.__readType!==L.type)&&(J.__readFormat=L.format,J.__readType=L.type,J.__formatReadable=_e.textureFormatReadable(L.format),J.__typeReadable=_e.textureTypeReadable(L.type)),J}this.readRenderTargetPixels=function(L,J,ue,ne,re,Fe,Ge,qe=0){if(!(L&&L.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=G.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ye=Ye[Ge]),Ye){A.bindFramebuffer(C.FRAMEBUFFER,Ye);try{let rt=L.textures[qe],yt=rt.format,St=rt.type;L.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+qe);let Je=Ou(rt);if(Je.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-ne&&ue>=0&&ue<=L.height-re&&C.readPixels(J,ue,ne,re,Te.convert(yt),Te.convert(St),Fe)}finally{let rt=W!==null?G.get(W).__webglFramebuffer:null;A.bindFramebuffer(C.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(L,J,ue,ne,re,Fe,Ge,qe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=G.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ge!==void 0&&(Ye=Ye[Ge]),Ye)if(J>=0&&J<=L.width-ne&&ue>=0&&ue<=L.height-re){A.bindFramebuffer(C.FRAMEBUFFER,Ye);let rt=L.textures[qe],yt=rt.format,St=rt.type;L.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+qe);let Je=Ou(rt);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ct),C.bufferData(C.PIXEL_PACK_BUFFER,Fe.byteLength,C.STREAM_READ),C.readPixels(J,ue,ne,re,Te.convert(yt),Te.convert(St),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null);let $t=W!==null?G.get(W).__webglFramebuffer:null;A.bindFramebuffer(C.FRAMEBUFFER,$t);let Ft=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await iv(C,Ft,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ct),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,Fe),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Ct),C.deleteSync(Ft),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,J=null,ue=0){let ne=Math.pow(2,-ue),re=Math.floor(L.image.width*ne),Fe=Math.floor(L.image.height*ne),Ge=J!==null?J.x:0,qe=J!==null?J.y:0;te.setTexture2D(L,0),C.copyTexSubImage2D(C.TEXTURE_2D,ue,0,0,Ge,qe,re,Fe),A.unbindTexture()},this.copyTextureToTexture=function(L,J,ue=null,ne=null,re=0,Fe=0){let Ge,qe,Ye,rt,yt,St,Je,Ct,$t,Ft=L.isCompressedTexture?L.mipmaps[Fe]:L.image;if(ue!==null)Ge=ue.max.x-ue.min.x,qe=ue.max.y-ue.min.y,Ye=ue.isBox3?ue.max.z-ue.min.z:1,rt=ue.min.x,yt=ue.min.y,St=ue.isBox3?ue.min.z:0;else{let Yt=Math.pow(2,-re);Ge=Math.floor(Ft.width*Yt),qe=Math.floor(Ft.height*Yt),L.isDataArrayTexture?Ye=Ft.depth:L.isData3DTexture?Ye=Math.floor(Ft.depth*Yt):Ye=1,rt=0,yt=0,St=0}ne!==null?(Je=ne.x,Ct=ne.y,$t=ne.z):(Je=0,Ct=0,$t=0);let Ot=Te.convert(J.format),Wt=Te.convert(J.type),Ze;J.isData3DTexture?(te.setTexture3D(J,0),Ze=C.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(te.setTexture2DArray(J,0),Ze=C.TEXTURE_2D_ARRAY):(te.setTexture2D(J,0),Ze=C.TEXTURE_2D),A.activeTexture(C.TEXTURE0),A.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,J.flipY),A.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),A.pixelStorei(C.UNPACK_ALIGNMENT,J.unpackAlignment);let Ci=A.getParameter(C.UNPACK_ROW_LENGTH),ua=A.getParameter(C.UNPACK_IMAGE_HEIGHT),$i=A.getParameter(C.UNPACK_SKIP_PIXELS),pr=A.getParameter(C.UNPACK_SKIP_ROWS),Wr=A.getParameter(C.UNPACK_SKIP_IMAGES);A.pixelStorei(C.UNPACK_ROW_LENGTH,Ft.width),A.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ft.height),A.pixelStorei(C.UNPACK_SKIP_PIXELS,rt),A.pixelStorei(C.UNPACK_SKIP_ROWS,yt),A.pixelStorei(C.UNPACK_SKIP_IMAGES,St);let Fa=L.isDataArrayTexture||L.isData3DTexture,Pt=J.isDataArrayTexture||J.isData3DTexture;if(L.isDepthTexture){let Yt=G.get(L),Xr=G.get(J),Lt=G.get(Yt.__renderTarget),Fn=G.get(Xr.__renderTarget);A.bindFramebuffer(C.READ_FRAMEBUFFER,Lt.__webglFramebuffer),A.bindFramebuffer(C.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let Oa=0;Oa<Ye;Oa++)Fa&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,G.get(L).__webglTexture,re,St+Oa),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,G.get(J).__webglTexture,Fe,$t+Oa)),C.blitFramebuffer(rt,yt,Ge,qe,Je,Ct,Ge,qe,C.DEPTH_BUFFER_BIT,C.NEAREST);A.bindFramebuffer(C.READ_FRAMEBUFFER,null),A.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(re!==0||L.isRenderTargetTexture||G.has(L)){let Yt=G.get(L),Xr=G.get(J);A.bindFramebuffer(C.READ_FRAMEBUFFER,B),A.bindFramebuffer(C.DRAW_FRAMEBUFFER,U);for(let Lt=0;Lt<Ye;Lt++)Fa?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Yt.__webglTexture,re,St+Lt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Yt.__webglTexture,re),Pt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xr.__webglTexture,Fe,$t+Lt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Xr.__webglTexture,Fe),re!==0?C.blitFramebuffer(rt,yt,Ge,qe,Je,Ct,Ge,qe,C.COLOR_BUFFER_BIT,C.NEAREST):Pt?C.copyTexSubImage3D(Ze,Fe,Je,Ct,$t+Lt,rt,yt,Ge,qe):C.copyTexSubImage2D(Ze,Fe,Je,Ct,rt,yt,Ge,qe);A.bindFramebuffer(C.READ_FRAMEBUFFER,null),A.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Pt?L.isDataTexture||L.isData3DTexture?C.texSubImage3D(Ze,Fe,Je,Ct,$t,Ge,qe,Ye,Ot,Wt,Ft.data):J.isCompressedArrayTexture?C.compressedTexSubImage3D(Ze,Fe,Je,Ct,$t,Ge,qe,Ye,Ot,Ft.data):C.texSubImage3D(Ze,Fe,Je,Ct,$t,Ge,qe,Ye,Ot,Wt,Ft):L.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,Fe,Je,Ct,Ge,qe,Ot,Wt,Ft.data):L.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,Fe,Je,Ct,Ft.width,Ft.height,Ot,Ft.data):C.texSubImage2D(C.TEXTURE_2D,Fe,Je,Ct,Ge,qe,Ot,Wt,Ft);A.pixelStorei(C.UNPACK_ROW_LENGTH,Ci),A.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ua),A.pixelStorei(C.UNPACK_SKIP_PIXELS,$i),A.pixelStorei(C.UNPACK_SKIP_ROWS,pr),A.pixelStorei(C.UNPACK_SKIP_IMAGES,Wr),Fe===0&&J.generateMipmaps&&C.generateMipmap(Ze),A.unbindTexture()},this.initRenderTarget=function(L){G.get(L).__webglFramebuffer===void 0&&te.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?te.setTextureCube(L,0):L.isData3DTexture?te.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?te.setTexture2DArray(L,0):te.setTexture2D(L,0),A.unbindTexture()},this.resetState=function(){N=0,k=0,W=null,A.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(t),e.unpackColorSpace=_t._getUnpackColorSpace()}};var Nt={library:{name:"С библиотекой",summary:"1 спальня и кабинет",area:150},family:{name:"Семейная",summary:"3 спальни, из них две детские",area:150},city:{name:"Городской свет",summary:"Студия с видом на город",area:85},vinyl:{name:"С винилом",summary:"Торцевая студия с полукруглым окном",area:85},penthouse:{name:"Пентхаус",summary:"4 спальни, два уровня",area:418,priceMillions:190,floors:[35,36],entrances:["living","dining","guest"]}},ba=t=>Nt[t].entrances??[t],Oh=2,Nh=36,ea=24,Uh={base:226,perFloor:3.4},Sf=["city","vinyl"];var mn=matchMedia("(pointer:coarse)").matches,wt=matchMedia("(prefers-reduced-motion:reduce)").matches,lt=mn||innerWidth<761,Br=lt||startupGuard.isReduced||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,gn=()=>navigator.connection&&(navigator.connection.saveData||/2g|3g/.test(navigator.connection.effectiveType)),zh=matchMedia("(max-width:760px) and (orientation:portrait),(max-width:760px) and (min-height:501px)"),Bh=matchMedia("(max-height:500px) and (orientation:landscape)");var vn=(t,e)=>Promise.race([t,new Promise(i=>setTimeout(i,e,null))]),wa=t=>new Promise(e=>setTimeout(e,t)),ta=()=>Promise.race([new Promise(requestAnimationFrame),wa(120)]);function Mf(t){let e=[],i=0;return async r=>{i<t?i++:await new Promise(a=>e.push(a));try{return await r()}finally{e.length?e.shift()():i--}}}var xn=(t,e)=>async i=>{await t(i),e.throwIfAborted()};async function ji(t,{signal:e,...i}={}){let r=new AbortController,a,n=()=>{clearTimeout(a),a=setTimeout(()=>r.abort(new Error("Файл не загружается: "+t)),2e4)},s=()=>r.abort(e.reason),o=()=>{clearTimeout(a),e?.removeEventListener("abort",s)};e?.aborted?s():e?.addEventListener("abort",s,{once:!0}),r.signal.addEventListener("abort",o,{once:!0}),n();try{let l=await fetch(t,{...i,signal:r.signal});if(!l.ok||!l.body)return o(),l;n();let c=l.body.getReader(),h=new ReadableStream({async pull(d){try{let{value:u,done:p}=await c.read();if(p){o(),d.close();return}n(),d.enqueue(u)}catch(u){o(),d.error(u)}},cancel(d){return o(),c.cancel(d)}});return new Response(h,{status:l.status,headers:l.headers})}catch(l){throw o(),l}}var ds={cache:"no-cache"},bf=async(t,e,i=ds)=>{let r=await ji(t,i);if(!r.ok)throw new Error(r.status+" "+t);return r[e]()};var eb=Mf(2),Hh=(t,e)=>eb(()=>createImageBitmap(t,{premultiplyAlpha:"none",colorSpaceConversion:"none",...e})),tb=(async()=>{try{let t=document.createElement("canvas");t.width=1,t.height=2;let e=t.getContext("2d",{willReadFrequently:!0});e.fillStyle="#fff",e.fillRect(0,0,1,1);let i=await createImageBitmap(await new Promise(r=>t.toBlob(r)),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"});return e.clearRect(0,0,1,2),e.drawImage(i,0,0),e.getImageData(0,1,1,1).data[3]>200}catch{return!1}})(),ib=new cf,rb=`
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
`,ab=(()=>{let t=null,e=0,i=new Map;return async(r,a)=>{if(t===!1||typeof OffscreenCanvas!="function")return null;if(!t)try{let n=URL.createObjectURL(new Blob([rb],{type:"text/javascript"}));t=new Worker(n),t.onmessage=s=>{let o=i.get(s.data.id);i.delete(s.data.id),o&&o(s.data.err?null:s.data)},t.onerror=()=>{t=!1;for(let s of i.values())s(null);i.clear()}}catch{return t=!1,null}return new Promise(n=>{i.set(++e,n),t.postMessage({id:e,blob:r,channels:a})})}})(),Ef=async(t,e,i=!1)=>yn(t,e,i?1:4),yn=async(t,e,i=0)=>{let r=await ji(t,e);if(!r.ok)throw new Error(r.status+" "+t);let a=await r.blob();if(!i)return wf(a);let n=await ab(a,i),s=i===1?yr:i===2?Qi:ii;if(!n){let l=await wf(a);return l.format=s,l}let o=new ni(null,n.width,n.height,s);return o.magFilter=It,o.minFilter=ti,o.needsUpdate=!0,o.userData.slices=n.slices,o};async function wf(t){if(!await tb){let i=URL.createObjectURL(t);try{return await ib.loadAsync(i)}finally{URL.revokeObjectURL(i)}}let e=new bi(await Hh(t,{imageOrientation:"flipY"}));return e.flipY=!1,e.needsUpdate=!0,e}var Tf=async(t,e,i,r)=>{let a=await yn(t);return a.colorSpace=e?Zt:ci,i&&(a.wrapS=a.wrapT=Ui,a.anisotropy=r),a};var nb=6,Rf=54,Af=typeof DecompressionStream=="function",kh=t=>`${t}geometry.pk${Af?"z":""}`;async function ps(t,e,i){let r=await ji(kh(t),i);if(!r.ok)throw new Error(`${r.status} ${t}`);let a=Af?await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():await r.arrayBuffer();if(a.byteLength!==e)throw new Error(`геометрия повреждена: ${t}`);return new Uint8Array(a)}async function*Ao(t,e,i){let r=0,a=performance.now();for(let n of e){performance.now()-a>nb&&(await new Promise(v=>setTimeout(v)),i?.throwIfAborted?.(),a=performance.now());let s=n.vertexCount,o=new Int16Array(s*4),l=new Int8Array(s*4),c=new Int16Array(s*2),h=new Uint16Array(s*2),d=new(s>65535?Uint32Array:Uint16Array)(n.indexCount),u=(v,m,f)=>{let x=0;for(let S=0,_=r+s;S<s;S++){let b=t[r+S]|t[_+S]<<8;x=x+(b>>>1^-(b&1))|0,v[S*m+f]=x}r+=2*s},p=(v,m,f)=>{let x=0;for(let S=0;S<s;S++)v[S*m+f]=x=x+t[r+S]|0;r+=s};u(o,4,0),u(o,4,1),u(o,4,2),u(c,2,0),u(c,2,1),u(h,2,0),u(h,2,1),p(l,4,0),p(l,4,1),p(l,4,2);for(let v=0,m=0;v<n.indexCount;v++){let f=t[r++],x=f&127,S=7;for(;f&128;)f=t[r++],x|=(f&127)<<S,S+=7;d[v]=m-x,x||m++}let g=new ut;g.setAttribute("position",new gt(o,4)),g.setAttribute("normal",new gt(l,4,!0)),g.setAttribute("uv",new gt(c,2)),g.setAttribute("uv1",new gt(h,2,!0)),g.setIndex(new gt(d,1)),yield{part:n,geometry:g,lightUvs:h}}}var ia=128,Gh=Uint16Array.from({length:256},(t,e)=>Sp.toHalfFloat((2**(e*10/255)-1)/8));async function Cf(t,e){let i=await ji(t,e);if(!i.ok)throw Error("Не загружено отражение "+t);return sb(await i.blob())}async function sb(t){let e=await createImageBitmap(t,{colorSpaceConversion:"none"}),i=document.createElement("canvas");i.width=ia*6,i.height=ia;let r=i.getContext("2d",{willReadFrequently:!0});try{if(e.width!==i.width||e.height!==ia)throw Error("Размер отражения");r.drawImage(e,0,0)}finally{e.close()}let a=[];for(let s=0;s<6;s++){let o=r.getImageData(s*ia,0,ia,ia).data,l=new Uint16Array(o.length);for(let c=0;c<o.length;c+=4)l[c]=Gh[o[c]],l[c+1]=Gh[o[c+1]],l[c+2]=Gh[o[c+2]],l[c+3]=15360;a.push(new ni(l,ia,ia,ii,kt))}i.width=0;let n=new un(a);return n.type=kt,n.minFilter=It,n.generateMipmaps=!1,n.needsUpdate=!0,n}async function Vh(t,e,i){let r=await ji(t,i);if(!r.ok)throw new Error(r.status+" "+t);return r[e]()}var Wh=new Map;function ob(t,e,i){let r=t+":"+i,a=Wh.get(r);return a||(a=Tf(t,e,1,i),Wh.set(r,a),a.catch(()=>Wh.delete(r))),a}var qh={loadPackedGeometry:ps,loadLightmap:Ef,loadPicture:yn,loadSharedTexture:ob,readReflection:Cf,loadBytes:async(t,e,i)=>new Uint8Array(await Vh(t,"arrayBuffer",i)),loadCubeFace:async(t,e)=>Hh(await Vh(t,"blob",e)),loadRoom:(t,e)=>Vh(t+"room.json","json",e)},Xh=async()=>{let t=new ni(new Uint8Array([255,255,255,255]),1,1);return t.needsUpdate=!0,t};function lb(t){let e=new Map;for(let i of t){let r=[i.level,i.group,i.material].join();e.has(r)||e.set(r,{...i,isSample:!0,vertexCount:3,indexCount:3})}return[...e.values()]}var jh=t=>{let e=lb(t.parts);return{...t,parts:e,geometryBytes:e.length*Rf}};function Pf(){let t=new Set,e=i=>async(r,...a)=>(t.add(r),i(...a));return{urls:t,async loadPackedGeometry(i,r){return t.add(kh(i)),new Uint8Array(r)},loadLightmap:e(Xh),loadPicture:e(Xh),loadSharedTexture:e(Xh),readReflection:e(()=>null),loadBytes:e(i=>new Uint8Array(i)),loadCubeFace:e(()=>new ImageData(1,1)),loadRoom:async(i,r)=>jh(await qh.loadRoom(i,r))}}function Lf(t){let{interior:e}=t,i={...t,interior:{...jh(e),lightRange:{...e.lightRange}}};if(!t.parts)return i;let{parts:r,geometryBytes:a}=jh(t);return{...i,parts:r,geometryBytes:a,upperGeometryBytes:a}}var or=t=>t.extensions.has("EXT_color_buffer_float")?{type:bo,format:wo}:{type:kt},Yh=new WeakMap;function Ta(t,e){if(!e)return new At(4,4,{...or(t),samples:4});if(!Yh.has(t)){let r=t.getContext();Yh.set(t,r.getParameter(r.SAMPLES))}let i=new At(1,1,{samples:Yh.get(t),internalFormat:"RGBA8",colorSpace:t.outputColorSpace});return i.isXRRenderTarget=!0,i}var pi={value:0};ot.common+=`
uniform float uCompress;
`;ot.tonemapping_fragment+=`
if(uCompress>.5)gl_FragColor.rgb/=1.+max(max(gl_FragColor.r,gl_FragColor.g),gl_FragColor.b);
`;Qr.prototype.onBeforeCompile=function(t){t.uniforms.uCompress=pi};var cb="vec3 expand(vec3 c){return c/max(1.-max(max(c.r,c.g),c.b),.024);}",hb="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Ea=6;function If(t){let e=or(t),i=Ta(t,!1),r=[],a=[];for(let m=0;m<Ea;m++)r.push(new At(4,4,{...e,depthBuffer:!1})),m<Ea-1&&a.push(new At(4,4,{...e,depthBuffer:!1}));let n=(m,f,x={})=>new it({uniforms:m,vertexShader:hb,fragmentShader:"varying vec2 vUv;uniform sampler2D uSource,uBloom;uniform vec2 uTexelSize;uniform float uStrength,uCompress;"+cb+f,depthTest:!1,depthWrite:!1,toneMapped:!1,...x}),s=()=>({uSource:{value:null},uBloom:{value:null},uTexelSize:{value:new Ee},uStrength:{value:1}}),o=n(s(),"void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec3 s=min(expand(texture2D(uSource,vUv+uTexelSize*vec2(i<2?-.5:.5,mod(float(i),2.)<.5?-.5:.5)).rgb),vec3(24.));c+=s*smoothstep(1.15,1.16,dot(s,vec3(.2126,.7152,.0722)));}gl_FragColor=vec4(c*.25,1.);}"),l=n(s(),`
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
    `,{toneMapped:!0}),d=new ut;d.setAttribute("position",new Be([-1,-1,0,3,-1,0,-1,3,0],3)),d.setAttribute("uv",new Be([0,0,2,0,0,2],2));let u=new Ke(d,h),p=new Jr,g=new Ma;u.frustumCulled=!1,p.add(u);let v=(m,f)=>{u.material=m,t.setRenderTarget(f),t.render(p,g)};return{target:i,strength:.34,size(m,f){i.setSize(m,f);for(let x=0;x<Ea;x++){let S=Math.max(2,m>>x+1),_=Math.max(2,f>>x+1);r[x].setSize(S,_),a[x]&&a[x].setSize(S,_)}},async warm(){for(let[m,f]of[[o,r[0]],[l,r[0]],[c,r[0]],[h,null]])u.material=m,t.setRenderTarget(f),t.compile(p,g);t.setRenderTarget(null)},render(m,f){let x=t.autoClear;t.setRenderTarget(i),pi.value=1,t.render(m,f),pi.value=0,t.autoClear=!1;let S=(_,b)=>_.uniforms.uTexelSize.value.set(1/b.width,1/b.height);o.uniforms.uSource.value=i.texture,S(o,r[0]),v(o,r[0]);for(let _=1;_<Ea;_++)l.uniforms.uSource.value=r[_-1].texture,S(l,r[_-1]),v(l,r[_]);for(let _=Ea-2;_>=0;_--)c.uniforms.uSource.value=r[_].texture,c.uniforms.uBloom.value=_===Ea-2?r[Ea-1].texture:a[_+1].texture,S(c,r[_+1]),c.uniforms.uStrength.value=.7,v(c,a[_]);h.uniforms.uSource.value=i.texture,h.uniforms.uBloom.value=a[0].texture,h.uniforms.uStrength.value=this.strength*1.9,v(h,null),t.autoClear=x}}}var Df=new Set;function fi(t,e){let i=[...t.properties.get(e).programs?.keys()??[]];if(i.every(r=>Df.has(r))){e.dispose();return}for(let r of i)Df.add(r);t.properties.remove(e),e.uniforms&&(e.uniforms={}),e.userData={}}var Of=t=>{let[e,i,r,a,n,s,o,l,c]=t,h=e*(n*c-s*l)-i*(a*c-s*o)+r*(a*l-n*o);return[n*c-s*l,r*l-i*c,i*s-r*n,s*o-a*c,e*c-r*o,r*a-e*s,a*l-n*o,i*o-e*l,e*n-i*a].map(d=>d/h)},Ff=t=>`mat3(${[t[0],t[3],t[6],t[1],t[4],t[7],t[2],t[5],t[8]].map(e=>e.toFixed(6)).join()})`,ub=Of([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),db=Of([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]),Co=`
  uniform highp sampler3D uToneMap;
  uniform float uRawColor;
  vec3 toDisplayTone(vec3 c){
    if(uRawColor>.5)return min(c,vec3(12.));
    vec3 q=clamp((log2(max(c,vec3(1e-5)))+9.)/14.,0.,1.),s=texture(uToneMap,q*(31./32.)+.5/32.).rgb;
    s=mix(s/12.92,pow((s+.055)/1.055,vec3(2.4)),step(.04045,s));
    vec3 y=clamp(${Ff(db)}*min(s,vec3(.985)),0.,1.005),A=1.-.983729*y,B=.0245786-.432951*y,C=-.000090537-.238081*y;
    return max(${Ff(ub)}*((-B+sqrt(B*B-4.*A*C))/(2.*A)),0.)*${(.6/.86).toFixed(5)};
  }
`,_n=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,Nf=`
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
`,Po=`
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
`,Uf=`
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
    ${_n}
  }
`,zf=`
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
  `;var pb={leather:[.44,.52,.62],cedar:[.75,.78,.82],boucle:[.36,.35,.35],walnut:[.42,.44,.47],"walnut-panel":[.42,.44,.47],"lounge-chair":[.34,.33,.34],wool:[.62,.78,1.05],velvet:[.42,1.9,2.6],"linen-terracotta":[.22,.42,.75],satin:[.42,.44,.5],"linen-gray":[.62,.6,.62],linen:[.62,.61,.62],rug:[.62,.62,.64],curtain:[.66,.66,.68],"leather-dark":[.22,.26,.3],log:[1,1,1]},fb={leather:[1.28,1.63,1.98],cedar:[1.24,1.36,1.48],boucle:[1.06,1.07,1.1],walnut:[3.5,3.9,4.1],"walnut-panel":[3.5,3.9,4.1],"lounge-chair":[1.25,1.35,1.5],wool:[1.5,2,2.5],velvet:[1.9,8.5,3.6],"linen-terracotta":[.62,1.35,1.75],satin:[.95,1.05,1.35],"linen-gray":[1.1,1.1,1.1],rug:[1.12,1.14,1.18],curtain:[1.05,1.08,1.12],"leather-dark":[1.2,1.5,1.9]},Bf=[{},pb,fb];var br=class{constructor(){this.camera=new ei,this.position=new F,this.direction=new F,this.up=new F,this.plane=new Gi,this.clip=new xt,this.corner=new xt}aim(e,i,r,a){let{camera:n,position:s,direction:o,up:l,plane:c}=this;if(typeof i=="number"?c.setComponents(0,1,0,-i):c.copy(i).normalize(),s.setFromMatrixPosition(e.matrixWorld),o.set(0,0,-1).transformDirection(e.matrixWorld).reflect(c.normal),l.set(0,1,0).transformDirection(e.matrixWorld).reflect(c.normal),n.position.copy(s).addScaledVector(c.normal,-2*c.distanceToPoint(s)),n.up.copy(l),n.lookAt(o.add(n.position)),n.updateMatrixWorld(),n.projectionMatrix.copy(e.projectionMatrix),a){let h=n.projectionMatrix.elements,{left:d,right:u,top:p,bottom:g}=a;h[0]*=2/(u-d),h[5]*=2/(p-g),h[8]=(-2*h[8]-d-u)/(u-d),h[9]=(2*h[9]+p+g)/(p-g)}n.matrixWorldInverse.copy(n.matrixWorld).invert(),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse),this.clipSurface()}clipSurface(){let{camera:e,plane:i,clip:r,corner:a}=this;i.constant-=.003,i.applyMatrix4(e.matrixWorldInverse),r.set(i.normal.x,i.normal.y,i.normal.z,i.constant);let{elements:n}=e.projectionMatrix;a.set((Math.sign(r.x)+n[8])/n[0],(Math.sign(r.y)+n[9])/n[5],-1,(1+n[10])/n[14]),r.multiplyScalar(2/r.dot(a)),n[2]=r.x,n[6]=r.y,n[10]=r.z+1,n[14]=r.w,e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}};var kf={"oak-floor":["floor",2,.27,.5],oak:["wood",.95,.42,.35],walnut:["walnut",.95,.34,.3],plaster:["plaster",1.8,.88,.35],ceiling:["plaster",1.8,.95,.2],clay:["plaster",.7,.72,.6],pot:["plaster",.7,.8,.6],boucle:["boucle",.34,1,.9],olive:["boucle",.3,1,.9],terracotta:["linen",.26,.9,.7],linen:["linen",.26,.92,.6],curtain:["linen",.34,.95,.4],stone:["stone",1.2,.24,.2],marble:["marble",1.9,.12,0],rug:["rug",.62,1,.9],tile:["tile",1,.12,.7],deck:["floor",2,.6,.6],art:["art",1,.9,0]},mb={dark:["#191817",.36,.35],bronze:["#d3b88e",.3,1],white:["#efece6",.1,0],bark:["#4a3626",.9,0],soil:["#241c15",1,0],book1:["#d2c8b6",.7,0],book2:["#7d4a38",.7,0],book3:["#4b5a57",.7,0],onyx:["#171414",.14,0],water:["#1c5560",.06,0],screen:["#20222c",.2,0]},Hf=ot.envmap_physical_pars_fragment.replace("vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );",`{vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix),q=max((uRoomMax-wp)/reflectVec,(uRoomMin-wp)/reflectVec);reflectVec=normalize(wp+reflectVec*max(min(q.x,min(q.y,q.z)),0.)-uRoomCenter);}
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );`),Ti={uFloorMap:{value:null},uFloorMatrix:{value:new $e},uFloorStrength:{value:0}};async function Gf(t,e,i,r){let a={},n=e?4:8,s=new Set(i.parts.map(l=>kf[l.material]?.[0]).filter(Boolean));async function o(l,c){let h=t+(e&&i.zones?"apartments/penthouse/phone-textures/":"textures/")+l+".webp";a[l]=await r.loadSharedTexture(h,c,n)}return await Promise.all([...s].flatMap(l=>[o(l,!0),l==="art"||l==="marble"||e&&/rug|linen|boucle/.test(l)?null:o(l+"-normal",!1)])),a}function Vf({details:t,textures:e,lightmaps:i,roomBounds:r,deckUniforms:a,isPhone:n}){let s=t.scale,o=v=>t.reflectionRoomOf[v],l={},c={};function h(v,m){let f=v+m;if(l[f])return l[f];let x=i[v],S=kf[m],_=mb[m],b;if(S){let M=I=>{if(!I)return null;let R=I.clone();return R.repeat.setScalar(1/(1e3*S[1])),R.needsUpdate=!0,R};b=new Sr({color:"#fff",roughness:S[2],map:M(e[S[0]]),normalMap:S[3]?M(e[S[0]+"-normal"]):null}),S[3]&&b.normalScale.setScalar(S[3])}else _&&(b=new Sr({color:_[0],roughness:_[1],metalness:_[2]}));(m==="curtain"||m==="art")&&(b.side=mt),b.lightMap=x,b.lightMapIntensity=t.lightRange[v]*Math.PI;let w=_&&_[2]>=1,T=m==="oak-floor"&&!n,y=m==="deck"&&!t.levels;return b.customProgramCacheKey=()=>[T,y,w,!!b.normalMap].join(),b.onBeforeCompile=M=>{M.uniforms.uCompress=pi,y&&(Object.assign(M.uniforms,a),M.vertexShader=`varying vec2 vDeckPoint;
`+M.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vDeckPoint=position.xz/`+s+".;")),Object.assign(M.uniforms,r[o(v,m)]),T&&(Object.assign(M.uniforms,Ti),M.vertexShader=`varying vec4 vFloorPoint;uniform mat4 uFloorMatrix;
`+M.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vFloorPoint=uFloorMatrix*modelMatrix*vec4(transformed,1.);`)),M.fragmentShader=`uniform vec3 uRoomCenter,uRoomMin,uRoomMax;
`+(y?`varying vec2 vDeckPoint;uniform float uDeckFloor;
`:"")+(T?`varying vec4 vFloorPoint;uniform sampler2D uFloorMap;uniform float uFloorStrength;
`:"")+M.fragmentShader.replace("#include <envmap_physical_pars_fragment>",Hf).replace("#include <map_fragment>",y?`
                #include <map_fragment>
                {
                  float t=(vDeckPoint.x+10.)/90.84956*6.2831853,wd=2.5+2.9*pow(.5+.5*sin(2.*t+uDeckFloor*.235+.4),1.25)+1.1*(.5+.5*sin(3.*t-uDeckFloor*.16+1.2));
                  if(vDeckPoint.y>wd-.09)discard;
                  diffuseColor.rgb*=mix(1.,.45,smoothstep(wd-.21,wd-.19,vDeckPoint.y));
                }
              `:"#include <map_fragment>").replace("#include <lights_fragment_maps>",ot.lights_fragment_maps.replace(/iblIrradiance \+= getIBLIrradiance\([^;]*;/,"").replace("irradiance += lightMapIrradiance;",`
                  ${b.normalMap?"lightMapIrradiance*=clamp(1.+.55*(mapN.x+mapN.y),.4,1.6);":""}lightMapIrradiance*=vec3(.99,1.,1.05);
                  irradiance += lightMapIrradiance;
                `)+`
                #ifdef USE_LIGHTMAP
                ${w?"":"radiance*=clamp(dot(lightMapTexel.rgb,vec3(3.2)),.25,1.);"}
                ${T?"if(uFloorStrength>0.){vec2 ru=vFloorPoint.xy/vFloorPoint.w+(mapN.xy)*vec2(.012,.03);vec3 rc=vec3(0.);for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){float wg=(3.-abs(float(i)))*(3.-abs(float(j)));rc+=wg*min(textureLod(uFloorMap,ru+vec2(float(i)*.0030,float(j)*.0062),2.2).rgb,vec3(3.));}radiance=mix(radiance,rc/81.*1.25,uFloorStrength);}":""}
                #endif
              `)},b.userData.name=m,b.userData.group=v,b.userData.room=o(v,m),(c[m]=c[m]||[]).push(b),l[f]=b}let d={lamp:new wi({color:new tt(1.75,1.42,1.05)}),led:new wi({color:new tt(3.4,2.4,1.5)}),spot:new wi({color:new tt(7,5.2,3.4)}),fire:new wi({color:new tt(3.4,1.15,.22)})},u=new Sr({color:"#e8ebea",metalness:1,roughness:0});u.customProgramCacheKey=()=>"mirror",u.onBeforeCompile=v=>{v.uniforms.uCompress=pi,Object.assign(v.uniforms,r.bathroom),v.fragmentShader=`uniform vec3 uRoomCenter,uRoomMin,uRoomMax;
`+v.fragmentShader.replace("#include <envmap_physical_pars_fragment>",Hf)};let p=new Sr({color:"#9fb0b0",roughness:.03,transparent:!0,opacity:.16,depthWrite:!1}),g=new wi({vertexColors:!0,side:mt});return g.customProgramCacheKey=()=>"leaf",g.onBeforeCompile=v=>{v.uniforms.uCompress=pi,v.vertexShader=`varying float vViewDepth;
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vViewDepth=-mvPosition.z;`),v.fragmentShader=`varying float vViewDepth;
`+v.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(.35,.95,vViewDepth))discard;`)},{materials:l,materialsByName:c,getMaterial:h,lampMaterials:d,mirror:u,glass:p,leafMaterial:g}}var Qe=72+2*Math.PI*3,Et=t=>t<2?0:6.6+(t-2)*3.6,Wf=Et(36)+3.6;function lr(t){t=(t%Qe+Qe)%Qe;let e=Math.PI*3/2,i=[[20,0],[e,1],[16,0],[e,1],[20,0],[e,1],[16,0],[e,1]],r=0,a=-10,n=11;for(let[s,o]of i){let l=[Math.sin(r),Math.cos(r)],c=[Math.cos(r),-Math.sin(r)];if(t<=s){if(!o)return[a+c[0]*t,n+c[1]*t,l[0],l[1]];let h=r+t/3,d=a-l[0]*3,u=n-l[1]*3;return[d+Math.sin(h)*3,u+Math.cos(h)*3,Math.sin(h),Math.cos(h)]}if(t-=s,!o)a+=c[0]*s,n+=c[1]*s;else{let h=a-l[0]*3,d=n-l[1]*3;r+=Math.PI/2,a=h+Math.sin(r)*3,n=d+Math.cos(r)*3}}return[-10,11,0,1]}var Dt=(t,e)=>{let i=t/Qe*2*Math.PI;return 2.5+2.9*(.5+.5*Math.sin(2*i+e*.235+.4))**1.25+1.1*(.5+.5*Math.sin(3*i-e*.16+1.2))};function wr(t,e,i){let r=l=>{let[c,h,d,u]=lr(l),p=Dt(l,e)-i;return[c+d*p,h+u*p]},[a,n]=r(t),s=r(t-.3),o=r(t+.3);return[a,n,Math.atan2(-(o[1]-s[1]),o[0]-s[0])]}function vb(t,e){let i=e==="x"?"z":"x";t.sort((n,s)=>n[i]-s[i]||n.y-s.y);let r=()=>{let n=[];for(let s of t){for(;n.length>=2;){let o=n.at(-2),l=n.at(-1);if((l[i]-o[i])*(s.y-o.y)>(l.y-o.y)*(s[i]-o[i]))break;n.pop()}n.push(s)}return n.pop(),n},a=r();return t.reverse(),a.concat(r())}function xb(t){let e=new Map;for(let i of t){let r=i.points.map(n=>n.toArray().join()),a=new Set([i]);for(let n of r){let s=e.get(n);if(s)for(let o of s)a.add(o)}i.keys=r;for(let n of a)for(let s of n.keys)e.set(s,a)}return new Set(e.values())}function yb(t,e,i){return t.rooms[e.group]?t.rooms[e.group]:Object.values(t.rooms).find(r=>r.level===e.level&&r.bounds?.some(([a,n,s,o])=>i.x>=a&&i.x<=n&&-i.z>=s&&-i.z<=o))}function Xf(t,e,i){let r=t.attributes.position,a=t.index.array,n=i.scale||1500,s=[],o=new F,l=new F;for(let h=0;h<a.length;h+=3){let d=[0,1,2].map(x=>new F().fromBufferAttribute(r,a[h+x])),[u,p,g]=d;o.subVectors(p,u).cross(l.subVectors(g,u));let v=Math.abs(o.x)>Math.abs(o.z)?"x":"z",m=Math.sign(o[v]);if(!m||Math.abs(o[v])<.99999*o.length())continue;let f=s.find(x=>x.axis===v&&x.sign===m&&Math.abs(x.value-u[v])<=2);f||(f={axis:v,sign:m,value:u[v],triangles:[]},s.push(f)),f.triangles.push({points:d,index:h,area:Math.abs(o[v])/(2*n*n)})}let c=[];for(let{axis:h,sign:d,value:u,triangles:p}of s)if(!(p.reduce((g,v)=>g+v.area,0)<.1))for(let g of xb(p)){let v=[...g];if(v.reduce((T,y)=>T+y.area,0)<.1)continue;let m=v.flatMap(T=>T.points);for(let T of m)T[h]=u,T.divideScalar(n),i.grid&&(T.z-=11);let f=new Qt().setFromPoints(m),x=f.getCenter(new F),S=yb(i,e,x);if(!S)continue;let[_,b]=S.position,w=new F;w[h]=d,!(d*((h==="x"?_:-b)-x[h])<=0)&&c.push({room:S,center:x,normal:w,bounds:f,points:vb(m,h),indices:v.map(T=>T.index)})}return c}var _b=`
attribute float mirrorId;
uniform mat4 uGlassMatrix;
varying vec4 vGlass;
varying float vMirrorId;
`,Sb=t=>`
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
`;function Zh(t,e="glassColor()"){return`if(uGlassMix>0.&&abs(vMirrorId-uMirrorId)<.25)${t}=mix(${t},${e},uGlassMix);
`}function jf(t,e,i,r){Object.assign(t.uniforms,e),t.vertexShader=_b+t.vertexShader.replace(/void main\s*\(\s*\)\s*{/,`
    void main(){
      vMirrorId=mirrorId;
      vGlass=uGlassMatrix*modelMatrix*vec4(position,1.);
    `);let a=t.fragmentShader;r?a=a.replace("#include <colorspace_fragment>",`$&
`+Zh("gl_FragColor.rgb")):i?a=Co+a.replace("#include <opaque_fragment>",Zh("outgoingLight","toDisplayTone(glassColor())")+"$&"):a=a.replace("gl_FragColor=vec4(toDisplayTone(c)",Zh("c")+"$&"),t.fragmentShader=Sb(r)+a}function Mb(){let t=[],e=[],i=["z","x","y"];function r(n){for(;t.length<n+6;)t.push(new xt),e.push(new xt)}function a(n,s){let o=t,l=e,c=n.length;for(let h=0;h<c;h++){let d=n[h];o[h].set(d.x,d.y,d.z,1).applyMatrix4(s)}for(let h of i)for(let d=-1;d<=1;d+=2){let u=0,p=o[c-1],g=p.w+d*p[h];for(let m=0;m<c;m++){let f=o[m],x=f.w+d*f[h];g<0!=x<0&&l[u++].lerpVectors(p,f,g/(g-x)),x>=0&&l[u++].copy(f),p=f,g=x}if(u<3)return 0;c=u;let v=o;o=l,l=v}for(let h=0;h<c;h++)t[h].divideScalar(t[h].w);return c}return{reserve:r,project:a,polygon:t}}function bb(t,e){for(;t&&t.visible;){if(t===e)return!0;t=t.parent}return!1}function qf(t,e){return e[0]=t.x,e[1]=-t.z,e[2]=t.y,e}function wb(t){let{reserve:e,project:i,polygon:r}=Mb(),a=[0,0,0],n=[0,0,0],s=new F,o=new F,l=new $e,c=new $e,h=new Wi,d=new F,u=new er,p=new F,g=(t.walls??[]).map(([x,S,_,b,,w=0,T=9])=>new Qt(new F(x,w,-b),new F(S,T,-_)));function v(x,S){if(S&&!t.grid)return S(qf(d,a),qf(x,n));u.origin.copy(d),u.direction.subVectors(x,d);let _=u.direction.length();u.direction.normalize();for(let b of g)if(u.intersectBox(b,p)&&d.distanceTo(p)<_-.002)return!1;return!0}function m(x,S){s.set(0,0,0);for(let b=0;b<x;b++)s.add(r[b]);if(s.divideScalar(x),v(o.copy(s).applyMatrix4(c),S))return!0;let _=Math.ceil(x/8);for(let b=0;b<x;b+=_)if(v(o.copy(r[b]).lerp(s,.04).applyMatrix4(c),S))return!0;return!1}function f(x,S,_,b,w){_.updateMatrixWorld(),S.updateWorldMatrix(!0,!1),l.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse).multiply(S.matrixWorld),c.copy(l).invert(),d.setFromMatrixPosition(_.matrixWorld).sub(S.position),h.setFromProjectionMatrix(l);let T=null,y=0;for(let M of x){if(M.area=0,M.surface.distanceToPoint(d)<=.003)continue;M.left=M.bottom=1,M.right=M.top=-1;for(let R of M.faces){if(!bb(R.mesh,S)||!h.intersectsBox(R.bounds))continue;let D=i(R.points,l);if(!D||!m(D,b))continue;let B=r[D-1],U=0;for(let N=0;N<D;N++){let k=r[N];U+=B.x*k.y-k.x*B.y,M.left=Math.min(M.left,k.x),M.right=Math.max(M.right,k.x),M.bottom=Math.min(M.bottom,k.y),M.top=Math.max(M.top,k.y),B=k}M.area+=Math.abs(U)/2}let I=M.area*(M===w?1.18:1);I>y&&(T=M,y=I)}return T}return{select:f,reserve:e}}function Yf(t,e,i,r){let a=[],n=new WeakSet,s=new br,o=new Gi,{select:l,reserve:c}=wb(e),h={uGlass:{value:null},uGlassMatrix:{value:new $e},uGlassSize:{value:new Ee},uMirrorId:{value:0},uGlassMix:{value:0},uToneMap:r.uToneMap,uRawColor:r.uRawColor},d=[pi,r.uFloorStrength,r.uTableStrength,Ti.uFloorStrength].filter(Boolean),u=new Array(d.length),p=null,g=null,v=0,m=0,f=i?.55:1;function x(w,T){let{material:y,geometry:M}=w,I=y.uniforms?.uMetalness?.value??y.metalness,R=y.uniforms?.uRoughness?.value??y.roughness;if(!(I>=.98&&R<=.06))return;let D=T.isSample?[]:Xf(M,T,e);if(!T.isSample&&!D.length)return;let B=new Float32Array(M.index.count);for(let N of D){let k=a.find(W=>W.surface.normal.equals(N.normal)&&Math.abs(W.surface.distanceToPoint(N.center))<.002);k||(k={surface:new Gi().setFromNormalAndCoplanarPoint(N.normal,N.center),faces:[],id:a.length+1},a.push(k)),c(N.points.length),N.mesh=w,k.faces.push(N);for(let W of N.indices)B.fill(k.id,W,W+3);M.addEventListener("dispose",()=>{let W=k.faces.indexOf(N);W!==-1&&k.faces.splice(W,1)})}let U=M.toNonIndexed();M.setIndex(null);for(let[N,k]of Object.entries(U.attributes))M.setAttribute(N,k);if(M.setAttribute("mirrorId",new gt(B,1)),!n.has(y))if(n.add(y),y.isShaderMaterial)y.defines.HAS_PLANAR_MIRROR="",jf(y,h,!1,i);else{let N=y.onBeforeCompile,k=y.customProgramCacheKey();y.customProgramCacheKey=()=>k+(i?":planar-screen":":planar"),y.onBeforeCompile=function(W,j){N.call(this,W,j),jf(W,h,!0,i)}}}function S(w,T){p??=Ta(t,i),p.setSize(Math.max(1,Math.floor(w*f)),Math.max(1,Math.floor(T*f))),p.scissorTest=!0,t.initRenderTarget(p)}function _(){h.uGlass.value=null,h.uGlassMix.value=0}function b(w,T,y,M,I,R,D,B=performance.now()){_();let U=p&&D&&l(a,y,T,M,g),N=Math.min(32,Math.max(0,B-m))/150;if(m=B,!U)return g=null,v=0,!1;if(U===g?v=Math.min(1,v+N):g?.area&&v>N?v-=N:(g=U,v=0),!v)return!0;let k=Math.min(p.width,Math.ceil((g.right-g.left)*I*f/2)),W=Math.min(p.height,Math.ceil((g.top-g.bottom)*R*f/2));p.viewport.set(0,0,k,W),p.scissor.copy(p.viewport),h.uGlassSize.value.set(k,W),o.copy(g.surface).applyMatrix4(y.matrixWorld),s.aim(T,o,h.uGlassMatrix.value,g);let j=t.getRenderTarget();for(let H=0;H<d.length;H++)u[H]=d[H].value;let V=r.uRawColor.value;try{for(let H of d)H.value=0;r.uRawColor.value=i?0:1,t.setRenderTarget(p),t.clear(),t.render(w,s.camera)}finally{t.setRenderTarget(j),r.uRawColor.value=V;for(let H=0;H<d.length;H++)d[H].value=u[H]}return h.uGlass.value=p.texture,h.uMirrorId.value=g.id,h.uGlassMix.value=v,v<1}return{add:x,resize:S,render:b,reset:_,get active(){return!!g},dispose:()=>p?.dispose()}}function Zf(t,e,i,r,a){let n=e.interior.groups.indexOf(i),s=e.rooms[i],[o,l]=s.position,[c,h,d,u]=s.reflectionBounds??s.bounds.find(([v,m,f,x])=>o>=v&&o<=m&&l>=f&&l<=x),p=s.reflectionCenter||[o,1.46,11-l];Object.assign(t.uniforms,{uTile:{value:new Ee(n%4,Math.floor(n/4))},uProbeCenter:{value:new F(...p)},uProbeMin:{value:new F(c,0,11-u)},uProbeMax:{value:new F(h,3.12,11-d)}});let g=t.fragmentShader;if(r==="rim"&&(s.mirrorPolygonOffset&&(t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-2),g=g.replace("en*=clamp","en*=1.08;en*=clamp")),(r==="lamp"||r==="led")&&(g=g.replace("gl_FragColor=vec4(toDisplayTone(c)",`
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
        al*=mix(vec3(.38,.287,.195),mt.rgb,uGrain);`)}t.fragmentShader=g}var Eb={"walls:stucco":-1,"master:brass":1,"walls:walnut":2};function $f(t,e,i){let r=Eb[`${e}:${i}`]??0;t.polygonOffset=r!==0,t.polygonOffsetFactor=r,t.polygonOffsetUnits=4*r}var Kf=[500,1500];function Tb(t,e){return new Promise(i=>{let r=setTimeout(a,t);function a(){clearTimeout(r),e?.removeEventListener("abort",a),i()}e?.addEventListener("abort",a,{once:!0})})}function Jf(t){t?.then(e=>e.dispose(),()=>{})}function Qf(t){let e=t.load();return e.then(()=>e.isReady=!0,()=>{}),e}async function Lo(t,{upload:e,nextFrame:i,isNeeded:r,signal:a,prefetch:n}){let s=()=>!a?.aborted&&r();for(let o=0;t.length&&s();o++){o&&await Tb(Kf[o-1],a);let l=[],c;for(let[h,d]of t.entries()){if(!s()){Jf(c);return}let u=c??Qf(d);c=null;let p=!u.isReady,g;try{g=await u}catch{if(!s())return;o<Kf.length&&l.push(d);continue}n&&t[h+1]&&s()&&(c=Qf(t[h+1]));try{p&&s()&&await i(),s()&&await e(g,i),s()?d.use(g):g.dispose()}catch(v){throw g.dispose(),Jf(c),v}}t=l}}var fs=5;function em(t,e){let i=new F,r=new $e,a=new At(4,4,{type:kt,generateMipmaps:!0,minFilter:ti}),n=new br,s=.36,o=new Wi,l=new Qt(new F(-1.5,.3,-4.4),new F(-.1,.4,-2.9)),c=new F;n.camera.layers.set(fs);function h(u,p){a.setSize(u>>2,p>>2),t.initRenderTarget(a)}function d(u,p,g,v,m){e.uTableStrength.value=0,p.updateMatrixWorld(),c.setFromMatrixPosition(p.matrixWorld);let f=g.position.y+s,x=c.x-g.position.x+.8,S=c.z-g.position.z+3.65;if(c.y<f+.05||x*x+S*S>30||(o.setFromProjectionMatrix(r.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse)),!o.intersectsBox(l.clone().translate(g.position))))return;h(v,m),n.aim(p,f,e.uTableMatrix.value);let _=t.getRenderTarget(),b=t.getClearColor(new tt),w=t.getClearAlpha();e.uRawColor.value=1,i.copy(e.uCameraPoint.value),e.uCameraPoint.value.set(n.camera.position.x-g.position.x,n.camera.position.y-g.position.y,n.camera.position.z-g.position.z),t.setRenderTarget(a),t.setClearColor(0,0),t.clear(),t.render(u,n.camera),t.setRenderTarget(_),t.setClearColor(b,w),e.uRawColor.value=0,e.uCameraPoint.value.copy(i),e.uTableMap.value=a.texture,e.uTableStrength.value=1}return{render:d,resize:h,dispose:()=>a.dispose()}}var Io=32,Rb=Io**3*4,tm={led:[4,2.88,1.76],"led-soft":[5,3.7,2.3],spot:[20,16,11.6],"fire-glow":[14,8.4,3.36]};async function im({renderer:t,folder:e,details:i,isPhone:r,options:a,files:n}){let s=i.interior,o=e+"interior/",l={},c={},h=r?4:8,d=(P,O)=>P[O]&&(P.library?`materials/${P[O]}`:P[O]),u=(P,O)=>O?`${e}../../${P}`:`${o}textures/${P}`,p=async(P,{isColor:O,isClamped:C,isShared:K,format:ce},_e="-half",A=a)=>{let E=await n.loadPicture(u(P,K)+_e+".webp",A,r&&!_e?ce===Qi?2:ce===yr?1:4:0);return E.colorSpace=O?Zt:ci,E.wrapS=E.wrapT=i.grid&&P!=="planks"&&!C&&!K?Jn:C?Ni:Ui,E.anisotropy=h,ce&&(E.format=ce),E},g=async(P,O,C)=>{let K=f.includes(`${P}-tint`),ce=`${o}light-${P}${O}.webp`,_e=await n.loadLightmap(ce,C,K);return _e.colorSpace=K?ci:Zt,_e.wrapS=_e.wrapT=Ni,_e.anisotropy=4,_e.generateMipmaps=!0,_e},v=s.materials,m={};for(let[P,O]of Object.entries(s.roomMaterials||{}))m[P]={...v,...O};let f=s.lights||s.groups,x=new Map;for(let P of[v,...Object.values(m)].flatMap(Object.values))for(let[O,C,K]of[["map",1],["normalMap",0,Qi],["roughnessMap",0,yr]])P[O]&&!(r&&O==="normalMap"&&P.mel)&&x.set(d(P,O),{isColor:C,isClamped:P.clamp,isShared:!!P.library,format:P.library&&K});let S=new Set;if(r)for(let{group:P,material:O}of s.parts){let C=(m[P]||v)[O];if(C)for(let K of["map","normalMap","roughnessMap"])C[K]&&S.add(d(C,K))}let _=(async()=>{let P=await n.loadBytes(o+"tone-map.bin",Rb,a),O=new ss(P,Io,Io,Io);return O.minFilter=O.magFilter=It,O.unpackAlignment=1,O.needsUpdate=!0,O})(),b=(async()=>{let P=await Promise.all(["px","nx","py","ny","pz","nz"].map(C=>n.loadCubeFace(`${o}probe-${C}.webp`,a))),O=new un(P);return O.flipY=!1,O.colorSpace=ci,O.generateMipmaps=!0,O.minFilter=ti,O.needsUpdate=!0,O})(),w=n.loadPackedGeometry(o,s.geometryBytes,a),[T,y,M]=await Promise.all([w,_,b,...[...x].map(async([P,O])=>{(!r||S.has(P))&&(c[P]=await p(P,O))}),...f.map(async P=>{l[P]=await g(P,"-half",a)})]),I=new ni(new Uint8Array([255,255,255,255]),1,1);I.needsUpdate=!0;let R={uCompress:pi,uToneMap:{value:y},uRawColor:{value:0},uProbe:{value:M},uCameraPoint:{value:new F},uFlicker:{value:new xt(1,0,0,0)},uFloorMap:{value:I},uFloorMatrix:{value:new $e},uFloorStrength:{value:0},uTableMap:{value:I},uTableMatrix:{value:new $e},uTableStrength:{value:0},uWaterTime:{value:0}},D=new Bt,B={},U=[],N=[];D.scale.setScalar(1/1500);let k=(P,O,C={})=>new it({uniforms:{...R,...P},vertexShader:Nf,fragmentShader:Co+O,...C}),W=(P,O)=>k({},Po+`
          varying vec3 vLocalPosition;
          uniform vec3 uCameraPoint;
          uniform float uCompress;
          void main(){
            vec3 v=normalize(vLocalPosition-uCameraPoint),n=normalize(cross(dFdx(vLocalPosition),dFdy(vLocalPosition)));
            if(dot(n,v)>0.)n=-n;
            float f=${O}+.5*pow(clamp(1.+dot(n,v),0.,1.),5.);
            gl_FragColor=vec4(toDisplayTone(mix(vec3(.02),sampleProbe(vLocalPosition,reflect(v,n),1.),f/(f+${P}))),f+${P});
            ${_n}gl_FragColor.a=f+${P};
          }
        `,{transparent:!0,depthWrite:!1,side:mt}),j=(P,O="")=>k({c:{value:new F(...P)}},`
        uniform vec3 c;
        uniform float uCompress;
        void main(){
          gl_FragColor=vec4(toDisplayTone(c${O}),1.);
          ${_n}
        }
      `),V={lamp:k({},`
        varying vec3 vLocalPosition,vNormal;
        uniform vec3 uCameraPoint;
        uniform float uCompress;
        void main(){
          float k=max(dot(normalize(vNormal),normalize(uCameraPoint-vLocalPosition)),0.);
          gl_FragColor=vec4(toDisplayTone(vec3(1.55,1.12,.70)*(.30+.62*k*k+.35*smoothstep(.55,1.,k))),1.);
          ${_n}
        }
      `),"window-glass":W(".03",".006"),"smoked-glass":W(".05",".006"),cake:j([.045,.13,.1])};for(let P in tm)V[P]=j(tm[P]);let H=k({},Po+`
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
          ${_n}
        }
      `),q=i.grid?zf:Po;V.water=H;let Y=(P,O,C=P)=>{let K=P+O+C;if(B[K])return B[K];let ce=(m[P]||v)[O]||{size:1,tint:[.5,.5,.5],roughness:.6},_e=ce.alpha||/^(curtain|leaf)$/.test(O),A={};ce.map&&ce.mode!=="floor"&&(A.HAS_COLOR_MAP=""),c[d(ce,"normalMap")]&&(A.HAS_NORMAL_MAP=""),ce.roughnessMap&&(A.HAS_ROUGHNESS_MAP=""),ce.library&&(A.IS_LIBRARY=""),l[`${C}-tint`]&&(A.HAS_LIGHT_TINT=""),ce.planks&&(A.PLANK_ROWS=ce.planks.toFixed(1)),ce.mode==="floor"&&(A.IS_PARQUET=""),ce.mode==="velvet"&&(A.IS_VELVET=""),ce.alpha&&(A.HAS_CUTOUT=""),_e&&(A.IS_TWO_SIDED=""),O==="curtain"&&(A.IS_CURTAIN=""),P==="corner"&&O==="black-marble"&&(A.IS_TABLE="");let E=k({uColorMap:{value:c[d(ce,"map")]||I},uNormalMap:{value:c[d(ce,"normalMap")]||I},uRoughnessMap:{value:c[d(ce,"roughnessMap")]||I},uLightmap:{value:l[C]},uLightTint:{value:l[`${C}-tint`]||I},uLightRange:{value:s.lightRange[C]},uTint:{value:new F(...ce.tint)},uSheen:{value:new F(...ce.sheen||[0,0,0])},uGlow:{value:new F(...ce.glow||[0,0,0])},uTileSize:{value:ce.size||1},uRoughness:{value:ce.roughness},uMetalness:{value:ce.metalness||0},uNormalStrength:{value:ce.normalStrength??1},uWrap:{value:ce.wrap??.25}},q+Uf,{defines:A,side:_e?mt:Ur});return i.grid?Zf(E,i,P,O,ce):$f(E,P,O),E.userData={group:P,light:C,materialName:O,baseTint:new F(...ce.tint),baseSheen:new F(...ce.sheen||[0,0,0]),nextTint:new F(...ce.tint),nextSheen:new F(...ce.sheen||[0,0,0])},B[K]=E},ie=Yf(t,i,r,R),pe=async(P,O,C)=>{for await(let{part:K,geometry:ce}of Ao(P,O,a.signal)){if(K.group==="unlit"&&(K.material==="bowl-flame"||K.material==="embers")){ce.dispose();continue}let _e=K.group==="unlit"?V[K.material]:Y(K.group,K.material,K.light);if(!_e)continue;let A=new Ke(ce,_e);ie.add(A,K),A.userData.part="interior:"+K.group+":"+K.material,_e.transparent&&(A.renderOrder=4),C===D&&(K.material==="floor"||K.material==="rug")&&U.push(A),(K.group==="corner"&&K.material!=="black-marble"||K.material==="fire-glow")&&C===D&&N.push(A),C.add(A)}};await pe(T,s.parts,D);for(let P of N)P.layers.enable(fs);let de=0,z=0,$=()=>{for(let P of Object.values(B)){let O=Bf[de]?.[P.userData.materialName]||[1,1,1];P.userData.nextTint.copy(P.userData.baseTint).multiply(new F(...O)),P.userData.nextSheen.copy(P.userData.baseSheen).multiply(new F(...O))}},Q=()=>{for(let P of Object.values(B))P.uniforms.uTint.value.copy(P.userData.nextTint),P.uniforms.uSheen.value.copy(P.userData.nextSheen)},he=r||i.grid?null:em(t,R),we=new F,le={},Ae={},se=new Set,ae=(P,O)=>{for(let C of Object.values(B))for(let K of["uColorMap","uNormalMap","uRoughnessMap"])C.uniforms[K].value===P&&(C.uniforms[K].value=O)},me=(P,O)=>{for(let{userData:C,uniforms:K}of Object.values(B))C.light===P&&(K.uLightmap.value=O),`${C.light}-tint`===P&&(K.uLightTint.value=O)},Ce=(P,O)=>{P.updateMatrixWorld(),we.setFromMatrixPosition(P.matrixWorld),i.grid?R.uCameraPoint.value.setFromMatrixPosition(O.matrixWorld).negate().add(we):R.uCameraPoint.value.subVectors(we,O.position)},Le=null,De=(P,O,C)=>{Le&&Ce(C,Le)};for(let P of D.children)P.onBeforeRender=De;async function Ne(P,O,C,K,ce){m[P]&&me(P,C),m[P]=O.materials,l[P]=C,s.lightRange[P]=O.lightRange,await pe(K,O.parts,ce);for(let _e of ce.children)_e.onBeforeRender=(A,E,G)=>{De(A,E,G),_e.material===H&&(R.uWaterTime.value=performance.now()/1e3%600)};$(),z||Q()}return{addRoom:Ne,loadRoomMaterial(P){if(x.has(P))return p(P,x.get(P))},discardRoomLight(P,O){l[P]===O&&(delete l[P],me(P,null))},textures:c,group:D,mirrors:ie,floorMeshes:U,sharedUniforms:R,materials:B,water:H,updateCamera(P){De(0,0,P)},setWaterTime(P){R.uWaterTime.value=P},set holder(P){Le=P},setFireFlicker(P){R.uFlicker.value=P},setRawColor(P){R.uRawColor.value=P},setFloorReflection(P){R.uFloorMap.value=P.uFloorMap.value||I,R.uFloorMatrix.value.copy(P.uFloorMatrix.value),R.uFloorStrength.value=P.uFloorMap.value?P.uFloorStrength.value:0},resizeTableReflection(P,O){he?.resize(P,O)},renderTableReflection(...P){he?he.render(...P):R.uTableStrength.value=0},async warm(P,O){await O(),t.initTexture(y),(i.grid||r)&&await O(),t.initTexture(M);let[C]=M.image;await O(M.image.length*C.width*C.height);for(let K of[...Object.values(l),...Object.values(c)])await P(K)},async sharpen(P,O,C,K,ce){if(r&&i.grid)return;let _e=s.groups.includes(K)?K:null,A=new Set,E=new Set;if(_e)for(let te of s.parts){if(te.group!==_e)continue;let oe=te.light||te.group;E.add(oe).add(`${oe}-tint`);let fe=(m[_e]||v)[te.material];if(fe)for(let Se of["map","normalMap","roughnessMap"])fe[Se]&&A.add(d(fe,Se))}let G=[];for(let te of _e?[!0,!1]:[!1]){for(let oe of r?[]:f)E.has(oe)!==te||le[oe]||G.push({load:()=>g(oe,"",{cache:"no-cache",signal:a.signal}),use(fe){le[oe]=fe,me(oe,fe)}});for(let[oe,fe]of x)A.has(oe)!==te||!c[oe]||Ae[oe]||se.has(oe)||G.push({load:()=>p(oe,fe,"",{cache:"no-cache",signal:a.signal}),use(Se){let X=c[oe];ae(X,Se),r?(se.add(oe),c[oe]=Se,X.dispose(),X.image?.close?.(),ce?.()):Ae[oe]=Se}})}await Lo(G,{upload:P,nextFrame:O,isNeeded:C,signal:a.signal,prefetch:!r})},soften(){if(!r){for(let P in le)me(P,l[P]),le[P].dispose(),delete le[P];for(let P in Ae)ae(Ae[P],c[P]),Ae[P].dispose(),delete Ae[P]}},finish(P,O){de=P,$(),O?(Q(),z=0):z=1},tick(P){if(z<=0)return!1;z-=P*.7;let O=1-Math.exp(-P*6);for(let C of Object.values(B))C.uniforms.uTint.value.lerp(C.userData.nextTint,O),C.uniforms.uSheen.value.lerp(C.userData.nextSheen,O);return z<=0&&Q(),!0},get sharedMaps(){return r?[]:[...x].filter(([,P])=>P.isShared).map(([P])=>u(P,!0)+".webp")},get full(){return Object.keys(le).length},dispose(){for(let P of[...Object.values(B),...Object.values(V)])fi(t,P);for(let P of[y,M,I,...Object.values(l),...Object.values(le),...Object.values(Ae),...Object.values(c)])P.dispose();ie.dispose(),he?.dispose()}}}var Sn=class extends Bt{updateMatrixWorld(e){this.visible&&super.updateMatrixWorld(e)}refreshPlacement(){super.updateMatrixWorld(!0)}};var om=Qe/2,rm=3-17.65-1.5*Math.PI,am=20+1.5*Math.PI+13.6812-3,nm=10-3.27882,sm=om+10-2.55,Ra=(t,e,i,r,{facing:a=1,room:n,welcome:s,landing:o,portraitLanding:l=o}={})=>({x:t,y:e,facing:a,span:[i,r],angle:Math.atan2(t,11-e),station:(a===1?0:om)+10+a*t,room:n,welcome:s,landing:o,portraitLanding:l}),hi={library:Ra(-10.32,0,rm,nm,{welcome:{position:[-9.4,6.2],lookAt:[-11.6,2.5,1.2],lens:18,eyeHeight:1.4}}),family:Ra(10.4,0,nm,am,{welcome:"living"}),city:Ra(-9.62,22,sm,Qe+rm,{facing:-1}),vinyl:Ra(10.23,22,am,sm,{facing:-1,welcome:{position:[11.2,18.2],lookAt:[11.65,22.4,1.1],lookAtPortrait:[10.3,21.5,1.1],lens:17,eyeHeight:1.47}}),living:Ra(1.5,0,-12,32,{room:"living",welcome:{position:[1.25,2.9],lookAt:[-4.9,-1.5,2.25],lookAtPortrait:[-5.2,-2.6,1.9]}}),dining:Ra(-6.425,0,-12,32,{room:"dining",landing:{position:[-6.425,.76],lookAt:[-7.37,3.81,1.21]}}),guest:Ra(9.46,0,-12,32,{room:"guest",landing:{position:[9.46,.76],lookAt:[11.45,3.25,1.48]},portraitLanding:{position:[9.46,.76],lookAt:[12.8,3.8,.88],lens:13}})},Do=(t,e)=>Math.abs(Math.atan2(Math.sin(t-e),Math.cos(t-e)));function Fo(t,e){return e.reduce((i,r)=>Do(t,hi[r].angle)<Do(t,hi[i].angle)?r:i)}function lm(t){let e=Object.keys(Nt).filter(n=>hi[n]),i=Fo(t,e),r=null,a=0;return{get value(){return i},update(n,s,o){let l=Fo(n,e),c=Do(n,hi[i].angle)-Do(n,hi[l].angle);return o||l===i||c<Math.PI/15?(r=null,!1):r!==l?(r=l,a=s,!1):s-a<250?!1:(i=l,r=null,!0)}}}var tr={floor:Nt.penthouse.floors[0],cutout:[5.72,15.48,.95],doubleHeight:[5.8,15.4],openDepths:[9.45,12.1]},$h={35:[17.9,21.5,24.6,30.5,36,41,46,51,56,61,66,71,75.5,79.5,83.2],36:[1.6,4.2,17.3,19.6,23,27,31,35,39,43,47,51,55,59,63,67,71,75,78.5,81.5,85,88.4]};var Er=`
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
`,cm=[-.6,.075,.8],hm=Er+`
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
  `,Gt=`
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
`;var ms=new F(...cm).normalize();function ra(t,e,i,r){let a=new ut;a.setAttribute("position",new Be(t,3)),e&&a.setAttribute("color",new Be(e,3));for(let n in r)a.setAttribute(n,new Be(r[n][0],r[n][1]));return a.setIndex(i),a}function Oo(t,e,i){let r=Math.max(0,t*ms.x+e*ms.y+i*ms.z),a=.5+.5*(t*ms.x+i*ms.z),n=.5+.5*e;return[.045+.05*a+.02*n+.62*r,.048+.025*a+.035*n+.27*r,.085+.015*a+.06*n+.15*r]}function No(t){return()=>(t=Math.imul(t^t>>>15,1|t),t^=t+Math.imul(t^t>>>7,61|t),((t^t>>>14)>>>0)/4294967296)}function aa(t){if($h[t])return $h[t];let e=No(t*7919+13),i=[];for(let r of[2.4,5.7,8.3,15.7,18.1])e()<.62&&i.push(r);for(let r=22;r<Qe-1.5;r+=3.1)e()<.5&&i.push(r+e());return[hi.city.station,hi.vinyl.station].reduce((r,a)=>r.map(n=>Math.abs(n-a)<2.05?a+Math.sign(n-a)*2.05:n),i)}var um=t=>1.5*Math.PI+t-3,Ab=.4,Uo=3.26,gs=.042;function Mn(t){let e=t.innerDepth,i=um(e);return[-1,1].map(r=>{let a=r<0?Qe-i:20+i,n=13+Dt(a,t.floor)-.12;return{start:r*13,end:r*n,y:e}})}function zo(t){let e=um(t.innerDepth)-1;return aa(t.floor).filter(i=>i<20+e||i>Qe-e)}var Aa=(t,e,i)=>Math.abs(e)>13&&i>=t.innerDepth-Ab;function dm(){let t=[],e=[],i=[],r=(o,l,c,h,d,u=0,p=0)=>{o.rotateX(p).rotateY(u).translate(c,h,d);let{position:g,normal:v}=o.attributes;for(let m of o.index.array)t.push(g.getX(m),g.getY(m),g.getZ(m)),e.push(v.getX(m),v.getY(m),v.getZ(m)),i.push(...l);o.dispose()};return{shape:r,box:(o,l,c,h,d,u,p,g,v)=>r(new Ei(d,u,p),o,l,c,h,g,v),drum:(o,l,c,h,d,u,p=1)=>r(new Eo(d,d*p,u,32),o,l,c,h),mesh:()=>{let o=new ut;for(let[l,c]of Object.entries({position:t,normal:e,color:i}))o.setAttribute(l,new Be(c,3));return o}}}var cr=[.205,.108,.058],bn=[.084,.042,.024],Bo=[.79,.596,.377],Kh=(t,e)=>t.map(i=>i*(.94+.1*Math.sin(e*53)));function pm(t=!1){let e=dm();t&&e.box(bn,0,1.05,0,1,2.1,.02);for(let i of[.12,1.98])e.box(bn,0,i,0,1,.053,.05);for(let i=0;i<42;i++)e.box(Kh(cr,i),(i+.5)/42-.5,1.05,0,.018,2.1,gs*2);return e.mesh()}function Cb(t){let e=dm(),i=t?[.58,.202,.084]:[.105,.206,.158];if(t){for(let r=-4;r<=4;r++)e.box(Kh(cr,r),0,.746,r*.092,1.84,.05,.087);for(let r of[-.68,.68]){for(let a of[-.31,.31,.52,.78])e.box(bn,r,a>.4?.22:.36,a,.052,a>.4?.44:.72,.052);e.box(bn,r,.68,0,.064,.08,.75),e.box(cr,r,.69,.83,.05,.56,.05,0,.12)}e.box(cr,0,.42,.65,1.86,.062,.46);for(let r=-1;r<=1;r++)e.box(Bo,r*.601,.49,.65,.59,.08,.44);for(let r=0;r<3;r++)e.box(Kh(cr,r),0,.685+r*.105,.81+r*.013,1.86,.094,.035,0,.12);e.drum(i,.36,.867,0,.094,.19,.68);for(let r of[-.49,-.26])e.drum(Bo,r,.83,.06,.045,.112,.87)}else{for(let r of[-1,1]){let a=-r*.88,n=(s,o,l,c,h,d,u,p=0)=>{e.box(s,r*.97+o*Math.cos(a)+c*Math.sin(a),l,c*Math.cos(a)-o*Math.sin(a)+r*.22,h,d,u,a,p)};for(let s of[-.345,.345]){for(let o of[-.275,.275])n(cr,s,.29,o,.047,.58,.047);n(cr,s,.606,0,.079,.041,.72),n(cr,s,.326,0,.038,.071,.68)}n(cr,0,.327,0,.66,.048,.68);for(let s=-4;s<=4;s++)n(cr,s*.073,.63,-.33,.06,.57,.03,-.21);n(Bo,0,.404,.013,.64,.122,.62),n(i,0,.667,-.23,.633,.449,.14,-.21)}e.drum(bn,0,.046,-.22,.195,.041),e.drum(bn,0,.25,-.22,.044,.41,1.85),e.drum(cr,0,.475,-.22,.342,.049),e.drum(Bo,.08,.56,-.19,.042,.121,.81),e.drum(i,-.11,.567,-.24,.064,.14,.68)}return e.mesh()}function fm(t=new Ee){return new it({vertexColors:!0,side:mt,uniforms:{seat:{value:t}},vertexShader:`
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
    `})}function mm(t,e){let i=fm();for(let r of e)for(let{start:a,end:n,y:s}of Mn(r)){let o=new Ke(pm(!0),i);o.name="terrace-divider",o.position.set((a+n)/2,r.height-.01,-s),o.scale.set(Math.abs(n-a),(Uo+.01)/2.1,1),t.add(o)}return i}function gm(t,e,i,r,a){let n=!!a.facesCity,s=a.entry.position[0]>0,o=!!a.hasOwnTerraceFurniture,l=o?8.15:n?-4.5:s?5.82:-6.62,c=new Ee(l,0),h=fm(c),d=x=>{let S=new Ke(x,h);return e.add(S),S},u=o?null:d(Cb(s)),p=i.map(()=>d(pm())),g=160,v=new Xi(1,1,g,1);v.rotateX(-Math.PI/2);let m=v.attributes.position;v.setAttribute("color",new Be(new Array(m.count*3).fill(-1),3)),d(v);function f(x){for(let _=0;_<=g;_++){let b=i[0]+(i[1]-i[0])*_/g;for(let w=0;w<2;w++){let[T,y]=r(b,w?Dt(b,x)-.16:.02);m.setXYZ(_+w*(g+1),T,-.011,-y)}}m.needsUpdate=!0,v.computeBoundingSphere(),i.forEach((_,b)=>{let[w,T]=r(_,0),[y,M]=r(_,Dt(_,x)-.15);p[b].position.set((w+y)/2,0,-(T+M)/2),p[b].rotation.y=Math.atan2(M-T,y-w),p[b].scale.x=Math.hypot(y-w,M-T)});let S=Math.min(...[-1.28,0,1.28].map(_=>Dt((n?46+3*Math.PI-l:10+l)+_,x)));if(c.y=Math.min(2.42,S-(s?1.55:1.28)),o){c.y=-22.85;return}n&&(u.rotation.y=Math.PI,c.y=-22-c.y),u.position.set(l,-.011,c.y)}return{place:f,dispose:()=>fi(t,h)}}var Ho={},ko=(t,e)=>(Ho[e]||(Ho[e]=new yo(t),Ho[e].compileCubemapShader()),Ho[e]),Jh={},Qh=(t,e)=>{if(!Jh[e]){let i=new pn(e,{type:kt});t.initRenderTarget(i),Jh[e]=ko(t,e).fromCubemap(i.texture),i.dispose()}return Jh[e].texture},vm=t=>Qh(t,128);function wn(t,e){function i(s){let{source:o,generateMipmaps:l}=s,{dataReady:c}=o;s.isFramebufferTexture=!0,s.generateMipmaps=!1,o.dataReady=!1;try{t.initTexture(s)}finally{delete s.isFramebufferTexture,s.generateMipmaps=l,o.dataReady=c}}async function r(s,o){let l=s.userData.slices;if(l){s.userData.slices=null;let x=new Ee,S=s.image.width;i(s),await o();for(let _ of l){let b=new Uint8Array(_.d.buffer),w=new ni(b,S,_.n,s.format);w.colorSpace=s.colorSpace,x.set(0,_.y),s.generateMipmaps=_===l.at(-1),t.copyTextureToTexture(w,s,null,x),await o(S*_.n)}return}let c=s.image,h=c.width,d=c.height;if(!(typeof ImageBitmap=="function"&&c instanceof ImageBitmap&&h*d>12e5)||t.properties.get(s).__webglInit){let x=t.info.memory.textures;return t.initTexture(s),o(t.info.memory.textures>x?h*d:0)}let p=s.onUpdate,g=new bi(c),v=new df,m=new Ee,f=Math.max(64,Math.floor(1e6/h/64)*64);g.flipY=!1,s.onUpdate=null,i(s),await o();for(let x=0;x<d;x+=f){let S=Math.min(d,x+f);v.min.set(0,x),v.max.set(h,S),m.set(0,x),s.generateMipmaps=S===d,t.copyTextureToTexture(g,s,v,m),await o(h*(S-x))}p&&p(s)}let a=(s,o=2e5)=>{if(e)return s;let l=performance.now(),c=0;return async(h=0)=>{c+=h,(performance.now()-l>2||c>o)&&(await s(),l=performance.now(),c=0)}};return{upload:r,pace:a,uploadGently:(s,o)=>r(s,a(o))}}function Go(t,e){let i=xm(t,e);return i.renderOrder=5,i}function xm(t,e){let i=[],r=[],a=[];t.forEach(([s,o,l,c,h,d],u)=>{let p=Math.hypot(l-s,c-o),g=(c-o)/p,v=(l-s)/p;for(let[m,f,x]of[[s,o,h],[l,c,h],[l,c,d],[s,o,d]])i.push(m,x,-f),r.push(g,0,v);u*=4,a.push(u,u+1,u+2,u,u+2,u+3)});let n=new ut;return n.setAttribute("position",new Be(i,3)),n.setAttribute("normal",new Be(r,3)),n.setIndex(a),new Ke(n,e)}function ym(t,e){let i=new Bt;for(let[r,a,n,s,o,l]of t||[]){let c=new Ke(new Ei(a-r,l-o,s-n),e);c.position.set((r+a)/2,(o+l)/2,-(n+s)/2),i.add(c)}return i}function _m(t,e,i){let r=e.material==="bronze";if(!t.lockedDoorways||!r&&e.material!=="walnut")return;let{position:a,normal:n,uv:s}=i.attributes,o=t.scale;for(let[l,c,h,d,u,p,g]of t.lockedDoorways){if(u!==e.level)continue;let v=c-l<d-h,[m,f,x,S]=v?[l,c,h,d]:[h,d,l,c],_=[],b=1/0,w=-1/0;for(let M=0;M<a.count;M++){let I=a.getX(M)/o,R=-a.getZ(M)/o,D=a.getY(M)/o;if(I<l||I>c||R<h||R>d||D<p||D>g)continue;let B=v?R:I;b=Math.min(b,B),w=Math.max(w,B),_.push(M)}let T=.05-.003,y=(b+w)/2;for(let M of _){let I=a.getX(M)/o,R=-a.getZ(M)/o,D=a.getY(M)/o,B=v?R:I,N=(v?I:R)<(m+f)/2,k=r?N?m-.03:f+.03:N?m:f,W=r?B-y+(y<(x+S)/2?x+.16:S-.16):B<y?x+T:S-T;if(I=v?k:W,R=v?W:k,!r){D=D<(g+p)/2?p-.003:g-T;let j=n.getY(M);s.setXY(M,Math.round(1e3*(j?W:D-p)),Math.round(1e3*(j?k:n.getX(M)?R:I)))}a.setXYZ(M,Math.round(I*o),Math.round(D*o),-Math.round(R*o))}}}function Vo(t){if(!t.rooms)return null;let e=[];function i([n,s,o,l,,c,h],d,u){if(s-n<l-o){let v=d<(n+s)/2?s+.037:n-.037;e.push([v,o-.04,v,l+.04,c-.04,h+.04])}else{let v=u<(o+l)/2?l+.037:o-.037;e.push([n-.04,v,s+.04,v,c-.04,h+.04])}}if(t.levels){let{gallery:n,hall:s}=t.rooms;for(let d of t.lockedDoorways??[])i(d,...(d[4]===n.level?n:s).position);let[[o,l,,c]]=n.bounds,{height:h}=t.levels[n.level-1];e.push([o,c+.093,l,c+.093,h-.01,h+3.61])}else{let n=t.rooms.hallway;for(let s of t.walls){let[o,l,c,h]=s;if(Math.abs(Math.min(l-o,h-c)-.1)>1e-5)continue;let d=(o+l)/2,u=(c+h)/2;n.bounds.some(([p,g,v,m])=>Math.abs(Math.min(d-p,g-d,u-v,m-u))<1e-5)&&i(s,...n.position)}}let r=new wi({color:1051915,side:mt}),a=xm(e,r);return a.name="door-backs",a.visible=!1,a}var Tr=[{id:"oak",name:"Дуб и глина",swatches:["#b07a4c","#a14a2c","#e6d9c6"],colors:{"oak-floor":"#ba9068",oak:"#bd9364",walnut:"#744a2c",plaster:"#f0ebe2",boucle:"#ece5d8",olive:"#676a55",terracotta:"#94603f",linen:"#ebe4d7",curtain:"#e6ddcf",stone:"#e2d6c3",marble:"#f4f1ec",rug:"#e0d6c5",tile:"#a3b0a3",clay:"#94664d",pot:"#c0ad94",deck:"#a88f74"}},{id:"milk",name:"Молоко и лён",swatches:["#dcc6a4","#8fa0a6","#f3eee4"],colors:{"oak-floor":"#dcc3a0",oak:"#dcc09a",walnut:"#cdb18b",plaster:"#f0ebe2",boucle:"#eee8dc",olive:"#93a3a8",terracotta:"#8aa0a8",linen:"#efe9df",curtain:"#ebe4d8",stone:"#ece6db",marble:"#f7f5f1",rug:"#e4dccd",tile:"#d9dcd6",clay:"#c9b8a4",pot:"#e0d6c7",deck:"#c0ad93"}},{id:"night",name:"Орех и графит",swatches:["#5a3a28","#2f3b3f","#a79a8a"],colors:{"oak-floor":"#75543f",oak:"#6f4e3a",walnut:"#3b302b",plaster:"#a9a094",boucle:"#a79c8c",olive:"#33454a",terracotta:"#93683a",linen:"#c3b8a7",curtain:"#8f8779",stone:"#a39c94",marble:"#6f6a68",rug:"#7f7a72",tile:"#57666a",clay:"#6b4a3b",pot:"#7f766b",deck:"#6d5a4a"}}];var Pb={penthouse:[{materials:/^(shell|ceiling|living)/,position:[-.45,6.85],sill:.45,isTurned:0,halfWidth:1.2,height:.66,halfDepth:.3,flameHalfLength:1.07,flameHalfDepth:.036,flameHeight:.38,lightPower:3.4},{materials:/^terrace-upper/,position:[15.67,7.798],sill:3.976,isTurned:0,halfWidth:0,height:0,halfDepth:0,flameHalfLength:0,flameHalfDepth:.15,flameHeight:.46,lightPower:1.1,zone:"fire-terrace"}]},hr=null,Sm=()=>{if(hr)return hr;let t=32,e=new Uint8Array(t*t*t*4),i=20261226;for(let r=0;r<e.length;r++){i=i+1831565813|0;let a=Math.imul(i^i>>>15,1|i);a=a+Math.imul(a^a>>>7,61|a)^a,e[r]=(a^a>>>14)>>>24}return hr=new ss(e,t,t,t),hr.format=ii,hr.minFilter=hr.magFilter=It,hr.wrapS=hr.wrapT=hr.wrapR=Ui,hr.needsUpdate=!0,hr},Lb=`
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
`,eu=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,Ib=`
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
    ${eu}
    gl_FragColor.a=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
  }
`,na;function Db(){return na||(na=new ni(Sm().image.data.subarray(0,16384*4),128,128),na.minFilter=na.magFilter=It,na.wrapS=na.wrapT=Ui,na.needsUpdate=!0),na}var Fb=`
  varying vec3 vLocalPosition;
  flat varying vec3 vCameraPoint;
  void main(){
    vLocalPosition=position;
    vCameraPoint=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,Ob=`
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
    ${eu}
  }
`,Nb=`
  attribute vec3 aShade;
  varying vec3 vLocalPosition,vShade;
  flat varying vec3 vCameraPoint;
  void main(){
    vLocalPosition=position;
    vShade=aShade;
    vCameraPoint=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,Ub=`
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
`,zb=`
  uniform float uCompress;
  varying float vAlpha;
  void main(){
    vec2 q=gl_PointCoord*2.-1.;
    float r=1.-dot(q,q);
    if(r<0.)discard;
    gl_FragColor=vec4(vec3(9.,3.4,.7)*vAlpha*r,1.);
    ${eu} gl_FragColor.a=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
  }
`;function Bb(t,e,i){let r=[],a=[],n=[],s=new Ah(1,0),o=s.getAttribute("position"),l=[],c=[];for(let m=0;m<o.count;m++){let f=[o.getX(m),o.getY(m),o.getZ(m)],x=l.findIndex(S=>Math.abs(S[0]-f[0])+Math.abs(S[1]-f[1])+Math.abs(S[2]-f[2])<1e-4);x<0&&(x=l.length,l.push(f)),c.push(x)}s.dispose();let h=new Li,d=new F,u=(m,f,x)=>{let S=r.length/3,_=e();h.set(e()*6,e()*6,e()*6);let b=t.halfWidth?.02*Math.exp(-f*f/.0055):.045*Math.exp(-(m*m+f*f)/.03),w=.75+e()*.6,T=.55+e()*.35;for(let y of l){let M=x*(.78+e()*.44);d.set(y[0]*w,y[1],y[2]).multiplyScalar(M).applyEuler(h),d.y*=T;let I=b+x*.28+d.y;r.push(m+d.x,Math.max(I,.001),f+d.z),a.push(_,d.y/x*.5+.5,0)}for(let y of c)n.push(S+y)},p=i?.052:.04,g=t.halfWidth?0:.35;if(t.halfWidth)for(let m=-t.halfWidth+.02;m<t.halfWidth-.015;m+=p)for(let f=-t.halfDepth+.03;f<t.halfDepth-.022;f+=p)u(m+(e()-.5)*p*.9,f+(e()-.5)*p*.9,p*(.55+e()*e()*.55));else for(let m=-g;m<g;m+=p)for(let f=-g;f<g;f+=p){let x=m+(e()-.5)*p*.9,S=f+(e()-.5)*p*.9;x*x+S*S<g*g&&u(x,S,p*(.55+e()*e()*.6))}if(t.halfWidth){let m=r.length/3,f=t.halfWidth-.086,x=.085,S=.0145;for(let[_,b]of[[-f,-x],[f,-x],[f,x],[-f,x]])r.push(_,S,b),a.push(0,0,1);for(let[_,b]of[[-f,-x],[f,-x],[f,x],[-f,x]])r.push(_,0,b),a.push(0,0,1);n.push(m,m+2,m+1,m,m+3,m+2);for(let _=0;_<4;_++){let b=(_+1)%4;n.push(m+_,m+b,m+4+b,m+_,m+4+b,m+4+_)}}let v=new ut;return v.setAttribute("position",new Be(r,3)),v.setAttribute("aShade",new Be(a,3)),v.setIndex(n),v}function Mm({renderer:t,layoutId:e,root:i,holder:r,materials:a,isPhone:n}){let s=Pb[e];if(!s?.length)return null;let o=matchMedia("(prefers-reduced-motion:reduce)").matches;i.children.forEach(x=>{x.userData.part==="raw:fire"&&(x.visible=!1)});let l=0,c={value:900},h=[],d=[],u=new Wi,p=new $e,g=new Qt,v={transparent:!0,depthWrite:!1,blending:fh,blendSrc:mh,blendDst:_o,blendEquation:Kr};s.forEach((x,S)=>{let _=S*77+5,b=()=>(_=_*16807%2147483647,_/2147483647),w=!x.halfWidth,T={value:37+S*4.7},y={value:new xt(x.flameHalfLength,x.flameHalfDepth,x.flameHeight,w?.17:.085)},M={value:new xt(1,0,0,0)},I={value:1},R={uCompress:pi,uTime:T,uFlameSize:y,uFlicker:M},D=new Bt;D.position.set(x.position[0],x.sill,-x.position[1]),x.isTurned&&(D.rotation.y=Math.PI/2),r.add(D);let B=[w?.24:x.halfWidth-.024,w?.5:Math.min(x.height-.03,x.flameHeight*1.38),w?.24:.075],U=new Ei(B[0]*2,B[1],B[2]*2);U.translate(0,B[1]/2,0);let N={SLICES:n?2:3,FLAME_BOX:`vec3(${B.map(pe=>pe.toFixed(3))})`,FLAME_GAIN:w?"(1.65)":"(2.1)",...w?{IS_BOWL:1}:{}},k=new Ke(U,new it({uniforms:{...R,uFlowMap:{value:Db()},uAmplitude:I},vertexShader:Fb,fragmentShader:Ib,defines:N,...v}));k.position.y=w?.045:.023,k.renderOrder=2;let W=new Ke(Bb(x,b,n),new it({uniforms:{...R,uNoiseMap:{value:Sm()}},vertexShader:Nb,fragmentShader:Ob})),j=n?3:6,V=new ut,H=new Float32Array(j*2);for(let pe=0;pe<j*2;pe++)H[pe]=b();V.setAttribute("position",new Be(new Float32Array(j*3),3)),V.setAttribute("aSeed",new gt(H,2));let q=new Rp(V,new it({uniforms:{...R,uPointScale:c},vertexShader:Ub,fragmentShader:zb,...v}));q.frustumCulled=!1,q.renderOrder=3;for(let pe of[W,k,q])pe.userData.part="fire",D.add(pe),pe.geometry.addEventListener("dispose",()=>fi(t,pe.material));let Y={uHomePosition:{value:r.position},uFireCenter:{value:new F(x.position[0],x.sill,-x.position[1])},uFireSize:{value:new xt(x.halfWidth,x.height,x.halfDepth,w?.06:x.flameHalfLength)},uFlicker:M,uFireColor:{value:new tt(1,.4,.115).multiplyScalar(x.lightPower*(w?3:1))},uFireTurned:{value:x.isTurned}};for(let pe in a){let de=a[pe];if(!x.materials.test(pe)||!/oak-floor|marble|rug|boucle|terracotta|linen|olive|walnut|deck|dark|stone/.test(pe))continue;let z=de.onBeforeCompile,$=de.customProgramCacheKey;de.customProgramCacheKey=()=>$()+",fire",de.onBeforeCompile=Q=>{z(Q),Object.assign(Q.uniforms,Y),Q.fragmentShader=Lb+Q.fragmentShader.replace("irradiance += lightMapIrradiance;","irradiance += lightMapIrradiance+fireLight(cameraPosition-vViewPosition*mat3(viewMatrix),inverseTransformDirection(normal,viewMatrix));")}}x.zone&&(D.visible=!1),h.push({place:x,flicker:M.value,amplitude:I,time:T,group:D,flame:k});let ie=x.isTurned?[B[2],B[0]]:[B[0],B[2]];d.push(new Qt(new F(x.position[0]-ie[0],x.sill,-x.position[1]-ie[1]),new F(x.position[0]+ie[0],x.sill+B[1],-x.position[1]+ie[1])))});function m(x,S){x.time.value=S;let _=.45*Math.sin(S*1.31)+.3*Math.sin(S*2.17+1.3)+.25*Math.sin(S*3.73+.6*Math.sin(S*.71));x.flicker.x=1+.13*_,x.flicker.y=x.place.flameHalfLength*(.045*Math.sin(S*.83)+.03*Math.sin(S*1.9+2)),x.amplitude.value=1+.1*_}for(let x of h)m(x,x.time.value);function f(x,S){x.updateMatrixWorld(),u.setFromProjectionMatrix(p.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse));let _=x.position.x-r.position.x,b=r.position.z-x.position.z,w=!1;for(let[T,y]of h.entries()){if(y.place.zone&&!y.enabled){y.active=!1;continue}let{position:M,isTurned:I,halfWidth:R,halfDepth:D}=y.place,B=I?Math.sign(_-M[0])*(D+.02):0,U=I?0:Math.sign(b-M[1])*(D+.02),N=k=>{if(!S)return!0;let W=M[0]+B+(I?0:k),j=M[1]+U+(I?k:0);if(e==="penthouse")return S([_,b,x.position.y-r.position.y],[W,j,y.place.sill+.23]);if(b<-.12&&j<-.12)return!0;if(b*j<0){let V=_+(W-_)*b/(b-j);return b>0?S([_,b],[V,.05]):S([V,.05],[W,j])}return S([_,b],[W,j])};y.active=u.intersectsBox(g.copy(d[T]).translate(r.position))&&(N(0)||N(-R*.88)||N(R*.88)),w||=y.active}return w}return{places:s,fires:h,get inView(){return h.some(x=>x.active)},step(x,S,_){if(!(!r.visible||!f(S,_)))for(let b of h)b.active&&m(b,b.time.value+Math.min(x,.1)*(o?.018:1))},prepareDraw(x,S,_){if(r.visible){f(S,_),c.value=x.domElement.height;for(let b of h)b.group.visible=b.active}},needsDraw(x,S,_){return x-l<(o?250:32)?!1:(l=x,f(S,_))},get time(){return h[0].time.value},set time(x){h.forEach((S,_)=>m(S,x+_*4.7))}}}var bm={living:["dining","study","terrace"],hall:["dining","study","toilet"],dining:["dining","back-kitchen","terrace"],kitchen:["dining","back-kitchen"],terrace:["terrace","dining"],"back-kitchen":["back-kitchen","dining"],"coat-room":["back-kitchen","dining"],study:["study","guest","toilet"],guest:["guest","guest-bathroom","toilet"],"guest-bathroom":["guest-bathroom","guest"],toilet:["toilet","study","guest"],"guest-lobby":["guest","guest-bathroom","toilet"],lobby:["study","guest","toilet"],gallery:["master","bedroom-2","cinema"],"master-lobby":["master","dressing"],master:["master","dressing","master-bathroom","fire-terrace"],dressing:["dressing","master","master-bathroom","gym"],"master-bathroom":["master-bathroom","master","dressing"],gym:["gym","sauna","dressing"],"gym-lobby":["gym","sauna","dressing"],sauna:["sauna","gym"],"gym-shower":["gym","sauna"],"bedroom-2":["bedroom-2","bedroom-3","fire-terrace"],"bedroom-3":["bedroom-3","bedroom-2","fire-terrace"],"bathroom-2":["bedroom-2"],"bathroom-3":["bedroom-3"],"lobby-2":["bedroom-2","cinema"],"lobby-3":["bedroom-3","cinema"],"upper-corridor":["bedroom-2","bedroom-3","cinema","fire-terrace"],cinema:["cinema","fire-terrace"],laundry:["cinema","fire-terrace"],"fire-terrace":["fire-terrace","cinema","bedroom-3"],"master-terrace":["fire-terrace","master"]},Hb=new Set(["living","hall","dining","kitchen","terrace","study","lobby","gallery"]);function wm({details:t,folder:e,isPhone:i,options:r,files:a,interior:n,stage:s,upload:o}){let l=new Set,c=t.zones,h=r.signal,d=n.textures,u=new Map,p=new Map,g=new Map,v=new Map;function m(j,V){for(let H of Object.values(n.materials))H.userData.group===j&&(H.uniforms.uLightmap.value=V)}function f(j,V){for(let H of Object.values(n.materials))H.uniforms.uColorMap.value===j&&(H.uniforms.uColorMap.value=V)}function x(j){for(let[V,H]of p)j.has(V)||(m(V,u.get(V)),H.dispose(),p.delete(V));for(let[V,H]of v)j.has(V)||(f(H,d[g.get(V).name]),H.dispose(),v.delete(V))}async function S(j,V,H,q=!1){let Y=await(q?a.loadLightmap:a.loadPicture)(j,r);return Y.colorSpace=V?Zt:ci,Y.wrapS=Y.wrapT=H?Ni:Ui,Y.anisotropy=q||i?4:8,Y.generateMipmaps=!0,Y}let _=i,b="living",w=null,T=!1,y=!1,M=0,I=()=>!y&&!h?.aborted,R=j=>e+"rooms/"+j+"/";async function D(j,V,H){let q=xn(V,h),Y=R(j),ie=await a.loadRoom(Y,r),pe=new Map;for(let he of Object.values(ie.materials))for(let[we,le]of[["map",1],["normalMap",0],["roughnessMap",0]]){let Ae=he[we];if(Ae&&!d[Ae]&&!pe.has(Ae)){let se=n.loadRoomMaterial?.(Ae);if(se){pe.set(Ae,se);continue}if(we!=="map")throw Error("Нет общей текстуры "+Ae);g.set(j,{name:Ae,clamp:he.clamp}),pe.set(Ae,S(Y+Ae+"-half.webp",le,he.clamp))}}let[de,z,...$]=await Promise.all([a.loadPackedGeometry(Y,ie.geometryBytes,r),S(Y+"light-"+j+"-quarter.webp",!0,!0,!0),...pe.values()]),Q=new Bt;try{await q();let he=0;for(let we of pe.keys()){let le=$[he++];await o(le,q),d[we]=le}await o(z,q),await n.addRoom(j,ie,z,de,Q),await q(),await s(Q,q,H),await q()}catch(he){Q.traverse(le=>le.geometry?.dispose()),n.discardRoomLight(j,z),z.dispose();let we=0;for(let le of pe.keys()){let Ae=$[we++];d[le]!==Ae&&Ae.dispose()}throw he}u.set(j,z),n.group.add(Q),Q.updateWorldMatrix(!0,!0),l.add(j),W.redraw?.(),await q()}async function B(j,V,H){let q=Object.keys(c).filter(Y=>t.rooms[c[Y]].level===j&&!l.has(Y));for(;q.length&&I();){let Y=bm[b]||[],ie=q.findIndex(z=>c[z]===b),pe=q.findIndex(z=>Y.includes(z)),[de]=q.splice(ie>=0?ie:pe>=0?pe:0,1);await k(c[de],V,H)}}function U(){if(!T||w||!I())return w;let j=M;return w=(async()=>{let V=new Set((bm[b]||[]).filter(ie=>l.has(ie))),H=Hb.has(b),q=()=>T&&j===M&&I()&&T.isNeeded();x(V),H||n.soften();let Y=[];for(let ie of V){p.has(ie)||Y.push({load:()=>S(R(ie)+"light-"+ie+(_?"-half":"")+".webp",!0,!0,!0),use(de){p.set(ie,de),m(ie,de),W.redraw?.()}});let pe=g.get(ie);pe&&!_&&!v.has(ie)&&Y.push({load:()=>S(R(ie)+pe.name+".webp",!0,pe.clamp),use(de){v.set(ie,de),f(d[pe.name],de)}})}Y.length&&q()&&await Lo(Y,{upload:o,nextFrame:T.nextFrame,isNeeded:q,signal:h}),(i||H&&!_)&&q()&&await n.sharpen(o,T.nextFrame,q,void 0,W.redraw)})().catch(V=>{I()}).finally(()=>{w=null,j!==M&&U()}),w}let N=new Map;function k(j,V,H){let q=Object.keys(c).find(Y=>c[Y]===j);if(!q||l.has(q))return Promise.resolve();if(!N.has(q)){let Y=D(q,V,H).finally(()=>N.delete(q));N.set(q,Y)}return N.get(q)}let W={loadLevel:B,readyGroups:l,loadEntrance:k,limitSharpness(j){_=i||j},setFocus(j){return b!==j&&(b=j,M++,U()),w},get isBusy(){return!!w},async sharpen(j,V){for(T={nextFrame:j,isNeeded:V},await U();w&&I()&&T;)await w},get sharpCount(){return p.size},soften(){T=!1,M++,x(new Set),n.soften()},dispose(){return y=!0,this.soften(),Promise.allSettled([...N.values(),w])}};return W}var kb=/^interior:(master|bedroom-2|bedroom-3|dressing|master-bathroom|fire-terrace|gym|sauna|cinema|guest|guest-bathroom|toilet|study|back-kitchen):/;async function Em({renderer:t,baseUrl:e,folder:i,layoutId:r,isPhone:a,details:n,options:s,files:o,interiorPromise:l,nextStep:c,drawBeforeShow:h}){let d=n.scale,u=ee=>n.levels[(ee[7]||1)-1].height,p=n.groups.filter(ee=>n.levelOf[ee]!==2),g={},v=async(ee,xe,ye)=>{let je=await o.loadLightmap(`${i}light-${ee}${xe}.webp`,ye);return je.colorSpace=Zt,je.channel=1,je.anisotropy=4,je.generateMipmaps=!0,je.onUpdate=()=>{je.onUpdate=null,je.image.close&&je.image.close()},je},m=ee=>o.readReflection(i+"reflections/"+ee+".webp",s),f=a?m("living"):null;f?.catch(()=>{});let[x,S]=await Promise.all([o.loadPackedGeometry(i,n.geometryBytes,s),Gf(e,a,n,o),...p.map(async ee=>{g[ee]=await v(ee,"-half",s)})]),_={};for(let ee in n.reflectionRooms)_[ee]={uRoomCenter:{value:new F},uRoomMin:{value:new F},uRoomMax:{value:new F}};let b={uDeckFloor:{value:24}},w=new Bt,T=new Bt,{materials:y,materialsByName:M,getMaterial:I,lampMaterials:R,mirror:D,glass:B,leafMaterial:U}=Vf({details:n,textures:S,lightmaps:g,roomBounds:_,deckUniforms:b,isPhone:a}),N=async(ee,xe,ye,je)=>{for await(let{part:ke,geometry:ft,lightUvs:ht}of Ao(ee,xe,s.signal)){_m(n,ke,ft);let zt;if(ke.group.startsWith("unlit"))zt=R[ke.material]||(ke.material==="mirror"?D:B);else if(ke.group.endsWith("-leaf")){let Ri=new Float32Array(ke.vertexCount*3);for(let yi=0;yi<ke.vertexCount;yi++){let Ai=Math.min(1.6,ht[yi*2]/65535*4)*1.9+.05;Ri[yi*3]=.105*Ai,Ri[yi*3+1]=.15*Ai,Ri[yi*3+2]=.055*Ai}ft.setAttribute("color",new gt(Ri,3)),zt=U}else zt=I(ke.group,ke.material);let oi=new Ke(ft,zt);zt===D&&je?.add(oi,ke),oi.userData.part=ke.group+":"+ke.material,(ke.group.startsWith("planter")?T:ye).add(oi)}};await N(x,n.parts.filter(ee=>ee.level===1),w),w.scale.setScalar(1/d);let k=new Sn;k.add(w);let W=mm(k,n.levels),j=await l;j&&(j.holder=k,k.add(j.group),w.children.forEach(ee=>{ee.userData.part.endsWith(":water")&&(ee.material=j.water,ee.onBeforeRender=(xe,ye,je)=>{j.setWaterTime(performance.now()/1e3%600),j.updateCamera(je)})}));let V=new Sr({color:"#0c1013",roughness:.02,metalness:0,transparent:!0,opacity:.1,depthWrite:!1,side:mt});k.add(Go(n.glass,V));let H=new Sr({color:"#191817",roughness:.4}),q=ym(n.closedDoorways,H);k.add(q);let Y=Vo(n);Y&&k.add(Y);let ie=n.levels.flatMap(ee=>zo(ee).map(xe=>[xe,ee.floor,ee.height])),pe=Array.from({length:ie.length},()=>{let ee=new Bt,xe=new Bt;return xe.scale.setScalar(1/d),xe.position.z=-6.2,T.children.forEach(ye=>{let je=new Ke(ye.geometry,ye.material);je.userData.part=ye.userData.part,xe.add(je)}),ee.add(xe),k.add(ee),ee}),de=Object.keys(n.reflectionRooms).filter(ee=>(n.reflectionRooms[ee][7]||1)===1),z=0,$=ee=>{ee!==z&&K?.stale(),z=ee;let xe=Et(ee),ye=11;k.position.set(0,xe,ye),b.uDeckFloor.value=ee;for(let je in _){let ke=n.reflectionRooms[je],ft=_[je],ht=xe+u(ke);ft.uRoomCenter.value.set(ke[0],ht+1.35,ye-ke[1]),ft.uRoomMin.value.set(ke[2],ht,ye-ke[5]),ft.uRoomMax.value.set(ke[3],ht+ke[6],ye-ke[4]+.05)}pe.forEach((je,ke)=>{let[ft,ht,zt]=ie[ke],[oi,Ri,yi]=wr(ft,ht,.36);je.position.set(oi,zt,Ri-ye),je.rotation.y=yi}),k.refreshPlacement()},Q={};for(let ee in Tr[0].colors)Q[ee]=new tt(Tr[0].colors[ee]);let he=()=>{for(let ee in Q)(M[ee]||[]).forEach(xe=>xe.color.copy(Q[ee]))};he();let we=0,le=-1,Ae=(ee,xe)=>{if(!(le===ee&&xe&&we<=0)){le=ee,j&&j.finish(ee,xe);for(let ye in Tr[ee].colors)Q[ye].set(Tr[ee].colors[ye]);if(j){for(let ye in Q)Q[ye].set(Tr[[0,2,1][ee]].colors[ye]);Q.walnut.setRGB(...n.interior.materials.walnut.tint).multiply(new tt(...[[1,1,1],[.42,.44,.47],[3.5,3.9,4.1]][ee]))}xe?(he(),we=0,K?.stale()):we=1}},se=ee=>{let xe=j?j.tick(ee):!1;if(we<=0)return xe;we-=ee*.7;let ye=1-Math.exp(-ee*6);for(let je in Q)(M[je]||[]).forEach(ke=>ke.color.lerp(Q[je],ye));return we<=0&&(he(),K?.stale()),!0},ae={},me={},Ce=ee=>a?128:ee==="bathroom"?512:256,Le=ee=>{ae[ee]=Qh(t,Ce(ee))},De=[...Object.values(M).flat(),D],Ne=(ee,xe)=>{ee.envMap||(ee.needsUpdate=!0),ee.envMap=xe},P=new Set,O=()=>{for(let ee in y){let xe=y[ee].userData.room;Ne(y[ee],ae[P.has(xe)||xe==="bathroom"?xe:"living"])}Ne(D,ae.bathroom||ae.living),Ne(B,ae.bathroom||ae.living),Ne(V,ae.living)};await c(),de.forEach(ee=>Le(ee)),O();function C(){let ee=new Set(de),xe=()=>de.forEach(ke=>ee.add(ke)),ye=null;return{renew:ke=>{if(ye&&ye.floor!==z&&(ye.target.dispose(),ye=null,xe()),!ye){let ui=ee.has("living")?"living":ee.values().next().value;if(!ui)return!1;let dr=n.reflectionRooms[ui],Gr=new pn(Ce(ui),or(t)),Fi=new Ih(.1,6e3,Gr);return ee.delete(ui),Fi.position.set(dr[0],k.position.y+u(dr)+1.35,k.position.z-dr[1]),Fi.coordinateSystem=t.coordinateSystem,Fi.updateCoordinateSystem(),Fi.updateMatrixWorld(!0),ye={room:ui,target:Gr,cubeCamera:Fi,face:0,floor:z},t.initRenderTarget(Gr),!0}let{room:ft,target:ht,cubeCamera:zt}=ye;if(ye.face>5)return me[ft]=ko(t,Ce(ft)).fromCubemap(ht.texture,me[ft]||null),ae[ft]=me[ft].texture,P.add(ft),ht.dispose(),ye=null,O(),!0;let oi=k.visible,Ri=Ti.uFloorStrength.value,yi=De.map(ui=>ui.envMapIntensity),Ai=t.getRenderTarget();return k.visible=!0,Ti.uFloorStrength.value=0,De.forEach(ui=>ui.envMapIntensity=.4),t.setRenderTarget(ht,ye.face),t.render(ke,zt.children[ye.face++]),t.setRenderTarget(Ai),De.forEach((ui,dr)=>ui.envMapIntensity=yi[dr]),k.visible=oi,Ti.uFloorStrength.value=Ri,!0},stale:xe,dispose(){ye?.target.dispose()},get pending(){return ee.size+(ye?1:0)},get living(){return ee.has("living")||ye?.room==="living"}}}let K=a?null:C(),ce=!1;async function _e(ee,xe,ye){if(ce||P.has(ee))return;let je=await(ye??m(ee));if(je)try{if(await xe(),ce)return;me[ee]=ko(t,128).fromCubemap(je),ae[ee]=me[ee].texture,P.add(ee),O()}finally{je.dispose()}}let{upload:A,pace:E,uploadGently:G}=wn(t,a),te=async ee=>{let xe=E(ee),ye=new Set,je=[...Object.values(g),...Object.values(y).flatMap(ke=>[ke.map,ke.normalMap])];for(let ke of je)ke&&!ye.has(ke.source)&&(ye.add(ke.source),await A(ke,xe));if(j){let ke=E(ee,5e5);await j.warm(ft=>A(ft,ft.userData.slices?xe:ke),ee)}},oe=async ee=>{await ee(),await te(ee),a&&await _e("living",ee,f)},fe=!1;async function Se(ee,xe,ye){await ye(ee),await xe(),await h([ee],()=>ce)}j&&n.zones&&(j.stream=wm({details:n,folder:i,isPhone:a,options:s,files:o,interior:j,stage:Se,upload:(ee,xe)=>A(ee,()=>xe())}));let X=async(ee,xe)=>{if(!(fe||!ve)){fe=!0;try{await j.stream.sharpen(ee,xe)}finally{fe=!1}}},be=()=>{j.stream.soften()},Pe=a?null:new At(4,4,{...or(t),generateMipmaps:!0,minFilter:ti}),He=new br,ge=[];w.children.forEach(ee=>{/oak-floor|rug|:deck/.test(ee.userData.part)&&ge.push(ee)}),j&&ge.push(...j.floorMeshes);function Ie(ee,xe){Pe&&(Pe.setSize(ee>>1,xe>>1),t.initRenderTarget(Pe),j?.resizeTableReflection(ee,xe))}function We(ee,xe,ye,je,ke){if(!Pe)return;let ft=k.position.y+et;if(xe.updateMatrixWorld(),xe.matrixWorld.elements[13]<ft+.05){Ti.uFloorStrength.value=0;return}Pe.setSize(je>>1,ke>>1),He.aim(xe,ft,Ti.uFloorMatrix.value),Ti.uFloorStrength.value=0,Ti.uFloorMap.value=null,ge.forEach(zt=>zt.visible=!1),ye.visible=!1;let ht=t.getRenderTarget();t.setRenderTarget(Pe),t.clear(),t.render(ee,He.camera),t.setRenderTarget(ht),ge.forEach(zt=>zt.visible=!0),ye.visible=!0,Ti.uFloorMap.value=Pe.texture,Ti.uFloorStrength.value=1}let et=0,dt=null,Z=null,ve=!1,Te=!1,Ve=n.levels?(ee,xe)=>dt??=(async()=>{let ye=xn(ee,s.signal);if(j?.stream&&await j.stream.loadLevel(1,ye,xe),!Te){let[je]=await Promise.all([o.loadPackedGeometry(i+"upper-level/",n.upperGeometryBytes,s),...n.groups.filter(ht=>n.levelOf[ht]===2).map(async ht=>{g[ht]??=await v(ht,"-half",s)})]),ke=new Bt;Z=ke,ke.scale.setScalar(1/d),ke.visible=!1,await N(je,n.parts.filter(ht=>ht.level===2),ke,j?.mirrors),k.add(ke),he();for(let ht of Object.values(M).flat())De.includes(ht)||De.push(ht);await ye(),Object.keys(n.reflectionRooms).filter(ht=>n.reflectionRooms[ht][7]===2).forEach(ht=>{de.includes(ht)||(de.push(ht),Le(ht))}),O(),await ye();for(let ht of n.groups.filter(zt=>n.levelOf[zt]===2))await G(g[ht],ye);await Se(ke,ye,xe),ke.updateMatrixWorld(!0),ke.children.forEach(ht=>{/oak-floor|rug|:deck/.test(ht.userData.part)&&ge.push(ht)}),ke.visible=!0,Z=null,Te=!0}if(j?.stream&&await j.stream.loadLevel(2,ye,xe),q.visible=!1,ve=!0,K?.stale(),a)for(let je of de){if(ce)return;try{await _e(je,ye)}catch{}}})().catch(ye=>{throw Z&&(Z.removeFromParent(),Z.traverse(je=>je.geometry?.dispose()),Z=null),dt=null,ye}):null,Xe=async()=>{ce=!0,k.removeFromParent(),await Promise.allSettled([j?.stream?.dispose(),dt]),j&&j.dispose(),K?.dispose(),k.traverse(ee=>ee.geometry&&ee.geometry.dispose()),fi(t,W),fi(t,V),Y&&fi(t,Y.material),fi(t,H),Object.values(y).forEach(ee=>{ee.map&&ee.map.dispose(),ee.normalMap&&ee.normalMap.dispose(),fi(t,ee)}),Object.values(g).forEach(ee=>ee.dispose()),Object.values(me).forEach(ee=>ee.dispose()),Pe&&Pe.dispose()};j&&await new Promise(ee=>setTimeout(ee));let Re=Mm({renderer:t,layoutId:r,root:w,holder:k,materials:y,isPhone:a});if(j&&Re){j.setFireFlicker(Re.fires[0].flicker);for(let ee of Re.fires)ee.place.zone&&Object.defineProperty(ee,"enabled",{get:()=>!!j.stream?.readyGroups.has(ee.place.zone)})}let ze=j?(ee,xe,ye,je,ke)=>{Ti.uFloorMap.value=null,j.setFloorReflection(Ti),j.setRawColor(1),We(ee,xe,ye,je,ke),j.setRawColor(0),j.setFloorReflection(Ti),j.renderTableReflection(ee,xe,k,je,ke)}:We;return{mirrors:j?.mirrors,stream:j?.stream,async prepareEntrance(ee,xe,ye){j.stream.setFocus(ee),await j.stream.loadEntrance(ee,xe,ye)},get isComplete(){return ve&&!j.stream.isBusy},isHiddenInFlight:(ee,xe)=>kb.test(ee)&&!ee.startsWith(`interior:${xe}:`),cacheLimit:2,fire:Re,root:k,doorBacks:Y,loadUpperLevel:Ve,get upperLevelReady(){return ve},set reflectionHeight(ee){et=ee},layoutId:r,details:n,finish:Ae,tick:se,reflections:K,warm:oe,sharpen:X,soften:be,reflect:ze,resizeReflections:Ie,place:$,dispose:Xe,get full(){return j.full+j.stream.sharpCount},get finishIndex(){return le},get floor(){return z}}}var Wo=(t,e)=>{let[i,r,a,n]=lr(t);return[i+a*e,11-r-n*e]};function vs(t){if(t.facesCity)return hi[t.layoutId].span;let e=[...t.glass,t.portal].flatMap(([a,n,s,o])=>[[a,n],[s,o]]),i=Math.max(...e.map(a=>a[1]));if(t.entry.position[0]>0)return[Math.min(...e.map(n=>n[0]))+10,20+1.5*Math.PI+i-3];let r=Math.max(...e.map(a=>a[0]));return[3-i-1.5*Math.PI,r+10]}function tu(t,e){let[i,r]=vs(t),a=[],n=[];for(let s=0;s<=150;s++){let o=i+(r-i)*s/150;a.push(Wo(o,Dt(o,e)-.13)),n.unshift(Wo(o,0))}return a.concat(n)}function Tm(t,e){let i=tu(t,e),r=0,a=i.at(-1);for(let[n,s]of i)r+=a[0]*s-a[1]*n,a=[n,s];return Math.round(Math.abs(r)/2)}function Rm(t,e,i){let r=new Sn;i.group.position.z=-11,r.add(i.group),i.holder=i.group;let a=new it({transparent:!0,depthWrite:!1,side:mt,uniforms:{uSmoke:{value:+!!e.hasSmokedPartition}},vertexShader:`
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
    `}),n=e.facesCity?new wi({color:8942951}):new Sr({color:2762016,roughness:.52}),s=Go(e.glass,a),o=s.geometry.attributes.position,l=new Float32Array(o.count);for(let u of e.facesCity?e.ribbedGlass:[])l.fill(1,4*u,4*u+4);s.geometry.setAttribute("aRib",new gt(l,1)),r.add(s);let c=(u,p,g,v,m)=>{let[f,x]=u,[S,_]=p,b=new Ke(new Ei(Math.hypot(S-f,_-x)+.025,v,m),n);return b.position.set((f+S)/2,g,-(x+_)/2),b.rotation.y=Math.atan2(_-x,S-f),r.add(b),b};for(let[u,p,g,v,,m]of[...e.glass,e.portal])if(!(m<(e.facesCity?3.1:3))){if(e.facesCity){c([u,p],[g,v],3.195,.23,.21),c([u,p],[g,v],-.027,.088,.21);continue}c([u,p],[g,v],3.19,.18,.16),c([u,p],[g,v],-.018,.046,.16)}let h=gm(t,r,vs(e),Wo,e);function d(u){r.position.set(0,Et(u),11),h.place(u),r.refreshPlacement()}return{holder:r,place:d,dispose(){fi(t,a),fi(t,n),h.dispose()}}}async function Am({renderer:t,layoutId:e,isPhone:i,details:r,interiorPromise:a}){let{upload:n}=wn(t,i),s=await a,o=Rm(t,r,s),l,c=Vo(r);c&&o.holder.add(c);let h=!1,d=p=>s.warm(g=>n(g,p),p),u=async(p,g,v)=>{if(!(i||h)){h=!0;try{await s.sharpen(m=>n(m,p),p,g,v)}finally{h=!1}}};return{layoutId:e,details:r,root:o.holder,doorBacks:c,warm:d,sharpen:u,soften:s.soften,tick:s.tick,place(p){p!==l&&(l=p,o.place(p))},get floor(){return l},sharedMaps:s.sharedMaps,get full(){return s.full},prepareEntrance:async()=>{},mirrors:s.mirrors,resizeReflections(){},isComplete:!0,upperLevelReady:!1,isHiddenInFlight:()=>!1,finishIndex:0,finish(){},reflect(){},dispose(){o.holder.removeFromParent(),o.holder.traverse(p=>p.geometry?.dispose()),c&&fi(t,c.material),o.dispose(),s.dispose()}}}var Gb=(t,e,[i,r,a,n])=>{let[s,o]=[0,1];for(let[l,c,h,d]of[[t[0],e[0],i,r],[t[1],e[1],a,n]]){if(Math.abs(c-l)<1e-9){if(l<=h||l>=d)return!1;continue}let u=(h-l)/(c-l),p=(d-l)/(c-l);s=Math.max(s,Math.min(u,p)),o=Math.min(o,Math.max(u,p))}return s<o},Xo=(t,e,i)=>Math.sign((e[0]-t[0])*(i[1]-t[1])-(e[1]-t[1])*(i[0]-t[0])),Vb=(t,e,[i,r,a,n])=>{let[s,o]=[[i,r],[a,n]];return Xo(s,o,t)*Xo(s,o,e)<0&&Xo(t,e,s)*Xo(t,e,o)<0},jo=(t,e)=>{let i=(r,a,n)=>r<n+.5&&a>n+.5;return(r,a,n)=>t.some(s=>i(s[5]??0,s[6]??3,n)&&Gb(r,a,s))||e.some(s=>i(s[4],s[5],n)&&Vb(r,a,s))};var Wb=(t,e,[i,r,a,n])=>{let[s,o]=[a-i,n-r],l=((t-i)*s+(e-r)*o)/(s*s+o*o||1),c=Math.max(0,Math.min(1,l));return Math.hypot(t-i-c*s,e-r-c*o)},qo=(t,e)=>(i,r,a)=>t.some(([n,s,o,l,,c=0,h=3])=>Math.abs(Math.max(n-i,i-s,o-r,r-l,c-a,a-h))<.015)||e.some(n=>a>n[4]-.08&&a<n[5]+.08&&Wb(i,r,n)<.08);var Yo=t=>Math.max(1.1,t+.15),Zo=t=>t*1.6+1.5;function $o(t,e,i,r,a,n,s,o,l,c){i=Math.max(0,Math.min(a-1,i)),r=Math.max(0,Math.min(n-1,r));let h=1/0,d=1/0,u;for(let p=0;p<Math.max(a,n);p++){let g=i-p,v=i+p;for(let m=Math.max(0,r-p);m<=Math.min(n-1,r+p);m++){let f=Math.abs(m-r)===p?1:2*p;for(let x=g;x<=v;x+=f){if(x<0||x>=a)continue;let S=m*a+x;if(!l(S))continue;let _=o(S),b=(_[0]-t)**2+(_[1]-e)**2;b>h||(c?.(_)&&(b+=1e6),(b<h||b===h&&S<d)&&(h=b,d=S,u=_))}}if(h<(p*s)**2)break}return u}var iu=class{costs=[];values=[];get size(){return this.costs.length}put(e,i){let{costs:r,values:a}=this,n=r.length;for(;n;){let s=n-1>>1;if(r[s]<=e)break;r[n]=r[s],a[n]=a[s],n=s}r[n]=e,a[n]=i}take(){let{costs:e,values:i}=this,[r]=i,a=e.pop(),n=i.pop(),s=e.length;if(s){let o=0;for(;;){let l=2*o+1;if(l>=s||(l+1<s&&e[l+1]<e[l]&&l++,e[l]>=a))break;e[o]=e[l],i[o]=i[l],o=l}e[o]=a,i[o]=n}return r}},Xb=1.6,Cm=.07,jb=5,qb=.5;function Ko(t){let e=new Float32Array(t.size),i=new Int32Array(t.size),r=new Uint8Array(t.size),a=(h,d)=>{let u=Math.hypot(d[0]-h[0],d[1]-h[1])||1,p=-(d[1]-h[1])/u*Cm,g=(d[0]-h[0])/u*Cm,v=(m,f)=>[m[0]+f*p,m[1]+f*g,m[2]];return[0,1,-1].every(m=>t.clearStep(v(h,m),v(d,m),h[2]))},n=(h,d,u)=>{let p=d+1,g=h.length;for(let v=2;p===d+v/2&&d+v<h.length;v*=2)u(h[d],h[d+v])?p=d+v:g=d+v;if(g===h.length&&u(h[d],h.at(-1)))return h.length-1;for(;g-p>1;){let v=p+g>>1;u(h[d],h[v])?p=v:g=v}return p},s=h=>{let d=[h[0]],u=(p,g)=>p[2]===g[2]&&t.clearStep(p,g,p[2]);for(let p=0;p<h.length-1;){let g=n(h,p,(v,m)=>v[2]===m[2]&&a(v,m));g===p+1&&(g=n(h,p,u)),d.push(h[g]),p=g}return d},o=(h,d,u)=>{r.fill(0);let p=new iu;for(r[h]=1,e[h]=0,p.put(d(h),h);p.size;){let g=p.take();if(u(g))return g;r[g]!==2&&(r[g]=2,t.neighbors(g,(v,m)=>{let f=e[g]+m*(t.isCrowded(v)?Xb:1);r[v]&&f>=e[v]-1e-5||(r[v]||=1,e[v]=f,i[v]=g,p.put(f+d(v),v))}))}return-1};return{findPath:(h,d,u,p,g)=>{if(u===p)return[h,d];if(o(u,g,m=>m===p)<0)return null;let v=[d];for(let m=i[p];m>=0&&m!==u;m=i[m])v.push(t.pointOf(m));return v.push(h),s(v.reverse())},findPlace:(h,d,{isSuitable:u,isSeen:p,limit:g,remoteness:v})=>{if(u(h))return h;let m=[],f=w=>m.every(([T,y])=>Math.hypot(T-w[0],y-w[1])>qb),x=w=>(m.push(w),p(w)),S=d,_=v(h),b;if(o(d,()=>0,w=>{if(e[w]>g)return!0;let T=t.pointOf(w);if(u(T))return _>0&&(S=w),_=0,f(T)&&x(T)&&(b=T),!!b||m.length===jb;if(_===0)return!1;let y=v(T);return y<_&&(S=w,_=y),!1}),b)return b;m.length=0;for(let w=S;w>=0&&w!==d;w=i[w]){let T=t.pointOf(w);if(f(T)&&x(T))return T}return S===d?h:t.pointOf(S)}}}function Jo(t,e,i){return(r,a,n)=>{let[s,o]=t(r[0],r[1]),[l,c]=t(a[0],a[1]),h=a[2]??n,d=l-s,u=c-o;if(!Number.isFinite(d)||!Number.isFinite(u))return!1;let p=Math.sign(d),g=Math.sign(u),v=Math.floor(s),m=Math.floor(o);if(!e(v,m,n))return!1;for(;v!==Math.floor(l)||m!==Math.floor(c);){let f=v===Math.floor(l)?1/0:(v+(p>0?1:0)-s)/d,x=m===Math.floor(c)?1/0:(m+(g>0?1:0)-o)/u;if(Math.abs(f-x)<1e-9&&(!e(v+p,m,n)||!e(v,m+g,n))||(f<=x&&(v+=p),x<=f&&(m+=g),i&&n!==h&&(n=i(v,m,n)),!e(v,m,n)))return!1}return n===h}}var Pm=([t,e,i,r],a,n)=>a>=t&&a<=e&&n>=i&&n<=r,ru=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1]),sa=new Map;function Lm(t,e){let i=t.entry.position.join()+":"+e;if(!sa.has(i)){let r=Fm(t,e),a=r.next();for(;!a.done;)a=r.next();Im(i,a.value)}return sa.get(i)}function Im(t,e){sa.size>3&&sa.delete(sa.keys().next().value),sa.set(t,e)}var Qo=new Map;function Dm(t,e,i){let r=t.entry.position.join()+":"+e;if(sa.has(r))return Promise.resolve();if(!Qo.has(r)){let a=Yb(r,t,e,i);Qo.set(r,a.finally(()=>Qo.delete(r)))}return Qo.get(r)}async function Yb(t,e,i,r){let a=Fm(e,i),n=performance.now(),s=a.next();for(;!s.done;)performance.now()-n>4&&(await r(),n=performance.now()),s=a.next();sa.has(t)||Im(t,s.value)}function*Fm(t,e){let{step:i,width:r,left:a,top:n,runs:s}=t.grid,o=Math.ceil((n+7)/i),l=r+280,c=new Uint8Array(o*l),h=(Y,ie)=>Math.floor((n-ie)/i)*l+Math.floor((Y-a)/i)+140,d=Y=>[a+(Y%l-139.5)*i,n-(Math.floor(Y/l)+.5)*i];for(let Y=0;Y<s.length;Y+=2)for(let ie=s[Y];ie<s[Y+1];ie++)c[Math.floor(ie/r)*l+ie%r+140]=1;let[u,p]=vs(t),g=aa(e).map(Y=>!t.facesCity&&Y>Qe/2?Y-Qe:Y).filter(Y=>Y>=u-1&&Y<=p+1).map(Y=>{let[ie,pe,de]=wr(Y,e,.36),z=.86*Math.abs(Math.cos(de))+.21*Math.abs(Math.sin(de)),$=.86*Math.abs(Math.sin(de))+.21*Math.abs(Math.cos(de));return[ie-z,ie+z,11-pe-$,11-pe+$]}),v=t.facesCity?t.obstacles.filter(Y=>Y[2]>22):[],[m,f,x,S]=t.portal,_=[Math.min(m,x)+.14,Math.max(m,x)-.14,Math.min(f,S)-.43,Math.max(f,S)+.43];for(let Y=0;Y<o;Y++){Y%16===0&&(yield);for(let ie=0;ie<l;ie++){let pe=Y*l+ie,de=a+(ie-139.5)*i,z=n-(Y+.5)*i;if(Pm(_,de,z)){c[pe]=1;continue}let $=t.facesCity?22-z:z;if(Math.abs(de)<10&&$>0||Math.abs(de)<13&&$>3)continue;let Q=Math.abs(de)<=10?-$:$>=3?Math.abs(de)-13:Math.hypot(Math.abs(de)-10,3-$)-3;if(Q<.24||Q>7)continue;let he=de>10,we=he?20+(z>=3?z-3+1.5*Math.PI:3*Math.atan2(de-10,3-z)):de>=-10?de+10:z>=3?3-z-1.5*Math.PI:3*Math.atan2(de+10,3-z),le=()=>he?Qe/2-($>=3?1.5*Math.PI+$-3:3*Math.atan2(de-10,3-$)):Qe/2+20-(de>=-10?de+10:$>=3?3-$-1.5*Math.PI:3*Math.atan2(de+10,3-$)),Ae=t.facesCity?le():we;Ae<u+.25||Ae>p-.25||Q>Dt(Ae,e)-.4||[...g,...v].some(([se,ae,me,Ce])=>de>se-.2&&de<ae+.2&&z>me-.2&&z<Ce+.2)||(c[pe]=2)}}let b=new Int32Array(c.length),w=h(...t.entry.position);b[0]=w,c[w]|=4;for(let Y=0,ie=1;Y<ie;Y++){Y%2e4===0&&(yield);let pe=b[Y];for(let de of[pe-1,pe+1,pe-l,pe+l])!c[de]||c[de]&4||(c[de]|=4,b[ie++]=de)}for(let Y=0;Y<c.length;Y++)c[Y]=c[Y]&4?c[Y]&3:0;let T=(Y,ie)=>Y>=-20&&Y<20&&ie<=n&&ie>=-7&&!!c[h(Y,ie)],y=(Y,ie,pe)=>{if(T(Y,ie))return[Y,ie];let de=Math.floor((Y-a)/i)+140,z=Math.floor((n-ie)/i);return $o(Y,ie,de,z,l,o,i,d,$=>c[$],pe)},M=(Y,ie)=>{let pe=Math.ceil(ru(Y,ie)/.005);for(let de=1;de<=pe;de++)if(!T(Y[0]+(ie[0]-Y[0])*de/pe,Y[1]+(ie[1]-Y[1])*de/pe))return!1;return!0},I=Jo((Y,ie)=>[(Y-a)/i,(n-ie)/i],(Y,ie)=>c[ie*l+Y+140]),R,D=()=>{let Y=Math.max(1,Math.round(.12/i)),ie=new Uint8Array(c.length);for(let pe=Y*l;pe<c.length-Y*l;pe++)ie[pe]=c[pe]&&!(c[pe-Y]&&c[pe+Y]&&c[pe-Y*l]&&c[pe+Y*l]);return ie},B=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]],{findPath:U,findPlace:N}=Ko({size:c.length,clearStep:I,pointOf:d,isCrowded:Y=>R[Y],neighbors(Y,ie){for(let[pe,de]of B){let z=Y+pe+de*l;!c[z]||pe&&de&&!(c[Y+pe]&&c[Y+de*l])||ie(z,pe&&de?Math.SQRT2:1)}}}),k=(Y,ie)=>{let pe=y(...ie);R??=D();let de=h(...pe),z=de%l,$=Math.floor(de/l),Q=he=>Math.hypot(he%l-z,Math.floor(he/l)-$);return U(Y,pe,h(...Y),de,Q)},W=jo(t.walls,t.glass),j=(Y,ie,pe)=>Math.abs(pe)>.12?null:y(Y,ie,de=>W([Y,ie],de,0))??null,V=qo(t.walls,[...t.glass,t.portal]),H=(Y,ie,pe,de,z)=>{if(V(ie,pe,de))return null;let $=le=>W([ie,pe],le,0),Q=y(ie,pe,$),he=Yo(ru(Q,[ie,pe]));R??=D();let we=le=>ru(le,[ie,pe]);return N(Y,h(...y(...Y)),{isSuitable:le=>we(le)<=he&&!$(le),isSeen:z,limit:Zo(we(Y))/i,remoteness:le=>Math.max(1.1,we(le))})};function q(Y,ie){if(c[h(Y,ie)]===2||ie<0||t.facesCity&&ie>22)return"terrace";for(let[pe,de]of Object.entries(t.rooms))if(de.bounds.some(z=>Pm(z,Y,ie)))return pe;return"living"}return{findPath:k,roomAt:q,nearestFree:y,standAt:j,placeNear:H,isFree:T,isClear:M,clearStep:I,isVisible:M,planters:g,closedRooms:[],outline:tu(t,e)}}var Om=1.5*Math.PI,jt=.2,mi=.2,gi=2,Zb=.6,Nm=.15,Um=.35;function nu(t,e){if(Math.abs(t)<=10&&e<3)return[(t+10+Qe)%Qe,-e];if(e>=3)return t<0?[Qe-Om-(e-3),-t-13]:[20+Om+(e-3),t-13];let i=Math.abs(t)-10,r=Math.atan2(i,3-e);return[t>0?20+3*r:Qe-3*r,Math.hypot(i,3-e)-3]}var $b=(t,e,i,r,a,n)=>{let s=a-i,o=n-r,l=Math.max(0,Math.min(1,((t-i)*s+(e-r)*o)/(s*s+o*o||1)));return Math.hypot(t-i-l*s,e-r-l*o)},tl=new WeakMap,zm=new WeakMap,Bm=t=>{let e=zm.get(t);e||zm.set(t,e=Kb(t));let i=e.next();return i.done&&tl.set(t,i.value),i.done};function Hm(t){for(;!tl.has(t);)Bm(t);let e=tl.get(t);return e.currentZone=0,e}async function su(t,e){let i=performance.now();for(;!tl.has(t)&&!Bm(t);)performance.now()-i>3&&(await e(),i=performance.now())}function*Kb(t){let e=t.levels,i=t.stair,r=Math.floor(Math.min(...e.map(P=>P.x[0]))/jt)*jt,a=Math.floor(Math.min(...e.map(P=>P.y[0]))/jt)*jt,n=Math.ceil((Math.max(...e.map(P=>P.x[1]))-r)/jt),s=Math.ceil((Math.max(...e.map(P=>P.y[1]))-a)/jt),o=n*s,l=new Uint8Array(o*3).fill(1),c=(P,O)=>[Math.floor((P-r)/jt+1e-6),Math.floor((O-a)/jt+1e-6)],h=(P,O)=>[r+(P+.5)*jt,a+(O+.5)*jt],d=i.x,u=[Math.round((i.y[0]-a)/jt)*jt+a,Math.ceil((i.y[1]-a)/jt-1e-6)*jt+a],p=(d[0]+d[1])/2,g=(d[1]-d[0])/2-.22,v=P=>O=>(O[4]||1)===P,m=(P,O)=>P>d[0]&&P<d[1]&&O>u[0]&&O<u[1],f=[],x=t.lockedDoorways??[],S=e.flatMap((P,O)=>Mn(P).map(({start:C,end:K,y:ce})=>[Math.min(C,K),Math.max(C,K),ce-gs,ce+gs,O+1,P.height,P.height+Uo])),_=t.walls.concat(x,S),b=t.walkGrid?.columns===n&&t.walkGrid.rows===s&&JSON.stringify(t.walkGrid.doors??[])===JSON.stringify(x)?atob(t.walkGrid.cells):null;if(b)for(let P=0;P<o*3;P++)l[P]=b.charCodeAt(P>>3)>>(P&7)&1;for(let[P,O]of e.entries()){let C=P+1,K=_.filter(v(C)),ce=t.obstacles.filter(v(C)),_e=(t.windowObstacles||[]).filter(v(C)),A=t.glass.filter(fe=>fe[6]===C&&fe[4]<=O.height+1),E=zo(O).map(fe=>wr(fe,O.floor,.36)).map(([fe,Se,X])=>[fe,11-Se,X]);f.push(E);let G=O.void,te=O.cutout,oe=b?Math.max(0,c(0,O.innerDepth-2)[1]):0;for(let fe=oe;fe<s;fe++){yield;for(let Se=0;Se<n;Se++){let[X,be]=h(Se,fe);if(b&&Math.abs(X)<=13)continue;let[Pe,He]=nu(X,be),ge;if(He>0){let Ie=Dt(Pe,O.floor);if(ge=He>Ie-.55||Aa(O,X,be),te){let We=Pe>Qe/2?Pe-Qe:Pe;ge=ge||We>te[0]-mi&&We<te[1]+mi}for(let[We,et,dt]of E)if(!ge){let Z=(X-We)*Math.cos(dt)+(be-et)*Math.sin(dt),ve=(be-et)*Math.cos(dt)-(X-We)*Math.sin(dt);ge=Math.abs(Z)<.95&&Math.abs(ve)<.4}}else ge=be>O.innerDepth-.1,G&&(ge=ge||X>G[0]-mi*.9&&X<G[1]+(be>G[3]-.01?0:mi)&&be<G[3]+mi*.9);if(!ge){for(let Ie of K)if(X>Ie[0]-mi&&X<Ie[1]+mi&&be>Ie[2]-mi&&be<Ie[3]+mi){ge=!0;break}}if(!ge)for(let Ie of _e)X>Ie[0]-mi&&X<Ie[1]+mi&&be>Ie[2]-mi&&be<Ie[3]+mi&&(ge=!0);if(!ge){for(let Ie of ce)if(X>Ie[0]-.095&&X<Ie[1]+.095&&be>Ie[2]-.095&&be<Ie[3]+.095){ge=!0;break}}if(!ge){for(let Ie of A)if($b(X,be,Ie[0],Ie[1],Ie[2],Ie[3])<mi){ge=!0;break}}!ge&&P===0&&(ge=X>d[0]-mi*.6&&X<d[1]+mi&&be>u[0]&&be<i.clearanceEnd),l[P*o+fe*n+Se]=ge?1:0}}}if(!b)for(let P=0;P<s;P++)for(let O=0;O<n;O++){let[C,K]=h(O,P);K>u[0]&&K<u[1]&&Math.abs(C-p)<g&&(l[gi*o+P*n+O]=0)}let w=(P,O,C,K)=>{let ce=h(O,C)[1];return P===0&&K===1&&Math.abs(ce+jt/2-u[0])<.01||P===1&&K===-1&&Math.abs(ce-jt/2-u[1])<.01?gi:P===gi&&K===-1&&Math.abs(ce-jt/2-u[0])<.01?0:P===gi&&K===1&&Math.abs(ce+jt/2-u[1])<.01?1:-1},T=(P,O)=>{let C=P/o|0,K=P%o,ce=K%n,_e=K/n|0,A=C*o;for(let E=-1;E<2;E++)for(let G=-1;G<2;G++){if(!G&&!E)continue;let te=ce+G,oe=_e+E;if(te<0||oe<0||te>=n||oe>=s||G&&E&&(l[A+_e*n+te]||l[A+oe*n+ce]))continue;let fe=A+oe*n+te,Se=G?-1:w(C,ce,_e,E);Se>=0&&(fe=Se*o+oe*n+te),l[fe]||O(fe,Math.hypot(G,E))}},y=P=>{let[O,C]=c(P[0],P[1]);return O<0||C<0||O>=n||C>=s?-1:P[2]*o+C*n+O},M=(P,O,C)=>C===gi?O<=u[0]?0:O>=u[1]?1:gi:m(P,O)&&(C!==0||O<i.clearanceEnd)?gi:C,I=(P,O,C)=>{let K=y([P,O,C]);return K>=0&&!l[K]};if(!b){let P=y([...t.rooms.living.position,0]),O=new Uint8Array(o*3),C=[P];for(O[P]=1;C.length;)T(C.pop(),K=>{O[K]||(O[K]=1,C.push(K))});for(let K=0;K<o*3;K++)O[K]||(l[K]=1)}let R=P=>{let O=K=>Math.max(0,Math.min(1.8,K*.6206896551724138)),C=0;for(let K=-4;K<=4;K++)C+=O(P+K*.085-.86)+O(P+K*.085-4.57);return C/9},D=(P,O,C)=>C===gi?R(O):N(P,O,C)+U(P,O,C);function B(P,O,C){return P>d[0]-.1&&P<d[1]+.1&&O>.42&&O<7.98&&(C!==0||O<i.clearanceEnd)?R(O):D(P,O,C)}function U(P,O,C){if(C===1&&P>5.33&&P<7.6&&O>8.85){let K=Math.max(0,Math.min(1,(O-8.91)/.77))*Math.max(0,Math.min(1,(7.58-P)/.49));return .32*K*K*(3-2*K)}return 0}function N(P,O,C){let K=e[C].height;if(C===1?O<u[1]-.85:O>u[0]+.85)return K;let ce=Math.max(0,Math.min(1,(.96-Math.abs(P-p))/.65));return K+(R(O)-K)*ce*ce*(3-2*ce)}let k=(P,O,C)=>{let K=Math.hypot(O[0]-P[0],O[1]-P[1]),ce=Math.max(1,Math.ceil(K/.025)),_e=-(O[1]-P[1])/(K||1)*.03,A=(O[0]-P[0])/(K||1)*.03;for(let E=0;E<=ce;E++){let G=P[0]+(O[0]-P[0])*E/ce,te=P[1]+(O[1]-P[1])*E/ce;if(!I(G,te,C)||E>0&&E<ce&&(!I(G+_e,te+A,C)||!I(G-_e,te-A,C)))return!1}return!0},W=(P,O,C=Ne.currentZone,K)=>{if(I(P,O,C))return[P,O,C];let[ce,_e]=c(P,O),A=$o(P,O,ce,_e,n,s,jt,E=>h(E%n,Math.floor(E/n)),E=>!l[C*o+E],K);return A?[...A,C]:null},j=new Map;for(let[P,O,C,K,ce]of x){let _e=(P+O)/2,A=(C+K)/2;for(let[E,G]of Object.entries(t.rooms)){if(G.level!==ce||I(...G.position,ce-1))continue;G.bounds?.some(([oe,fe,Se,X])=>Math.max(oe-_e,_e-fe,Se-A,A-X)<mi)&&j.set(E,W(_e,A,ce-1))}}function V(P,O,C){for(let[K,ce]of j){let _e=t.rooms[K];if(_e.level===C+1&&_e.bounds.some(([A,E,G,te])=>P>=A&&P<=E&&O>=G&&O<=te))return ce}return null}let H=P=>l[P-1]||l[P+1]||l[P-n]||l[P+n],q=Jo((P,O)=>[(P-r)/jt+1e-6,(O-a)/jt+1e-6],(P,O,C)=>l[C*o+O*n+P]===0,(P,O,C)=>M(...h(P,O),C)),{findPath:Y,findPlace:ie}=Ko({size:o*3,neighbors:T,isCrowded:H,clearStep:q,pointOf:P=>{let O=P%o;return[...h(O%n,O/n|0),P/o|0]}});function pe(P,O){let C=P[2]??(P.level?P.level-1:Ne.currentZone),K=O[2]??(O.level?O.level-1:Ne.currentZone);if(e[K]&&Aa(e[K],O[0],O[1])||V(P[0],P[1],C)||V(O[0],O[1],K)||(P=W(P[0],P[1],C),O=W(O[0],O[1],K),!P||!O))return null;let ce=y(P),_e=y(O),[A,E]=c(O[0],O[1]),G=_e/o|0,[te,oe]=c(p,u[0]),fe=c(p,u[1])[1];return Y(P,O,ce,_e,X=>{let be=X/o|0,Pe=X%o,He=Pe%n,ge=Pe/n|0,Ie=(We,et)=>Math.hypot(He-We,ge-et);return be===G||be===gi||G===gi?be===G?Ie(A,E):0:Math.max(0,Ie(te,be===0?oe:fe)-6)+(fe-oe)})}let de=jo(_,t.glass),z=(P,O,C)=>{if(!(P>d[0]-Nm&&P<d[1]+Nm&&O>u[0]&&O<u[1]&&Math.abs(C-R(O))<Zb))return null;let ce=Math.max(u[0]+Um,Math.min(u[1]-Um,O)),_e=W(P,ce,gi);return _e&&[..._e,D(..._e)]},$=(P,O,C)=>{let K=[0,1,gi].find(_e=>(_e!==gi||P>d[0]&&P<d[1]&&O>u[0]&&O<u[1])&&(_e===gi?Math.abs(C-D(P,O,_e))<.35:[D(P,O,_e),e[_e].height].some(A=>Math.abs(C-A)<.12)));if(K===void 0||e[K]&&Aa(e[K],P,O)||V(P,O,K))return null;let ce=W(P,O,K,_e=>K!==gi&&de([P,O],_e,e[K].height));return ce&&[...ce,D(...ce)]},Q=qo(_,t.glass),he=([P,O,C])=>C===0&&m(P,O),we=(P,O,C,K,ce)=>{if(Q(O,C,K))return null;let _e=K>e[1].height-.12?1:0;if(Aa(e[_e],O,C))return null;let A=Se=>de([O,C],Se,e[_e].height),E=W(O,C,_e,A),G=Yo(Math.hypot(E[0]-O,E[1]-C)),te=Se=>Math.hypot(Se[0]-O,Se[1]-C),oe=Se=>{if(he(Se))return 1/0;let X=D(...Se),be=.9*(X+1.55-K);return Math.max(1.1,be,te(Se))+Math.abs(X-e[_e].height)},fe=ie(P,y(W(...P)),{isSuitable:Se=>Se[2]===_e&&te(Se)<=G&&!A(Se)&&!he(Se),isSeen:Se=>!he(Se)&&ce([...Se,D(...Se)]),limit:Zo(te(P))/jt,remoteness:oe});return[...fe,D(...fe)]},le=(P,O,C)=>{let K=0,ce=1e9;for(let _e=0;_e<3;_e++){let A=P[_e],E=O[_e],G=_e===2?C[5]??0:C[2*_e],te=_e===2?C[6]??9:C[2*_e+1];if(E!==void 0)if(Math.abs(E)<1e-7){if(A<G||A>te)return 1e9}else{let oe=(G-A)/E,fe=(te-A)/E;if(oe>fe&&([oe,fe]=[fe,oe]),K=Math.max(K,oe),ce=Math.min(ce,fe),K>ce)return 1e9}}return K},Ae=(P,O,C)=>{let K=e[C];if(P<K.x[0]||P>K.x[1]||O<K.y[0]||O>K.y[1])return!1;let[ce,_e]=nu(P,O);if(_e>0){if(O>=K.innerDepth||_e>Dt(ce,K.floor)-.2)return!1;let A=ce>Qe/2?ce-Qe:ce;return!(K.cutout&&A>K.cutout[0]&&A<K.cutout[1])}return O<K.innerDepth&&!(K.void&&P>K.void[0]&&P<K.void[1]&&O<K.void[3])},se=Object.entries(t.rooms).filter(([P,O])=>O.bounds&&!j.has(P));function ae(P,O,C){if(C===gi)return O<(u[0]+u[1])/2?"living":"gallery";if(nu(P,O)[1]>.02)return C===0?"terrace":P<0?"master-terrace":"fire-terrace";let K=null,ce=1e9;for(let[_e,A]of se)if(A.level===C+1)for(let E of A.bounds){let G=Math.hypot(Math.max(E[0]-P,0,P-E[1]),Math.max(E[2]-O,0,O-E[3]));G<ce-1e-6&&(ce=G,K=_e)}return K}let me=(P,O,C,K)=>C!==0&&!Ne.isUpperOpen&&(t.closedDoorways||[]).some(ce=>P>ce[0]-K&&P<ce[1]+K&&O>ce[2]-K&&O<ce[3]+K),Ce=[0,0,0];function Le(P,O){let C=Ce;for(let K=0;K<3;K++)C[K]=O[K]-P[K];if(Math.abs(C[2])>1e-6){let K=(e[1].height-P[2])/C[2];if(K>0&&K<1&&Ae(P[0]+K*C[0],P[1]+K*C[1],1))return!1}for(let K of _)if(le(P,C,K)<.999)return!1;return!0}let De=(P,O)=>{if(Ne.isUpperOpen||P[2]!==1&&O[2]!==1)return 1/0;let C=[O[0]-P[0],O[1]-P[1]],K=1/0;for(let ce of t.closedDoorways??[])K=Math.min(K,le(P,C,ce));return K},Ne={crossesClosedDoor:(P,O)=>De(P,O)<=1,isTwoLevel:!0,isVisible:Le,currentZone:0,isUpperOpen:!1,COLUMNS:n,ROWS:s,CELLS:o,grid:l,details:t,planters:f,cellCenter:h,zoneOf:M,nearestFree:W,stairSpot:z,standAt:$,placeNear:we,lockedRooms:j,doorAt:V,findPath:pe,levelRoomAt:ae,floorHeightAt:D,cameraFloorHeightAt:B,stairHeightAt:R,hasFloor:Ae,clearStep:q,isClear:(P,O,C=Ne.currentZone)=>k(P,O,C),isFree:(P,O,C)=>{let K=C??M(P,O,Ne.currentZone);return I(P,O,K)&&!(C===void 0&&me(P,O,K,.3))},updateZone:(P,O)=>Ne.currentZone=M(P,O,Ne.currentZone)};return Ne}var km=t=>`apartments/${t}`,Gm=async(t,e)=>({layoutId:e,...await bf(`${t}${km(e)}/apartment.json`,"json")});async function il({renderer:t,baseUrl:e,layoutId:i,isPhone:r,details:a,files:n=qh,signal:s,nextStep:o,drawBeforeShow:l}){let c=`${e}${km(i)}/`,h={...ds,signal:s},d=im({renderer:t,folder:c,details:a,isPhone:r,options:h,files:n});d.catch(()=>{});let u={renderer:t,baseUrl:e,folder:c,layoutId:i,isPhone:r,details:a,options:h,files:n,interiorPromise:d,nextStep:o,drawBeforeShow:l};return a.grid?Am(u):Em(u)}var ou=(t,e,i)=>t.grid?Dm(t,e,i):su(t,i),Vm=async(t,e)=>{t.grid||await su(t,e)},Wm=(t,e)=>t.grid?Lm(t,e):Hm(t);var rl=(t,e)=>!!t&&!!e&&t.layoutId===e.layoutId&&t.entrance===e.entrance&&t.floor===e.floor,al=class{constructor(e){this.app=e,this.nearCity=Promise.resolve(),this.details={},this.pendingDetails=new Map,this.state={layoutId:null,hasFailed:!1},this.cacheLimit=lt?1:Br?2:3,this.cache=new Map,this.releasing=new Set,this.waiterCounts=new Map,this.job=0,this.readyVisit=null,this.currentLoad=null,this.preloadTimer=null}loadDetails(e){return this.details[e]?Promise.resolve(this.details[e]):(this.pendingDetails.has(e)||this.pendingDetails.set(e,this.nearCity.then(()=>Gm("assets/42127434de/",e)).then(i=>this.details[e]=i).catch(()=>null).finally(()=>this.pendingDetails.delete(e))),this.pendingDetails.get(e))}loadAllDetails(){return Promise.all(Object.keys(Nt).map(e=>this.loadDetails(e)))}isReady(e){let{apartment:i}=this.app;return i?.layoutId===e.layoutId&&i.floor===e.floor&&rl(this.readyVisit,e)}request(e){let{currentLoad:i}=this;if(i?.job===this.job&&rl(i.visit,e))return i.promise;let r=this.currentLoad={visit:e,job:this.job+1};return r.promise=this.prepare(e).finally(()=>{this.currentLoad===r&&(this.currentLoad=null)}),r.promise}cancel(){this.job++,this.state={layoutId:null,hasFailed:!1}}trimCache(){let{app:e}=this;for(let[i,r]of this.cache)this.cache.size>Math.min(this.cacheLimit,e.apartment?.cacheLimit??this.cacheLimit)&&i!==e.apartment?.layoutId&&!this.waiterCounts.get(i)&&this.release(i,r)}getModel(e){let i=this.cache.get(e);return i?(this.cache.delete(e),this.cache.set(e,i),i):(i={controller:new AbortController,isDownloading:!0},this.cache.set(e,i),i.model=this.loadModel(e,i),i.model.catch(()=>{this.cache.get(e)===i&&this.cache.delete(e)}),i)}async loadModel(e,i){let{app:r}=this,{stage:a}=r,n=this.details[e],{signal:s}=i.controller,o=xn(a.nextStep,s),l=()=>lt&&r.flights.isHolding?a.nextStep():ta(),c=ou(n,r.selectedFloor,l),h=await il({renderer:a.renderer,baseUrl:"assets/42127434de/",layoutId:e,isPhone:lt,details:n,signal:s,nextStep:o,drawBeforeShow:(u,p)=>a.drawBeforeShow(u,p)});i.isDownloading=!1,this.placeModel(h);let d=a.compileShaders(h.root);try{return lt?(await d,await o(),await h.warm(o)):await Promise.all([d,h.warm(o)]),await c,h}catch(u){throw await d.catch(()=>{}),await h.dispose(),u}}placeModel(e){let{app:i}=this;e.place(i.selectedFloor),e.finish(i.selection.selectedFinish(e.layoutId,i.selectedFloor),1)}async makeRoom(e){let{app:i}=this,r=this.cacheLimit===1;for(let[a,n]of this.cache)a===e||!(r||n.isDownloading)||(i.apartment?.layoutId===a&&(i.apartment=this.readyVisit=null),this.release(a,n));r&&await Promise.all(this.releasing)}release(e,i){let r=!i.isDownloading;this.cache.delete(e),i.controller.abort();let a=i.model.then(async n=>{await this.app.stage.nextStep(),await n.dispose()},()=>{}).finally(()=>this.releasing.delete(a));r&&this.releasing.add(a)}giveUp({layoutId:e,floor:i}){this.cancel();let r=this.cache.get(e);r&&this.app.apartment?.layoutId!==e&&this.release(e,r),this.state={layoutId:e,floor:i,hasFailed:!0}}async prepare(e){let{app:i}=this,{stage:r}=i,{layoutId:a,floor:n}=e,s=++this.job,o=()=>s!==this.job||i.mode!=="tower"||!rl(e,i.selection.visit);if(o())return!1;if(this.isReady(e))return!0;this.waiterCounts.set(a,(this.waiterCounts.get(a)||0)+1),this.state={layoutId:a,floor:n,hasFailed:!1};try{if(!await this.loadDetails(a))throw new Error("нет описания");if(o()||(await this.makeRoom(a),o()))return!1;let l=await this.getModel(a).model;if(o()||(l.root.parent||(r.scene.add(l.root),l.root.visible=!1),i.apartment&&i.apartment!==l&&(i.apartment.root.visible=!1),i.apartment===l&&(this.readyVisit=null),this.placeModel(l),await l.prepareEntrance(i.viewpoints.currentEntrance().room,r.nextStep,c=>r.compileShaders(c)),o())||(await r.drawBeforeShow([l.root,i.flights.veil],o),o())||(await ou(l.details,n,ta),o()))return!1;for(;l.reflections?.living;)if(this.captureReflections(l),await r.nextStep(),o())return!1;return this.readyVisit=null,i.useApartment(l),r.prepareReflections(l),await r.finishGpuWork(o),o()?!1:(this.readyVisit=e,this.state={layoutId:a,floor:n,hasFailed:!1},i.card.updateEnterButton(),!0)}catch(l){return l.name,s===this.job&&(this.state={layoutId:a,floor:n,hasFailed:!0},i.card.updateEnterButton()),!1}finally{this.waiterCounts.set(a,this.waiterCounts.get(a)-1),this.trimCache()}}captureReflections(e){let{app:i}=this,r=i.building.uniforms.uOpenFloor.value;i.building.uniforms.uOpenFloor.value=e.floor;try{return e.reflections.renew(i.stage.scene)}finally{i.building.uniforms.uOpenFloor.value=r}}schedulePreload(){let{app:e}=this;clearTimeout(this.preloadTimer);let{visit:i}=e.selection;!window.READY||gn()||(this.preloadTimer=setTimeout(()=>{if(!(e.mode!=="tower"||!rl(i,e.selection.visit)||document.hidden)){if(e.input.drag||e.selection.heldPointers.size){this.schedulePreload();return}this.isReady(i)||this.request(i)}},600))}refreshReflections(){for(let{model:e}of this.cache.values())e.then(({reflections:i})=>i?.stale(),()=>{})}};var nl=class{constructor(e){this.app=e,this.isFinished=!1,this.downloading=Promise.resolve(),this.sharedMaps=new Set}async start(){let{loader:e}=this.app;for(let i of Object.keys(Nt))if(!e.cache.has(i))try{await this.rehearse(i)}catch{}await this.downloading,await this.download(this.sharedMaps),this.isFinished=!0}async rehearse(e){let{stage:i,loader:r,selectedFloor:a}=this.app,n=i.nextQuietStep,s=(d,u)=>i.drawBeforeShow(d,u,{isQuiet:!0}),o=d=>i.compileShaders(d,{isQuiet:!0}),l=Pf(),c=await r.loadDetails(e);await n();let h=await il({renderer:i.renderer,baseUrl:"assets/42127434de/",layoutId:e,isPhone:lt,details:Lf(c),files:l,signal:new AbortController().signal,nextStep:n,drawBeforeShow:s});try{h.place(a),h.finish(0,!0),await o(h.root),await s([h.root]);for(let u of ba(e))await h.prepareEntrance(hi[u].room,n,o);let d=[...l.urls];for(let u of h.sharedMaps||[])this.sharedMaps.add(u);this.downloading=this.downloading.then(()=>this.download(d)),await Vm(c,n),await h.loadUpperLevel?.(n,o)}finally{await h.dispose()}}async download(e){if(!gn())for(let i of e){await this.app.stage.untilQuiet();try{await(await ji(i,ds)).arrayBuffer()}catch{}}}};var sl=Object.keys(Nt).filter(t=>!Nt[t].floors),Jb=t=>Uh.base+t*Uh.perFloor,Qb=t=>{let e=Math.sin(t*91.7+4.1)*4375.5;return e-Math.floor(e)},xs=Nt.penthouse.floors,Rr=t=>xs.includes(t),oa=t=>Rr(t)?xs[0]:t,ol=t=>Rr(t)?"penthouse":t%2?"family":"library",Xm=()=>0,Hr={};for(let t=Oh;t<=Nh;t++){let e=ol(t),i=Nt[e];if(Rr(t)){Hr[t]={layoutId:e,freeCount:1,total:1,isAvailable:!0,area:i.area,priceMillions:i.priceMillions};continue}let r=Math.floor(Qb(t)*5)%5;Hr[t]={layoutId:e,freeCount:r>3?1:r,total:sl.length,isAvailable:r>0,area:i.area,priceMillions:Math.round(Jb(t)*i.area/100)/10}}Object.assign(Hr[ea],{freeCount:2,isAvailable:!0});var ys={};for(let t=Oh;t<=Nh;t++){let e=Hr[t];if(Rr(t)){ys[t]={penthouse:e};continue}let i=sl.filter(a=>a!==e.layoutId),r=[e.layoutId,...i.slice(t%3),...i.slice(0,t%3)].slice(0,e.freeCount);ys[t]=Object.fromEntries(sl.map(a=>[a,{layoutId:a,area:Nt[a].area,priceMillions:Sf.includes(a)?null:e.priceMillions,isAvailable:r.includes(a)}]))}var Ca=t=>Rr(t)?`${xs[0]}-й и ${xs[1]}-й этажи`:`${t}-й этаж`,ll=t=>Rr(t)?xs.join("–"):t,jm=t=>{let e=Hr[t];return e.freeCount?e.total===sl.length?`${e.freeCount} из ${e.total} `+(e.freeCount===1?"свободна":"свободны"):`${Nt[e.layoutId].name} свободен`:"Всё продано"},cl=(t,e,i=ol(t))=>{let r=ys[t][i];return Rr(t)?`${r.area} м² и три террасы`:`${r.area} м² и терраса ${e} м²`};for(let[t,e]of Object.entries(Nt)){["name","summary","area"].filter(r=>!e[r]).length;for(let r of ba(t))hi[r]}var Me=t=>document.querySelector(t);var qm=(t,e,i,r)=>{let a=t%10,n=t%100;return a===1&&n!==11?e:a>1&&a<5&&(n<12||n>14)?i:r},Ym=t=>t.toFixed(1).replace(".",",")+" млн ₽";var hl=class{constructor(e){this.app=e,this.chosenFinishes={},this.sides=lm(e.orbit.azimuth),this.nearestDoor=null,this.actionUntil=0,this.heldPointers=new Set;for(let i of[Me("#apartment-card"),Me("#floor-slider")])i.addEventListener("pointerdown",r=>this.heldPointers.add(r.pointerId));for(let i of["pointerup","pointercancel"])addEventListener(i,r=>this.heldPointers.delete(r.pointerId));for(let i of["pointerdown","wheel","keydown"])addEventListener(i,()=>{this.actionUntil=performance.now()+1400},{passive:!0,capture:!0});addEventListener("blur",()=>this.heldPointers.clear())}layoutOf(e){return Rr(e)?"penthouse":this.sides.value}get entrance(){let e=ba(this.layoutOf(this.app.selectedFloor));return e.includes(this.nearestDoor)?this.nearestDoor:e[0]}get visit(){let e=this.app.selectedFloor;return{layoutId:this.layoutOf(e),entrance:this.entrance,floor:e}}updateDoor(){let{app:e}=this,i=this.entrance;return this.nearestDoor=Fo(e.orbit.azimuth,ba(this.layoutOf(e.selectedFloor))),this.entrance!==i}paletteOf(e){return e==="penthouse"?"penthouse":"regular"}selectedFinish(e,i){let{app:r}=this;return r.loader.details[e]?.grid?0:this.chosenFinishes[this.paletteOf(e)]??Xm(i)}unitOn(e){return ys[e][this.layoutOf(e)]}priceOn(e){return this.unitOn(e).priceMillions===null?"Цена по запросу":Ym(this.unitOn(e).priceMillions)}terraceAreaOn(e){let{app:i}=this,r=i.loader.details[this.layoutOf(e)];return r?.grid?Tm(r,e):0}updateNearestApartment(e){let{app:i}=this;if(!window.READY||i.flights.isWaiting&&!i.input.drag&&!i.orbit.isTurning)return;let r=this.sides.update(i.orbit.azimuth,e,this.heldPointers.size>0);!this.heldPointers.size&&this.updateDoor()&&(i.flights.cancelWaiting(),e<this.actionUntil&&i.loader.schedulePreload()),!(!r||Rr(i.selectedFloor))&&(i.flights.cancelWaiting(),i.loader.cancel(),i.card.show(i.card.shownFloor||i.selectedFloor),i.framesToDraw=2,clearTimeout(i.loader.preloadTimer),(e<this.actionUntil||i.input.drag)&&(Me("#choice-status").textContent=Me("#card-summary").textContent,i.loader.schedulePreload()))}nearestAvailableFloor(){let{app:e}=this;for(let i=1;i<36;i++)for(let r of[e.selectedFloor+i,e.selectedFloor-i])if(Hr[r]&&this.layoutOf(r)===this.layoutOf(e.selectedFloor)&&this.unitOn(r).isAvailable)return r;return 0}};var si=(t,e,i)=>new F(t,e,i),ew=new $e,_s=si(0,1,0),Ss=(t,e)=>new Jt().setFromRotationMatrix(ew.lookAt(t,e,_s));var ul=class{constructor(e){this.app=e,this.defaultLanding={position:[1.5,.75],lookAt:[2.7,6.6,1.18]}}currentEntrance(){let{app:e}=this;return hi[e.selection.entrance]}landingView(){let{app:e}=this,i=e.loader.details[e.selection.layoutOf(e.selectedFloor)]?.entry;if(i)return i;let{landing:r,portraitLanding:a}=this.currentEntrance();return(e.stage.width/e.stage.height<.8?a:r)||e.roomViews.living||this.defaultLanding}welcomeView(){let{app:e}=this,{welcome:i,room:r}=this.currentEntrance(),a=i??r??this.roomAt(...this.landingView().position);if(typeof a=="string")return e.roomViews[a];let n=e.stage.width/e.stage.height<.8;return{...a,lookAt:n&&a.lookAtPortrait?a.lookAtPortrait:a.lookAt}}windowPoint(e=1.55){return this.toWorld(this.currentEntrance().x,this.currentEntrance().y,e)}lensToFov(e){let{app:i}=this;return i.stage.width/i.stage.height<.8?Math.max(78,2*Math.atan(18/e)*180/Math.PI):2*Math.atan(18*i.stage.height/(i.stage.width*e))*180/Math.PI}updateRoomViews(){let{app:e}=this,i=e.loader.details[e.selection.layoutOf(e.selectedFloor)];if(i.levels){e.roomViews=e.twoLevel.getRoomViews(i,e.stage.width/e.stage.height<.8);return}let r=e.stage.width/e.stage.height<.8,a={};for(let[h,d]of Object.entries(i.rooms))a[h]={...d,lookAt:r?d.lookAtPortrait:d.lookAt};let[n]=i.entry.position,s=Math.sign(n),o=i.facesCity?1:-1,l=i.facesCity?22:0,c=e.selection.terraceAreaOn(e.selectedFloor);a.terrace={name:"Терраса",description:`${c} м², ${i.facesCity?"вид на город":e.building.place.waterView}`,position:[n-s*6.6,l+o*.8],lookAt:[n-s*2.1,l+o*4,.8],lens:17},e.roomViews=a}toWorld(e,i,r){let{app:a}=this;return si(e,Et(a.selectedFloor)+r,11-i)}roomAt(e,i){let{app:r}=this;return r.navigation.roomAt?r.navigation.roomAt(e,i):r.navigation.levelRoomAt(e,i,r.navigation.updateZone(e,i))}};var dl=class{constructor(){this.mode="loading",this.selectedFloor=ea,this.apartment=null,this.navigation=null,this.roomViews={},this.currentRoom="living",this.flight=null,this.isLeaving=!1,this.framesToDraw=2}setMode(e){e!==this.mode&&this.input?.cancelGesture(),this.mode=e,this.apartment?.doorBacks&&(this.apartment.doorBacks.visible=e==="apartment"),document.body.dataset.mode=e,this.framesToDraw=2,this.twoLevel.onModeChange(e)}useApartment(e){if(e.layoutId!==this.selection.layoutOf(this.selectedFloor))return;this.apartment&&this.apartment!==e&&this.apartment.soften(),this.apartment=e,Me("#finish-buttons").style.display=e.details.grid?"none":"",document.body.classList.toggle("single-level",!!e.details.grid),e.place(this.selectedFloor),this.navigation=Wm(e.details,this.selectedFloor),this.viewpoints.updateRoomViews(),this.panel.renderRoomButtons(),this.panel.drawPlan();let i=this.selection.selectedFinish(e.layoutId,this.selectedFloor);e.finishIndex!==i&&e.finish(i,1),this.panel.finishIndex=i,this.panel.labelFinishes(),this.panel.markFinish(),this.framesToDraw=2}};var Zm="assets/42127434de/places/presnya/";function $m(t,e){return Promise.allSettled([t,e])}function Km(t,e,i){let r={buildings:{value:1},streets:{value:1},trees:{value:1},plants:{value:1}};Object.assign(t,{uCity:r.buildings,uStreets:r.streets,uTrees:r.trees,uPlants:r.plants});let a=new Map,n=!1,s=!1,o;function l(u){u==="buildings"&&(n=!0),s&&!i&&(r[u].value=0,a.set(r[u],performance.now())),e()}function c(){if(!a.size)return;let u=performance.now();for(let[p,g]of a){let v=Math.min(1,(u-g)/650);p.value=v*v*(3-2*v),v===1&&a.delete(p)}a.size&&e()}function h(u){if(s)return;function p(){clearTimeout(o),s=!0,u()}n?p():o===void 0&&(o=setTimeout(p,1500))}function d(){clearTimeout(o),s=!0,a.clear()}return{show:l,beforeDraw:c,afterDraw:h,stop:d}}var la=`
  void revealLayer(float share){
    if(share<1.){
      float threshold=fract(52.982 * fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.005837))));
      if(threshold>=share) discard;
    }
  }
`;var tw={i8:Int8Array,u8:Uint8Array,i16:Int16Array,u16:Uint16Array,u32:Uint32Array},iw=4;async function Jm(t,e,i){let r={},a=0,n=performance.now();for(let{name:s,type:o,stride:l,count:c}of e){let h=new tw[o](c*l),d=h.BYTES_PER_ELEMENT;for(let u=0;u<l;u++){performance.now()-n>iw&&(await i(),n=performance.now());let p=0;for(let g=0;g<c;g++){let v=0;for(let m=0;m<d;m++)v|=t[a+m*c+g]<<8*m;p+=v>>>1^-(v&1),h[g*l+u]=p}a+=d*c}r[s]=h}return r}async function Qm(t,e){let i=await ji(`${t}place.json`);if(!i.ok)throw new Error(`${i.status} ${t}`);let r=await i.json();e.done("place");let[a,n]=lt?["phone","-phone/"]:["desktop","/"],s=r.buildings[a],o=await ps(`${t}ground/`,r.ground.size);e.done("ground");let l=[],c=(d,{size:u,sections:p})=>{let g=ps(t+d,u).catch(v=>{});return l.push(g),async v=>{let m=await g;return m?(await v(),Jm(m,p,v)):null}},h=c(`buildings${n}`,s);return{...r,ground:await Jm(o,r.ground.sections,()=>wa(0)),readStreets:c(`streets${n}`,r.streets[a]),cityFiles:Promise.all(l).then(()=>{}),async readBuildings(d){let u=await h(d);return u&&{parts:s.parts,...u}}}}function lu(t,e,i=!1){let r=t.length,a=new Xi(1,1);a.translate(0,.5,0);let n=new os(a,new it({uniforms:e,side:mt,alphaToCoverage:!0,vertexShader:`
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
          ${la}
          ${Gt}
          void main(){
            vec4 t=texture2D(uPlantAtlas,vUv);
            float a=clamp((t.a-.5)/max(fwidth(t.a),.0001)+.5,0.,1.);
            if(a<.05)discard;
            revealLayer(${i?"uTrees":"uPlants"});
            vec3 c=pow(t.rgb,vec3(2.2));
            c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,.70)*vec3(1.08,.98,.92)*(.34+.26*vTone)*mix(.45,1.15,vUv.y);
            gl_FragColor=vec4(applyHaze(c,vWorldPosition-cameraPosition,4200.),a);
          }
        `}),r),s=new Ii,o=new Float32Array(r*3);t.forEach((v,m)=>{s.position.set(v[0],v[1],v[2]),s.scale.set(v[3],v[4],1),s.updateMatrix(),n.setMatrixAt(m,s.matrix),o.set([v[5],v[6],v[7]],m*3)});let l=new sr(o,3),c=n.instanceMatrix.array.slice(),h=o.slice(),d=Array.from({length:r},(v,m)=>m),u=new Float32Array(r);a.setAttribute("aTree",l),n.frustumCulled=!1;let p=null,g=v=>{let m=Math.round(Math.atan2(v.x,v.z)*12/Math.PI)+(Math.hypot(v.x,v.z)<60?100:0);if(m===p)return;p=m;for(let x=0;x<r;x++)u[x]=(c[x*16+12]-v.x)**2+(c[x*16+14]-v.z)**2;d.sort((x,S)=>u[x]-u[S]);let f=n.instanceMatrix.array;for(let x=0;x<r;x++){let S=d[x];f.set(c.subarray(S*16,S*16+16),x*16),o[x*3]=h[S*3],o[x*3+1]=h[S*3+1],o[x*3+2]=h[S*3+2]}n.instanceMatrix.needsUpdate=l.needsUpdate=!0};return n.visible=!1,{mesh:n,sort:g}}function eg(t,e,i){let r=No(77),a=[],n=[];for(let u=2;u<=36;u++)for(let p of aa(u)){if(i&&p>20&&r()<.4)continue;let[g,v,m]=wr(p,u,.36);n.push([g,Et(u)+.2,v,m,u]);for(let f of[-.52,0,.52]){let x=.55+r()*.42;a.push([g+Math.cos(m)*f,Et(u)+.36,v-Math.sin(m)*f,x*1.2,x,r()<.45?3:4,r(),u])}}let{mesh:s,sort:o}=lu(a,e);t.add(s),t.userData.plants=s,t.userData.sortPlants=o;let l=new Ei(1.7,.48,.38),c=new os(l,new it({uniforms:e,vertexShader:`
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
          ${Gt}
          void main(){
            vec3 N=normalize(vNormal);
            vec3 c=vec3(.36,.30,.24)*(vec3(.075,.07,.095)+.05*N.y+vec3(.62,.27,.15)*max(dot(N,normalize(vec3(-.6,.075,.8))),0.)+vec3(.30,.18,.09));
            gl_FragColor=vec4(applyHaze(c,vWorldPosition-cameraPosition,5200.),1.);
          }
        `}),n.length),h=new Ii,d=new Float32Array(n.length);n.forEach((u,p)=>{h.position.set(u[0],u[1],u[2]),h.rotation.set(0,u[3],0),h.scale.set(1,1,1),h.updateMatrix(),c.setMatrixAt(p,h.matrix),d[p]=u[4]}),l.setAttribute("aFloor",new sr(d,1)),c.frustumCulled=!1,t.add(c)}var Tt=Math.fround,cu=t=>t-Math.floor(t);function fl(t,e){let i=cu(Tt(t*Tt(.1031))),r=cu(Tt(e*Tt(.1031))),a=Tt(i*Tt(r+Tt(33.33))),n=Tt(r*Tt(i+Tt(33.33))),s=Tt(i*Tt(i+Tt(33.33))),o=Tt(Tt(a+n)+s);return cu(Tt(Tt(Tt(i+o)+Tt(r+o))*Tt(i+o)))}var hu=[[.92,.91,.85],[.49,.55,.61],[.78,.57,.34],[.055,.19,.115],[.37,.53,.65],[.065,.079,.105],[.46,.145,.073],[.85,.049,.028],[.035,.18,.72],[1,.59,.035]],du=`
  const vec3 enamel[${hu.length}]=vec3[${hu.length}](
    ${hu.map(t=>"vec3("+t.map(e=>e.toFixed(3)).join(",")+")").join(",")}
  );

  const vec3 roofLight=vec3(.162,.150,.142);
  vec3 roofColor(float k){return enamel[int(k)]*roofLight;}
`,tg=[[0,3,1,7,6,0,1,3,0,6],[5,4,8,2,5,4,2,9,4,2],[1,7,3,6,1,0,6,3,6,0],[5,9,4,5,2,4,8,5,2,4],[1,6,1,3,0,7,6,1,0,3],[5,2,4,5,8,2,4,5,2,9]],pl=[0,2,1,0,3,1,2,0,1,2,3],kr=2048;function rw(t){let e=new Uint8Array(kr*Math.max(1,t.length)),i=new Int32Array(t.length),r=new Int32Array(t.length),a=0,n=0,s=1;for(let l of t)s=Math.max(s,l.speed);function o(l){if(l>=n&&l<a)return!1;n=l,a=l+27*384/s;for(let c=0;c<t.length;c++){let{key:h,speed:d,valid:u,path:p,n:g}=t[c];if(!u)continue;let v=p[0],m=p.at(-1),f=+((Math.abs(m.x-v.x)>Math.abs(m.z-v.z)?m.x-v.x:m.z-v.z)<0),x=tg[(g+f*3)%tg.length],S=-Math.floor(l*d/27)-kr/2,_=r[c],b=i[c];for(;_>S;)fl(--_,h)<=.4&&b--;for(;_<S;)fl(_++,h)<=.4&&b++;r[c]=S,i[c]=b;for(let w=S;w<S+kr;w++){if(fl(w,h)>.4)continue;let T=b%x.length,y=(b+g*2+f*3)%pl.length;e[c*kr+(w&kr-1)]=x[(T+x.length)%x.length]*4+pl[(y+pl.length)%pl.length],b++}}return!0}return o(0),{pixels:e,prepare:o,width:kr,version:0}}var ag=`
  ${du}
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
    ivec2 slot=ivec2(int(style.x)&${kr-1},min(int(style.y),textureSize(uFleet,0).y-1));
    return roofColor(floor((texelFetch(uFleet,slot,0).r*255.+.5)/4.));
  }
`,Ms=(t,e,i)=>t+(e-t)*i,ml=t=>Math.max(0,Math.min(1,t));function ig(t){return t=ml(t),t*t*(3-2*t)}function aw(t,e,i,r,a,n,s){let o=[];function l(c,h,d){o.push({x:Ms(t[2*c],t[2*h],d)*i,z:Ms(t[2*c+1],t[2*h+1],d)*i,s:Ms(e[4*c+3],e[4*h+3],d)*.25*s})}for(let c=r;c<=a;c+=2)c>r&&l(c-1,c,n),l(c+1,c,n);return s<0&&o.reverse(),o}function ng({streetsPoints:t,streetsMarks:e,streetsIndex:i},r,a){let n=new Uint16Array(t.length/2),s=[];for(let o=0;o<i.length;o+=3){let l=i[o],c=e[l*4],h=e[l*4+2];if(c!==2&&c!==7||h<44)continue;let d=c===7,u=h/10;if(i[o+5]!==l+3||i[o+2]!==l+2||i[o+1]!==l+1)continue;let g=l+2;for(;i[o+6]===g&&i[o+11]===g+3;)g+=2,o+=6;o+=3;let v=g,m=l;for(let x=l;x<g;x+=2){let S=t[x*2],_=t[x*2+1],b=t[x*2+4]-S,w=t[x*2+5]-_,T=ml(-(S*b+_*w)/(b*b+w*w||1));Math.hypot(S+T*b,_+T*w)*r<a+2*u&&(v=Math.min(v,x),m=x+2)}if(m<=v)continue;n.fill(s.length+1,l,g+2);let f=Math.ceil((d?2:1)*u/3.5);for(let x=0;x<f;x++)for(let S of d?[1]:[1,-1]){let _=(x+.5)*3.5*S-(d?u:0),b=aw(t,e,r,v,m,.5+_/(2*u),S);s.push({path:b,side:_,direction:S,n:x,half:u,valid:Math.abs(_)<=u-1.2,key:Tt(Tt(x+Tt(Tt(u)*7))+S*31),speed:Tt(10+Tt(x*Tt(1.7)))})}}return{routes:n,lanes:s}}function rg(t,e,i){let r=1/0;for(let a of t){if(!a.valid)continue;let n=a.path;for(let s=1;s<n.length;s++){let o=n[s-1],l=n[s],c=l.x-o.x,h=l.z-o.z,d=ml(((e-o.x)*c+(i-o.z)*h)/(c*c+h*h||1));r=Math.min(r,(e-o.x-c*d)**2+(i-o.z-h*d)**2)}}return r}function sg(t,e,i,r){for(let a=0;a<e.length;a+=4){let n=e[a]*i,s=e[a+1]*i;if(n*n+s*s>r*r||rg(t,n,s)>1.3**2)continue;let o=1/0;for(let{path:l,side:c,half:h,direction:d,valid:u}of t)if(u)for(let p=1;p<l.length;p++){let g=l[p-1],v=l[p],m=v.x-g.x,f=v.z-g.z,x=Math.hypot(m,f),S=ml(((n-g.x)*m+(s-g.z)*f)/(x*x));for(let _ of[-h,h]){let b=(c-_)*d/x,w=Math.round((g.x+m*S+f*b)/i),T=Math.round((g.z+f*S-m*b)/i),y=(w*i-n)**2+(T*i-s)**2;y<o&&rg(t,w*i,T*i)>1.3**2&&(o=y,e[a]=w,e[a+1]=T)}}}}function uu(t,e,i){let r=1;for(;r<t.length-1&&t[r].s<e;)r++;let a=t[r-1],n=t[r],s=(e-a.s)/(n.s-a.s);i.x=Ms(a.x,n.x,s),i.z=Ms(a.z,n.z,s)}function og(t,e){let i=rw(t),r=1;for(let{path:h}of t)r=Math.max(r,Math.ceil((h.at(-1).s-h[0].s)/27)+3);let a=new Float32Array(r*Math.max(1,t.length)*4),n=Array.from({length:e+1},()=>({})),s={},o={},l={};function c(h,d,u,p){i.prepare(h)&&i.version++;for(let f=0;f<a.length;f+=4)a[f+2]=0,a[f+3]=.5;let g=0;for(let f=0;f<t.length;f++){let x=t[f];if(!x.valid)continue;let S=x.path,_=Tt(Tt(h)*x.speed),b=S[0].s,w=S[S.length-1].s,T=Math.floor((b-_)/27)-1,y=Math.floor((w-_)/27)+1;for(let M=T;M<=y;M++){let I=fl(M,x.key),R=Tt(_+(M+.5)*27+(I-.5)*16),D=4*(f*r+(M%r+r)%r);if(a[D]=R,a[D+1]=I,a[D+2]=0,a[D+3]=M,I>.4||R<=b+3||R>=w-3)continue;uu(S,R,s);let B=Math.hypot(s.x-d.x,s.z-d.z,d.y);if(B>=u)continue;let U=g;for(;U>0&&n[U-1].distance>B;)U--;if(U>e)continue;let N=n[Math.min(g,e)];for(let j=Math.min(g,e);j>U;j--)n[j]=n[j-1];n[U]=N,g=Math.min(g+1,e+1),uu(S,R+1.4,o),uu(S,R-1.4,l);let k=Math.hypot(o.x-l.x,o.z-l.z);N.x=s.x,N.z=s.z,N.dx=(o.x-l.x)/k,N.dz=(o.z-l.z)/k,N.distance=B,N.slot=D;let W=i.pixels[f*kr+(M&kr-1)];N.kind=W>>2,N.shape=W&3,N.ends=ig((Math.min(R-b,w-R)-3)/8)}}let v=g>e?n[e].distance:u,m=0;for(let f=0;f<Math.min(g,e);f++){let x=n[f];x.lift=p*ig((v-x.distance)/18)*x.ends,a[x.slot+2]=x.lift,x.lift>0&&m++}return m}return{columns:r,data:a,cars:n,update:c,styles:i}}var nw={ground:12,streets:13,site:14};function gl(t,e,i){let r=new ut;r.setAttribute("aPoint",new gt(e[`${t}Points`],2)),r.setAttribute("aMarks",new gt(e[`${t}Marks`],4)),r.setIndex(new gt(e[`${t}Index`],1));let a=new Ke(r,i);return a.frustumCulled=!1,a.renderOrder=nw[t],a}var pu=(t,e=!1)=>new it({defines:e?{STREETS:1}:{},uniforms:t,side:mt,depthWrite:!1,vertexShader:`
        attribute vec2 aPoint;
        attribute vec4 aMarks;
        ${e?"attribute float aRoute; flat varying float vRoute;":""}
        uniform float uGrid;
        varying vec3 vWorldPosition;
        varying vec4 vMarks;
        void main(){
          vWorldPosition=vec3(aPoint.x*uGrid,0.,aPoint.y*uGrid);
          vMarks=vec4(aMarks.x,aMarks.y*.01-1.,aMarks.z*.1,aMarks.w*.25);
          ${e?"vRoute=aRoute;":""}
          gl_Position=projectionMatrix*viewMatrix*vec4(vWorldPosition,1.);
        }
      `,fragmentShader:`
        varying vec3 vWorldPosition;
        varying vec4 vMarks;
        uniform float uHaze,uEdge,uTime;
        ${e?la+"uniform float uStreets;":""}
        ${Er}
        ${Gt}
        float grid(vec2 p,float n){
          vec2 q=abs(fract(p/n)-.5)*n,w=fwidth(p)+.001,l=1.-smoothstep(vec2(.03),vec2(.03)+w,n*.5-q);
          return max(l.x,l.y)*clamp(.10/max(w.x,w.y),0.,1.);
        }
        ${e?ag:""}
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
      `});function lg(t,e){let i=new dn;i.setAttribute("position",new Be([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("aLamp",new sr(t,4)),i.instanceCount=t.length/4;let r=new Ke(i,new it({uniforms:e,side:mt,transparent:!0,depthWrite:!1,vertexShader:`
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
        ${Gt}
        void main(){
          float r=length(vLampPoint-vec2(0.,vHeight)),s=max(.16,vPixelSize*.8);
          float core=1.-smoothstep(s*.6,s*1.3,r),glow=exp(-r*r*2.2)*.16;
          float pole=(1.-smoothstep(.05,.05+vPixelSize,abs(vLampPoint.x)))*step(vLampPoint.y,vHeight)*clamp(.10/vPixelSize,0.,1.);
          glow*=1.-.85*pole;
          float a=clamp(core*clamp(.16/s,.30,1.)+glow+pole*.9,0.,1.);
          gl_FragColor=vec4(mix(vec3(.05,.045,.045),vec3(3.2,1.95,.95),clamp((core+glow)/max(a,.001),0.,1.)),a*uStreets*exp(-length(vWorldPosition-cameraPosition)/uHaze));
        }
      `}));return r.frustumCulled=!1,r}var sw=3e3,ow=[{nose:2.27,tail:2.22,axle:1.39,belt:.86,height:1.44,back:-1.72,rearRoof:-.94,wind:1.05,roof:.29},{nose:2.08,tail:1.99,axle:1.29,belt:.88,height:1.49,back:-1.94,rearRoof:-1.59,wind:1.06,roof:.25},{nose:2.3,tail:2.28,axle:1.43,belt:1.02,height:1.76,back:-2.19,rearRoof:-1.75,wind:1.18,roof:.49},{nose:2.31,tail:2.31,axle:1.45,belt:1.06,height:2.05,back:-2.23,rearRoof:-2.12,wind:1.53,roof:.89}],Ut=0,En=1,Bi=2,Tn=3,fu=4,lw=5,cg=6,mu=7;function gu(t,e,i=!1){let r=!i&&sw>=3e3,{nose:a,tail:n,axle:s,belt:o,height:l,back:c,rearRoof:h,wind:d,roof:u}=ow[t],p=t===3,g=t>=2,v=g?.37:.32,m=v+.075,f=g?.945:.902,x=[],S=[],_=[];function b(z,$){return $[3+z]===void 0&&($[3+z]=S.length,x.push($[0],$[1],$[2]),S.push(z)),$[3+z]}function w(z,$,Q,he){_.push(b(z,$),b(z,Q),b(z,he))}function T(z,$,Q,he,we){w(z,$,Q,we),w(z,Q,he,we)}function y(z,$,Q){for(let he=0;he<Q.length;he++)T(Q[he],z[he],z[he+1],$[he+1],$[he])}function M(z,$,Q,he,we,le,Ae){let se=Ce=>[[$-we,Q-le,Ce],[$+we,Q-le,Ce],[$+we,Q+le,Ce],[$-we,Q+le,Ce]],ae=se(he-Ae),me=se(he+Ae);T(z,...ae.map(Ce=>Ce.slice())),T(z,...me.map(Ce=>Ce.slice())),y([...ae,ae[0]],[...me,me[0]],[z,z,z,z])}function I(z,$){let Q=[[1,-.22],[1,-.042],[.9,-.009],[.61,0],[.28,-.022],[0,-.013]],he,we=r?16:12;for(let le=0;le<=we;le++){let Ae=Math.PI*le*2/we,se=Q.map(([ae,me])=>[z+Math.cos(Ae)*ae*v,v+Math.sin(Ae)*ae*v,$*(f+me)]);he&&(y(he,se,[Tn,Tn,Tn,le%2?Bi:fu]),w(fu,he[4],se[4],se[5])),he=se}}let R=[],D=[];function B(z,$){let Q=r?6:2;for(let he=0;he<=Q;he++){let we=(z<0?he:Q-he)*Math.PI/(2*Q),le=.17*(1-Math.sin(we));R.push([$-z*.22*(1-Math.cos(we)),.17+le*.35,le,z*(Math.PI/2-we)])}}B(-1,-n);let U=r?18:10;for(let z of[-s,s]){R.push([z-m-.035,.17,0]);for(let $=0;$<=U;$++){let Q=$/U*Math.PI;R.push([z-m*Math.cos(Q),v+m*Math.sin(Q),0])}R.push([z+m+.035,.17,0])}B(1,a);let N=(z,$)=>o-$*.43-.083*Math.max(0,(z-d)/(a-d))**2;for(let z of[-1,1]){let $;for(let[Q,he,we,le=0]of R){let Ae=f-we,se=N(Q,we),ae=[[Q,he,z*(Ae-.2)],[Q,he,z*(Ae-.025)],[Q,he+.035,z*Ae],[Q,se-.071,z*(Ae-.019)],[Q,se,z*(Ae-.065)],[Q,se+.035,0]];r&&(ae.splice(4,0,[Q,se-.023,z*(Ae-.036)]),ae.splice(6,0,[Q,se+.023,z*(Ae-.18)])),$&&y($,ae,r?[Tn,g?Bi:Ut,Ut,Ut,Ut,Ut,Ut]:[Tn,g?Bi:Ut,Ut,Ut,Ut]),D.push({section:ae,side:z,turn:le,x:Q}),$=ae}I(-s,z),I(s,z),M(Bi,0,.24,z*(f-.16),s,.093,.023),M(Tn,0,.5,z*(f-.24),s+m,.29,.02),M(Bi,d-.29,o+.115,z*f,.084,.04,.122),M(Ut,d-.29,o+.147,z*(f+.055),.091,.028,.095),p?M(Bi,-1.16,o-.05,z*(f-.012),.85,.017,.015):g&&M(Bi,(h+u)/2,l+.064,z*.53,.97,.024,.023),M(Bi,0,.196,z*(f-.012),s-m-.035,.039,.014);for(let Q of[-s*.69,.03])M(fu,Q,o-.11,z*(f-.013),.083,.011,.012)}for(let z of[-1,1]){let $=z>0?a:-n,Q=f-.17,he=N($,.17),we=se=>[[$,.23,se*(Q-.025)],[$,.265,se*Q],[$,he-.071,se*(Q-.019)],[$,he,se*(Q-.065)],[$,he+.035,0]],le=we(-1),Ae=we(1);if(r)for(let[se,ae]of[[-1,le],[1,Ae]])ae.splice(3,0,[$,he-.023,se*(Q-.036)]),ae.splice(5,0,[$,he+.023,se*(Q-.18)]);y(le,Ae,r?[Bi,Ut,Ut,Ut,Ut]:[Bi,Ut,Ut]),w(Ut,le.at(-2),Ae.at(-2),le.at(-1)),M(Bi,$,.365,0,.018,.069,.57),z>0?M(Bi,$,he-.127,0,.018,.077,.37):M(cg,$-.01,he-.1,0,.009,.012,.47);for(let se of[-1,1]){let ae=z===1?lw:cg,me=he-.105,Ce=(Ne,P,O,C)=>[[$-z*Ne,me+P-C,se*O],[$-z*Ne,me+P+C,se*O]],Le=Ce(-.018,0,Q,.052),De=Ce(.05,.024,f-.037,.045);y(Ce(-.018,0,.38,.034),Le,[ae]),y(Le,De,[ae]),y(De,Ce(.24,.074,f-.005,.019),[ae])}}function k(z,$){let Q=c+(h-c)*z-.05*Math.sin(z*Math.PI),he=d+(u-d)*z+.052*Math.sin(z*Math.PI),we=o+.012+(l-o-.012)*z,le=(ae,me)=>[ae,we+.05*z**3*Math.sin(Math.PI*(ae-Q)/(he-Q)),me*($+(p?.119*z:0))],Ae=ae=>[le(Q,ae*.89),le(Q+.082,ae),le(-.34,ae),le(-.225,ae),le(he-.081,ae),le(he,ae*.89)],se=[...Ae(1),...Ae(-1).reverse()];return[...se,se[0]]}let W=[k(0,f-.068),k(.112,f-.095),...r?[k(.47,f-.134),k(.72,f-.174)]:[],k(.85,f-.205),...r?[k(.915,f-.222)]:[],k(.96,f-.252),...r?[k(.989,f-.295)]:[],k(1,f-.36)],j=Array(12).fill(Ut);y(W[0],W[1],j);let V=[Ut,p?mu:En,Bi,En,Ut,En,Ut,En,Bi,p?mu:En,Ut,p?mu:En];for(let z=1;z<W.length-1;z++)y(W[z],W[z+1],z<=(r?3:1)?V:j);let H=W.at(-1),q=[(h+u)/2,l+.074,0];if(r){let z=H;for(let $ of[.85,.61,.32]){let Q=z.map(([he,we,le])=>[q[0]+(he-q[0])*$,q[1]+(we-q[1])*$**2,le*$]);y(H,Q,j),H=Q}}for(let z=0;z<12;z++)w(Ut,H[z],H[z+1],q);let Y=new dn;Y.setAttribute("position",new Be(x,3)),Y.setAttribute("aPart",new Mp(S,1)),Y.setIndex(_),Y.computeVertexNormals();let ie=r?[0,.15,.55,1.08,1.46,Math.PI/2]:[0,.21,1.22,Math.PI/2],pe=new F;for(let{section:z,side:$,turn:Q,x:he}of D){let we=.166*Math.max(he-d,0)/(a-d)**2;for(let le=0;le<ie.length;le++){let Ae=Math.sin(ie[le]),se=Math.cos(ie[le]),ae=z[le+2][3+Ut];pe.set(Math.sin(Q)*(se+.35*Ae)+we*Ae,Ae,$*Math.cos(Q)*se).normalize(),Y.attributes.normal.setXYZ(ae,pe.x,pe.y,pe.z)}}let de=g&&!p?gu(3,e,i):Y;Y.setAttribute("aVanPosition",de.attributes.position),Y.setAttribute("aVanNormal",de.attributes.normal),Y.setAttribute("aVanPart",de.attributes.aPart);for(let[z,$]of[["aPose",4],["aStyle",3]]){let Q=new sr(new Float32Array(e*$),$);Y.setAttribute(z,Q.setUsage(hp))}return Y.instanceCount=1,Y}function cw(t){return new it({uniforms:t,side:mt,vertexShader:`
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
      ${Gt}
      ${du}
      ${la}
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
    `})}var vu=40;function hg(t,e,i,r){let a=r?20:40,n=r?78:110,s=n+vu+4,{routes:o,lanes:l}=ng(t,e,s);sg(l,t.lamps,e,s);let c=og(l,a),h=new ni(c.styles.pixels,c.styles.width,Math.max(1,l.length),yr);h.needsUpdate=!0;let d=new ni(c.data,c.columns,Math.max(1,l.length),ii,Vi);d.needsUpdate=!0;let u={value:!1},p=cw(i),g=[0,1,2].map(f=>{let x=new Ke(gu(f,a,r),p);return x.frustumCulled=!1,x.renderOrder=15,x}),v=Et(15);function m(f,x){let S=f.y;if(!x||S>=v||f.x*f.x+f.z*f.z>=vu**2){if(u.value||g[0].visible){for(let T=0;T<g.length;T++)g[T].geometry.instanceCount=0,g[T].visible=!1;u.value=!1}return}let _=Math.min(1,(v-S)/11,(vu-Math.hypot(f.x,f.z))/12),b=c.styles.version,w=c.update(i.uTime.value,f,n,_);b!==c.styles.version&&(h.needsUpdate=!0),u.value=w>0;for(let T=0;T<g.length;T++)g[T].geometry.instanceCount=0;for(let T=0;T<w;T++){let y=c.cars[T],M=g[Math.min(y.shape,2)].geometry,I=M.instanceCount++;M.attributes.aPose.setXYZW(I,y.x,y.z,y.dx,y.dz),M.attributes.aStyle.setXYZ(I,y.kind,y.lift,+(y.shape===3))}w&&(d.needsUpdate=!0);for(let T=0;T<g.length;T++){let y=g[T],M=y.geometry;y.visible=M.instanceCount>0,y.visible&&(M.attributes.aPose.needsUpdate=!0,M.attributes.aStyle.needsUpdate=!0)}}return{meshes:g,update:m,routes:o,roadUniforms:{...i,uFlow:{value:d},uFleet:{value:h},uLocalTraffic:u}}}var hw=0,uw=3,ug=`
  uniform float uHaze,uCity;
  ${la}
  const vec3 SUN=normalize(vec3(-.60,.075,.80));
  vec3 lightOutdoors(vec3 color,vec3 n,float y){
    float facing=.5+.5*dot(n.xz,SUN.xz),lit=max(dot(n,SUN),0.)*smoothstep(4.,34.,y);
    vec3 ambient=vec3(.112,.107,.136)+vec3(.085,.052,.030)*facing+vec3(.150,.140,.158)*max(n.y,0.);
    return color*(ambient*mix(.55,1.,smoothstep(0.,14.,y))+vec3(.74,.39,.22)*lit);
  }
`,dw=`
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
`,pw=`
  varying vec2 vUv;
  varying vec3 vWorldPosition;
  varying vec3 vNormal,vColor;
  varying vec4 vHouse;
  ${Er}
  ${Gt}
  ${ug}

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
`,fw=`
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
`,mw=`
  varying vec3 vWorldPosition;
  varying vec3 vNormal;
  varying vec4 vPaint;
  ${Er}
  ${Gt}
  ${ug}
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
`,vl=(t,e,i)=>new sr(t,e,i);function gw({wallEnds:t,wallHeights:e,wallPaint:i,wallMarks:r},a,n){let s=new dn,o=l=>l.subarray(a*4,(a+n)*4);return s.setAttribute("position",new Be([0,0,0,1,0,0,1,1,0,0,1,0],3)),s.setIndex([1,0,3,1,3,2]),s.setAttribute("aEnds",vl(o(t),4)),s.setAttribute("aHeights",vl(o(e),4)),s.setAttribute("aPaint",vl(o(i),4,!0)),s.setAttribute("aMarks",vl(o(r),4)),s.instanceCount=n,s}function vw(t,e,i,r,a){let n=new ut,s=o=>o.subarray(e*4,(e+i)*4);return n.setAttribute("aPoint",new gt(s(t.solidPoints),4)),n.setAttribute("aPaint",new gt(s(t.solidPaint),4,!0)),n.setAttribute("aNormal",new gt(s(t.solidNormals),4,!0)),n.setIndex(new gt(t.solidIndex.subarray(r,r+a),1)),n}function xw(t,...e){let i=new Qt,r=new F;for(let[a,n,s,o]of e)for(let l=0;l<a.length;l+=4)i.expandByPoint(r.set(a[l+n]*t,s===null?0:a[l+s]*.1-10,a[l+o]*t));return i.isEmpty()?new zi:(i.max.y=Math.max(i.max.y,400),i.getBoundingSphere(new zi))}async function dg(t,e,i,r){let a=[[dw,pw],[fw,mw]].map(([h,d])=>new it({uniforms:i,vertexShader:h,fragmentShader:d})),n=[],s=[],[o,l,c]=[0,0,0];for(let[h,d]of e.parts.entries()){await r();let u=gw(e,o,d.walls),p=vw(e,l,d.solidPoints,c,d.solidIndex),g=u.attributes.aEnds.array,v=xw(t.grid,[g,0,null,1],[p.attributes.aPoint.array,0,1,2]);[u,p].forEach((m,f)=>{m.boundingSphere=v;let x=new Ke(m,a[f]);x.renderOrder=uw,n.push(x),h===hw&&s.push(x)}),o+=d.walls,l+=d.solidPoints,c+=d.solidIndex}return{meshes:n,reflected:s}}function pg({wallEnds:t,wallHeights:e},i){let r=new Map;for(let a=0;a<t.length;a+=4){let n=e[a+2]>e[a+1]?1:0,s=t[a+2*n]*i,o=t[a+2*n+1]*i,l=e[a+1+n]/10-10,c=Math.floor(s/80)*65536+Math.floor(o/80),h=r.get(c);(!h||h.h<l)&&r.set(c,{point:[s,o,0,0],h:l})}return[...r.values()]}function fg(t,e,i,r,a,n){let[s,o]=e,c=t([-s*400,-o*400,0,0],0)[1]*a-n;if(!i)return c;for(let{point:h,h:d}of i){let u=-(h[0]*s+h[1]*o);if(u<0)continue;let p=h[0]*o-h[1]*s;if(p<-900||p>u*.55+2600)continue;let[g,v]=t(h,d),m=Math.max(0,Math.abs(g*a-r)-14);c=Math.min(c,v*a-n+m*m/(a*100))}return c}function mg({ground:{waterPoints:t,waterIndex:e},grid:i,waterLevel:r}){let a=new Wi,n=new Float64Array(t.length/2),s=new Float64Array(n.length);for(let u=0;u<n.length;u++)n[u]=t[u*2]*i,s[u]=t[u*2+1]*i;let o=new Float64Array(18),l=new Float64Array(18),c=new Uint8Array(n.length),h=.01,d=new Uint8Array(n.length);for(let u of e)d[u]=1;return u=>{let{planes:p}=a.setFromProjectionMatrix(u),g=63;for(let v=0;v<n.length;v++){let m=0;for(let f=0;f<6;f++){let{normal:x,constant:S}=p[f];x.x*n[v]+x.y*r+x.z*s[v]+S<-h&&(m|=1<<f)}if(!m&&d[v])return!0;c[v]=m,g&=m}if(g)return!1;for(let v=0;v<e.length;v+=3){let m=e[v],f=e[v+1],x=e[v+2];if(c[m]&c[f]&c[x])continue;o[0]=n[m],o[1]=s[m],o[2]=n[f],o[3]=s[f],o[4]=n[x],o[5]=s[x];let S=6;for(let{normal:_,constant:b}of p){let w=_.y*r+b+h,T=0,y=o[S-2],M=o[S-1],I=_.x*y+_.z*M+w;for(let D=0;D<S;D+=2){let B=o[D],U=o[D+1],N=_.x*B+_.z*U+w;if(I<0!=N<0){let k=I/(I-N);l[T++]=y+(B-y)*k,l[T++]=M+(U-M)*k}N>=0&&(l[T++]=B,l[T++]=U),y=B,M=U,I=N}if(!T){S=0;break}S=T;let R=o;o=l,l=R}if(S)return!0}return!1}}var yw=lt?[512,256]:[1024,512];function gg(t,e){let{waterPoints:i,waterIndex:r}=t.ground,a=new ut;a.setAttribute("aPoint",new gt(i,2)),a.setIndex(new gt(r,1));let n=new At(...yw,{samples:4,type:kt,generateMipmaps:!0,minFilter:ti}),s=new $e;Object.assign(e,{uMirror:{value:n.texture},uMirrorMatrix:{value:s}});let o=new Ke(a,new it({uniforms:e,side:mt,depthWrite:!1,vertexShader:`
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
        ${Er}
        ${Gt}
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
      `}));return o.frustumCulled=!1,o.renderOrder=11,{mesh:o,updateMirror:_w(t,n,s,e.uPixelSize)}}function _w(t,e,i,r){let{waterLevel:a}=t,n=mg(t),s=new Jr,o=new br,l=new $e,c=new $e,h=!1,d=0,u=new tt;return{add(...p){for(let{geometry:g,material:v}of p){let m=new Ke(g,v);m.frustumCulled=!1,s.add(m)}h=!1},render(p,g){if(g.updateMatrixWorld(),l.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),h&&l.equals(c)&&r.value===d||!n(l))return;let v=r.value;o.aim(g,a,i);let m=p.getRenderTarget(),f=p.getClearAlpha();p.getClearColor(u);let{autoClear:x}=p;h=!1;try{p.setClearColor(0,0),p.setRenderTarget(e),p.autoClear=!0,r.value=2*Math.tan(g.fov*Math.PI/360)/e.height,p.render(s,o.camera),c.copy(l),d=v,h=!0}finally{r.value=v,p.autoClear=x,p.setRenderTarget(m),p.setClearColor(u,f)}}}}function Sw({grid:t},{trees:e},i){let r=[];for(let n=0;n<e.length;n+=4){let[s,o,l,c]=e.subarray(n,n+4),h=l/10,d=Math.abs(s*31+o*17)%97/97;r.push([s*t,-.1,o*t,h*.95,h,c,d,0])}let{mesh:a}=lu(r,i,!0);return a.renderOrder=4,a}function vg(t,e){Object.assign(e,{uGrid:{value:t.grid},uHaze:{value:t.haze},uEdge:{value:t.edge},uWaterLevel:{value:t.waterLevel}});let i=new Bt,r=gg(t,e),a,n=pu(e);return i.add(gl("ground",t.ground,n),gl("site",t.ground,n),r.mesh),{group:i,async createStreets(s,o){let l=await t.readStreets(s);if(!l)return null;await s();let c=hg(l,t.grid,e,o),h=gl("streets",l,pu(c.roadUniforms,!0));return h.geometry.setAttribute("aRoute",new gt(c.routes,1)),await s(),{roads:h,cars:c.meshes,startTraffic(d){d?h.onAfterRender=()=>{a=c,h.onAfterRender=()=>{}}:a=c},lamps:lg(l.lamps,e),trees:Sw(t,l,e)}},reflect:(...s)=>r.updateMirror.add(...s),async createBuildings(s){let o=await t.readBuildings(s);return o&&(t.roofs=pg(o,t.grid)),o&&dg(t,o,e,s)},beforeDraw(s,o,l){a?.update(o.position,l),r.updateMirror.render(s,o)}}}function xg(t,e,i){let r=new At(e,e/2,{...or(t),generateMipmaps:!0,minFilter:ti,magFilter:It,wrapS:Ui,depthBuffer:!1}),a=new Ke(new Xi(2,2),new it({vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",uniforms:{uPhotoSunset:{value:i&&i[0]},uPhotoEast:{value:i&&i[1]}},fragmentShader:`
        varying vec2 vUv;
        uniform sampler2D uPhotoSunset,uPhotoEast;
        ${hm}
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
      `,depthTest:!1,toneMapped:!1}));a.frustumCulled=!1;let n=new Jr;n.add(a);let s=t.getRenderTarget();return t.setRenderTarget(r),t.render(n,new Ma),t.setRenderTarget(s),r.texture.colorSpace=sn,r.texture.mapping=Yn,r.texture}function yg(t){let e=new Ke(new Ph(1,48,16,0,2*Math.PI,0,1.63),new it({uniforms:{uSkyMap:{value:t}},side:Mi,depthWrite:!1,vertexShader:`
        varying vec3 vDirection;
        void main(){
          vDirection=position;
          vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);
          gl_Position=p.xyww;
        }
      `,fragmentShader:`
        varying vec3 vDirection;
        ${Gt}
        void main(){
          vec3 d=normalize(vDirection);
          d.y=max(d.y,.004);
          gl_FragColor=vec4(sampleSky(d,0.),1.);
        }
      `}));return e.frustumCulled=!1,e.renderOrder=10,e}function _g(t,e,i){let r=i?120:176,a=new Ei(.15,1,.46),n=new os(a,new it({uniforms:e,vertexShader:`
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
          ${Gt}
          void main(){
            vec3 N=normalize(vNormal);
            float s=max(dot(N,normalize(vec3(-.6,.075,.8))),0.);
            vec3 c=vec3(.045,.045,.075)+vec3(.55,.24,.13)*s+vec3(1.,.52,.22)*1.5*exp(-vHalfHeight*3.2);
            gl_FragColor=vec4(applyHaze(c,vWorldPosition-cameraPosition,5200.),1.);
          }
        `}),r),s=new Ii;for(let o=0;o<r;o++){let l=o/r*Qe,[c,h,d,u]=lr(l),p=l/Qe*2*Math.PI,g=6.2+3*Math.sin(2*p+9)+1.1*Math.sin(3*p-4.6),v=Dt(l,37)*.55;s.position.set(c+d*v,Wf-.05+g/2,h+u*v),s.rotation.y=Math.atan2(d,u),s.scale.set(1,g,1),s.updateMatrix(),n.setMatrixAt(o,s.matrix)}t.add(n)}function Sg(t,e,i){let r=[],a=[],n=[],s=[],o=[],l=i?72:104;for(let h=1;h<=36;h++){let d=Et(h)-.04,u=h===1?6.3:3.28,p=null,g=[];for(let v=0;v<=l;v++)g.push(v/l*Qe);g.push(20),g.sort((v,m)=>v-m);for(let v of g){let[m,f,x,S]=lr(Math.min(v,Qe-1e-4)),_=r.length/3;r.push(m,d,f,m,d+u,f),a.push(x,0,S,x,0,S),n.push(v,0,v,u),s.push(h,h),p!==null&&o.push(p,_,p+1,_,_+1,p+1),p=_}}let c=ra(r,null,o,{aFloor:[s,1],aGlassCoords:[n,2]});c.setAttribute("normal",new Be(a,3)),t.add(new Ke(c,new it({uniforms:e,vertexShader:`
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
            ${Er}
            ${Gt}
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
          `})))}function Mg(t,e,i){let r=i?120:208,a=[1,.6,.3],n=[],s=[],o=[],l=[],c=(g,v,m,f,x)=>(n.push(g,v,m),s.push(...f),o.push(x),n.length/3-1),h={positions:[],floors:[],indices:[],sides:[]},d={positions:[],floors:[],indices:[],sides:[],stations:[]};for(let g=2;g<=37;g++){let v=Et(g)-.04,m=v-.3,f=g===37,x=null,S=null,_=null;for(let b=0;b<=r;b++){let w=b/r*Qe,[T,y,M,I]=lr(w),R=Dt(w,g)*(f?1.12:1),D=q=>T+M*q,B=q=>y+I*q,U=[.8,.76,.72],N=Oo(M,0,I).map((q,Y)=>q*U[Y]),k=q=>a.map(Y=>Y*.62*Math.exp(-q/2.1)),W=q=>Oo(0,1,0).map((Y,ie)=>(Y*.8+k(q)[ie]*.4)*U[ie]*.75),j=q=>Oo(M*.3,-1,I*.3).map((Y,ie)=>(Y*.3+k(q)[ie]*.55)*U[ie]),V=[c(D(f?-12:-.4),v,B(f?-12:-.4),W(0),g),c(D(R*.45),v,B(R*.45),W(R*.45),g),c(D(R-.07),v,B(R-.07),W(R),g),c(D(R),v-.07,B(R),N,g),c(D(R),m+.09,B(R),N,g),c(D(R-.1),m,B(R-.1),j(R),g),c(D(R*.5),m,B(R*.5),j(R*.5),g),c(D(-.4),m,B(-.4),j(0),g)];if(x)for(let q=0;q<7;q++)l.push(x[q],x[q+1],V[q],V[q],x[q+1],V[q+1]);x=V;let H=h.positions.length/3;if(h.positions.push(D(R+.012),m+.08,B(R+.012),D(R+.012),m+.08,B(R+.012)),h.floors.push(g,g),h.sides.push(1,-1),S!==null&&h.indices.push(S,S+1,H,H,S+1,H+1),S=H,!f){let q=d.positions.length/3;d.positions.push(D(R-.12),v,B(R-.12),D(R-.12),v+1.05,B(R-.12)),d.floors.push(g,g),d.sides.push(0,1),d.stations.push(w,w),_!==null&&d.indices.push(_,q,_+1,q,q+1,_+1),_=q}}}let u=`
      varying vec3 vColor;
      varying float vFloor;
      varying vec3 vWorldPosition;
      uniform float uHotFloor,uSelected;
      ${Gt}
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
    `;t.add(new Ke(ra(n,s,l,{aFloor:[o,1]}),new it({uniforms:e,vertexColors:!0,vertexShader:p,fragmentShader:u,side:mt}))),t.add(new Ke(ra(h.positions,null,h.indices,{aFloor:[h.floors,1],aSide:[h.sides,1]}),new it({uniforms:e,side:mt,transparent:!0,depthWrite:!1,vertexShader:`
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
          `}))),t.add(new Ke(ra(d.positions,null,d.indices,{aFloor:[d.floors,1],aSide:[d.sides,1],aStation:[d.stations,1]}),new it({uniforms:e,side:mt,transparent:!0,depthWrite:!1,vertexShader:`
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
            ${Gt}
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
          `})))}var qt=t=>Number(t).toFixed(4);function bg(t,e){let i=tr.floor,[r,a,n]=tr.cutout,[s,o]=tr.doubleHeight,l=1.5*Math.PI,c=Et(i+1),h=tr.openDepths.map(V=>l+V-3);e.uPenthouseFloor={value:i},e.uUpperOpen={value:0};let d=`uniform float uPenthouseFloor,uUpperOpen;float ownFloor(float f,float u){return max(1.-step(.5,abs(f-u)),(1.-step(.5,abs(u-uPenthouseFloor)))*(1.-step(.5,abs(f-u-1.))));}
`;e.uOpenSpan={value:new Ee},e.uChosenSpan={value:new Ee(0,Qe)};let u=`uniform vec2 uChosenSpan;
    float selected(float s){
      if(s>uChosenSpan.y&&uChosenSpan.x<0.)s-=${qt(Qe)};
      return step(uChosenSpan.x,s)*step(s,uChosenSpan.y);
    }
`,p=[],g=(V,H,q,Y)=>{if(!V[H].includes(q)){p.push(q.slice(0,60));return}V[H]=V[H].split(q).join(Y)},v=(V,H)=>{V[H]=d+V[H]},m=null,f=null,x={};t.traverse(V=>{let H=V.material;if(!H||!H.isShaderMaterial)return;let q=V.geometry.attributes;if(q.aFloor&&q.color&&!V.isInstancedMesh)m=H,x.slabs=1,v(H,"fragmentShader"),g(H,"fragmentShader","max(1.-step(.5,abs(vFloor-uHotFloor)),1.-step(.5,abs(vFloor-uHotFloor-1.)))","max(ownFloor(vFloor,uHotFloor),ownFloor(vFloor-1.,uHotFloor))"),g(H,"fragmentShader","void main(){",`
          void main(){
            if(abs(vFloor-uPenthouseFloor-1.)<.5&&vWorldPosition.x>${qt(r-10)}&&vWorldPosition.x<${qt(a-10)}&&vWorldPosition.z>${qt(11-.5)}){
              float t=(vWorldPosition.x+10.)/${qt(Qe)}*6.2831853,wd=2.5+2.9*pow(.5+.5*sin(2.*t+${qt(i+1)}*.235+.4),1.25)+1.1*(.5+.5*sin(3.*t-${qt(i+1)}*.16+1.2));
              if(vWorldPosition.z<${qt(11-n)}+wd)discard;
            }
        `);else if(q.aSide&&q.aStation)f=H,x.railing=1,g(H,"fragmentShader","void main(){",`
          void main(){
            if(vWorldPosition.y>${qt(c-.2)}&&vWorldPosition.y<${qt(c+1.2)}&&vStation>${qt(r)}&&vStation<${qt(a)})discard;
        `);else if(q.aSide&&q.aFloor)x.lightLine=1,v(H,"fragmentShader"),g(H,"fragmentShader","max(1.-step(.5,abs(vFloor-uHotFloor)),1.-step(.5,abs(vFloor-uHotFloor-1.)))","max(ownFloor(vFloor,uHotFloor),ownFloor(vFloor-1.,uHotFloor))");else if(q.aGlassCoords){x.glass=1,v(H,"fragmentShader"),g(H,"fragmentShader","if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;",`if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;if(abs(uOpenFloor-uPenthouseFloor)<.5){float sv=vUv.x>${qt(Qe/2)}?vUv.x-${qt(Qe)}:vUv.x;if(abs(fl-uPenthouseFloor)<.5&&sv>${qt(-h[0])}&&sv<${qt(20+h[0])})discard;if(abs(fl-uPenthouseFloor-1.)<.5&&(sv>${qt(s)}&&sv<${qt(o)}||uUpperOpen>.5&&sv>${qt(-h[1])}&&sv<${qt(20+h[1])}))discard;}`),H.fragmentShader=`uniform vec2 uOpenSpan;
`+H.fragmentShader;let Y="if(abs(fl-uOpenFloor)<.5&&vUv.x>.0&&vUv.x<20.)discard;",ie=`if(abs(fl-uOpenFloor)<.5){
        float s=uOpenSpan.x<0.&&vUv.x>${qt(Qe/2)}?vUv.x-${qt(Qe)}:vUv.x;
        if(abs(uOpenFloor-uPenthouseFloor)<.5){if(vUv.x>.0&&vUv.x<20.)discard;}
        else if(s>uOpenSpan.x&&s<uOpenSpan.y)discard;
      }`;g(H,"fragmentShader",Y,ie),g(H,"fragmentShader","float hot=1.-step(.5,abs(fl-uHotFloor));","float hot=ownFloor(fl,uHotFloor)*selected(vUv.x);")}else q.aTree?(x.shrubs=1,v(H,"vertexShader"),g(H,"vertexShader","abs(aTree.z-uOpenFloor)<.5","ownFloor(aTree.z,uOpenFloor)>.5&&abs(uOpenFloor-uPenthouseFloor)<.5")):q.aFloor&&V.isInstancedMesh&&(x.planters=1,v(H,"vertexShader"),g(H,"vertexShader","abs(aFloor-uOpenFloor)<.5?0.:1.","ownFloor(aFloor,uOpenFloor)>.5&&abs(uOpenFloor-uPenthouseFloor)<.5?0.:1."))}),t.traverse(V=>{let H=V.material;if(!H?.isShaderMaterial)return;let q=V.geometry.attributes;if(q.aGlassCoords&&(H.fragmentShader=u+H.fragmentShader),H!==m&&(!q.aSide||!q.aFloor||q.aStation))return;let Y=q.position.count,ie=H===m?8:2,pe=Y/(ie*36),de=Float32Array.from({length:Y},($,Q)=>Math.floor(Q/ie)%pe*Qe/(pe-1));V.geometry.setAttribute("station",new gt(de,1)),H.vertexShader=`attribute float station;varying float vStation;
`+H.vertexShader,g(H,"vertexShader","void main(){","void main(){vStation=station;"),H.fragmentShader=u+`varying float vStation;
`+H.fragmentShader;let z="max(ownFloor(vFloor,uHotFloor),ownFloor(vFloor-1.,uHotFloor))";g(H,"fragmentShader",z,z+"*selected(vStation)")});for(let V of["slabs","railing","lightLine","glass","shrubs","planters"])x[V]||p.push("нет слоя "+V);p.length;let S=[],_=[],b=[],w=[],T=c-.34,y=c-.04,M=[.3,.215,.165],I=[.36,.27,.215],R=(V,H)=>{V.forEach(([q,Y],ie)=>{let pe=S.length/3;S.push(q,T,Y,q,y,Y),_.push(...H.map(de=>de*.8),...H),b.push(i+1,i+1),ie&&w.push(pe-2,pe,pe-1,pe,pe+1,pe-1)})},D=V=>Dt(V,i+1),B=r-10,U=a-10,N=[];for(let V=0;V<=48;V++){let H=r+(a-r)*V/48;N.push([H-10,11+D(H)-n])}R([[B,11-.4],[B,11+D(r)-n]],M),R(N,I),R([[U,11+D(a)-n],[U,11-.4]],M);let k=(V,H,q)=>{let Y=new ut;Y.setAttribute("position",new Be(V,3));for(let ie in H)Y.setAttribute(ie,new Be(H[ie][0],H[ie][1]));return Y.setIndex(q),Y},W=V=>{let H=Object.create(V);H.uniforms={};let q=new it().copy(H);return q.uniforms=e,q};if(m&&t.add(new Ke(k(S,{color:[_,3],aFloor:[b.map(()=>-9),1]},w),W(m))),f){let V=[],H=[],q=[],Y=[],ie=[];for(let[pe,de]of[[B,r],[U,a]]){let z=D(de)-.12,$=V.length/3;for(let[Q,he]of[[11,0],[11+z,z]])V.push(pe,y,Q,pe,y+1.05,Q),H.push(i+1,i+1),q.push(0,1),Y.push(200+he,200+he);ie.push($,$+2,$+1,$+2,$+3,$+1)}t.add(new Ke(k(V,{aFloor:[H,1],aSide:[q,1],aStation:[Y,1]},ie),W(f)))}let j=new Ke(new Xi(U-B,.4),new it({uniforms:e,vertexShader:"uniform float uOpenFloor,uPenthouseFloor;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position*(abs(uOpenFloor-uPenthouseFloor)<.5?0.:1.),1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.030,.027,.030,1.);}"}));j.position.set((B+U)/2,c-.19,11+.012),t.add(j)}var bs=56;function Mw(){let t=[],e=[];for(let i=2;i<=36;i++){let r=Et(i)-.34,a=t.length/3;for(let n=0;n<=bs;n++){let[s,o,l,c]=lr(n/bs*Qe-1e-4*(n===bs)),h=Dt(n/bs*Qe,i);if(t.push(s,r,o,s+l*h,r,o+c*h,s+l*h,r+1.45,o+c*h,s,r+1.45,o,s,r+3.6,o),n)for(let d=0;d<4;d++){let u=a+(n-1)*5+d,p=u+5;e.push(u,p,u+1,p,p+1,u+1)}}}return new Ke(ra(t,null,e,{}),new wi({side:mt}))}function wg(t,e){let i=new Bt,r={uSkyMap:{value:t},uOpenFloor:{value:-1},uHotFloor:{value:-1},uSelected:{value:-1},uTime:{value:0},uGlowPower:{value:1},uPixelSize:{value:.001},uPlantAtlas:{value:null}};return Mg(i,r,e),Sg(i,r,e),_g(i,r,e),eg(i,r,e),i.children.forEach(a=>{!a.renderOrder&&!a.material.transparent&&(a.renderOrder=a===i.userData.plants?2:1)}),bg(i,r),{root:i,uniforms:r,pickMesh:Mw(),floorOfFace:a=>2+Math.floor(a/(bs*8))}}var Eg=7e3,yu=t=>yn(`assets/42127434de/environment/${t}.webp`).then(e=>(e.colorSpace=ci,e.anisotropy=8,e),()=>null);function _u(...t){let e=new Set;for(let i of t)i.traverse(({material:r})=>r?.isShaderMaterial&&e.add(r));for(let i of e){i.uniforms.uCompress=pi;let r=i.fragmentShader.replace(/\}\s*$/,"");i.fragmentShader=`uniform float uCompress;
${r}
if(any(isnan(gl_FragColor))||any(isinf(gl_FragColor)))gl_FragColor=vec4(0.,0.,0.,1.);
gl_FragColor.rgb=clamp(gl_FragColor.rgb,0.,40.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}}function bw(t){t.frustumCulled&&(t.frustumCulled=!1,t.onAfterRender=()=>{t.frustumCulled=!0,t.onAfterRender=()=>{}})}async function Tg(t,e,i,r){let{renderer:a,scene:n}=t,[s,o,l]=await Promise.all([r.track("sunset",vn(yu("sky-sunset"),Eg)),r.track("east",vn(yu("sky-east"),Eg)),r.track("sections",Qm(Zm,r))]),c=xg(a,lt?2048:4096,s&&o&&[s,o]);r.done("sky"),await t.nextStep();let h=wg(c,lt);r.done("tower"),await t.nextStep();let d=Km(h.uniforms,i,wt),u=vg(l,h.uniforms);h.root.add(u.group),r.done("surroundings"),h.place=l,h.metersAboveWater=w=>Math.max(0,Math.round(w-l.waterLevel)),h.beforeDraw=w=>{d.beforeDraw(),h.root.userData.sortPlants(w.position);let T=t.app.mode;u.beforeDraw(a,w,T==="apartment"||T==="flight")},s?.dispose(),o?.dispose();let p=async(w,T)=>{e()?await t.drawBeforeShow(w):w.forEach(bw);for(let y of w)y.visible=!0;T?d.show(T):i()},g=()=>e()?t.nextStep():wa(0),v=async(w,T)=>{for(let y of w)y.visible=!1;u.group.add(...w),await p(w,T)},m=async()=>{let w=await u.createStreets(g,lt);if(!w)return null;let{roads:T,lamps:y,trees:M,cars:I}=w;_u(T,y,M,...I);let R=!e();return await v([T,y,...I],"streets"),w.startTraffic(R),u.reflect(y),r.done("streets"),M},f=async w=>{await l.cityFiles;let T=await yu("plants");if(!T)return;e()&&(await t.nextStep(),await wn(a,lt).upload(T,t.nextStep)),h.uniforms.uPlantAtlas.value=T,await p([h.root.userData.plants],"plants");let y=await w;y&&(await v([y],"trees"),r.done("trees"))},x=async()=>{let w=await u.createBuildings(g);w&&(_u(...w.meshes),await v(w.meshes,"buildings"),u.reflect(...w.reflected),r.done("buildings"))};n.add(yg(c),h.root),n.environment=null,_u(n),r.done("scene");let S=m(),_=$m(x(),S),b=Promise.allSettled([_,f(S)]);return{building:h,lateImages:b,nearCity:_,city:d}}var st=(t,e,i)=>Math.min(i,Math.max(e,t)),Mt=(t,e,i)=>t+(e-t)*i,Ar=t=>t*t*t*(t*(t*6-15)+10),xl=(t,e)=>(t<e?t*t/(2*e):t-e/2)/(1-e/2),qi=t=>(t=st(t,0,1),t*t*t*t*(35+t*(-84+t*(70-20*t)))),vi=(t,e)=>{let i=(e-t)%(2*Math.PI);return i>Math.PI&&(i-=2*Math.PI),i<-Math.PI&&(i+=2*Math.PI),i},Di=(t,e,i,r,a,n,s)=>{let o=2/a,l=Math.exp(-o*s),c=st(t[e]-r,-n*a,n*a),h=t[e]-c,d=(t[i]+o*c)*s;t[i]=(t[i]-o*d)*l,t[e]=h+(c+d)*l},Su=(t,e,i,r)=>{let a=st(r/i,0,1);return t*Ar(a)+e*i*a*(1-a*a*(6-a*(8-3*a)))};var Rg,Yi=(t,e=5200)=>{let i=Me("#hint");i.textContent=t,i.classList.add("active"),clearTimeout(Rg),Rg=setTimeout(Zi,e)},Zi=()=>Me("#hint").classList.remove("active");function Ag(t,e,i,r,a=!1){let s=[si(0,0,0)],o=Math.acos(st(e.dot(i),-1,1)),l=e.clone().cross(i).normalize(),c=u=>u<.06?u*u/.12:u-.03;for(let u=0;u<96;u++){let p=u/95,g=a?p<.5?c(p)/.94:1-c(1-p)/.94:p*p*(3-2*p);s.push(s[u].clone().add(e.clone().applyAxisAngle(l,o*g)))}let h=e.clone().add(i).length()*r/s[96].length(),d=t.clone().addScaledVector(e,-r);for(let u of s)u.multiplyScalar(h).add(d);return s.unshift(d.clone().addScaledVector(e,-h)),s.push(s[97].clone().addScaledVector(i,h)),{len:96*h,at:u=>{let p=st(u/h,0,96),g=Math.min(95,Math.floor(p)),v=p-g,m=1-v;return s[g].clone().multiplyScalar(m*m*m/6).addScaledVector(s[g+1],(4-6*v*v+3*v*v*v)/6).addScaledVector(s[g+2],(4-6*m*m+3*m*m*m)/6).addScaledVector(s[g+3],v*v*v/6)}}}function yl(t,e){let i=t.viewpoints.currentEntrance(),r=i.facing,a=r<0?Math.PI:0,n=xe=>si(r*xe.x,xe.y,r*xe.z),s=xe=>{let ye=t.orbit.getView({...xe,azimuth:xe.azimuth+a});return{...ye,position:n(ye.position),target:n(ye.target)}},o=e?Math.abs(t.orbit.azimuthSpeed):0,l=vi(a,t.orbit.azimuth),c=e&&(o||t.orbit.elevationSpeed||t.orbit.zoomSpeed)?Math.min(.45,1.15/o):0,h=Math.min(c,.01/Math.abs(t.orbit.zoomSpeed)),d=vi(0,l+c*t.orbit.azimuthSpeed),u=st(t.orbit.elevation+h*t.orbit.elevationSpeed,t.orbit.lowestElevation,.34),p=st(t.orbit.zoom+h*t.orbit.zoomSpeed,.42,1),g=s({...t.orbit,azimuth:l}),v=c?s({...t.orbit,azimuth:d,elevation:u,zoom:p}):g,m=t.viewpoints.landingView(),f=n(t.viewpoints.toWorld(...m.position,m.eyeHeight??1.55)),x=Ss(f,n(t.viewpoints.toWorld(...m.lookAt))),S=si(f.x,f.y,11+Dt(i.station,t.selectedFloor)-.12),_=v.position.clone().sub(S),b=_.y;_.y=0;let w=Math.atan2(_.x,_.z),T=Ar(st((Math.abs(d)-.9)/.67,0,1)),y=Ar(st((Math.abs(d)-1.57)/1.57,0,1)),M=Math.sign(w),I=Ar(st((1-p)/.55,0,1)),R=1.35*y*I;S.z+=R,_.z-=R;let D=Math.min(Math.abs(w),.94);for(let xe of aa(t.selectedFloor)){let ye=xe-(r<0?Qe/2:0);if(ye<0||ye>20)continue;let[je,ke,ft]=wr(xe,t.selectedFloor,.36),ht=je*r,zt=ke*r,oi=M*(ht-S.x),Ri=zt-S.z;if(!(oi<0))for(;D>0&&oi*Math.cos(D)-Ri*Math.sin(D)-1.1*Math.abs(Math.cos(ft-M*D))-.6*Math.abs(Math.sin(ft-M*D))<1.34;)D-=.01}let B=M*Math.max(D,.7*y),U=si(Math.sin(B),0,Math.cos(B)),N=43-21*y,k=_.clone().addScaledVector(U,-N),W=si(0,0,0),j=Math.min(40,k.length()*.45),V=Math.max(y,T*I),H=j;if(V)for(let xe=0;xe<12;xe++){W.copy(k).addScaledVector(U,-H).normalize();let ye=Math.acos(st(U.dot(W),-1,1));H=Mt(j,25*(Math.tan(ye/2)+ye*.038),V)}let q=N+H,Y=S.clone().addScaledVector(U,q);k.addScaledVector(U,-H),W.copy(k).normalize();let ie=Ag(Y,U,W,H,!0),pe=N+ie.len+k.length()-H,de=b/pe,z=Math.hypot(1,de),$=U.clone().setY(de).normalize(),Q=si(0,0,1),he=2.25,we=Ag(S,Q,$,he),le=S.z-f.z-he,Ae=le+we.len+pe*z-he,se=7+T*9,ae=Math.log1p(Ae/se),me=e?3:(e?3.1:2.7)+T*(e?.8:.65)+y*(e?.9:.8),Ce=xe=>{if(xe<le)return f.clone().addScaledVector(Q,xe);if(xe-=le,xe<we.len)return we.at(xe);let ye=(xe-we.len+he)/z,je=ye-q+H;return(je<0?S.clone().addScaledVector(U,ye):je<ie.len?ie.at(je):Y.clone().addScaledVector(W,H+je-ie.len)).setY(S.y+de*ye)},Le=(xe,ye)=>xe<=0?0:xe>=ye?xe-ye/2:ye*(xe/ye)**3*(1-xe/ye/2),De=(xe,ye)=>(Le(xe,ye)-Le(xe-1+ye,ye))/(1-ye),Ne=new Li().setFromQuaternion(Ss(g.position,g.target),"YXZ"),P=new Li().setFromQuaternion(x,"YXZ"),O=Mt(B,M*.94,y),C=d+vi(d,O),K=vi(d,Ne.y),ce=1e-6,_e=c?s({...t.orbit,azimuth:d,elevation:t.orbit.elevation+ce*t.orbit.elevationSpeed,zoom:t.orbit.zoom+ce*t.orbit.zoomSpeed}):g,A=g.position.clone().applyAxisAngle(_s,-K).sub(v.position),E=_e.position.clone().sub(v.position).sub(A).multiplyScalar(h/ce).add(A),G=c?(new Li().setFromQuaternion(Ss(_e.position,_e.target),"YXZ").x-Ne.x)/ce:0,te=.36+.07*Math.log(_.length()/280),oe=si(f.x,f.y,6),fe=n(t.viewpoints.windowPoint()),Se=si(0,0,0),X=new Jt,be=m.lens?t.viewpoints.lensToFov(m.lens):t.walker.interiorFov(),Pe=(xe,ye,je)=>(Se.subVectors(fe,xe).applyQuaternion(X.copy(ye).invert()),Se.multiplyScalar(-t.stage.height/(2*Se.z*Math.tan(je*Math.PI/360)))),He=Pe(g.position,Ss(g.position,g.target),g.fov).y+g.offsetY,ge=-Math.atan(de),Ie=new Li(0,0,0,"YXZ"),We=.58-.12*T-.03*y+.025*(1-T)*Ar(st((Math.abs(B)-.55)/.3,0,1)),et=st(1.5-o,0,1),dt=2+Ar(st((o-1.5)/1.8,0,1)),Z=dt*c,ve=xe=>xe>=1?0:(1-xe)**3*(1+(3-dt)*xe+2*xe*xe*et),Te=.32-.08*T,Ve=.52+(.06+.06*(1-p))*y,Xe=xe=>{let ye=xe*me,je=De(xe,Te),ke=se*Math.expm1(ae*(1-je)),ft=Ce(ke),ht=ye<Z?ve(ye/Z):0,zt=K*ht;if(ht){let Vr=h===c?ht:ve(ye/(dt*h));ft.addScaledVector(A,Vr).addScaledVector(E,Vr*(1-Vr)).applyAxisAngle(_s,zt)}if(o&&ye<.9){let Vr=1-.02*(K*(1-ht))**2*(1-Ar(ye/.9));ft.x*=Vr,ft.z*=Vr}let oi=De(st(xe/.4,0,1),.38),Ri=De(st((xe-te)/Ve+.5,0,1),.29-.025*y),yi=De(st(1-(1-xe)/We,0,1),.35-.04*y),Ai=Math.atan2(oe.y-ft.y,Math.hypot(oe.x-ft.x,oe.z-ft.z)),ui=Mt(d,C,Mt(oi,Ri,T))+(P.y-O)*yi+zt,dr=G?Ne.x+G*(xe*me-Le(xe*me,.32)):Ne.x,Gr=Mt(Mt(dr,Mt(Ai,ge,.33*y),oi),P.x,yi),Fi=new Jt().setFromEuler(Ie.set(Gr,ui,0)),In=qi((je-.12*(1-y))/(.8-.33*y)),ha=Mt(g.fov,be,In),Da=qi((ke-4)/11),Dn=Da?Pe(ft,Fi,ha):Se.set(0,0,0),Ul=g.offsetX*(1-oi)+(.25+.36*y)*T*oi*Da*Dn.x,zl=(He*(1-oi)-Dn.y)*Da;return r<0&&(ft.x=-ft.x,ft.z=-ft.z,Fi.premultiply(new Jt().setFromAxisAngle(_s,a))),{position:ft,rotation:Fi,interiorWeight:In,view:{fov:ha,offsetX:Ul,offsetY:zl}}},Re=t.stage.camera.position.clone(),ze=t.stage.camera.quaternion.clone(),ee=Xe(e?0:1);return{release:Z,pose:Xe,finalAzimuth:d+a,finalElevation:u,finalZoom:p,progress:0,duration:wt?.01:me,isInward:e,positionOffset:Re.sub(ee.position),rotationOffset:ze.multiply(ee.rotation.clone().invert()),startAzimuth:t.orbit.azimuth}}var ww=.7,Cg=1.2,_l=class{constructor(e){this.stage=e,this.picture=document.createElement("canvas"),this.picture.id="last-frame"}capture(){let{picture:e,stage:i}=this,{camera:r,canvas:a}=i;if(this.fading?.cancel(),e.width=a.width,e.height=a.height,!wt){let{elements:n}=r.projectionMatrix;for(let s of[0,1,4,5,8,9,12,13])n[s]/=Cg;r.projectionMatrixInverse.copy(r.projectionMatrix).invert()}i.drawFrame(),e.getContext("2d",{alpha:!1}).drawImage(a,0,0),r.updateProjectionMatrix(),this.show(0),document.body.append(e),wt&&(this.fading=e.animate([{opacity:1},{opacity:0}],{duration:500,fill:"both"}),this.fading.onfinish=()=>this.remove())}show(e){if(!this.picture.width)return;let i=e/ww;if(i>=1){this.remove();return}let r=i*i*(3-2*i);this.picture.style.opacity=1-(i+r)/2,wt||(this.picture.style.transform=`scale(${Cg**(1-xl(i,.4))})`)}remove(){this.picture.remove(),this.picture.width=this.picture.height=0}};function Pg(t){let e=null,i=new Jt,r=new Jt,a=()=>{let n=t.view;return n&&n.enabled?[n.offsetX/n.fullWidth,n.offsetY/n.fullHeight]:[0,0]};return{reset(){e=null},keep(){let[n,s]=a();e={position:t.position.clone(),rotation:t.quaternion.clone(),fov:t.fov,x:n,y:s,elapsed:0,duration:0}},apply(n,s,o,l){if(!e)return;let[c,h]=a();e.duration||(e.position.sub(t.position),e.rotation.multiply(t.quaternion.clone().invert()),e.fov-=t.fov,e.x-=c,e.y-=h,e.duration=Math.max(.05,Math.min(.7,s))),e.elapsed+=n;let d=1-Ar(Math.min(1,e.elapsed/e.duration));if(d<=0){e=null;return}t.position.addScaledVector(e.position,d),t.quaternion.premultiply(r.copy(i).slerp(e.rotation,d)),t.fov+=e.fov*d,t.setViewOffset(o,l,(c+e.x*d)*o,(h+e.y*d)*l,o,l)}}}var Ew=6,Tw=2.8,Rw=.3,Sl=class{constructor(e){this.app=e,this.waiting=null,this.lastFrame=new _l(e.stage),this.veil=new Ke(new Xi(20,3.24),new it({uniforms:{uCompress:pi,uOpacity:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=vec2(uv.x*20.,uv.y*3.24);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
    `})),this.veil.renderOrder=6,this.veil.visible=!1,e.stage.scene.add(this.veil),this.scratchRotation=new Jt,this.facing=new $e,this.levelAngles=new Li(0,0,0,"YXZ"),this.rotationSmoother=Pg(e.stage.camera),addEventListener("resize",()=>{if(e.mode!=="flight"||!e.flight)return;e.orbit.measureLayout(),e.viewpoints.updateRoomViews(),this.rotationSmoother.keep();let{pose:i,release:r,finalAzimuth:a,finalElevation:n,finalZoom:s}=yl(e,e.flight.isInward);Object.assign(e.flight,{pose:i,release:r,finalAzimuth:a,finalElevation:n,finalZoom:s})})}get isHolding(){return this.isWaiting&&Math.abs(this.app.orbit.azimuthSpeed)<.004}async enter(){let{app:e}=this,{loader:i,card:r}=e;if(e.mode!=="tower"||this.isWaiting||r.shownFloor!==e.selectedFloor)return;let{visit:a}=e.selection;if(clearTimeout(i.preloadTimer),!i.isReady(a)){let n=this.waiting={elapsed:0};e.orbit.isTurning=!1,i.state={...a,hasFailed:!1},r.updateEnterButton(),e.pageControls.syncHistory();let s=await i.request(a);if(this.waiting!==n)return;if(!s||e.mode!=="tower"||!i.isReady(a)){this.cancelWaiting();return}this.waiting=null}this.takeOff()}get isWaiting(){return!!this.waiting}cancelWaiting(){this.waiting&&(this.waiting=null,this.app.card.updateEnterButton(),this.app.pageControls.syncHistory())}stepWaiting(e){let{loader:i,selection:r,card:a}=this.app,{visit:n}=r;!this.waiting||i.cache.get(n.layoutId)?.isDownloading||(this.waiting.elapsed+=e,!(this.waiting.elapsed<15)&&(i.giveUp(n),this.cancelWaiting(),a.updateEnterButton()))}takeOff(){let{app:e}=this;e.floors.hover(-1),e.building.uniforms.uHotFloor.value=-1,e.viewpoints.updateRoomViews(),e.walker.path=null,e.walker.isSettling=!1,e.walker.onArrival=null,e.isLeaving=!1,e.orbit.apply(),e.orbit.isTurning=!1,e.flight=yl(e,!0),Object.assign(e.flight,{elapsed:0,glow:0,pace:1}),e.setMode("flight"),Me("#apartment-card").classList.remove("active")}setVeilGlow(e){let{app:i}=this,r=i.viewpoints.currentEntrance(),[a,n]=r.span,s=Math.max(0,a-(r.facing<0?Qe/2:0)),o=Math.min(20,n-(r.facing<0?Qe/2:0));this.veil.scale.x=(o-s)/20,this.veil.rotation.y=r.facing<0?Math.PI:0,this.veil.visible=e>.003,this.veil.material.uniforms.uOpacity.value=e,this.veil.position.copy(i.viewpoints.toWorld(r.facing*((s+o)/2-10),r.y-.28*r.facing,1.6))}reveal(){let{app:e}=this;e.building.uniforms.uOpenSpan.value.set(...e.viewpoints.currentEntrance().span),e.building.uniforms.uOpenFloor.value=e.selectedFloor,e.apartment.root.visible=!0}turnBack(){if(this.isWaiting)return this.cancelWaiting(),!0;let{flight:e}=this.app;return e?.isInward?(e.isReturning=!0,e.pace=Math.min(0,e.pace),!0):!1}advanceEntry(e,i){if(e.elapsed+=i,e.isReturning){let r=-Math.min(1,(e.progress+.004)/.09),a=e.progress<.12?.12:.45;e.pace+=(r-e.pace)*(1-Math.exp(-i/a))}return this.advanceVeil(e,i),i/e.duration*e.pace}advanceVeil(e,i){e.isReturning?e.glow*=Math.exp(-i/.25):e.isRevealed?e.glow=Math.max(0,e.glow-i/.8):(e.glow=wt?0:Math.min(1,e.glow+i/.32),(wt||e.glow===1)&&(e.isRevealed=!0,this.reveal())),this.setVeilGlow(e.isRevealed?e.glow*e.glow*(3-2*e.glow):e.glow)}leave(e){let{app:i}=this,{walker:r,navigation:a,orbit:n}=i;if(i.mode!=="apartment"||i.isLeaving)return;r.stopWalk(),i.input.pressedKeys.clear(),i.input.cancelGesture(),Zi(),r.apply(),this.lastFrame.capture(),a.isTwoLevel&&(a.currentZone=0),r.land(i.viewpoints.landingView()),r.cancelWelcome(),r.apply(),n.targetZoom=n.zoom,n.targetAzimuth=n.azimuth,n.targetElevation=n.elevation,n.azimuthSpeed=n.elevationSpeed=n.zoomSpeed=0;let s=i.flight=yl(i,!1),o=i.viewpoints.windowPoint();for(;s.progress<.6&&s.pose(1-s.progress).position.distanceTo(o)<Ew;)s.progress+=.005;s.positionOffset.set(0,0,0),Object.assign(s,{start:s.progress,elapsed:0,onFinish:typeof e=="function"?e:null}),i.setMode("flight")}departure(e,i){if(wt)return 1;e.elapsed+=i,this.lastFrame.show(e.elapsed);let r=Math.min(1,e.elapsed/Tw);return Mt(e.start,1,xl(r,Rw))}step(e){let{app:i}=this,r=i.flight;r.progress=r.isInward?st(r.progress+this.advanceEntry(r,e),0,1):this.departure(r,e);let a=r.pose(r.isInward?r.progress:1-r.progress),n=r.isInward?1-qi(r.progress/.4):1-qi((r.progress-r.start)/.2);if(i.stage.camera.position.copy(a.position).addScaledVector(r.positionOffset,n),i.stage.camera.quaternion.copy(a.rotation),r.isInward)n&&Math.abs(r.rotationOffset.w)<1-1e-12&&(this.levelAngles.setFromQuaternion(i.stage.camera.quaternion.premultiply(this.scratchRotation.identity().slerp(r.rotationOffset,n))),this.levelAngles.z=0,i.stage.camera.quaternion.setFromEuler(this.levelAngles));else{let{position:l,up:c,quaternion:h}=i.stage.camera;this.facing.lookAt(l,i.viewpoints.windowPoint(),c),h.slerp(this.scratchRotation.setFromRotationMatrix(this.facing),n)}let s=i.stage.camera.position.distanceTo(i.viewpoints.windowPoint(1.5));i.stage.camera.near=st(s*.06,.06,4);let o=a.interiorWeight;if(i.stage.camera.fov=a.view.fov,i.stage.camera.setViewOffset(i.stage.width,i.stage.height,a.view.offsetX,a.view.offsetY,i.stage.width,i.stage.height),i.stage.setInteriorExposure(o),r.isNearWindow=s<34,Me("#altitude b").textContent=i.building.metersAboveWater(i.stage.camera.position.y-1.55*o),i.framesToDraw=2,r.isReturning&&r.progress<.0025){i.flight=null,this.setVeilGlow(0),i.orbit.azimuthSpeed=i.orbit.elevationSpeed=i.orbit.zoomSpeed=0,i.orbit.targetAzimuth=i.orbit.azimuth,i.orbit.targetElevation=i.orbit.elevation,i.orbit.targetZoom=i.orbit.zoom,i.orbit.idleTime=0,i.stage.setInteriorExposure(0),i.setMode("tower"),i.building.uniforms.uHotFloor.value=i.selectedFloor,i.card.show(i.selectedFloor);return}if(r.progress>=1)if(i.flight=null,this.setVeilGlow(0),r.isInward){i.orbit.azimuth=i.orbit.targetAzimuth=r.finalAzimuth,i.orbit.elevation=r.finalElevation,i.orbit.zoom=r.finalZoom,i.orbit.azimuthSpeed=i.orbit.elevationSpeed=i.orbit.zoomSpeed=0,i.orbit.targetElevation=i.orbit.elevation,i.orbit.targetZoom=i.orbit.zoom,i.stage.camera.clearViewOffset();let l=i.viewpoints.landingView();if(i.walker.land(l),i.setMode("apartment"),i.panel.showRoom(i.viewpoints.currentEntrance().room??i.navigation.roomAt(i.walker.x,i.walker.y)),!Br&&!gn()){let c=i.apartment,h=i.navigation.roomAt?.(...i.viewpoints.welcomeView().position);setTimeout(()=>c.sharpen(i.stage.nextStep,()=>i.apartment===c&&i.mode==="apartment",h),700)}this.isWalkExplained||Yi(mn?"Ведите пальцем, чтобы осмотреться. Нажмите на пол, чтобы подойти":"Тяните мышью, чтобы осмотреться. Нажмите на пол, чтобы подойти"),this.isWalkExplained=!0}else i.building.uniforms.uOpenFloor.value=-1,i.apartment.root.visible=!1,i.orbit.azimuth=i.orbit.targetAzimuth,i.setMode("tower"),i.floors.select(i.selectedFloor),r.onFinish&&r.onFinish()}};function Mu(t,e){let i=t/e;return i<.8?.54075:i<1.25?.42:.63}function Lg({position:t,target:e,fov:i}){let r=t.x-e.x,a=t.z-e.z,n=t.y-e.y,s=Math.hypot(r,a),o=Math.hypot(s,n),l=1600/Math.tan(i*Math.PI/360);return([c,h,d,u],p,g=0)=>{let v=c+d*g-e.x,m=h+u*g-e.z,f=(v*r+m*a)/s,x=l/(o-(f*s+(p-e.y)*n)/o);return[Math.round(x*(v*a-m*r)/s),Math.round(1600-x*((p-e.y)*s-f*n)/o)]}}var Ml=class{constructor(e){this.app=e;let i=Mu(e.stage.width,e.stage.height),r=e.building.place.orbitElevation;if(this.lowestElevation=r-.03,Object.assign(this,{azimuth:i,elevation:r,targetAzimuth:i,targetElevation:r,zoom:1,targetZoom:1,idleTime:1,azimuthSpeed:0,elevationSpeed:0,zoomSpeed:0,direction:1,isTurning:!1}),this.upVector=si(0,0,0),this.forwardVector=si(0,0,0),this.scratchPoint=si(0,0,0),this.cardTop=1e9,this.titleBottom=0,this.floorSpeed=0,window.ResizeObserver){let a=new ResizeObserver(()=>this.measureLayout());a.observe(Me("#apartment-card")),a.observe(Me("#intro"))}addEventListener("resize",()=>this.measureLayout()),this.measureLayout(),this.SPIN_SPEED=.105}orbitPoint(e,i,r,a){return si(Math.sin(e)*Math.cos(i)*r,Math.max(4,a+Math.sin(i)*r),Math.cos(e)*Math.cos(i)*r)}projectTowerEnds(e,i,r,a,n=[0,142]){return this.forwardVector.copy(i).sub(e).normalize(),this.upVector.set(0,1,0).addScaledVector(this.forwardVector,-this.forwardVector.y).normalize(),n.map(s=>(this.scratchPoint.set(Math.sin(a)*12,s,Math.cos(a)*12).sub(e),this.scratchPoint.dot(this.upVector)/this.scratchPoint.dot(this.forwardVector)/r))}measureLayout(){let{app:e}=this,i=Me("#intro");this.cardTop=Me("#apartment-card").offsetTop-26,this.titleBottom=i.offsetTop+i.offsetHeight+12,e.framesToDraw=2}getView(e=this){let{app:i}=this,r=i.stage.width/i.stage.height<.8,a=zh.matches,n=Math.tan((r?36:35)*Math.PI/360),s=r?.54:i.stage.width/i.stage.height<1.25?.74:.85,o=st((1-e.zoom)*1.5,0,1),l=Mt(13,Et(i.selectedFloor)+2,o),c=142/(2*n*s),h=si(0,13,0),d=()=>{let[_,b]=this.projectTowerEnds(this.orbitPoint(e.azimuth,e.elevation,c,13),h,n,e.azimuth);return(b-_)/2/s};for(let _=0;_<3;_++)c*=d();let{orbitRadius:u=1/0}=i.building.place;if(c>u){c=u;for(let _=0;_<3;_++)n*=d()}let p=this.orbitPoint(e.azimuth,e.elevation,c*e.zoom,l),g=si(0,l,0),[v,m]=this.projectTowerEnds(p,g,n,e.azimuth),f=-(v+m)/2*(1-o)*i.stage.height/2,x=this.projectTowerEnds(p,g,n,e.azimuth,[Et(2)+(e.floor-2)*3.6])[0],S=a?Math.max(f+i.stage.height*.005,(1-x)*i.stage.height/2-this.cardTop):f-i.stage.height*.012*(1-o);return{position:p,target:g,fov:Math.atan(n)*360/Math.PI,offsetX:a?0:Bh.matches?i.stage.width*.065:-i.stage.width*.05,offsetY:S,crownY:(1-m)*i.stage.height/2-S}}apply(){let{app:e}=this;e.opening&&(this.azimuth=this.targetAzimuth=Mu(e.stage.width,e.stage.height),this.floor=e.selectedFloor);let i=this.getView();(e.mode==="tower"||e.opening)&&e.floors?.scale.update(i,e.stage.width,e.stage.height),e.opening&&startupGuard.loader?.setView(i,e.stage.width,e.stage.height),document.body.classList.toggle("close-up",zh.matches?i.crownY<this.titleBottom:Bh.matches&&this.zoom<.85),e.stage.camera.position.copy(i.position),e.stage.camera.fov=i.fov,e.stage.camera.near=4,e.stage.camera.setViewOffset(e.stage.width,e.stage.height,i.offsetX,i.offsetY,e.stage.width,e.stage.height),e.stage.camera.lookAt(i.target)}turn(e){let{app:i}=this;this.targetAzimuth=(this.isTurning?this.targetAzimuth:this.azimuth)+e*Math.PI/4,this.isTurning=!0,this.idleTime=0,this.direction=e,i.framesToDraw=2}step(e){let{app:i}=this;if(this.idleTime+=e,this.isHeld)Di(this,"azimuth","azimuthSpeed",this.targetAzimuth,.07,14,e);else if(this.isTurning)Di(this,"azimuth","azimuthSpeed",this.targetAzimuth,.45,9,e),Math.abs(this.targetAzimuth-this.azimuth)<.002&&Math.abs(this.azimuthSpeed)<.004&&(this.isTurning=!1);else{let a=lt?1-qi((this.idleTime-120)/4):1,n=wt||i.input.drag||i.flights.isWaiting?0:this.direction*this.SPIN_SPEED*qi((this.idleTime+.25)/1.1)*a,s=i.flights.isWaiting?.12:.8,o=Math.exp(-e/s);this.azimuth+=n*e+(this.azimuthSpeed-n)*s*(1-o),this.azimuthSpeed=n+(this.azimuthSpeed-n)*o,lt&&i.flights.isHolding&&!i.input.drag&&(this.azimuthSpeed=0),this.targetAzimuth=this.azimuth}let r=this.isHeld?.07:.3;return Di(this,"elevation","elevationSpeed",this.targetElevation,r,9,e),Di(this,"zoom","zoomSpeed",this.targetZoom,.28,9,e),wt?this.floor=i.selectedFloor:Di(this,"floor","floorSpeed",i.selectedFloor,.2,99,e),Math.abs(this.azimuthSpeed)+Math.abs(this.elevationSpeed)+Math.abs(this.zoomSpeed)+Math.abs(this.floorSpeed)>4e-4}start(){this.floor=this.app.selectedFloor,this.idleTime=2,this.azimuthSpeed=0}};var An=Math.PI/3,La=59*Math.PI/180,ws=10*Math.PI/180,Ug=.8,bu=[1.45,1.6],Aw=7.6,Cw=290*Math.PI/180,wu=.48,Ig=.05,Rn=1/120,Pw=1,Dg=.7,Lw=.37,xi=120,Pa=2*Math.PI/xi,Fg=20,ca={turn:.3,hurry:.03,slow:.1,side:.1,stand:1.5,stair:1.6,back:1},zg=t=>qi((t-bu[0])/(bu[1]-bu[0])),bl=(t,e,i)=>{let r=1;for(;r<t.length-1&&e[r]<i;)r++;let a=st((i-e[r-1])/Math.max(1e-9,e[r]-e[r-1]),0,1);return[Mt(t[r-1][0],t[r][0],a),Mt(t[r-1][1],t[r][1],a),r]};function Iw(t,e,i){let r=[0];for(let l=1;l<t.length;l++){let[c,h]=[t[l-1],t[l]];r.push(r[l-1]+Math.hypot(h[0]-c[0],h[1]-c[1]))}let a=r.at(-1),n=Math.max(1,Math.ceil((a-i)/Lw)),s=(a-i)/n,o=[];for(let l=0;l<n;l++){let c=i+l*s,h=bl(t,r,c-.2),d=bl(t,r,c+s+.2),u=bl(t,r,c+s),p=e[u[2]];for(let g=bl(t,r,c)[2];g<u[2];g++)p=Math.min(p,e[g]);o.push({length:s,speed:p,end:c+s,point:u,isStair:t[u[2]][2]===2,heading:Math.atan2(d[0]-h[0],d[1]-h[1])})}return{sections:o,total:a}}function Dw(t,e,i){let r=t.length,a=new Int8Array((r+1)*xi),n=(ca.turn+(1+ca.stand)/La)*Pa,s=new Float64Array(xi).fill(1/0);s[0]=0;let o=new Float64Array(xi),l=new Float64Array(xi*2),c=new Float64Array(xi*2);t.forEach(({length:p,speed:g,heading:v,isStair:m},f)=>{o.fill(1/0);let x=vi(e,v)/Pa;for(let _=0;_<xi*2;_++){let b=Math.abs(vi(0,(_/2-x)*Pa)),w=zg(b);l[_]=p/Mt(g,Math.min(g,Ug),w),c[_]=(m?ca.stair:ca.side)*b*b,c[_]=c[_]*l[_]+ca.back*p*w}for(let _=-Fg;_<=Fg;_++){let b=Math.abs(_)*Pa,w=b/La,T=ca.turn*b,y=ca.hurry*b*b/(La*La);for(let M=0;M<xi;M++){let I=(2*M-_+2*xi)%(2*xi),R=Math.max(l[I],w),D=s[(M-_+xi)%xi]+R+T+y/R+ca.slow*R*R/p+c[I];D<o[M]&&(o[M]=D,a[(f+1)*xi+M]=_)}}let S=s;s=o,o=S});let h=0,d=1/0;for(let p=0;p<xi;p++){let g=i===void 0?0:Math.abs(vi(e+p*Pa,i))/Pa;s[p]+g*n<d&&(d=s[p]+g*n,h=p)}let u=[];for(let p=r;p>0;p--){let g=a[p*xi+h];u.unshift(g*Pa),h=(h-g+xi)%xi}return u}function Fw(t,e,i){let r=e;return t.map(({length:a,speed:n,heading:s},o)=>{let l=Math.abs(vi(r+i[o]/2,s));r+=i[o];let c=Mt(n,Math.min(n,Ug),zg(l));return Math.max(a/c,Math.abs(i[o])/La)})}function Ow(t,e,i){let r=[i,...t.map((n,s)=>e[s].length/n)],a=[0,...t];for(let n=2;n<r.length;n++){let s=r[n-1],o=a[n-1];for(let l=n-2;l>=0&&o<Pw;l--)s<Dg*Math.min(r[l],r[n])&&(r[n]=s/Dg,a[n]=e[n-1].length/r[n]),s=Math.min(s,r[l]),o+=a[l]}return a.slice(1)}function Nw(t,e,i,r){let a=[e];for(let n=1;n<t.length;n++){let s=ws*(t[n].time-t[n-1].time);a.push(st(i[n],a[n-1]-s,a[n-1]+s))}a[a.length-1]=r;for(let n=t.length-2;n>0;n--){let s=ws*(t[n+1].time-t[n].time);a[n]=st(a[n],a[n+1]-s,a[n+1]+s)}return a}function Og(t,e){let i=Math.round(e/Rn/2),r=[0];for(let n of t)r.push(r.at(-1)+n);let a=t.length-1;return t.map((n,s)=>{let o=s-i,l=s+i,c=r[Math.min(a,l)+1]-r[Math.max(0,o)];for(let h=o;h<0;h++)c+=t[0]+(t[1]-t[0])*h;return l>a&&(c+=t[a]*(l-a)),c/(2*i+1)})}function Bg(t){let e=Ng(t,wu);return e.window<.9*wu?Ng(t,e.window):e}function Ng({points:t,limits:e,pitches:i,start:r,end:a,aims:n},s){let o=(s+Ig)/2,l=t.reduce((y,M,I)=>I?y+Math.hypot(M[0]-t[I-1][0],M[1]-t[I-1][1]):0,0),c=Math.min(r.speed*o,l*.98),{sections:h,total:d}=Iw(t,e,c),u=r.yaw+r.yawSpeed*o,p=r.pitch+st(r.pitchSpeed,-ws,ws)*o,g=[{time:0,s:0,yaw:r.yaw},{time:o,s:c,yaw:u}],v=[r.pitch,p],m=(y,M,I,R)=>{g.push({time:g.at(-1).time+y,s:M,yaw:I}),v.push(R)};if(n){let y=n(t[0]);for(let{length:M,speed:I,end:R,point:D}of h){let B=n(D),U=Math.hypot(vi(y[0],B[0]),B[1]-y[1]);m(Math.max(M/I,U/La),R,u,p),y=B}}else{let y=Dw(h,u,a?.[0]),M=Fw(h,u,y);Ow(M,h,r.speed).forEach((N,k)=>{let{end:W,point:j}=h[k];m(N,W,g.at(-1).yaw+y[k],i[j[2]])});let{yaw:I,s:R}=g.at(-1),D=a?vi(I,a[0]):0,B=a?.[1]??v.at(-1),U=Math.abs(B-p)/ws-(g.at(-1).time-o);m(Math.max(Math.abs(D)/La,U,Rn),R,I+D,B)}let f=Nw(g,r.pitch,v,v.at(-1)),x=g.at(-1).time+o,S={s:[],yaw:[],pitch:[]};for(let y=0,M=1;y*Rn<x+Rn;y++){let I=y*Rn;for(;M<g.length-1&&g[M].time<I;)M++;let[R,D]=[g[M-1],g[M]],B=st((I-R.time)/Math.max(1e-9,D.time-R.time),0,1);S.s.push(Mt(R.s,D.s,B)),S.yaw.push(Mt(R.yaw,D.yaw,B)),S.pitch.push(Mt(f[M-1],f[M],B))}for(let y of Object.keys(S))S[y]=Og(Og(S[y],s),Ig);let[_,b,w]=[r.speed,0,0];for(let y=1;y<g.length;y++){let M=Math.max(1e-9,g[y].time-g[y-1].time);_=Math.max(_,(g[y].s-g[y-1].s)/M),b=Math.min(b,(g[y].yaw-g[y-1].yaw)/M),w=Math.max(w,(g[y].yaw-g[y-1].yaw)/M)}let T=Math.max(_/Aw,(w-b)/Cw);return{window:Math.min(wu,T),duration:x,length:d,yaw:g.at(-1).yaw,pitch:f.at(-1),at(y,M){let I=S[M],R=st(y/Rn,0,I.length-1),D=Math.min(I.length-2,Math.floor(R));return Mt(I[D],I[D+1],R-D)}}}var Hg=(t,e,i)=>{for(let r=e-1;r<=e&&r+1<t.length;r++)if(!i(t[r],t[r+1],t[r][2]))return!1;for(let r=2;r<=3;r++)for(let a=Math.max(0,e-r);a<=e&&a+r<t.length;a++){let[n,s]=[t[a],t[a+r]];if(n[2]===s[2]&&!i(n,s,n[2]))return!1}return!0};function kg(t,e){if(t.length<2)return t.slice();let i=[t[0].slice()];for(let a=1;a<t.length;a++){let n=t[a-1],s=t[a],o=Math.ceil(Math.hypot(s[0]-n[0],s[1]-n[1])/.06);if(n[2]===s[2])for(let l=1;l<o;l++){let c=n.slice();c[0]+=(s[0]-n[0])*l/o,c[1]+=(s[1]-n[1])*l/o,i.push(c)}i.push(s.slice())}let r=new Uint8Array(i.length);for(let a=1;a<=36;a++){let n=!1;for(let s=1;s<i.length-1;s++){if(r[s-1]<a-1&&r[s+1]<a-1)continue;let o=i[s-1],l=i[s],c=i[s+1];if(o[2]!==l[2])continue;let h=c[2]!==l[2]?i[s+1]:null,d=h?i[s+2]??c:c,u=(o[0]+d[0])/2,p=h?l[1]:(o[1]+c[1])/2;Math.abs(u-l[0])+Math.abs(p-l[1])<1e-4||(i[s]=[u,p,...l.slice(2)],h&&(i[s+1]=[u,h[1],h[2]]),Hg(i,s,e)&&(!h||Hg(i,s+1,e))?(r[s]=a,h&&(r[s+1]=a),n=!0):(i[s]=l,h&&(i[s+1]=h)))}if(!n)break}return i}function Es(t,e,i){let r=0;for(let a of i)r+=Math.hypot(a[0]-t,a[1]-e),[t,e]=a;return r}var Eu=3.6-1e-10,Uw=1.9,zw=2.1,Gg=.32,Bw=5,Vg=.4,Wg=1.1,Hw=3.2,kw=2.45,Tu=.12,Cn=.3,Gw=Math.PI/2,Vw=.12,Ww=.65,Xw=.35,wl=class{constructor(e){this.app=e,Object.assign(this,{x:1.5,y:.7,uprightness:0,uprightTarget:0,uprightSpeed:0,lensWeight:1,eyeOffset:0,eyeLift:0,yaw:0,pitch:0,targetYaw:0,targetPitch:0,path:null,lookTarget:null,yawSpeed:0,pitchSpeed:0,isSettling:!1,cameraX:1.5,cameraY:.7,cameraSpeedX:0,cameraSpeedY:0,speedUpX:0,speedUpY:0,wheelSpeed:0,turnSpeed:0,turnChange:0,nudge:0,coast:null,followTime:Cn,carriedYaw:0,carriedPitch:0});for(let i of["pointerdown","mousedown","wheel","keydown","touchstart"])addEventListener(i,()=>this.cancelWelcome(),{capture:!0,passive:!0})}land(e){this.moveTo(...e.position),this.eyeOffset=this.eyeLift=0,this[this.heightKey]=(e.eyeHeight??1.55)-1.55,this.lens=e.lens,this.lensWeight=this.lens?1:0,this.uprightTarget=this.uprightness=this.uprightSpeed=0,[this.yaw,this.pitch]=this.lookAngles(e.position,e.lookAt,e.eyeHeight),this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.welcoming=!wt,this.welcomeDelay=.8}refreshWelcome(){if(!(!this.welcoming||this.welcomeDelay>0)&&(this.view=this.app.viewpoints.welcomeView(),this.lookTarget=this.view.lookAt,!this.path)){let[e,i]=this.lookAngles([this.x,this.y],this.lookTarget,this.view.eyeHeight);this.targetYaw=this.yaw+vi(this.yaw,e),this.targetPitch=i}}cancelWelcome(){this.welcoming&&(this.welcoming=!1,!(this.welcomeDelay>0)&&this.stopWalk())}coastLook(e=0){let[i,r]=e?[this.targetYaw-this.yaw,this.targetPitch-this.pitch]:[0,0],a=Cn/2-e;this.targetYaw=this.yaw+i+this.yawSpeed*a,this.targetPitch=st(this.pitch+r+this.pitchSpeed*a,-.9,.8),this.coast={elapsed:0,yaw:[this.targetYaw-this.yaw,this.yawSpeed],pitch:[this.targetPitch-this.pitch,this.pitchSpeed]}}stepCoast(e){let{coast:i}=this,{elapsed:r}=i;i.elapsed+=e;for(let[a,n]of[["yaw","yawSpeed"],["pitch","pitchSpeed"]]){let s=Su(...i[a],Cn,i.elapsed)-Su(...i[a],Cn,r);this[a]+=s,this[n]=s/e}i.elapsed<Cn||(this.yawSpeed=this.pitchSpeed=0,this.coast=null)}stopWalk(){this.welcoming=!1,this.path=this.plan=this.onArrival=this.view=this.lookTarget=null,this.isSettling=!1,this.uprightTarget=this.uprightness,this.uprightSpeed=0,this.isLookingFreely||this.coastLook(),this.app.framesToDraw=2}freeLook(){this.isLookingFreely||this.coastLook(),this.isLookingFreely=!0,this.isSettling=!1,this.uprightTarget=0}drag(e,i,r){this.followTime=r,this.isDragging||(this.freeLook(),this.carriedYaw=this.yawSpeed,this.carriedPitch=this.pitchSpeed,this.yawSpeed=this.pitchSpeed=0,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.coast=null,this.isDragging=!0),this.targetYaw+=e,this.targetPitch=st(this.targetPitch+i,-.9,.8)}release(){this.isDragging=!1,this.isLookingFreely&&this.coastLook(this.followTime)}fadeCarried(e){if(!this.carriedYaw&&!this.carriedPitch)return;let i=Math.exp(-e/Tu),r=this.carriedYaw*Tu*(1-i),a=this.carriedPitch*Tu*(1-i);this.yaw+=r,this.targetYaw+=r,this.pitch+=a,this.targetPitch+=a,this.carriedYaw=Math.abs(this.carriedYaw)>.002?this.carriedYaw*i:0,this.carriedPitch=Math.abs(this.carriedPitch)>.002?this.carriedPitch*i:0}pressTurn(e){this.freeLook(),this.nudge=e*Vw}lookAngles(e,i,r=1.55){return[Math.atan2(i[0]-e[0],i[1]-e[1]),Math.atan2(i[2]-r,Math.hypot(i[0]-e[0],i[1]-e[1]))]}interiorFov(){let{app:e}=this;return e.stage.width/e.stage.height<.8?74:e.stage.width/e.stage.height<1.3?66:58}apply(){let{app:e}=this,{camera:i,width:r,height:a}=e.stage;i.position.copy(e.viewpoints.toWorld(this.cameraX,this.cameraY,1.55+this.eyeOffset+this.eyeLift)),i.fov=this.lens?Mt(this.interiorFov(),e.viewpoints.lensToFov(this.lens),this.lensWeight):this.interiorFov(),i.near=.06;let n=st(this.pitch,-.25,.25)*this.uprightness,s=this.pitch-n,o=Math.cos(s);if(i.lookAt(i.position.x+Math.sin(this.yaw)*o,i.position.y+Math.sin(s),i.position.z-Math.cos(this.yaw)*o),n){let l=a/2*Math.tan(n)/Math.tan(i.fov*Math.PI/360);i.setViewOffset(r,a,0,-l,r,a)}else i.clearViewOffset()}moveTo(e,i){this.placeAt(e,i),this.path=this.plan=this.coast=this.onArrival=this.view=this.lookTarget=null,this.isSettling=this.isLookingFreely=this.isDragging=this.welcoming=!1,this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.uprightTarget=this.uprightness,this.yawSpeed=this.pitchSpeed=this.uprightSpeed=this.nudge=0}placeAt(e,i){this.waitingForDoor=!1,this.x=this.cameraX=e,this.y=this.cameraY=i,this.cameraZone=this.app.navigation.currentZone,this.cameraSpeedX=this.cameraSpeedY=0,this.speedUpX=this.speedUpY=this.wheelSpeed=this.turnSpeed=this.turnChange=0,this.carriedYaw=this.carriedPitch=0}canReach(e,i){let r=this.app.navigation;return r.crossesClosedDoor?.(e,i)?!1:(r.clearStep??r.isClear)(e,i,e[2])}drift(e){let i=this.app.navigation,r=this.app.input.pressedKeys,a=Number(r.has("d"))-Number(r.has("a")),n=Number(r.has("w"))-Number(r.has("s")),s=(this.cameraZone===2?kw:Hw)/Math.max(1,Math.hypot(a,n));this.wheelSpeed*=Math.exp(-e/Gg);let o=n*s+this.wheelSpeed,[l,c]=[Math.sin(this.yaw),Math.cos(this.yaw)],h=[l*o+c*a*s,c*o-l*a*s],d=[this.x,this.y,this.cameraZone];for(let[u,p,g]of[[0,"cameraSpeedX","speedUpX"],[1,"cameraSpeedY","speedUpY"]]){Di(this,p,g,h[u],Gg,1/0,e),this[p]+=st(h[u]-this[p],-Vg*e,Vg*e);let v=this.roomAhead(d,u,Math.sign(this[p]));Math.abs(this[p])>v&&(this[p]=Math.sign(this[p])*v,this[g]=0);let m=[this.x,this.y];m[u]+=this[p]*e;let f=[...m,i.zoneOf?.(...m,this.cameraZone)];i.isFree(...m)&&this.canReach([this.x,this.y,this.cameraZone],f)&&this.canReach(d,f)?([this.x,this.y]=m,this.cameraZone=i.updateZone?.(...m)):this[p]=this[g]=0}return this.cameraX=this.x,this.cameraY=this.y,Math.hypot(this.cameraSpeedX,this.cameraSpeedY)>.002||!!a||!!n}roomAhead(e,i,r){if(!r)return 1/0;let a=this.app.navigation,n=l=>{let c=[e[0],e[1]];return c[i]+=r*l,this.canReach(e,[...c,a.zoneOf?.(...c,e[2])])};if(n(Wg))return 1/0;let[s,o]=[0,Wg];for(let l=0;l<6;l++){let c=(s+o)/2;n(c)?s=c:o=c}return Math.min(Math.sqrt(2*Bw*s),s/.14)}walkTo(e,i,r,a){let{app:n}=this;a||this.cancelWelcome(),this.cameraZone??=n.navigation.currentZone;let s=n.navigation.findPath([this.cameraX,this.cameraY,this.cameraZone],e);if(!s){this.stopWalk();return}if(n.navigation.isTwoLevel&&(n.navigation.currentZone=this.cameraZone),this.isSettling=!1,this.view=a??(r&&Object.values(n.roomViews).find(o=>o.lookAt===r)),r&&(this.uprightTarget=1),this.view&&(this.lens??=this.view.lens,this.lensSpeed=this.weightSpeed=this.heightSpeed=0,this.viewTime=st(.35+Es(this.x,this.y,s)/10,.35,1.2)),this.onArrival=i,this.lookTarget=r||null,this.isLookingFreely=!1,this.coast=null,n.framesToDraw=2,wt&&(!n.navigation.isTwoLevel||n.navigation.isUpperOpen)){if(n.navigation.isTwoLevel&&s.length){let[o,l,c]=s.at(-1);n.navigation.currentZone=c,this.eyeOffset=n.navigation.floorHeightAt(o,l,c),this.eyeOffsetSpeed=0}this.placeAt(...s.at(-1)||[this.x,this.y]),this.path=[]}else this.path=kg(s,n.navigation.clearStep??n.navigation.isClear),this.path.shift(),this.joinRoad(),this.planRoad()}get heightKey(){return this.app.navigation.isTwoLevel?"eyeLift":"eyeOffset"}frameView(e){wt&&(this.uprightness=this.uprightTarget),Di(this,"uprightness","uprightSpeed",this.uprightTarget,.6,3,e);let i=Math.abs(this.uprightness-this.uprightTarget)>1e-4;if(i||(this.uprightness=this.uprightTarget,this.uprightSpeed=0),!this.view)return i;let r=(a,n,s)=>{wt||Di(this,a,n,s,this.viewTime,1/0,e),wt||Math.abs(this[a]-s)<1e-4?(this[a]=s,this[n]=0):i=!0};return this.view.lens&&r("lens","lensSpeed",this.view.lens),r("lensWeight","weightSpeed",this.view.lens?1:0),!this.lensWeight&&!this.view.lens&&(this.lens=void 0),r(this.heightKey,"heightSpeed",(this.view.eyeHeight??1.55)-1.55),i}joinRoad(){let e=Math.hypot(this.cameraSpeedX,this.cameraSpeedY);if(e<.05||this.path.length<2)return;let i=[this.x,this.y,this.cameraZone],r=Math.min(1.3,e*.4,Es(this.x,this.y,this.path));for(let a=r;a>.12;a*=.5){let n=[],s=0,o=i,l=i;for(let c of this.path){if(s+=Math.hypot(c[0]-o[0],c[1]-o[1]),c[2]!==i[2])break;let h=c.slice(),d=qi(s/a);if(h[0]=Mt(this.x+s*this.cameraSpeedX/e,c[0],d),h[1]=Mt(this.y+s*this.cameraSpeedY/e,c[1],d),!this.canReach(l,h))break;if(d===1){this.path.splice(0,n.length,...n);return}n.push(h),l=h,o=c}}}planRoad(){let e=this.app.navigation,i=[[this.x,this.y,this.cameraZone]];this.stop=0;for(let l of this.path){if(!e.isUpperOpen&&e.crossesClosedDoor?.(i.at(-1),l)){let[c,h]=i.at(-1);this.stop=Es(c,h,this.path.slice(i.length-1));break}i.push(l)}for(let l=Xw;this.stop&&i.length>1&&l>0;){let c=i.pop(),h=Math.hypot(c[0]-i.at(-1)[0],c[1]-i.at(-1)[1]);this.stop+=h,l-=h}if(this.plan=null,i.length<2)return;let r=new Uint8Array(i.length);for(let l=1;l<i.length-1;l++){let c=i[l-1],h=i[l+1];c[2]===h[2]&&!this.canReach(c,h)&&r.fill(1,Math.max(0,l-3),l+4)}let a=i.map((l,c)=>{let[h,d]=[i[c-1],i[c+1]],u=this.welcoming?Uw:l[2]===2?zw:Eu;if(!h||!d)return u;let p=vi(Math.atan2(l[0]-h[0],l[1]-h[1]),Math.atan2(d[0]-l[0],d[1]-l[1])),g=Math.abs(p)/Math.max(.01,Math.hypot(d[0]-l[0],d[1]-l[1]));return(r[c]?Ww:1)*(u/(1+.022*Math.min(g,9)))}),n=new Array(i.length),s;for(let l=i.length-1;l>=0;l--){let c=i[l];c[2]!==2&&(s=c),n[l]=this.app.twoLevel.stairPitch(c,s,i.at(-1))}let o=l=>this.lookAngles(l,this.lookTarget,this.view?.eyeHeight);this.plan=Bg({points:i,limits:a,pitches:n,start:{speed:Math.min(Eu,Math.hypot(this.cameraSpeedX,this.cameraSpeedY)),yaw:this.yaw,yawSpeed:st(this.yawSpeed,-An,An),pitch:this.pitch,pitchSpeed:this.pitchSpeed},end:this.lookTarget&&!this.stop?o(i.at(-1)):void 0,aims:this.welcoming?o:void 0}),this.planTime=0}advanceRoad(e,i){let r=[this.x,this.y,this.cameraZone],a=this.app.navigation,n=s=>this.canReach(r,s);for(;e>0&&this.path.length;){let[s]=this.path,{x:o,y:l}=this,c=Math.hypot(s[0]-o,s[1]-l),h=x=>{let[S,_]=[Mt(o,s[0],x),Mt(l,s[1],x)];return[S,_,a.zoneOf?.(S,_,this.cameraZone)]},[d,u]=[o-r[0],l-r[1]],p=((s[0]-o)*d+(s[1]-l)*u)/Math.max(c,1e-9),g=Math.sqrt(Math.max(0,e**2-d**2-u**2+p**2))-p,v=c>g?Math.max(0,g)/c:1,m=v===1?s:h(v),f=(r[0]!==o||r[1]!==l)&&!n(m);if(f){let x=0;for(let S=v,_=0;_<6;_++){let b=(x+S)/2;n(h(b))?x=b:S=b}m=h(x)}if([this.x,this.y]=m,f||v<1)break;this.path.shift()}this.cameraZone=a.updateZone?.(this.x,this.y),this.cameraSpeedX=(this.x-r[0])/i,this.cameraSpeedY=(this.y-r[1])/i,this.cameraX=this.x,this.cameraY=this.y}stepRoad(e){let i=this.app.navigation;if(!this.path.length||e<=0)return;this.stop&&i.isUpperOpen&&this.planRoad();let{plan:r}=this,a=!r||this.planTime+e>=r.duration;if(this.waitingForDoor=a&&!!this.stop,this.waitingForDoor){this.cameraSpeedX=this.cameraSpeedY=0,this.app.twoLevel.warnClosedDoor();return}if(a&&!r){this.path.length=0;return}let n=Es(this.x,this.y,this.path)-this.stop,s=r.at(this.planTime,"s"),o=r.at(this.planTime+e,"s")-s,l=r.length-n-s,c=o-l*(1-Math.exp(-e/.1));if(this.advanceRoad(a?n:st(c,0,Eu*e),e),a&&n<.001&&(this.path.length=0),this.welcoming){let h=[this.x,this.y],[d,u]=this.lookAngles(h,this.lookTarget,this.view?.eyeHeight);this.targetYaw=this.yaw+vi(this.yaw,d),this.targetPitch=u}}lookAlongPlan(e){let i=this.plan.at(this.planTime,"yaw"),r=this.plan.at(this.planTime,"pitch");this.yawSpeed=(i-this.yaw)/e,this.pitchSpeed=(r-this.pitch)/e,this.yaw=i,this.pitch=r,this.targetYaw=this.plan.yaw,this.targetPitch=this.plan.pitch}turnByKeys(e){let i=this.app.input.pressedKeys,a=Number(i.has("right"))-Number(i.has("left"))||Math.sign(this.nudge);return this.nudge=Math.sign(this.nudge)*Math.max(0,Math.abs(this.nudge)-e),!a&&Math.abs(this.turnSpeed)<.001?(this.turnSpeed=this.turnChange=0,!1):(Di(this,"turnSpeed","turnChange",a*Gw,.3,1/0,e),this.yaw+=this.turnSpeed*e,this.targetYaw+=this.turnSpeed*e,!0)}step(e){if(!Number.isFinite(e)||e<.001)return!1;let{app:i}=this;if(this.welcoming&&globalThis.document?.hidden)return!1;if(this.welcoming&&this.welcomeDelay>0){if(this.welcomeDelay-=e,this.welcomeDelay>0)return!0;let d=i.viewpoints.welcomeView();this.walkTo(d.position,()=>{this.welcoming=!1},d.lookAt,d)}let r=i.input.pressedKeys;["w","a","s","d"].some(d=>r.has(d))&&(this.path||this.isSettling)&&this.stopWalk();let n=this.frameView(e);if(this.cameraZone??=i.navigation.currentZone,this.path){if(this.stepRoad(e),!this.path)return!0;if(this.waitingForDoor||(n=!0),!this.path.length&&(this.cameraSpeedX=this.cameraSpeedY=0,this.path=null,this.isSettling=!this.isLookingFreely,this.lookTarget&&!this.isLookingFreely&&(this.welcoming||!this.plan))){let[d,u]=this.lookAngles([this.x,this.y],this.lookTarget,this.view?.eyeHeight);this.targetYaw=this.yaw+vi(this.yaw,d),this.targetPitch=u}}if(this.isSettling&&!this.path){let d=Math.abs(this.targetYaw-this.yaw)+Math.abs(this.targetPitch-this.pitch);if(this.welcoming?d<25e-5:d<.03&&Math.hypot(this.yawSpeed,this.pitchSpeed)<.045){this.isSettling=!1;let u=this.onArrival;if(this.onArrival=null,u)return u(),!0}}if(!this.path&&e>0&&this.drift(e)&&(n=!0),n&&i.mode==="apartment"){let d=i.navigation.isTwoLevel?i.navigation.levelRoomAt(this.cameraX,this.cameraY,this.cameraZone):i.navigation.roomAt(this.cameraX,this.cameraY);d!==i.currentRoom&&i.panel.showRoom(d)}i.navigation.isTwoLevel&&i.twoLevel.updateEyeHeight(e)&&(n=!0);let s=this.yaw,o=this.pitch,l=!this.isLookingFreely,c=l&&(this.path||this.isSettling)?.34:this.isDragging?this.followTime:Cn,h=l?An:14;if(this.fadeCarried(e),this.turnByKeys(e)&&(n=!0),this.plan&&l&&!this.welcoming&&e>0?(this.planTime=Math.min(this.planTime+e,this.plan.duration),this.lookAlongPlan(e),!this.path&&this.planTime>=this.plan.duration&&(this.plan=null)):(this.plan&&(this.planTime+=e),this.path||(this.plan=null),this.coast&&e>0?this.stepCoast(e):(Di(this,"yaw","yawSpeed",this.targetYaw,c,h,e),Di(this,"pitch","pitchSpeed",this.targetPitch,c,h,e))),l&&e>0){let d=Math.hypot(this.yaw-s,this.pitch-o);if(d>An*e){let u=An*e/d;this.yaw=Mt(s,this.yaw,u),this.pitch=Mt(o,this.pitch,u),this.yawSpeed*=u,this.pitchSpeed*=u}}return Math.abs(this.yaw-s)+Math.abs(this.pitch-o)>5e-5&&(n=!0),n}};var jw=.0012,Xg=.05;function jg(){let t=.016666666666666666,e=0;return i=>{let r=st(i,.001,Xg),a=Math.max(1,Math.round(r/t)),n=r-a*t;return Math.abs(n)<jw?(e=0,t+=.05*n/a,Math.min(Xg,a*t)):(++e>8&&r<.03&&(t=r),r)}}function qg(){let t=0,e=1,i=0,r=0,a=()=>{let n=r/i;i>30&&n>.0185&&!(n>.031&&n<.036)&&(e=Math.max(.65,e*.85)),i=r=0};return(n,s,o,l)=>n==="flight"?(t=0,l<.05&&(i++,r+=l),1.15*e):(i&&a(),t=s?0:t+o,t>.6?9:n==="apartment"?1.3*e:1.4)}function Yg(){let t=null;return(e,i,r)=>{if(!i||!e){for(let[a,n]of t??[])a.layers.mask=n;t=null;return}t||(t=[],e.root.traverse(a=>{let n=a.userData.part||"";!a.isMesh||!e.isHiddenInFlight(n,r)||(t.push([a,a.layers.mask]),a.layers.set(31))}))}}var Zg={time:6,pixels:1e6,steps:5};function Ru({waitFrame:t,isPaused:e,isCovered:i,getInterval:r,getPortion:a}){let n=[],s=0,o=performance.now(),l=0,c=0,h=0;function d(){if(o=performance.now(),c=0,h=0,e()){t().then(d);return}++s>=r()&&(s=0,l=3,n.shift()()),n.length&&t().then(d)}let u=()=>{let{time:f,pixels:x,steps:S=1/0}=a();return performance.now()-o<f&&c<x&&h<S},p=(f=0,x=!1)=>(h++,c+=f,!x&&i()&&!e()&&u()?Promise.resolve():new Promise(S=>{n.push(S),n.length===1&&t().then(d)}));return{nextStep:p,nextPortion:()=>p(0,!0),isBusy:()=>n.length>0||performance.now()-o<250,extraTime:()=>i()?a().time:0,isAfterStep:()=>l>0&&l-- >0}}function $g(){let a={},n=null,s=0,o=0,l=0,c=[],h=!0,d=0,u=0,p=()=>{s=o=l=0,d=u=0,c=[]},g=f=>f>=.02,v=f=>{let x=c.map(S=>!g(S)||S<=f.mean*.92);return x.every(S=>S===x[0])?x[0]:null};return{judge:(f,x,S,_=!1)=>{let b=a[S]??={ratio:x,trial:null,isSettled:!1};if(b!==n)return n=b,p(),b.ratio;if(b.ratio=x,l+=f,!_)d=u=0;else if(h&&l>=.5&&(d+=f,u++,d>=2)){if(g(d/u))return h=!1,p(),x;d=u=0}if(b.isSettled||l<.5||(s++,o+=f,o<2)||(c=[...c,o/s].slice(-2),s=o=0,c.length<2))return x;if(b.trial){let w=v(b.trial);if(w===null)return x;if(!w)return b.isSettled=!0,b.ratio=b.trial.ratio;b.trial=null}return!c.every(g)||x<=.85?x:(b.trial={mean:c.reduce((w,T)=>w+T)/c.length,ratio:x},p(),b.ratio=Math.max(.8,x*.82))},restart:p,get mirrorsEnabled(){return h}}}var Kg=60,El=class{constructor(e){this.app=e,this.walkIdleTime=0;for(let i of["pointerdown","pointermove","wheel","keydown","resize","visibilitychange"])addEventListener(i,()=>this.wake(),{passive:!0});this.isOddFrame=!1,this.smoothedDelta=1/60,this.lastFrameTime=performance.now(),this.ratioGuard=$g(),this.frameClock=jg()}wake(){this.walkIdleTime=0}step(e){let{app:i}=this,r=(e-this.lastFrameTime)/1e3;this.lastFrameTime=e,this.smoothedDelta=r>.06?Math.min(r,.05):this.smoothedDelta*.8+r*.2;let a=this.smoothedDelta;if(startupGuard.isStopped)return;if(Me("#request-dialog").open){this.keepFrame();return}i.stage.needsResize&&(i.stage.needsResize=!1,i.stage.resize()),i.stage.isBusyFrame=i.mode==="flight";let{hasMoved:n,needsCamera:s}=this.move(e,a,r);if(i.stage.isBusyFrame||=i.mode==="flight",lt&&this.limitPhoneLoad(n,a,r),lt&&i.mode==="tower"&&i.flights.isHolding&&!n&&i.stage.hasFrame&&i.stage.findFrameWork(!1)<0){this.ratioGuard.restart(),i.stage.doFrameWork(!0);return}let o=this.updateApartment(s,a),l=this.checkCalm(r);this.updateIdleTime(o,a);let c=this.isSleeping();if(!this.shouldDraw(e,o,c))return;let h=!c&&(o||i.mode==="tower");i.building.uniforms.uTime.value+=Math.min(.05,h?a:a*2),i.stage.drawFrame(),i.onHouseFrame&&i.mode==="tower"&&i.onHouseFrame(),i.framesToDraw=Math.max(0,i.framesToDraw-1),o&&l&&this.adjustSharpness(r)}keepFrame(){let{app:e}=this;e.stage.hasFrame||(e.mode==="apartment"?e.walker.apply():e.mode==="tower"&&e.orbit.apply(),e.stage.drawFrame())}move(e,i,r){let{app:a}=this;if(a.mode==="flight"){a.flights.step(i);let{flight:o,flights:l,stage:c}=a;if(o){let h=(o.isReturning?o.progress:1-o.progress)*o.duration;l.rotationSmoother.apply(i,h,c.width,c.height)}else l.rotationSmoother.reset();return{hasMoved:!1,needsCamera:!0}}if(a.mode==="tower"){if(a.opening)return(a.framesToDraw||!a.stage.hasFrame)&&a.orbit.apply(),{hasMoved:!1,needsCamera:!a.stage.hasFrame};a.selection.updateNearestApartment(e),a.flights.stepWaiting(i);let o=a.orbit.step(i);return!o&&!a.framesToDraw?{hasMoved:!1,needsCamera:!1}:(a.orbit.apply(),{hasMoved:o,needsCamera:!0})}if(a.mode!=="apartment")return{hasMoved:!1,needsCamera:!1};let n=this.frameClock(r),s=a.walker.step(n);return a.input.updateMarker(s),!s&&!a.framesToDraw?{hasMoved:s,needsCamera:!1}:(a.walker.apply(),a.panel.moveMarker(a.walker),{hasMoved:s,needsCamera:!0})}limitPhoneLoad(e,i,r){let{app:a}=this,{stage:n,flight:s,apartment:o}=a,l=n.getRatioCap(a.mode,e,i,r);l!==n.ratioCap&&(n.ratioCap=l,n.needsResize=!0);let c=a.mode==="flight",h=c&&(s.isInward&&!s.isReturning||!s.isNearWindow);n.cullFlight(o,h,a.viewpoints.currentEntrance().room),c&&(a.building.uniforms.uUpperOpen.value=h||!o.upperLevelReady?0:1)}updateApartment(e,i){let{app:r}=this,{apartment:a}=r,n=r.mode==="apartment";if(a?.fire?.step(i,r.stage.camera,n?r.navigation.isVisible:null),a&&a.tick(i))return!0;if(a?.reflections?.pending&&a.isComplete){let s=r.mode==="tower"&&!r.input.drag&&a.floor===r.selectedFloor;(n?!e:s)&&r.loader.captureReflections(a)&&(r.framesToDraw=2,this.ratioGuard.restart())}return e}updateIdleTime(e,i){let{app:r}=this,a=r.mode==="apartment"&&!e&&!r.framesToDraw&&!r.input.pressedKeys.size&&(!r.walker.path||r.walker.waitingForDoor);this.isOddFrame=!this.isOddFrame,this.walkIdleTime=a?this.walkIdleTime+i:0}isApartmentIdle(){return this.walkIdleTime>=Kg&&!this.app.apartment?.fire?.inView}isSleeping(){let{app:e}=this;return e.mode==="tower"&&!lt&&e.orbit.idleTime>Kg||this.isApartmentIdle()}shouldDraw(e,i,r){let{app:a}=this;return!a.stage.hasFrame||a.stage.hasFrameWork?!0:r&&this.isOddFrame?!1:i||a.framesToDraw>0?!0:a.onHouseFrame?!1:!lt&&!wt&&(a.mode==="tower"||this.isApartmentIdle()||this.isOddFrame)?!0:(lt||wt)&&a.mode==="apartment"&&a.apartment.fire&&a.apartment.fire.needsDraw(e,a.stage.camera,a.navigation.isVisible)}checkCalm(e){let{app:i}=this,r=e<.2&&i.mode!=="flight"&&!i.loader.currentLoad&&!i.stage.isPreparing();return r||this.ratioGuard.restart(),!i.stage.isAfterQuietStep()&&r}adjustSharpness(e){let{app:i}=this,r=this.ratioGuard.judge(e,i.stage.pixelRatio,i.mode,i.apartment?.mirrors?.active);r!==i.stage.pixelRatio&&(i.stage.pixelRatio=r,i.stage.needsResize=!0)}start(){let e=i=>{requestAnimationFrame(e),this.step(i)};requestAnimationFrame(e)}};var Au=null,Jg=new Set,qw=new ei,Cu={},Qg=t=>{if(!Cu[t]){let e=Cu[t]=new ni(new Uint8Array([255,255,255,255]),1,1);e.channel=t,e.needsUpdate=!0}return Cu[t]},Tl=async(t,e,i=20,r=()=>!1)=>{let a=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0),n=0;t.flush();do await e();while(++n<i&&!r()&&t.clientWaitSync(a,0,0)===t.TIMEOUT_EXPIRED);return t.deleteSync(a),n};async function e0(t,e,i){Au??=[Ta(t,!1),new At(4,4,or(t)),new At(4,4,{type:kt})];let r=t.getContext();await Tl(r,i);let a=performance.now(),n=0,s=1;for(let o of e){let l=o.material,c=o.geometry;if(!l||Array.isArray(l))continue;let h=t.properties.get(l).currentProgram;if(!h)continue;let d=[h.id,l.side,l.transparent,l.depthWrite,l.depthTest,l.blending,...Object.entries(c.attributes).map(([u,p])=>u+p.itemSize+p.array.constructor.name+p.normalized)].join();if(!Jg.has(d)){Jg.add(d);for(let u of o.layers.isEnabled(fs)?Au:Au.slice(0,2)){let p=t.getRenderTarget(),g=o.frustumCulled,v=o.visible,m=[];for(let f of["map","normalMap","lightMap"])l[f]&&(m.push([l,f,l[f]]),l[f]=Qg(l[f].channel));if(l.uniforms)for(let f of["uColorMap","uNormalMap","uRoughnessMap","uLightmap"])l.uniforms[f]&&(m.push([l.uniforms[f],"value",l.uniforms[f].value]),l.uniforms[f].value=Qg(0));o.frustumCulled=!1,o.visible=!0,t.setRenderTarget(u),t.render(o,qw),t.setRenderTarget(p),o.frustumCulled=g,o.visible=v;for(let[f,x,S]of m)f[x]=S;if(++n>=s){let f=await Tl(r,i),x=performance.now();s=f<2&&x-a<24?Math.min(4,s+1):1,a=x,n=0}}}}}var Yw=new xt,r0=new Set,a0=new WeakMap,Zw=t=>{let e=[];return t.traverse(i=>{(i.isMesh||i.isPoints)&&e.push(i)}),e},n0=({geometry:t})=>[t.index,...Object.values(t.attributes)].reduce((e,i)=>`${e},${i?.version??i?.data?.version??""}`,t.id);function $w(t,e,i){let r=t.getRenderTarget(),{autoClear:a}=t,{frustumCulled:n,visible:s}=e,o=t.getScissorTest(),l=t.getScissor(Yw);try{e.frustumCulled=!1,e.visible=!0,t.autoClear=!1,t.setRenderTarget(null),t.setScissorTest(!0),t.setScissor(0,0,1,1),t.render(e,i)}finally{t.setScissor(l),t.setScissorTest(o),t.setRenderTarget(r),t.autoClear=a,e.frustumCulled=n,e.visible=s}}var t0=null;function i0(t,e,i,r){let a=t.getRenderTarget(),{frustumCulled:n,visible:s}=e;e.frustumCulled=!1,e.visible=!0,t.setRenderTarget(r),t.render(e,i),t.setRenderTarget(a),e.frustumCulled=n,e.visible=s}function Kw(t,e){let i=new Map;for(let r of e)for(let a of[].concat(r.material)){let{programs:n}=t.properties.get(a);if(!n)continue;let s=[...n.values()].map(o=>o.id).sort().join();!r0.has(s)&&!i.has(s)&&i.set(s,r)}return i}var Jw=t=>t.filter(e=>a0.get(e)!==n0(e));async function Pu(t,e,{countLimit:i,timeLimit:r,nextStep:a,runPortion:n,isStale:s,opening:o,cold:l}){let c=0;for(;c<t.length;){if(await a(),s())return;await n(h=>{o&&(h=0);let d=performance.now(),u=0;for(;c<t.length&&!s();){let p=l?.has(t[c]);if(p&&u||(e(t[c++]),p||o&&u>=5))return;let g=performance.now()-d;if(g>Math.max(r,h)||++u>=i&&g>=h)return}})}}async function s0({renderer:t,roots:e,camera:i,isPhone:r,opening:a,nextStep:n,inFrame:s,afterFrame:o,isStale:l=()=>!1}){let c=e.flatMap(Zw),h={nextStep:n,isStale:l,opening:a},d=()=>{let v=Jw(c);if(a){let m=new Map;for(let f of v)for(let x of[].concat(f.material))!m.has(x)&&!t.properties.get(x).programs?.size&&m.set(x,f);h.cold=new Set(m.values())}return v},u=new ei,p=v=>m=>{v(m),a0.set(m,n0(m))};if(r){if(await Pu([...Kw(t,c)],([v,m])=>{t0??=Ta(t,!0),i0(t,m,i,t0),r0.add(v)},{...h,runPortion:o,countLimit:1,timeLimit:0}),l())return;await Pu(d(),p(v=>$w(t,v,u)),{...h,runPortion:s,countLimit:28,timeLimit:6});return}if(await e0(t,c,n),l())return;let g=new At(4,4,or(t));await Pu(d(),p(v=>i0(t,v,u,g)),{...h,runPortion:v=>v(0),countLimit:28,timeLimit:6}),g.dispose()}var Qw=600,eE={time:lt?8:12,pixels:12e5},tE={time:lt?30:12,pixels:1/0},iE=6,Rl=class{constructor(e){this.app=e,this.canvas=Me("#scene");try{this.renderer=new _f({canvas:this.canvas,antialias:lt,powerPreference:"high-performance"})}catch(n){throw document.body.dataset.mode="no-webgl",startupGuard.stop(),n}this.renderer.toneMapping=So,this.renderer.toneMappingExposure=1.12,this.renderer.debug.checkShaderErrors=!1,this.canvas.addEventListener("webglcontextlost",n=>{n.preventDefault();let s;try{e.mode!=="loading"&&(s=e.selectedFloor)}catch{}startupGuard.handleContextLoss(s)}),this.scene=new Jr,this.camera=new ei(30,1,1,9e3),this.postProcessing=lt?null:If(this.renderer),this.width=0,this.height=0,this.pixelRatio=Math.min(devicePixelRatio||1,lt?1.5:Br?1.25:1.5),startupGuard.isReduced&&(this.pixelRatio=Math.min(this.pixelRatio,1)),this.ratioCap=9,this.getRatioCap=qg(),this.cullFlight=Yg(),addEventListener("resize",()=>this.resize()),this.frameWork=[],this.isBusyFrame=!1,this.hasFrame=!1,this.resize();let i=()=>e.mode==="flight"||this.isBusyFrame,r=Ru({waitFrame:lt?()=>new Promise(requestAnimationFrame):ta,isPaused:i,isCovered:()=>e.opening||lt&&!window.READY||e.flights?.isHolding,getInterval:()=>lt&&window.READY&&e.mode==="tower"&&!e.flights.isHolding?4:1,getPortion:()=>e.opening?Zg:window.READY?eE:tE});this.isOccupied=()=>document.hidden||startupGuard.isStopped||i()||e.mode!=="tower"||!!e.loader.currentLoad||!!e.input.drag||r.isBusy(),this.untilQuiet=async()=>{for(;this.isOccupied();)await ta()};let a=Ru({waitFrame:lt?()=>new Promise(requestAnimationFrame):ta,isPaused:this.isOccupied,isCovered:()=>!1,getInterval:()=>iE});this.nextQuietStep=a.nextStep,this.isAfterQuietStep=a.isAfterStep,this.nextStep=r.nextStep,this.nextPortion=r.nextPortion,this.isPreparing=r.isBusy,this.extraTime=r.extraTime,this.needsResize=!1}currentRatio(){return Math.min(this.pixelRatio,this.ratioCap)}resize(){let{app:e}=this;this.renderer.setPixelRatio(this.currentRatio()),(this.width!==innerWidth||this.height!==innerHeight)&&(this.width=innerWidth,this.height=innerHeight,this.renderer.setSize(this.width,this.height,!1)),this.hasFrame=!1,this.postProcessing&&this.postProcessing.size(Math.floor(this.width*this.pixelRatio),Math.floor(this.height*this.pixelRatio)),e.apartment&&this.prepareReflections(e.apartment),this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),e.framesToDraw=2}async compileForScreen(e,i){let r=new Map;e.traverse(n=>{n.material&&r.set(n.material,n)}),await i();let a=performance.now();for(let n of r.values()){let s=this.renderer.info.programs.length;this.renderer.compile(n,this.camera,this.scene),(this.renderer.info.programs.length!==s||performance.now()-a>3)&&(await i(),a=performance.now())}await vn(this.renderer.compileAsync(e,this.camera,this.scene),15e3)}async compileShaders(e=this.scene,{isQuiet:i=!1}={}){let r=i?this.nextQuietStep:this.nextStep;if(lt&&e!==this.scene&&window.READY)return this.compileForScreen(e,r);let a=this.postProcessing?this.postProcessing.target:null;if(e!==this.scene&&window.READY){let s=new Map;e.traverse(c=>{c.material&&s.set(c.material,c)}),await r();let o=this.renderer.info.programs.length,l=performance.now();for(let c of s.values())this.renderer.setRenderTarget(a),this.renderer.compile(c,this.camera,this.scene),this.renderer.setRenderTarget(null),(this.renderer.info.programs.length>o||performance.now()-l>3)&&(await r(),o=this.renderer.info.programs.length,l=performance.now())}this.renderer.setRenderTarget(a);let n=this.renderer.compileAsync(e,this.camera,this.scene);this.renderer.setRenderTarget(null),await vn(n,15e3)}drawBeforeShow(e,i,{isQuiet:r=!1}={}){return s0({renderer:this.renderer,roots:e,camera:this.camera,isPhone:lt,opening:this.app.opening,nextStep:r?this.nextQuietStep:this.app.opening&&!lt?this.nextPortion:this.nextStep,inFrame:a=>this.inFrame(a,r),afterFrame:a=>this.afterFrame(a,r),isStale:i})}finishGpuWork(e){return Tl(this.renderer.getContext(),ta,Qw,e)}prepareReflections(e){e.mirrors?.resize(this.width*this.pixelRatio,this.height*this.pixelRatio),e.resizeReflections(this.width*this.pixelRatio,this.height*this.pixelRatio)}setInteriorExposure(e){this.renderer.toneMappingExposure=Mt(1.12,.86,e),this.postProcessing&&(this.postProcessing.strength=Mt(.34,.13,e))}inFrame(e,i=!1){return this.addFrameWork({work:e,isQuiet:i,isLate:!1})}afterFrame(e,i=!1){return this.addFrameWork({work:e,isQuiet:i,isLate:!0})}addFrameWork(e){return this.app.framesToDraw=Math.max(this.app.framesToDraw,1),new Promise((i,r)=>{this.frameWork.push({...e,resolve:i,reject:r})})}findFrameWork(...e){return this.frameWork.findIndex(({isQuiet:i,isLate:r})=>e.includes(r)&&(!i||!this.isOccupied()))}get hasFrameWork(){return!this.isBusyFrame&&this.findFrameWork(!1,!0)>=0}doFrameWork(e){if(!this.frameWork.length||this.isBusyFrame||this.app.mode==="flight")return!1;let i=this.findFrameWork(e);if(i<0)return!1;let[{work:r,resolve:a,reject:n}]=this.frameWork.splice(i,1);try{a(r(this.extraTime()))}catch(s){n(s)}return this.frameWork.length&&(this.app.framesToDraw=Math.max(this.app.framesToDraw,2)),!0}drawFrame(){let{app:e}=this,i=this.doFrameWork(!1);e.apartment&&e.apartment.fire&&e.apartment.root.visible&&e.apartment.fire.prepareDraw(this.renderer,this.camera,e.mode==="apartment"?e.navigation.isVisible:null),e.building.uniforms.uPixelSize.value=2*Math.tan(this.camera.fov*Math.PI/360)/(this.height*this.currentRatio()),e.building.beforeDraw(this.camera),!lt&&e.apartment&&e.apartment.root.visible&&(e.mode==="apartment"||e.mode==="flight"&&e.flight&&e.flight.isNearWindow)&&e.apartment.reflect(this.scene,this.camera,e.building.root,this.width*this.pixelRatio,this.height*this.pixelRatio);let r=e.apartment?.mirrors;if(r){let a=e.mode==="apartment"&&e.apartment.root.visible&&(!lt||e.loop.ratioGuard.mirrorsEnabled),n=this.currentRatio();r.render(this.scene,this.camera,e.apartment.root,e.navigation?.isVisible,this.width*n,this.height*n,a)&&(e.framesToDraw=Math.max(e.framesToDraw,2))}try{this.postProcessing?this.postProcessing.render(this.scene,this.camera):this.renderer.render(this.scene,this.camera)}finally{r?.reset()}this.hasFrame=!0,!i&&this.findFrameWork(!0)>=0&&wa(0).then(()=>this.doFrameWork(!0))}};function o0(t){let e=document.querySelector("#apartment-card"),i=e.querySelector("#card-summary"),[r,a]=i.querySelectorAll("b,span"),n=document.createElement("span");r.append(n,i.querySelector("svg"));let s=h=>{e.classList.toggle("open",h),i.setAttribute("aria-expanded",h)};i.addEventListener("click",()=>s(!e.classList.contains("open"))),t.addEventListener("pointerdown",()=>s(!1)),addEventListener("keydown",h=>{h.key==="Escape"&&s(!1)}),new MutationObserver(()=>{document.body.dataset.mode!=="tower"&&s(!1)}).observe(document.body,{attributes:!0,attributeFilter:["data-mode"]}),e.setAttribute("aria-live","off");let o=document.createElement("span");o.id="choice-status",o.setAttribute("role","status"),document.body.append(o);let l=document.createElement("span");l.className="availability";let c=document.createElement("strong");return i.append(l,c),(h,d,u,p,g)=>{n.textContent="«"+d.name+"»",a.textContent=d.area+" м² · "+u,l.textContent=h===35?"":g,i.setAttribute("aria-label",[h===35?"35–36":h,d.name,a.textContent,l.textContent,p].filter(Boolean).join(", ")),c.textContent=p}}var Al=class{constructor(e){this.app=e,this.shownFloor=0,this.updatePhoneCard=o0(e.stage.canvas)}show(e){let{app:i}=this;this.shownFloor=e;let r=i.selection.layoutOf(e),a=Nt[r],n=i.selection.unitOn(e),s=i.building.metersAboveWater(Et(e)),o=n.isAvailable?r==="penthouse"?"Свободен":"Свободна":r==="penthouse"?"Продан":"Продана",l=i.loader.details[r]?cl(e,i.selection.terraceAreaOn(e),r):n.area+" м²",c=jm(e);Me("#card-floor").textContent=Ca(e)+", "+s+" "+qm(s,"метр","метра","метров")+" над водой",Me("#card-availability").textContent=c,Me("#card-layout").textContent="«"+a.name+"», "+a.summary.replace(/^./,d=>d.toLocaleLowerCase("ru"));let h=n.isAvailable?i.selection.priceOn(e):"";Me("#card-price").textContent=l+`
`+[o,h].filter(Boolean).join(" · "),this.updatePhoneCard(e,a,o,h,c),i.building.uniforms.uChosenSpan.value.set(...r==="penthouse"?[0,Qe]:hi[r].span),Me("#apartment-card").classList.add("active"),this.updateEnterButton()}updateEnterButton(){let{app:e}=this,i=Me("#enter-button"),r=e.selection.layoutOf(e.selectedFloor),a=e.flights.isWaiting;i.disabled=this.shownFloor!==e.selectedFloor,i.setAttribute("aria-busy",a&&!i.disabled),i.textContent=i.disabled?"Выбрать этаж":a?"Готовим квартиру":e.loader.state.hasFailed&&e.loader.state.floor===e.selectedFloor&&e.loader.state.layoutId===r?"Повторить":"Зайти в квартиру"}};function l0(t,e,i,r){t.replaceChildren(),t.setAttribute("viewBox",e.facesCity?e.entry.position[0]>0?"-4 -29.3 24 17.5":"-20 -29.3 24 15":e.entry.position[0]>0?"-4 -14.3 24 21.6":"-20 -18.4 18 25.6");let a=(l,c)=>{let h=document.createElementNS(t.namespaceURI,l);for(let[d,u]of Object.entries(c))h.setAttribute(d,u);return t.append(h),h},n=([l,c,h,d],u)=>a("rect",{x:l,y:-d,width:c-l,height:d-h,fill:"#fff4ea",opacity:u}),s=i.outline.map(([l,c])=>[l,-c].join(",")).join(" ");a("polygon",{points:s,fill:"#ffc9b8",opacity:.21});for(let l of Object.values(e.rooms)){for(let h of l.bounds)n(h,.11);let c=a("title",{});c.textContent=l.name+" · "+l.description,t.lastChild.previousSibling.append(c)}for(let l of[...e.obstacles,...i.planters])n(l,.34);for(let l of e.walls)n(l,1);for(let[l,c,h,d]of e.glass)a("line",{x1:l,y1:-c,x2:h,y2:-d,stroke:"#ffc9b8","stroke-width":.12});t.onclick=l=>{let c=new DOMPoint(l.clientX,l.clientY).matrixTransform(t.getScreenCTM().inverse());r(i.nearestFree(c.x,-c.y))};let o=a("g",{});return o.innerHTML='<path d="M0 0L-1-2Q0-2.5 1-2Z" fill="#ffc9b8"/><circle r=".42" fill="#fff"/>',o}var Cl=class{constructor(e){this.app=e,this.finishIndex=0,this.connectRoomScroll(),new ResizeObserver(([i])=>{let r=i.contentRect.height;document.body.style.setProperty("--caption-height",Math.ceil(r)+"px")}).observe(Me("#room-caption")),new ResizeObserver(([i])=>{let r=i.borderBoxSize?.[0]?.blockSize||i.target.offsetHeight;document.body.style.setProperty("--map-height",Math.ceil(r)+"px")}).observe(Me("#floor-plan")),this.roomTextTimer=null,Tr.forEach((i,r)=>{let a=document.createElement("button");a.innerHTML=`<i style="background:conic-gradient(${i.swatches[0]} 0 33%,${i.swatches[1]} 0 66%,${i.swatches[2]} 0)"></i><span>${i.name}</span>`,a.setAttribute("aria-label","Отделка: "+i.name),a.title=i.name,a.onclick=()=>{e.mode!=="apartment"||e.isLeaving||e.apartment.details.grid||(this.finishIndex=e.selection.chosenFinishes[e.selection.paletteOf(e.apartment.layoutId)]=r,e.apartment.finish(r),this.markFinish(),getComputedStyle(a.lastChild).display==="none"&&Yi(`Отделка «${this.finishName(r)}»`,2e3),e.framesToDraw=2)},Me("#finish-buttons").append(a)}),this.planMarker=null}connectRoomScroll(){let e=Me("#room-buttons"),i=Me("#room-bar"),r=Me("#rooms-previous"),a=Me("#rooms-next"),n=()=>{let s=e.scrollWidth-e.clientWidth;r.disabled=e.scrollLeft<1,a.disabled=e.scrollLeft>=s-1,i.classList.toggle("scrolling",s>1)};for(let[s,o]of[[r,-1],[a,1]])s.onclick=()=>e.scrollBy({left:o*e.clientWidth*.8,behavior:wt?"instant":"smooth"});e.addEventListener("scroll",n,{passive:!0}),new ResizeObserver(n).observe(e),new MutationObserver(n).observe(e,{childList:!0}),document.fonts.ready.then(n)}showRoom(e){let{app:i}=this;i.currentRoom=e,i.apartment?.stream?.setFocus(e);let r=i.roomViews[e],a=()=>{Me("#room-address").textContent=`${Ca(i.selectedFloor)}, «${Nt[i.apartment.layoutId].name}», ${i.selection.unitOn(i.selectedFloor).area} м²`,Me("#room-address").dataset.floor=i.selectedFloor,Me("#room-name").textContent=r.name,Me("#room-description").textContent=r.description,Me("#room-caption").classList.remove("switching")};clearTimeout(this.roomTextTimer),!wt&&i.mode==="apartment"&&Me("#room-address").dataset.floor===String(i.selectedFloor)&&Me("#room-name").textContent&&Me("#room-name").textContent!==r.name?(Me("#room-caption").classList.add("switching"),this.roomTextTimer=setTimeout(a,240)):a(),document.querySelectorAll("#room-buttons button").forEach(n=>{let s=n.dataset.room===e;n.classList.toggle("active",s),n.setAttribute("aria-pressed",s),s&&Me("#room-buttons").scrollWidth>Me("#room-buttons").clientWidth&&Me("#room-buttons").scrollTo({left:n.offsetLeft-(Me("#room-buttons").clientWidth-n.offsetWidth)/2,behavior:wt?"instant":"smooth"})}),this.updateOffer()}roomPriority(e){let{app:i}=this;if(e==="terrace")return 3;let r=i.roomViews[e].name;return r==="Гостиная"?0:r.startsWith("Кухня")?1:2}renderRoomButtons(){let{app:e}=this;if(e.apartment.details.levels)return e.twoLevel.openRoomButtons();e.twoLevel.clear();let i=Me("#room-buttons");i.innerHTML="";let r=Object.keys(e.roomViews).filter(a=>!/коридор|холл|прихожая|гардероб/i.test(e.roomViews[a].name)).sort((a,n)=>this.roomPriority(a)-this.roomPriority(n));for(let a of r){if(!e.roomViews[a])continue;let n=document.createElement("button");n.textContent=e.roomViews[a].name,n.dataset.room=a,n.onclick=()=>{e.isLeaving||(e.walker.walkTo(e.roomViews[a].position,null,e.roomViews[a].lookAt),Zi())},i.append(n)}}labelFinishes(){let{app:e}=this;return[...Me("#finish-buttons").children].forEach((i,r)=>{let a=e.apartment.details.interior?.finishes?.[r]||Tr[r];i.lastChild.textContent=a.name,i.title=a.name,i.setAttribute("aria-label","Отделка: "+a.name),i.firstChild.style.background=`conic-gradient(${a.swatches[0]} 0 33%,${a.swatches[1]} 0 66%,${a.swatches[2]} 0)`})}finishName(e){let{app:i}=this;return(i.apartment.details.interior?.finishes?.[e]||Tr[e]).name}markFinish(){return[...Me("#finish-buttons").children].forEach((e,i)=>{e.classList.toggle("active",this.finishIndex===i),e.setAttribute("aria-pressed",this.finishIndex===i)})}updateOffer(){let{app:e}=this,i=!e.selection.unitOn(e.selectedFloor).isAvailable,r=i?e.selection.nearestAvailableFloor():0,a=Me("#request-button");e.pageControls.priceLine.textContent=i?"Продана":e.selection.priceOn(e.selectedFloor),a.disabled=i&&!r,r?a.innerHTML=`<b>Посмотреть на ${r}-м этаже</b> <small>${e.selection.priceOn(r)}</small>`:a.textContent=i?"Нет свободных квартир":"Хочу эту квартиру"}moveToFloor(e){let{app:i}=this;!e||i.mode!=="apartment"||i.isLeaving||(i.isLeaving=!0,i.input.pressedKeys.clear(),i.input.cancelGesture(),Zi(),i.pageControls.fadeThrough(()=>{i.isLeaving=!1,i.mode==="apartment"&&(i.floors.buttons[i.selectedFloor].classList.remove("active"),i.selectedFloor=i.orbit.floor=e,i.floors.buttons[e].classList.add("active"),Me("#floor-slider").value=e,Me("#floor-slider").setAttribute("aria-valuetext",Ca(e)),Me("#floor-display").textContent=e,i.selection.chosenFinishes[i.selection.paletteOf(i.apartment.layoutId)]??=this.finishIndex,i.useApartment(i.apartment),i.building.uniforms.uOpenFloor.value=e,i.walker.moveTo(...i.navigation.nearestFree(i.walker.x,i.walker.y)),this.showRoom(i.viewpoints.roomAt(i.walker.x,i.walker.y)),i.framesToDraw=3,Yi(`Вы на ${e}-м этаже`,2600))}))}drawPlan(){let{app:e}=this;if(e.apartment.details.levels){this.planMarker=e.twoLevel.openPlan();return}this.planMarker=l0(Me("#floor-plan svg"),e.apartment.details,e.navigation,i=>{e.isLeaving||(e.walker.walkTo(i),Zi())})}moveMarker({cameraX:e,cameraY:i,yaw:r}){let a=(r*180/Math.PI).toFixed(1);this.planMarker?.setAttribute("transform",`translate(${e.toFixed(2)} ${(-i).toFixed(2)}) rotate(${a})`)}};var Pl=class{constructor(e){this.mask=document.createElement("div"),this.mask.id="city-mask",this.mask.setAttribute("aria-hidden","true"),this.layer=document.createElement("div"),this.layer.id="city-marks",this.marks={};for(let i of e.children){let r=document.createElement("span");r.textContent=i.textContent,r.className=i.className,this.marks[i.textContent]=r,this.layer.append(r)}this.mask.append(this.layer),e.after(this.mask),new MutationObserver(i=>{for(let{target:r}of i)this.marks[r.textContent].className=r.className}).observe(e,{subtree:!0,attributes:!0,attributeFilter:["class"]})}move(e,i){let r=Math.round(i)-12;r===this.edge&&e===this.left||(this.mask.style.transform="translate("+e+"px,"+r+"px)",this.layer.style.transform="translateY("+-r+"px)",this.edge=r,this.left=e)}};var Ll=class{constructor(e,i,r,a,n){this.ink=a,this.place=n,this.column=e,this.buttons=i,this.slider=r,this.rows=[]}update(e,i,r){let{position:a,target:n,fov:s,offsetX:o,offsetY:l}=e,c=[i,r,a.x,a.y,a.z,n.x,n.y,n.z,s,o,l,this.place?.roofs];if(this.key&&c.every((_,b)=>_===this.key[b]))return;this.key=c;let h=Lg(e),d=Math.hypot(a.x-n.x,a.z-n.z),u=[12*(a.x-n.x)/d,12*(a.z-n.z)/d,0,0],p=i/r,g=Math.round(Math.min(i-(i<=760?106:102),i/2-o+r*(p<.8?.1:p<1.25?.14:.16)));g!==this.left&&(this.column.style.transform="translateX("+g+"px)"),this.left=g;let v=r/3200,m=[r,s,l,a.y,n.y,n.x,n.z],f=this.profile&&m.every((_,b)=>_===this.profile[b])&&n.x===0&&n.z===0&&Math.abs(d-this.radius)<1e-9;if(this.ink){let _=g-i/2+o+18,b=this.place.roofs;(!f||this.roofs!==b||_!==this.columnX||Math.hypot(u[0]-this.front[0],u[1]-this.front[1])>.04)&&(this.roofs=b,this.columnX=_,this.front=u,this.edge=fg(h,u,b,_,v,l)),this.ink.move(g,this.edge)}if(!f){this.radius=d,this.profile=m;for(let _=2;_<=36;_++){let b=h(u,Et(_))[1]*v-l;if(this.rows[_]===b)continue;this.rows[_]=b;let w="translateY("+b+"px) translateY(-50%)";this.buttons[_].style.transform=w,this.ink&&(this.ink.marks[_].style.transform=w)}}let x=this.rows[36]-12,S="translate("+(g-10)+"px,"+x+"px) scaleY("+(this.rows[2]+12-x)/r+")";this.range!==S&&(this.slider.style.transform=S),this.range=S}nearest(e){let i=2;for(let r=3;r<=36;r++)Math.abs(e-this.rows[r])<Math.abs(e-this.rows[i])&&(i=r);return i}};var Il=class{constructor(e){this.app=e,this.hoveredFloor=-1;let i=matchMedia("(max-width:760px),(max-height:500px),(pointer:coarse)");this.buttons={};{let s=Me("#floor-buttons");for(let o=36;o>=2;o--){let l=document.createElement("button");l.textContent=o,l.setAttribute("aria-label",ol(o)==="penthouse"?`Этаж ${o}, единый пентхаус на ${ll(o)} этажах`:`Этаж ${o}`),Hr[o].freeCount||(l.className="sold"),l.onpointermove=()=>{!i.matches&&!this.gridOpen&&this.hover(o)},l.onmouseleave=()=>this.hover(-1),l.onclick=()=>{this.select(o),this.gridOpen&&this.setGrid(!1,!0)},s.append(l),this.buttons[o]=l}}let r=Me("#floor-slider"),a=Me("#floor-buttons");this.scale=new Ll(a,this.buttons,r,new Pl(a),e.building.place);let n=Me("#floor-toggle");i.addEventListener("change",()=>{this.gridOpen&&this.setGrid(!1)}),this.setGrid=(s,o=!1)=>{this.gridOpen=s,Me("#floor-panel").classList.toggle("open",s),n.setAttribute("aria-expanded",s),o&&(s?this.buttons[e.selectedFloor]:n).focus({preventScroll:!0})},n.onclick=()=>this.setGrid(!this.gridOpen,!0),addEventListener("keydown",s=>{s.key==="Escape"&&this.gridOpen&&(s.stopImmediatePropagation(),this.setGrid(!1,!0))},!0),addEventListener("pointerdown",s=>{this.gridOpen&&!Me("#floor-panel").contains(s.target)&&this.setGrid(!1)},!0),new MutationObserver(()=>{this.gridOpen&&e.mode!=="tower"&&this.setGrid(!1)}).observe(document.body,{attributes:!0,attributeFilter:["data-mode"]}),r.max=oa(36),r.oninput=s=>this.select(+s.target.value),Me("#floor-up").onclick=()=>this.select(e.selectedFloor+1),Me("#floor-down").onclick=()=>this.select(e.selectedFloor-1)}hover(e){let{app:i}=this;e=e>0?oa(e):e,e!==this.hoveredFloor&&(this.buttons[this.hoveredFloor]&&this.buttons[this.hoveredFloor].classList.remove("hovered"),this.hoveredFloor=e,this.buttons[e]&&this.buttons[e].classList.add("hovered"),i.building.uniforms.uHotFloor.value=e>0?e:i.selectedFloor,Me("#floor-display").textContent=i.twoLevel.floorText(e>0?e:i.selectedFloor),i.twoLevel.highlightButtons(this.buttons,i.selectedFloor),lt||i.card.show(e>0?e:i.selectedFloor),i.framesToDraw=2)}select(e){let{app:i}=this;if(i.mode==="flight"||i.mode==="apartment"){Me("#floor-slider").value=i.selectedFloor;return}e=oa(st(e,2,36)),i.twoLevel.highlightButtons(this.buttons,e),this.buttons[i.selectedFloor]&&this.buttons[i.selectedFloor].classList.remove("active"),e!==i.selectedFloor&&i.flights.cancelWaiting(),i.selectedFloor=e,i.selection.updateDoor(),this.buttons[e].classList.add("active"),Me("#floor-slider").value=e,Me("#floor-slider").setAttribute("aria-valuetext",Ca(e)),Me("#floor-display").textContent=i.twoLevel.floorText(e),i.building.uniforms.uHotFloor.value=e,i.card.show(e),i.orbit.idleTime=Math.max(i.orbit.idleTime,0),i.orbit.isTurning=!1,i.loader.schedulePreload(),i.framesToDraw=2}};var Ia=t=>{let e=/^#\d+$/.test(location.hash)?+location.hash.slice(1):0;return e>=2&&e<=t?e:0},c0=(t,e)=>Ia(t)||e;function h0({floorButtons:t,topFloor:e,reducedMotion:i,getFloor:r,getMode:a,getFlight:n,isLeaving:s,isWaiting:o,leaveApartment:l,enterApartment:c,turnBack:h,selectFloor:d,closeFacade:u}){let p=Me("#request-dialog"),g=()=>!!history.state?.isApartment,v=()=>document.body.classList.toggle("leaving",a()==="apartment"&&s()),m=()=>{l(),v()},f=()=>{if(Ia(e)!==r())try{history.replaceState(history.state,"","#"+r())}catch{}},x=()=>{f();try{history.pushState({isApartment:1},"","#"+r())}catch{}},S=Ia(e),_=g(),b=!1,w=!1,T=()=>o()||a()==="apartment"||a()==="flight"&&n()?.isInward&&!n().isReturning;_&&history.back();let y=()=>{w||_||(T()?g()||x():g()&&(w=!0,history.back()))};addEventListener("popstate",()=>{if(_){if(_=!1,S)try{history.replaceState(null,"","#"+S)}catch{}return}if(w){w=!1,T()&&!g()?x():a()==="tower"&&f();return}let N=a();if(p.open){p.close(),!g()&&N==="apartment"&&x();return}if(g())N==="tower"&&(Ia(e)&&d(Ia(e)),c());else if(N==="apartment")s()?b=!0:m();else{h();let k=Ia(e);N==="tower"&&k&&k!==r()&&d(k)}});let M=N=>Me(N).focus({preventScroll:!0});new MutationObserver(N=>{let k=a(),W=N[0].oldValue;v(),!(k==="loading"||k==="no-webgl"||k===W)&&(y(),k==="tower"&&(u(),b=!1,W==="flight"&&(f(),requestAnimationFrame(()=>{a()==="tower"&&M("#enter-button")}))),k==="apartment"&&M("#room-name"))}).observe(document.body,{attributes:!0,attributeFilter:["data-mode"],attributeOldValue:!0});let I=Me("#floor-buttons");for(let N in t)t[N].classList.contains("sold")&&t[N].setAttribute("aria-label",`Этаж ${N}, продано`);let R,D=()=>{for(let N in t){let k=t[N].classList.contains("active");t[N].getAttribute("aria-pressed")!==String(k)&&t[N].setAttribute("aria-pressed",k),t[N].tabIndex=k&&+N===r()?0:-1}clearTimeout(R),a()==="apartment"?f():R=setTimeout(()=>{a()==="tower"&&(Ia(e)||r()!==ea)&&f()},400)};new MutationObserver(D).observe(I,{subtree:!0,attributes:!0,attributeFilter:["class"]}),D(),I.addEventListener("keydown",N=>{let k=I.parentElement.classList.contains("open")?7:1,W={ArrowUp:k,ArrowDown:-k,ArrowLeft:1,ArrowRight:-1}[N.key];if(!W||a()!=="tower")return;N.preventDefault(),N.stopPropagation();let j=Math.min(e,Math.max(2,Number(N.target.textContent)+W));d(j),t[j].focus()}),addEventListener("keydown",N=>{N.key!=="Escape"||p.open||(h(),v())}),Me("#exit-button").addEventListener("click",v),Me(".logo").addEventListener("click",N=>{if(!(N.metaKey||N.ctrlKey||N.shiftKey)){if(a()==="apartment")m();else if(!h())return;N.preventDefault()}}),Me("#room-name").tabIndex=Me("#request-dialog .success-message").tabIndex=-1;let B=document.createElement("p");B.id="room-price",Me("#room-address").after(B);let U=document.createElement("div");return U.id="shade",document.body.append(U),{priceLine:B,syncHistory:y,fadeThrough(N){let k=()=>{N(),b?(b=!1,m()):a()==="apartment"&&M("#room-name")};if(i){k();return}U.classList.add("active"),setTimeout(()=>{k(),setTimeout(()=>U.classList.remove("active"),90)},260)}}}var Dl=class{constructor(e){this.app=e;let i=Me("#phone-input"),r=a=>{i.setCustomValidity(a),i.ariaInvalid=String(!!a),Me("#phone-error").textContent=a};Me("#request-button").onclick=()=>{if(!(e.mode!=="apartment"||e.isLeaving)){if(!e.selection.unitOn(e.selectedFloor).isAvailable){e.panel.moveToFloor(e.selection.nearestAvailableFloor());return}Me("#request-summary").innerHTML="";for(let[a,n]of[[Nt[e.apartment.layoutId].floors?"Этажи":"Этаж",ll(e.selectedFloor)],["Планировка",`${Nt[e.apartment.layoutId].name}, ${Nt[e.apartment.layoutId].summary}`],["Площадь",cl(e.selectedFloor,e.selection.terraceAreaOn(e.selectedFloor),e.apartment.layoutId)],...e.apartment.details.interior?.finishes?.length>1?[["Отделка",e.panel.finishName(e.panel.finishIndex)]]:[],["Цена",e.selection.priceOn(e.selectedFloor)]]){let s=document.createElement("dt"),o=document.createElement("dd");s.textContent=a,o.textContent=n,Me("#request-summary").append(s,o)}Me("#request-dialog form").reset(),r(""),e.input.pressedKeys.clear(),Me("#request-dialog").classList.remove("sent"),Me("#request-dialog").showModal()}},Me("#request-dialog").addEventListener("close",()=>{Me("#phone-input").value="",e.framesToDraw=2}),Me("#request-dialog .close-button").onclick=()=>Me("#request-dialog").close(),i.oninput=()=>r(""),Me("#request-dialog form").onsubmit=a=>{a.preventDefault();let n=i.value.replace(/\D/g,"");if(n.length<10||n.length>15||!/^\s*\+?[\d\s()–-]+$/.test(i.value)){r("Введите номер полностью, от 10 до 15 цифр"),i.focus();return}i.value="",Me("#request-dialog").classList.add("sent"),Me("#request-dialog .success-message").focus()}}};var Fl=96,Lu=new WeakMap,Iu=new $e,Pn=new er,u0=new zi;function rE({attributes:{position:t},index:e}){let{array:i,itemSize:r}=t,a=e?e.array:Uint32Array.from({length:t.count},(s,o)=>o),n=new Float32Array(Math.ceil(a.length/(3*Fl))*6);for(let s=0;s<n.length;s+=6)n.fill(1/0,s,s+3),n.fill(-1/0,s+3,s+6);for(let s=0;s<a.length;s++){let o=Math.floor(s/(3*Fl))*6,l=a[s]*r;for(let c=0;c<3;c++){let h=i[l+c];h<n[o+c]&&(n[o+c]=h),h>n[o+3+c]&&(n[o+3+c]=h)}}return{indices:a,packs:n}}function aE(t,e,i){let{array:r,itemSize:a}=e.attributes.position;Lu.has(e)||Lu.set(e,rE(e));let{indices:n,packs:s}=Lu.get(e),{x:o,y:l,z:c}=Pn.origin,{x:h,y:d,z:u}=Pn.direction,[p,g,v]=[1/h,1/d,1/u],m=t.material.side===mt,f=null;for(let x=0,S=0;x<s.length;x+=6,S+=3*Fl){let _=(s[x]-o)*p,b=(s[x+3]-o)*p,w=(s[x+1]-l)*g,T=(s[x+4]-l)*g,y=(s[x+2]-c)*v,M=(s[x+5]-c)*v,I=Math.max(Math.min(_,b),Math.min(w,T),Math.min(y,M),0),R=Math.min(Math.max(_,b),Math.max(w,T),Math.max(y,M),i);if(I>R)continue;let D=Math.min(S+3*Fl,n.length);for(let B=S;B<D;B+=3){let U=n[B]*a,N=n[B+1]*a,k=n[B+2]*a,[W,j,V]=[r[U],r[U+1],r[U+2]],H=r[N]-W,q=r[N+1]-j,Y=r[N+2]-V,ie=r[k]-W,pe=r[k+1]-j,de=r[k+2]-V,z=q*de-Y*pe,$=Y*ie-H*de,Q=H*pe-q*ie,he=-(h*z+d*$+u*Q);if(m?he===0:he<=0)continue;let we=o-W,le=l-j,Ae=c-V,se=(we*z+le*$+Ae*Q)/he;if(se<0||se>=i)continue;let ae=le*u-Ae*d,me=Ae*h-we*u,Ce=we*d-le*h,Le=(ie*ae+pe*me+de*Ce)/he,De=-(H*ae+q*me+Y*Ce)/he;Le<0||De<0||Le+De>1||(i=se,f={distance:se,normal:[z,$,Q]})}}return f}function Ts(t,e){let i=null,r=a=>{if(!a.visible)return;let{geometry:n,material:s}=a;if(a.isMesh&&!s.transparent&&(n.boundingSphere||n.computeBoundingSphere(),u0.copy(n.boundingSphere).applyMatrix4(a.matrixWorld),t.intersectsSphere(u0))){Iu.copy(a.matrixWorld).invert(),Pn.origin.copy(t.origin).applyMatrix4(Iu),Pn.direction.copy(t.origin).add(t.direction).applyMatrix4(Iu),Pn.direction.sub(Pn.origin);let o=aE(a,n,i?.distance??1/0);o&&(i={...o,object:a})}for(let o of a.children)r(o)};return r(e),i?{object:i.object,distance:i.distance,point:t.at(i.distance,new F),normal:new F(...i.normal).transformDirection(i.object.matrixWorld)}:null}var nE={turn:1.25,follow:.072},sE={turn:1.5,follow:.03},oE=new F(0,-1,0),Ol=6,d0=10,Du=8,lE=.75,p0=1.55,cE=.3,Nl=class{constructor(e){this.app=e,this.pressedKeys=new Set,this.WALK_KEYS={KeyW:"w",ArrowUp:"w",KeyS:"s",ArrowDown:"s",KeyA:"a",KeyD:"d"},this.TURN_KEYS={ArrowLeft:"left",ArrowRight:"right"},addEventListener("keydown",a=>{if(e.opening||Me("#request-dialog").open||a.metaKey||a.ctrlKey)return;let n=a.target===Me("#floor-slider");if(e.mode==="apartment"){if(e.isLeaving)return;this.WALK_KEYS[a.code]&&(this.pressedKeys.add(this.WALK_KEYS[a.code]),a.preventDefault());let s=this.TURN_KEYS[a.code];s&&!a.repeat&&(this.pressedKeys.add(s),e.walker.pressTurn(s==="left"?-1:1)),a.code==="Escape"&&e.flights.leave(),e.framesToDraw=2}else e.mode==="tower"&&!n&&(a.code==="ArrowUp"&&e.floors.select(e.selectedFloor+1),a.code==="ArrowDown"&&e.floors.select(e.selectedFloor-1),a.code==="ArrowLeft"&&e.orbit.turn(-1),a.code==="ArrowRight"&&e.orbit.turn(1),a.code==="Enter"&&a.target===document.body&&(e.floors.hoveredFloor>0&&e.floors.hoveredFloor!==e.selectedFloor&&e.floors.select(e.floors.hoveredFloor),e.flights.enter()))}),addEventListener("keyup",a=>this.pressedKeys.delete(this.WALK_KEYS[a.code]??this.TURN_KEYS[a.code])),addEventListener("blur",()=>this.pressedKeys.clear()),this.raycaster=new uf,this.pointerPosition=new Ee,this.floorMarker=new Ke(new Ch(.13,.165,48),new wi({color:new tt(2,1.6,1.4),transparent:!0,opacity:.85,depthWrite:!1})),this.floorMarker.rotation.x=-Math.PI/2,this.floorMarker.visible=!1,this.floorMarker.renderOrder=6,e.stage.scene.add(this.floorMarker),e.building.pickMesh.updateMatrixWorld(),this.drag=null,this.pointers=new Map,this.pinchDistance=0,this.hover=null,this.isMarkerStale=!1;let{canvas:i}=e.stage,r=Me("#floor-slider");r.addEventListener("touchstart",a=>a.preventDefault(),{passive:!1});for(let a of[i,r]){a.addEventListener("pointerdown",n=>{n.button||(a===r&&n.preventDefault(),a.setPointerCapture(n.pointerId),this.beginDrag(n,a===r))}),a.addEventListener("pointermove",n=>{this.pointers.has(n.pointerId)&&this.drag?this.moveGesture(n):a===i&&!mn&&!this.drag&&this.moveHover(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(n,s=>this.endDrag(s))}i.addEventListener("pointerleave",()=>{e.mode==="tower"&&!this.drag&&e.floors.hover(-1),this.hover=null,this.showMarker(null)}),e.stage.canvas.addEventListener("wheel",a=>{a.preventDefault(),e.mode==="tower"?(e.orbit.targetZoom=st(e.orbit.targetZoom*(1+a.deltaY*.0011),.42,1),e.orbit.idleTime=0):e.mode==="apartment"&&!e.isLeaving&&((e.walker.path||e.walker.isSettling)&&e.walker.stopWalk(),e.walker.wheelSpeed=st(e.walker.wheelSpeed-a.deltaY*.012,-2.1,2.1)),e.framesToDraw=2},{passive:!1})}beginDrag(e,i=!1){this.drag?.axis!=="floor"&&(this.pointers.set(e.pointerId,e),this.app.stage.canvas.classList.add("dragging"),this.app.mode==="apartment"&&Zi(),this.drag??={owner:e.pointerId,movement:0,axis:i?"pending":"scene"},this.pointers.size!==1&&(this.drag.axis="scene",this.drag.movement=Math.max(this.drag.movement,Ol),this.pinchDistance=this.spread()))}scrub(e){let{app:i}=this;if(i.mode!=="tower")return;let r=oa(i.floors.scale.nearest(e));r!==i.selectedFloor&&i.floors.select(r)}spread(){let[e,i]=[...this.pointers.values()];return Math.hypot(e.clientX-i.clientX,e.clientY-i.clientY)}moveGesture(e){let{app:i,drag:r}=this,a=this.pointers.get(e.pointerId),n=e.clientX-a.clientX,s=e.clientY-a.clientY;if(r.axis==="pending"){if(Math.hypot(n,s)<Ol)return;r.axis=Math.abs(n)>=Math.abs(s)?"scene":"floor"}if(this.pointers.set(e.pointerId,e),r.axis==="floor"){this.scrub(e.clientY);return}if(this.pointers.size>1&&i.mode==="tower"){let o=this.spread();o>0&&this.pinchDistance>0&&(i.orbit.targetZoom=st(i.orbit.targetZoom*this.pinchDistance/o,.42,1)),this.pinchDistance=o,i.framesToDraw=2;return}if(e.pointerId===r.owner&&(r.movement+=Math.abs(n)+Math.abs(s),!(r.movement<Ol))){if(i.mode==="tower"){let{orbit:o}=i;o.targetAzimuth=st(o.targetAzimuth-n*Math.max(.0046,4.6/i.stage.width),o.azimuth-1.1,o.azimuth+1.1),o.targetElevation=st(o.targetElevation+s*.0022,o.lowestElevation,.34),o.idleTime=0,o.isHeld=!0,o.isTurning=!1}else if(i.mode==="apartment"&&!i.isLeaving){let{turn:o,follow:l}=e.pointerType==="touch"?sE:nE,c=i.stage.camera.fov/i.stage.height*Math.PI*o/180;i.walker.drag(-n*c,s*c,l)}i.framesToDraw=2}}moveHover(e){let{app:i}=this;if(i.mode==="tower"){let r=this.floorUnderPointer(e);i.floors.hover(r),i.stage.canvas.classList.toggle("clickable",r>0)}else i.mode==="apartment"&&(this.hover=e,this.isMarkerStale||this.showMarker(this.spotUnderPointer(e)))}showMarker(e){let{app:i,floorMarker:r}=this;if(e)this.placeMarker(e);else if(!r.visible)return;r.visible=!!e,i.stage.canvas.classList.toggle("clickable",!!e),i.framesToDraw=2}updateMarker(e){e?(this.isMarkerStale=!0,this.showMarker(null)):this.isMarkerStale&&(this.isMarkerStale=!1,this.hover&&!this.drag&&this.showMarker(this.spotUnderPointer(this.hover)))}castRay(e){let{app:i}=this;this.pointerPosition.set(e.clientX/i.stage.width*2-1,1-e.clientY/i.stage.height*2),i.stage.camera.updateMatrixWorld(),this.raycaster.setFromCamera(this.pointerPosition,i.stage.camera)}floorUnderPointer(e){let{app:i}=this;this.castRay(e);let r=this.raycaster.intersectObject(i.building.pickMesh)[0];return r?oa(i.building.floorOfFace(r.faceIndex)):-1}spotUnderPointer(e){let{app:i}=this;this.castRay(e);let r=Ts(this.raycaster.ray,i.apartment.root);if(!r)return null;let{navigation:a}=i,{x:n,y:s,z:o}=r.point,l=[n,11-o,s-Et(i.selectedFloor)];return(r.normal.y<.7?null:a.standAt(...l))??a.stairSpot?.(...l)??null}canSee([e,i,,r=0],a){let{app:n}=this,s=n.viewpoints.toWorld(e,i,r+p0),o=s.distanceTo(a),l=new er(s,a.clone().sub(s).normalize()),c=Ts(l,n.apartment.root);return!c||c.distance>o-cE}approach(e){let{app:i}=this,{walker:r}=i;this.castRay(e);let a=Ts(this.raycaster.ray,i.apartment.root);if(!a||a.normal.y<-.7&&a.point.y>i.stage.camera.position.y)return;let n=a.point.x,s=11-a.point.z,o=a.point.y-Et(i.selectedFloor),l=[r.cameraX,r.cameraY,r.cameraZone],c=i.navigation.placeNear(l,n,s,o,u=>this.canSee(u,a.point));if(!c)return;let[,,,h=0]=c,d=p0-lE*Math.hypot(c[0]-n,c[1]-s);r.walkTo(c.slice(0,3),null,[n,s,Math.max(o-h,d)])}spotUnderFinger(e){let i=this.spotUnderPointer(e);if(i)return i;let{cameraX:r,cameraY:a}=this.app.walker,n=[];for(let o=0;o<Du;o++){let l=o/Du*Math.PI*2,c=this.spotUnderPointer({clientX:e.clientX+d0*Math.cos(l),clientY:e.clientY+d0*Math.sin(l)});c&&n.push(c)}if(n.length<=Du/2)return null;let s=([o,l])=>Math.hypot(o-r,l-a);return n.sort((o,l)=>s(o)-s(l))[n.length>>1]}placeMarker([e,i,,r=0]){let{app:a}=this,n=a.viewpoints.toWorld(e,i,r+.4),s=Ts(new er(n,oE),a.apartment.root),o=s?.4-s.distance:0;this.floorMarker.position.copy(n),this.floorMarker.position.y+=(Math.abs(o)<.2?o:0)-.37}cancelGesture(){let{app:e}=this;this.pointers.clear(),this.finishDrag(),e.walker.isDragging=!1,this.hover=null,this.showMarker(null),e.stage.canvas.classList.remove("clickable")}finishDrag(){let{orbit:e,stage:i}=this.app;this.drag=null,i.canvas.classList.remove("dragging"),e.isHeld&&(e.isHeld=!1,e.idleTime=0,Math.abs(e.azimuthSpeed)>.15&&(e.direction=Math.sign(e.azimuthSpeed)))}endDrag(e){let{app:i,drag:r}=this;if(!(!this.pointers.delete(e.pointerId)||!r)){if(!mn&&i.mode==="apartment"&&(this.hover=e),this.pointers.size){e.pointerId===r.owner&&([r.owner]=this.pointers.keys()),this.pointers.size>1&&(this.pinchDistance=this.spread());return}if(this.finishDrag(),r.axis==="floor"||r.axis==="pending"){e.type==="pointerup"&&this.scrub(e.clientY);return}if(r.movement>=Ol){i.mode==="apartment"&&i.walker.release();return}e.type==="pointerup"&&this.tap(e)}}tap(e){let{app:i}=this;if(i.mode==="tower"){let r=this.floorUnderPointer(e);r>0&&(oa(r)===i.selectedFloor?i.flights.enter():i.floors.select(r))}else if(i.mode==="apartment"&&!i.isLeaving){let a=e.pointerType==="touch"?this.spotUnderFinger(e):this.spotUnderPointer(e);a?i.walker.walkTo(a.slice(0,3)):this.approach(e),Zi()}}};var hE="http://www.w3.org/2000/svg",Ln=1.5*Math.PI;function f0(t,e,i,r){let a=e.levels[i],n=a.floor,s=S=>S.toFixed(2);t.innerHTML="",t.setAttribute("viewBox","-20 -12.4 40 19.2");let o=(S,_)=>{let b=document.createElementNS(hE,S);for(let w in _)b.setAttribute(w,_[w]);return t.append(b),b},l=(S,_,b,w,T,y=1,M=0)=>o("rect",{x:S,y:-w,width:_-S,height:w-b,fill:T,opacity:y,rx:M}),c=(S,_)=>{let b="",w=-Ln-(_-3),T=20+Ln+(_-3);for(let y=0;y<=120;y++){let M=w+(T-w)*y/120,[I,R]=uE(M,typeof S=="function"?S(M):S);b+=(y?"L":"M")+s(I)+" "+s(-R)}return b+"Z"};if(o("path",{d:c(S=>Dt((S+Qe)%Qe,n)-.1,a.innerDepth),fill:"#ffc9b8",opacity:.17}),o("path",{d:c(0,a.innerDepth),fill:"#fff4ea",opacity:.1}),a.void){let[S,_,b,w]=a.void,[T,y,M]=a.cutout,I=`M${T-10} 0`;for(let R=0;R<=16;R++){let D=T+(y-T)*R/16;I+=`L${s(D-10)} ${s(Dt(D,n)-M)}`}o("path",{d:I+`L${y-10} 0Z`,fill:"#1d1720",opacity:.75}),l(S,_,b,w,"#1d1720",.75),o("path",{d:`M${S} ${-w}L${_} ${-b}M${_} ${-w}L${S} ${-b}`,stroke:"#fff4ea","stroke-width":.07,opacity:.35})}for(let S of e.obstacles)(S[4]||1)===i+1&&l(S[0],S[1],S[2],S[3],"#fff4ea",.26,.12);for(let[S,_,b]of r)o("rect",{x:-.85,y:-.3,width:1.7,height:.6,rx:.12,fill:"#fff4ea",opacity:.3,transform:`translate(${s(S)} ${s(-_)}) rotate(${s(-b*180/Math.PI)})`});let h=e.stair,[d,u]=h.x,[p,g]=h.y;l(d,u,p,g,"#ffc9b8",.22);let v="";for(let S=1;S<h.profile.length;S++){let[_,b]=h.profile[S-1],[w,T]=h.profile[S];if(T>b)for(let y=0;y<=9;y+=1.5)v+=`M${d} ${s(-(_+(w-_)*y/9))}H${u}`}o("path",{d:v,stroke:"#fff4ea","stroke-width":.07,opacity:.6});let m=(d+u)/2;o("path",{d:`M${m} ${-p-.4}V${-g+.5}m-.4 .55l.4 -.55l.4 .55`,fill:"none",stroke:"#ffc9b8","stroke-width":.16});for(let S of e.walls.concat(e.lockedDoorways??[]))(S[4]||1)===i+1&&l(S[0],S[1],S[2],S[3],"#fff4ea",.95);for(let{start:S,end:_,y:b}of Mn(a))l(Math.min(S,_),Math.max(S,_),b-.1,b+.1,"#fff4ea");let f="";for(let S of e.glass)S[6]===i+1&&S[4]<=a.height+1&&(f+=`M${s(S[0])} ${s(-S[1])}L${s(S[2])} ${s(-S[3])}`);o("path",{d:f,stroke:"#ffc9b8","stroke-width":.16,"stroke-linecap":"round"});let x=o("g",{});return x.innerHTML='<path d="M0 0L-2.1-3.8A4.3 4.3 0 0 1 2.1-3.8Z" fill="#ffc9b8" opacity=".55"/><circle r=".62" fill="#ffc9b8"/>',x}var uE=(t,e)=>{if(t<0){if(t<=-Ln)return[-13-e,3+(-Ln-t)];let a=-t/3;return[-10-Math.sin(a)*(3+e),3-Math.cos(a)*(3+e)]}if(t<=20)return[t-10,-e];if(t>=20+Ln)return[13+e,3+t-20-Ln];let r=(t-20)/3;return[10+Math.sin(r)*(3+e),3-Math.cos(r)*(3+e)]};function m0(t){let e=t.walker,i=()=>t.stage.nextStep(),r=y=>t.stage.compileShaders(y),a=0,n=0,s=null,o=null;e.eyeOffset=e.eyeOffsetSpeed=0;let l=()=>t.navigation,c=()=>l()&&l().isTwoLevel,h=()=>{let y=document.createElement("div");return y.className="level-switch",y.setAttribute("role","group"),y.setAttribute("aria-label","Этаж квартиры"),t.apartment.details.levels.forEach((M,I)=>{let R=document.createElement("button");if(R.type="button",!Number.isSafeInteger(M.floor))throw new TypeError("Неверный номер этажа");let D=document.createElement("b");D.textContent=String(M.floor);let B=document.createElement("span");B.textContent=" этаж",R.append(D,B),R.setAttribute("aria-label",M.name),R.dataset.level=I,R.onclick=U=>{U.stopPropagation(),d(I)},y.append(R)}),y};function d(y){a=y,p(),v(),t.framesToDraw=2}let u=()=>document.querySelectorAll(".level-switch button").forEach(y=>{let M=+y.dataset.level===a;y.classList.toggle("active",M),y.setAttribute("aria-pressed",M),y.classList.toggle("current",+y.dataset.level===n)});function p(){let y=Me("#room-buttons");y.innerHTML="";for(let[M,I]of Object.entries(t.roomViews)){if(!I.shortName||I.level-1!==a)continue;let R=document.createElement("button");R.textContent=I.shortName,R.dataset.room=M;let D=M===t.currentRoom;R.classList.toggle("active",D),R.setAttribute("aria-pressed",D),R.onclick=()=>{if(!t.isLeaving){if(x===t.apartment&&I.level===2){Yi(_);return}e.walkTo(t.roomViews[M].position,null,t.roomViews[M].lookAt),Zi()}},y.append(R)}y.scrollLeft=0,u()}function g(){Me("#room-bar .level-switch")||Me("#room-bar").prepend(h()),a=n=l().currentZone===1?1:0,p()}function v(){let y=Me("#floor-plan svg"),M=t.apartment.details,I=M.levels[a];s=f0(y,M,a,l().planters[a]),s.style.display=a===n?"":"none",y.onclick=R=>{if(t.isLeaving)return;let D=y.getScreenCTM().inverse(),B=new DOMPoint(R.clientX,R.clientY).matrixTransform(D);if(x===t.apartment&&a===1){Yi(_);return}if(I.void){let[k,W,j,V]=I.void;if(B.x>k&&B.x<W&&-B.y>j&&-B.y<V){Yi("Здесь второй свет над гостиной",2600);return}}if(Aa(I,B.x,-B.y))return;if(l().doorAt(B.x,-B.y,a)){Yi("Помещение закрыто для осмотра",2600);return}let N=l().nearestFree(B.x,-B.y,a);if(!N||Math.hypot(B.x-N[0],-B.y-N[1])>1.4){Yi("Нажмите на свободное место внутри плана",2600);return}e.walkTo(N),Zi()},u()}function m(){return o===null&&(o=Me("#floor-plan svg").getAttribute("viewBox")),Me("#floor-plan .level-switch")||Me("#floor-plan").append(h()),v(),{setAttribute:(y,M)=>s&&s.setAttribute(y,M)}}function f(){document.querySelectorAll(".level-switch").forEach(y=>y.remove()),o!==null&&Me("#floor-plan svg").setAttribute("viewBox",o)}let x=null,S=0,_="Верхний этаж не загрузился. Выйдите к дому и зайдите снова.",b=y=>{if(t.building.uniforms.uUpperOpen.value=y.upperLevelReady?1:0,c()){let M=l(),I=M.isUpperOpen&&!y.upperLevelReady;M.isUpperOpen=!!y.upperLevelReady,I&&M.currentZone!==0&&t.mode==="apartment"&&(M.currentZone=0,e.moveTo(...t.viewpoints.landingView().position),e.eyeOffset=e.eyeOffsetSpeed=0)}t.framesToDraw=2};async function w(){let y=t.apartment;if(!y||!y.loadUpperLevel)return;y.stream&&(y.stream.limitSharpness(Br),y.stream.redraw=()=>{t.apartment===y&&(t.framesToDraw=2)});let M=S,I=()=>S===M&&t.apartment===y&&t.mode==="apartment";for(let R=0;R<3&&!y.upperLevelReady;R++){try{await y.loadUpperLevel(i,r)}catch{if(!I())return;R<2&&await new Promise(B=>setTimeout(B,1500*(R+1)))}if(!I())return}if(I()){if(b(y),!y.upperLevelReady){x=y,!t.isLeaving&&e.path&&e.path.some(R=>R[2]===1)&&e.stopWalk(),Yi(_);return}(y.stream||!Br)&&await y.sharpen(i,I).catch(R=>{})}}let T;return{openRoomButtons:g,openPlan:m,clear:f,showLevel:d,loadRest:w,get shownLevel(){return a},getRoomViews(y,M){let I={};for(let[R,D]of Object.entries(y.rooms))l()?.lockedRooms?.has(R)||(I[R]={...D,position:Object.assign([...D.position],{level:D.level}),lookAt:M?D.lookAtPortrait:D.lookAt});return I},highlightButtons(y,M){let I=y[tr.floor+1];I&&I.classList.toggle("active",M===tr.floor)},floorText(y){return Me("#floor-display").classList.toggle("wide",y===tr.floor),y===tr.floor?`${tr.floor}–${tr.floor+1}`:y},onModeChange(y){if(++S,x=null,clearTimeout(T),y==="tower"){t.apartment?.stream&&t.apartment.soften(),e.eyeOffset=e.eyeOffsetSpeed=0,t.apartment&&(t.apartment.reflectionHeight=0);return}!t.apartment||!t.apartment.details.levels||(b(t.apartment),y==="apartment"&&(e.cameraZone=l().currentZone=0,e.eyeOffset=e.eyeOffsetSpeed=0,n=a=0,p(),v(),T=setTimeout(w,0)))},warnClosedDoor(){Yi(x===t.apartment?_:"Открываем верхний этаж…")},stairPitch(y,M,I){return y[2]!==2?-.05:(M?M[2]===1:I[1]>y[1])?.1:-.34},updateEyeHeight(y){let M=l(),I=e.eyeOffset;Di(e,"eyeOffset","eyeOffsetSpeed",M.cameraFloorHeightAt(e.cameraX,e.cameraY,e.cameraZone??M.currentZone),.092,6,y);let R=M.currentZone===2?e.eyeOffset>1.8?1:0:M.currentZone;return R!==n&&(n=a=R,p(),v()),t.apartment.reflectionHeight=M.currentZone===1?M.details.levels[1].height:0,Math.abs(e.eyeOffset-I)>5e-5}}}if(!startupGuard.loader)throw new Error("Не удалось запустить показ дома");var{progress:ur}=startupGuard;ur.done("modules");var Oe=new dl;Oe.opening=!0;Oe.stage=new Rl(Oe);ur.done("renderer");Oe.loader=new al(Oe);var Fu=()=>{Oe.framesToDraw=2},{building:v0,lateImages:dE,nearCity:x0,city:y0}=await Tg(Oe.stage,()=>Oe.mode!=="loading",Fu,ur);Oe.building=v0;Oe.loader.nearCity=x0;startupGuard.cancel=()=>{y0.stop(),ur.stop()};Oe.orbit=new Ml(Oe);Oe.selection=new hl(Oe);Oe.viewpoints=new ul(Oe);Oe.walker=new wl(Oe);Oe.twoLevel=m0(Oe);Oe.floors=new Il(Oe);Oe.card=new Al(Oe);Oe.panel=new Cl(Oe);Oe.flights=new Sl(Oe);Oe.input=new Nl(Oe);Oe.form=new Dl(Oe);Oe.pageControls=h0({floorButtons:Oe.floors.buttons,topFloor:36,reducedMotion:wt,getFloor:()=>Oe.selectedFloor,getMode:()=>Oe.mode,getFlight:()=>Oe.flight,isLeaving:()=>Oe.isLeaving,isWaiting:()=>Oe.flights.isWaiting,leaveApartment:()=>Oe.flights.leave(),enterApartment:()=>Oe.flights.enter(),turnBack:()=>Oe.flights.turnBack(),selectFloor:t=>Oe.floors.select(t),closeFacade(){v0.uniforms.uOpenFloor.value=-1,Oe.apartment&&(Oe.apartment.root.visible=!1)}});Me("#turn-left").onclick=()=>Oe.orbit.turn(-1);Me("#turn-right").onclick=()=>Oe.orbit.turn(1);Me("#enter-button").onclick=()=>Oe.flights.enter();Me("#exit-button").onclick=()=>Oe.flights.leave();Oe.rehearsal=new nl(Oe);Oe.loop=new El(Oe);ur.done("controls");lt?(vm(Oe.stage.renderer),ur.done("reflections")):await ur.track("post",Oe.stage.postProcessing.warm());await ur.track("shaders",Oe.stage.compileShaders());Oe.floors.select(c0(36,ea));Oe.setMode("tower");Oe.orbit.apply();ur.done("camera");var g0=!0;Oe.onHouseFrame=()=>{startupGuard.isStopped||(g0&&(g0=!1,ur.done("frame"),x0.then(()=>{startupGuard.isStopped||(fE(),Oe.loader.loadAllDetails())})),y0.afterDraw(pE))};function pE(){if(Oe.onHouseFrame=null,startupGuard.isStopped)return;let t=ur.finish();startupGuard.present(),t.then(()=>{startupGuard.isStopped||(Oe.opening=!1,Oe.orbit.start(),startupGuard.release(),Fu())})}Oe.loop.start();lt||dE.then(()=>Oe.loader.refreshReflections());async function fE(){let{visit:t}=Oe.selection,e=Oe.loader.isReady(t)||await Oe.loader.request(t);Oe.card.show(Oe.card.shownFloor||Oe.selectedFloor),Fu(),window.READY=e?1:2,Oe.rehearsal.start();let{state:i}=Oe.loader,r=i.hasFailed&&i.floor===Oe.selectedFloor;!Oe.loader.isReady(Oe.selection.visit)&&!r&&Oe.loader.schedulePreload()}addEventListener("resize",()=>{Oe.loader.details[Oe.selection.layoutOf(Oe.selectedFloor)]&&(Oe.viewpoints.updateRoomViews(),Oe.walker.refreshWelcome())});
