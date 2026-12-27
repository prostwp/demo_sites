// Чистовая гостиная пентхауса: гостиная, холл, столовая с кухней и галерея. Геометрия, свет и карты лежат в assets/p/g/.
// Свет запечён в Blender, тон взят оттуда же таблицей, поэтому комната на сайте выглядит как на просчитанном кадре.
// Остальные комнаты рисует flat.js. Весь кадр потом проходит общий тон сайта (ACES), поэтому цвет здесь заранее «разворачиваем» в обратную сторону.
import * as T from 'three';
import {CMP} from './post.js';
const EXPO=.86; // яркость кадра внутри квартиры, та же, что в app.js
// обратный ACES из three: из цвета на экране в цвет сцены
const inv=m=>{const[a,b,c,d,e,f,g,h,i]=m,D=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);return[e*i-f*h,c*h-b*i,b*f-c*e,f*g-d*i,a*i-c*g,c*d-a*f,d*h-e*g,b*g-a*h,a*e-b*d].map(v=>v/D)};
const gl=m=>`mat3(${[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]].map(v=>v.toFixed(6)).join()})`; // строки в столбцы
const IN=inv([.59719,.35458,.04823,.076,.90834,.01566,.0284,.13383,.83777]),OUT=inv([1.60475,-.53108,-.07367,-.10208,1.10813,-.00605,-.00327,-.07276,1.07602]);
const TON=`uniform highp sampler3D uLut;uniform float uRaw;
vec3 ton(vec3 c){if(uRaw>.5)return min(c,vec3(12.));vec3 q=clamp((log2(max(c,vec3(1e-5)))+9.)/14.,0.,1.),s=texture(uLut,q*(31./32.)+.5/32.).rgb;
s=mix(s/12.92,pow((s+.055)/1.055,vec3(2.4)),step(.04045,s));vec3 y=clamp(${gl(OUT)}*min(s,vec3(.985)),0.,1.005),A=1.-.983729*y,B=.0245786-.432951*y,C=-.000090537-.238081*y;return max(${gl(IN)}*((-B+sqrt(B*B-4.*A*C))/(2.*A)),0.)*${(.6/EXPO).toFixed(5)};}`;
const END=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;
const VS=`attribute vec2 uv1;varying vec3 vP,vN;varying vec2 vU,vL;varying vec4 vRf,vRs;uniform mat4 uRm,uSm;void main(){vP=position/1500.;vN=normal;vU=uv/1000.;vL=uv1;vec4 w=modelMatrix*vec4(position,1.);vRf=uRm*w;vRs=uSm*w;gl_Position=projectionMatrix*viewMatrix*w;}`;
const PROBA=`uniform samplerCube uPr;const vec3 PC=vec3(-.1,1.15,-4.55);
vec3 env(vec3 p,vec3 r,float l){bool d=p.x<-4.25;vec3 hi=d?vec3(-4.2,3.24,0.):vec3(5.35,6.84,0.),lo=d?vec3(-13.,0.,-6.7):vec3(-4.2,0.,-9.2);vec3 q=max((hi-p)/r,(lo-p)/r);float t=max(min(q.x,min(q.y,q.z)),0.);vec3 e=textureLod(uPr,p+r*t-PC,l).rgb;return e*e*e*16.;}`;
// координаты внутри модуля местные (дом сдвинут), поэтому камеру передаём в них же
const FS=`varying vec3 vP,vN;varying vec2 vU,vL;varying vec4 vRf,vRs;uniform sampler2D uM,uNm,uLm,uRx,uRf,uRs;uniform vec3 uT,uH,uGl,uCam;uniform vec4 uFk;uniform float uSz,uRo,uMe,uRg,uNs,uWr,uCmp,uRk,uSk;
vec3 pert(vec3 N,vec2 uv,vec3 t){vec3 a=dFdx(vP),b=dFdy(vP);vec2 c=dFdx(uv),d=dFdy(uv);vec3 q=cross(b,N),r=cross(N,a),X=q*c.x+r*d.x,Y=q*c.y+r*d.y;float m=max(dot(X,X),dot(Y,Y));if(m<1e-12)return N;float i=inversesqrt(m);return normalize(X*i*t.x+Y*i*t.y+N*t.z);}
float hh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){vec3 N=normalize(vN),v=normalize(vP-uCam);
#ifdef TWO
if(dot(N,v)>0.)N=-N;
#endif
vec3 Ng=N;vec2 uv=vU/uSz;float ro=uRo,me=uMe;vec3 al=uT;
#ifdef POL
vec2 g=vec2(vP.x/.9,-vP.z/1.8),id=floor(g),f=fract(g);vec3 w=vec3(hh(id),hh(id+7.3),hh(id+3.1));uv=(vec2(-vP.z,vP.x)+w.xy*vec2(7.,5.))/uSz;vec2 dx=dFdx(vP.xz)/uSz,dy=dFdy(vP.xz)/uSz;al*=textureGrad(uM,uv,dx.yx,dy.yx).rgb*(.88+.16*w.z);vec2 e=min(f,1.-f)*vec2(.9,1.8);float fw=fwidth(vP.x)+fwidth(vP.z),j=1.-smoothstep(.0011,.0011+fw*.7,min(e.x,e.y));al*=mix(1.,.62,j*clamp(.0022/fw,.0,1.));ro+=.12*j;
#elif defined(MAP)
vec4 mt=texture2D(uM,uv);
#ifdef ALF
if(mt.a<.45)discard;
#endif
al*=mt.rgb;
#endif
#ifdef RM
vec2 rm=texture2D(uRx,uv).gb;ro=rm.x;me=rm.y;
#endif
#ifdef NM
vec3 t=texture2D(uNm,uv).xyz*2.-1.;t.xy*=uNs;N=pert(N,uv,normalize(t));
#endif
#ifdef BAR
al=mix(uT,uH,clamp(pow(1.-abs(dot(N,v)),2.2)*.95+.04,0.,1.));
#endif
vec3 lm=texture2D(uLm,vL).rgb*uRg;const vec3 Ld=vec3(-.46,.60,.65);
// карта света не знает направления: рельеф ткани оживляем светом от окна
lm*=clamp(1.+uWr*3.2*(dot(N,Ld)-dot(Ng,Ld)),.35,1.8);
// огонь уже учтён в запечённом свете, здесь только его дыхание
{vec3 q=vP-vec3(clamp(vP.x,-1.52,.62),.58,-6.7);float d=dot(q,q);lm*=1.+(uFk.x-1.)*.55*exp(-d*.42)*step(vP.z,-1.);}
float nv=clamp(-dot(N,v),.001,1.);vec3 F0=mix(vec3(.04),al,me);
vec4 c0=vec4(-1.,-.0275,-.572,.022),c1=vec4(1.,.0425,1.04,-.04),rr=ro*c0+c1;float a4=min(rr.x*rr.x,exp2(-9.28*nv))*rr.x+rr.y;vec2 AB=vec2(-1.04,1.04)*a4+rr.zw;
vec3 r=reflect(v,N);r=normalize(mix(r,N,ro*ro*.6));vec3 en=env(vP,r,min(log2(1.+430.*ro*ro),7.));
float L=dot(lm,vec3(.333));en*=clamp(L*mix(3.2,4.5,me),mix(.12,.6,me),1.);
// у матовой латуни половина блеска широкая: берём её из света самой точки
en=mix(en,lm*.72,me*clamp(ro*1.7,0.,.45));
#ifdef POL
if(uRk>.5&&N.y>.5){vec2 ru=vRf.xy/vRf.w;vec3 s=vec3(0.);float W=0.;for(int i=-2;i<=2;i++)for(int k=-1;k<=1;k++){float g=(3.-abs(float(i)))*(2.-abs(float(k)));s+=g*min(textureLod(uRf,ru+vec2(float(k)*.0045,float(i)*.0085),2.6).rgb,vec3(4.));W+=g;}en=mix(en,s/W,.85);}
#endif
#ifdef STOL
if(uSk>.5&&N.y>.9&&abs(vP.y-.36)<.006){vec4 s=texture2D(uRs,vRs.xy/vRs.w);s+=texture2D(uRs,vRs.xy/vRs.w+vec2(.002,.004))+texture2D(uRs,vRs.xy/vRs.w-vec2(.002,.004));s/=3.;en=mix(en,s.rgb/max(s.a,.05),s.a);}
#endif
vec3 c=al*lm*(1.-me)+en*(F0*AB.x+AB.y);
#ifdef PORT
if(vP.y>3.6&&vP.x<-4.3)c=c*vec3(.34,.18,.11)+uGl*(.55+.25*dot(N,vec3(0.,.2,1.)));
#endif
gl_FragColor=vec4(ton(c),1.);${END}}`;
const SVET={led:[4,2.88,1.76],ledsoft:[5,3.7,2.3],spot:[20,16,11.6],ogon_s:[14,8.4,3.36]};
// Отделки: оттенки от основной. Камень, латунь и пол не меняются: на них держится комната
// названия и образцы лежат в flat.json (gost.otdelki), здесь множители оттенков
const K1={kozha_t:[.44,.52,.62],cedar02:[.75,.78,.82],boucle_m:[.36,.35,.35],oreh:[.42,.44,.47],oreh_p:[.42,.44,.47],mid_century_lounge_chair:[.34,.33,.34],shersh:[.62,.78,1.05],barhat_v:[.42,1.9,2.6],len_t:[.22,.42,.75],satin:[.42,.44,.50],len_g:[.62,.60,.62],len_m:[.62,.61,.62],kover:[.62,.62,.64],port:[.66,.66,.68],kozha_k:[.22,.26,.30],poleno:[1,1,1]};
const K2={kozha_t:[1.28,1.63,1.98],cedar02:[1.24,1.36,1.48],boucle_m:[1.06,1.07,1.10],oreh:[3.5,3.9,4.1],oreh_p:[3.5,3.9,4.1],mid_century_lounge_chair:[1.25,1.35,1.5],shersh:[1.5,2.0,2.5],barhat_v:[1.9,8.5,3.6],len_t:[.62,1.35,1.75],satin:[.95,1.05,1.35],len_g:[1.1,1.1,1.1],kover:[1.12,1.14,1.18],port:[1.05,1.08,1.12],kozha_k:[1.2,1.5,1.9]};
export async function gostinaya({renderer:R,dir,meta,lite,opts,fetch,picture,lightmap}){
  const G=meta.gost,D=dir+'g/',get=async(u,k,o=opts)=>{const r=await fetch(D+u,o);if(!r.ok)throw new Error(r.status+' '+u);return r[k]()};
  const lms={},tex={},an=lite?4:8,karta=async(n,srgb,clamp,s=lite?'':'_s',o=opts)=>{const t=await picture(D+'tex/'+n+s+'.webp',o);t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;t.wrapS=t.wrapT=clamp?T.ClampToEdgeWrapping:T.RepeatWrapping;t.anisotropy=an;return t};
  const svet=async(g,s,o)=>{const t=await lightmap(`${D}lm_${g}${s}.webp`,o);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.anisotropy=4;t.generateMipmaps=true;return t};
  // На компьютере входим с половинными текстурами: полные это 23 Мпикс, их заливка держала камеру у окна. Полные подменяем после посадки (sharpen), телефон сразу берёт полные
  const M=G.mat,need=new Map();for(const q of Object.values(M))for(const[k,s]of[['map',1],['nmap',0],['rm',0]])if(q[k]&&!(lite&&k==='nmap'&&q.mel))need.set(q[k],[s,q.clamp]);
  const lutP=(async()=>{const b=new Uint8Array(await get('lut.bin','arrayBuffer')),t=new T.Data3DTexture(b,32,32,32);t.minFilter=t.magFilter=T.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;return t})();
  const prP=(async()=>{const F=await Promise.all(['px','nx','py','ny','pz','nz'].map(async f=>createImageBitmap(await get(`proba_${f}.webp`,'blob'),{premultiplyAlpha:'none',colorSpaceConversion:'none'}))),t=new T.CubeTexture(F);t.flipY=false;t.colorSpace=T.NoColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true;return t})();
  const geoP=(async()=>{const r=await fetch(D+(typeof DecompressionStream==='function'?'geo.pkz':'geo.pk'),opts);if(!r.ok)throw new Error(r.status+' geo');const b=typeof DecompressionStream==='function'?await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():await r.arrayBuffer();if(b.byteLength!==G.bytes)throw new Error('гостиная повреждена');return new Uint8Array(b)})();
  const[bin,lut,pr]=await Promise.all([geoP,lutP,prP,...[...need].map(async([n,[s,c]])=>{tex[n]=await karta(n,s,c)}),...G.groups.map(async g=>{lms[g]=await svet(g,'_s',opts)})]);
  const one=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);one.needsUpdate=true;
  const U={uCmp:CMP,uLut:{value:lut},uRaw:{value:0},uPr:{value:pr},uCam:{value:new T.Vector3()},uFk:{value:new T.Vector4(1,0,0,0)},uRf:{value:one},uRm:{value:new T.Matrix4()},uRk:{value:0},uRs:{value:one},uSm:{value:new T.Matrix4()},uSk:{value:0},uVrem:{value:0}};
  const group=new T.Group(),mats={},pol=[],vStole=[];group.scale.setScalar(1/1500);
  const mk=(uniforms,fs,o={})=>new T.ShaderMaterial({uniforms:{...U,...uniforms},vertexShader:VS,fragmentShader:TON+fs,...o});
  const steklo=(op,F)=>mk({},PROBA+`varying vec3 vP;uniform vec3 uCam;uniform float uCmp;void main(){vec3 v=normalize(vP-uCam),n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,v)>0.)n=-n;float f=${F}+.5*pow(clamp(1.+dot(n,v),0.,1.),5.);gl_FragColor=vec4(ton(mix(vec3(.02),env(vP,reflect(v,n),1.),f/(f+${op}))),f+${op});${END}gl_FragColor.a=f+${op};}`,{transparent:true,depthWrite:false,side:T.DoubleSide});
  const prost=(c,k='')=>mk({c:{value:new T.Vector3(...c)}},`uniform vec3 c;uniform float uCmp;void main(){gl_FragColor=vec4(ton(c${k}),1.);${END}}`);
  const osob={lamp:mk({},`varying vec3 vP,vN;uniform vec3 uCam;uniform float uCmp;void main(){float k=max(dot(normalize(vN),normalize(uCam-vP)),0.);gl_FragColor=vec4(ton(vec3(1.55,1.12,.70)*(.30+.62*k*k+.35*smoothstep(.55,1.,k))),1.);${END}}`),pg:steklo('.03','.006'),smoke:steklo('.05','.006'),tort:prost([.045,.13,.10])};for(const k in SVET)osob[k]=prost(SVET[k]);
  // бассейн: светлое бирюзовое дно с подсветкой, рябь и блик заката у горизонта. Рисует общий тон сайта, как и залив
  const voda=mk({},PROBA+`varying vec3 vP;uniform vec3 uCam;uniform float uCmp,uVrem;float hv(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float nv(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hv(i),hv(i+vec2(1,0)),f.x),mix(hv(i+vec2(0,1)),hv(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 v=normalize(vP-uCam);vec2 p=vP.xz;float t=uVrem;vec2 s=vec2(nv(p*2.3+t*.5)-nv(p*2.3+7.-t*.4),nv(p*2.6+3.+t*.45)-nv(p*2.6+11.-t*.5))*.16;vec3 n=normalize(vec3(s.x,1.,s.y));float f=.03+.97*pow(1.-clamp(-dot(v,n),0.,1.),4.5);
vec2 q=p+s*1.4;float k=1.-abs(nv(q*3.2+t*.25)*2.-1.),k2=1.-abs(nv(q*3.2-t*.21+5.)*2.-1.);float ca=pow(k*k2,3.);vec3 dno=mix(vec3(.035,.27,.31),vec3(.10,.50,.52),nv(q*.7+2.)*.6+.3)+vec3(.35,.62,.55)*ca*.5;vec3 r=reflect(v,n);vec3 ne=mix(vec3(.95,.46,.22),vec3(.16,.20,.36),smoothstep(0.,.5,r.y));gl_FragColor=vec4(mix(dno,ne,f*.8),1.);${END}}`);
  const catalog={};osob.water=voda;const mat=(g,m)=>{const id=g+m;if(mats[id])return mats[id];const q=(catalog[g]||M)[m]||{size:1,tint:[.5,.5,.5],rough:.6},two=q.alpha||/^(port|leaf)$/.test(m),d={};if(q.map&&q.mode!=='pol')d.MAP='';if(tex[q.nmap])d.NM='';if(q.rm)d.RM='';if(q.mode==='pol')d.POL='';if(q.mode==='barhat')d.BAR='';if(q.alpha)d.ALF='';if(two)d.TWO='';if(m==='port')d.PORT='';if(g==='ugol'&&m==='nero_m')d.STOL='';
    const X=mk({uM:{value:tex[q.map]||one},uNm:{value:tex[q.nmap]||one},uRx:{value:tex[q.rm]||one},uLm:{value:lms[g]},uRg:{value:G.range[g]},uT:{value:new T.Vector3(...q.tint)},uH:{value:new T.Vector3(...(q.hi||[0,0,0]))},uGl:{value:new T.Vector3(...(q.glow||[0,0,0]))},uSz:{value:q.size||1},uRo:{value:q.rough},uMe:{value:q.metal||0},uNs:{value:q.ns??1},uWr:{value:q.wrap??.25}},PROBA+FS,{defines:d,side:two?T.DoubleSide:T.FrontSide});
    X.userData={g,m,t0:new T.Vector3(...q.tint),h0:new T.Vector3(...(q.hi||[0,0,0])),na:new T.Vector3(...q.tint),nh:new T.Vector3(...(q.hi||[0,0,0]))};return mats[id]=X};
  // части разбираем порциями по 6 мс, как в flat.js: между ними успевает нарисоваться кадр
  const parse=async(bin,parts,root)=>{let at=0,t0=performance.now();for(const p of parts){if(performance.now()-t0>6){await new Promise(r=>setTimeout(r));t0=performance.now()}
    const n=p.v,P=new Int16Array(n*4),N=new Int8Array(n*4),A=new Int16Array(n*2),B=new Uint16Array(n*2),I=new(n>65535?Uint32Array:Uint16Array)(p.i);
    const s16=(o,st,k)=>{let v=0;for(let i=0,h=at+n;i<n;i++){const z=bin[at+i]|bin[h+i]<<8;v=v+(z>>>1^-(z&1))|0;o[i*st+k]=v}at+=2*n},s8=(o,st,k)=>{let v=0;for(let i=0;i<n;i++)o[i*st+k]=v=v+bin[at+i]|0;at+=n};
    for(let k=0;k<3;k++)s16(P,4,k);s16(A,2,0);s16(A,2,1);s16(B,2,0);s16(B,2,1);for(let k=0;k<3;k++)s8(N,4,k);for(let i=0,hw=0;i<p.i;i++){let c=bin[at++],v=c&127,q=7;while(c&128){c=bin[at++];v|=(c&127)<<q;q+=7}I[i]=hw-v;if(!v)hw++}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,4));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('uv',new T.BufferAttribute(A,2));g.setAttribute('uv1',new T.BufferAttribute(B,2,true));g.setIndex(new T.BufferAttribute(I,1));
    // В чаше работает тот же живой огонь, что в камине. Плоскости Blender в кадр не попадают.
    if(p.g==='raw'&&(p.m==='flame2'||p.m==='ugli')){g.dispose();continue}
    const X=p.g==='raw'?osob[p.m]:mat(p.g,p.m);if(!X)continue;const m=new T.Mesh(g,X);m.userData.k='gost:'+p.g+':'+p.m;if(X.transparent)m.renderOrder=4;if(root===group&&(p.m==='pol'||p.m==='kover'))pol.push(m);if(p.g==='ugol'&&p.m!=='nero_m'||p.m==='ogon_s')vStole.push(m);root.add(m)}};await parse(bin,G.parts,group)
  for(const m of vStole)m.layers.enable(5);
  const kam=new T.Vector3(),I4=new T.Matrix4();
  // ---------- отделка
  const K=[{},K1,K2];let fin=0,idet=0;const cel=()=>{for(const X of Object.values(mats)){const k=K[fin]?.[X.userData.m]||[1,1,1];X.userData.na.copy(X.userData.t0).multiply(new T.Vector3(...k));X.userData.nh.copy(X.userData.h0).multiply(new T.Vector3(...k))}},stat=()=>{for(const X of Object.values(mats)){X.uniforms.uT.value.copy(X.userData.na);X.uniforms.uH.value.copy(X.userData.nh)}};
  // ---------- отражение в столе: маленький кадр снизу, только предметы угла, только когда стол рядом
  const rs=lite?null:new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),vc=new T.PerspectiveCamera(),SY=.36,fr=new T.Frustum(),bx=new T.Box3(new T.Vector3(-1.5,.3,-4.4),new T.Vector3(-.1,.4,-2.9)),v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3(),pl=new T.Plane(),cp=new T.Vector4(),qq=new T.Vector4();vc.layers.set(5);
  function stol(scene,cam,holder,w,h){U.uSk.value=0;if(!rs)return;cam.updateMatrixWorld();v1.setFromMatrixPosition(cam.matrixWorld);const y=holder.position.y+SY,dx=v1.x-holder.position.x+.8,dz=v1.z-holder.position.z+3.65;if(v1.y<y+.05||dx*dx+dz*dz>30)return;
    fr.setFromProjectionMatrix(I4.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));if(!fr.intersectsBox(bx.clone().translate(holder.position)))return;const W=w>>2,H=h>>2;if(rs.width!==W||rs.height!==H)rs.setSize(W,H);
    v2.set(0,0,-1).transformDirection(cam.matrixWorld);v3.set(0,1,0).transformDirection(cam.matrixWorld);vc.position.set(v1.x,2*y-v1.y,v1.z);vc.up.set(v3.x,-v3.y,v3.z);vc.lookAt(v1.x+v2.x,2*y-v1.y-v2.y,v1.z+v2.z);vc.updateMatrixWorld();vc.projectionMatrix.copy(cam.projectionMatrix);vc.matrixWorldInverse.copy(vc.matrixWorld).invert();
    U.uSm.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
    pl.setFromNormalAndCoplanarPoint(v3.set(0,1,0),v2.set(0,y+.003,0)).applyMatrix4(vc.matrixWorldInverse);cp.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const P=vc.projectionMatrix,e=P.elements;qq.set((Math.sign(cp.x)+e[8])/e[0],(Math.sign(cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cp.multiplyScalar(2/cp.dot(qq));e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1;e[14]=cp.w;vc.projectionMatrixInverse.copy(P).invert();
    const o=R.getRenderTarget(),c=R.getClearColor(new T.Color()),a=R.getClearAlpha();U.uRaw.value=1;kam.copy(U.uCam.value);U.uCam.value.set(vc.position.x-holder.position.x,vc.position.y-holder.position.y,vc.position.z-holder.position.z);R.setRenderTarget(rs);R.setClearColor(0,0);R.clear();R.render(scene,vc);R.setRenderTarget(o);R.setClearColor(c,a);U.uRaw.value=0;U.uCam.value.copy(kam);U.uRs.value=rs.texture;U.uSk.value=1}
  const full={},fullT={},podmena=(a,b)=>{for(const X of Object.values(mats))for(const k of['uM','uNm','uRx'])if(X.uniforms[k].value===a)X.uniforms[k].value=b};
  const setCam=(cam,holder)=>{cam.updateMatrixWorld();v1.setFromMatrixPosition(cam.matrixWorld);U.uCam.value.subVectors(v1,holder.position)};
  // камера у каждого прохода своя (кадр, отражение в полу, снимок комнаты): берём её прямо перед отрисовкой группы
  let dom=null;const before=(r,s,cam)=>{if(dom)setCam(cam,dom)};for(const m of group.children)m.onBeforeRender=before;
  // Поздние пакеты используют те же материалы и декодер. Файлы запрашивает komnaty.js.
  async function addRoom(g,info,lm,bytes){
    catalog[g]=info.mat;
    lms[g]=lm;
    G.range[g]=info.range;
    const root=new T.Group();
    await parse(bytes,info.parts,root);
    for(const m of root.children)m.onBeforeRender=(r,s,c)=>{
      before(r,s,c);
      if(m.material===voda)U.uVrem.value=performance.now()/1000%600
    };
    cel();if(!idet)stat();
    return root
  }
  return{addRoom,tex,group,pol,U,mats,voda,kamera(c){before(0,0,c)},vremya(t){U.uVrem.value=t},set dom(h){dom=h},
    ogon(k){U.uFk.value=k},
    raw(v){U.uRaw.value=v},
    // пол берёт общее отражение комнаты из flat.js
    otrazhenie(rf){U.uRf.value=rf.uRf.value||one;U.uRm.value.copy(rf.uRm.value);U.uRk.value=rf.uRf.value?rf.uRk.value:0},
    stol,
    async warm(upload,frame){await frame();R.initTexture(lut);R.initTexture(pr);await frame();for(const t of[...Object.values(lms),...Object.values(tex)])await upload(t)},
    async sharpen(one_,next,alive){for(const g of G.groups){if(full[g])continue;if(!alive())return;const t=await svet(g,'',{cache:'no-cache'});if(!alive())return t.dispose();await one_(t,next);if(!alive())return t.dispose();full[g]=t;for(const X of Object.values(mats))if(X.userData.g===g)X.uniforms.uLm.value=t}
      if(!lite)for(const[n,[s,c]]of need){if(fullT[n])continue;if(!alive())return;const t=await karta(n,s,c,'',{cache:'no-cache'});if(!alive())return t.dispose();await one_(t,next);if(!alive())return t.dispose();fullT[n]=t;podmena(tex[n],t)}},
    soften(){for(const g in full){for(const X of Object.values(mats))if(X.userData.g===g)X.uniforms.uLm.value=lms[g];full[g].dispose();delete full[g]}for(const n in fullT){podmena(fullT[n],tex[n]);fullT[n].dispose();delete fullT[n]}},
    finish(i,now){fin=i;cel();if(now){stat();idet=0}else idet=1},
    tick(dt){if(idet<=0)return false;idet-=dt*.7;const k=1-Math.exp(-dt*6);for(const X of Object.values(mats)){X.uniforms.uT.value.lerp(X.userData.na,k);X.uniforms.uH.value.lerp(X.userData.nh,k)}if(idet<=0)stat();return true},
    get full(){return Object.keys(full).length},
    dispose(){for(const X of[...Object.values(mats),...Object.values(osob)])X.dispose();for(const t of[lut,pr,one,...Object.values(lms),...Object.values(full),...Object.values(fullT),...Object.values(tex)])t.dispose();rs&&rs.dispose()}}}
