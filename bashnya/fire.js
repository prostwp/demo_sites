// Живой огонь: линейный газовый камин и очаг на террасе. Сечения вдоль луча в узкой коробке, слой дроблёного стекла, отсвет в запечённой комнате.
// Комната не считает новый свет от источников: к карте света прибавляется приближённый вклад линейной горелки.
import * as T from 'three';
import {CMP} from './post.js';
// координаты планировки: p центр, z дно ниши над полом, turn камин стоит вдоль глубины, W полуширина, H высота проёма, D полтолщины стены, L полдлины пламени, th полтолщины пламени, top высота языков
const PLACES={
 p:[{on:/^(shell|ceil|living|low|zal|n_|dn|a_|g)/,p:[-.45,6.85],z:.45,turn:0,W:1.2,H:.66,D:.30,L:1.07,th:.036,top:.38,lit:3.4},
    {on:/^terrace2/,p:[15.67,7.798],z:3.976,turn:0,W:0,H:0,D:0,L:0,th:.15,top:.46,lit:1.1,zone:'roof'}],
 b:[{on:/^(shell|ceil|living)/,p:[-.8,7.36],z:.45,turn:0,W:1.1,H:.53,D:.24,L:.97,th:.036,top:.31,lit:3.4}],
 c:[{on:/^(shell|ceil|living)/,p:[-4.35,4.2],z:.45,turn:1,W:.95,H:.53,D:.24,L:.82,th:.036,top:.31,lit:3.4},
    {on:/^terrace/,p:[-4.6,-2],z:.34,turn:0,W:0,H:0,D:0,L:0,th:.15,top:.46,lit:1.1}]};
// шум: случайная решётка 32×32×32, гладкость даёт сама видеокарта. Одна на все квартиры
let NZ=null;const noise=()=>{if(NZ)return NZ;const n=32,d=new Uint8Array(n*n*n*4);let s=20261226;for(let i=0;i<d.length;i++){s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;d[i]=(t^t>>>14)>>>24}
  NZ=new T.Data3DTexture(d,n,n,n);NZ.format=T.RGBAFormat;NZ.minFilter=NZ.magFilter=T.LinearFilter;NZ.wrapS=NZ.wrapT=NZ.wrapR=T.RepeatWrapping;NZ.needsUpdate=true;return NZ};
// отсвет: ближайшая точка горелки с затенением под нижним краем. q и n в осях камина (вдоль, вверх, поперёк)
const LIT=`uniform vec3 uFh,uFc,uFq;uniform vec4 uFs,uFk;uniform float uFt;
vec3 fireLit(vec3 wp,vec3 wn){
 vec3 q=wp-uFh-uFc;
 if(uFt>.5){q=vec3(-q.z,q.y,q.x);wn=vec3(-wn.z,wn.y,wn.x);}
 float x=clamp(q.x-uFk.y,-uFs.w,uFs.w);
 vec3 d=vec3(x+uFk.y,.135,0.)-q;
 float r=dot(d,d);
 float vis=uFs.z>0.?mix(.13,smoothstep(.01,.17,q.y+.135*(abs(q.z)/uFs.z-1.)),step(uFs.z+.002,abs(q.z))):1.;
 float att=vis*(1.-smoothstep(2.,11.,r))/(.074+r);
 return uFq*uFk.x*att*max(.015,dot(d,wn)+.035);
}
`;
const TAIL=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;
// Три слоя горячего газа вдоль луча. Для чаши поворачиваем сечения поперёк взгляда.
// У каждого слоя своя высота, боковой снос и отрыв верхушки, параллакс настоящий.
const FLAME=`uniform sampler2D uFlow;
uniform float uT,uAmp,uCmp;
uniform vec4 uF;
varying vec3 vP;
flat varying vec3 vC;
vec4 nz(vec2 p){
 vec2 f=fract(p);
 return texture2D(uFlow,(floor(p)+f*f*(3.-2.*f)+.5)/128.);
}
void main(){
 vec3 d=normalize(vP-vC);
 vec2 axis=vec2(0.,1.);
 #ifdef PIT
 axis=normalize(vC.xz+vec2(.0001));
 #endif
 float slope=dot(d.xz,axis);
 float inv=1./(slope<0.?min(slope,-.001):max(slope,.001));
 vec3 c=vec3(0.);
 for(int i=0;i<N;i++){
  float f=(float(i)+.5)/float(N)-.5;
  float t=(f*uF.y*1.65-dot(vC.xz,axis))*inv;
  vec3 p=vC+d*t;
  float h=p.y,y=h/uF.z;
  if(h<0.||h>BOX.y||t<0.||abs(p.x)>BOX.x)continue;
  float x=dot(p.xz,vec2(axis.y,-axis.x));
  float rise=sqrt(h+.004)*4.3-uT*2.7;
  vec4 wind=nz(vec2(x*6.2+uT*.16,rise*.82+f*1.25))-.5;
  vec4 curl=nz(vec2(x*40.+wind.x*1.3,rise*2.8+f*5.))-.5;
  h+=.024*curl.w;
  float q=x+(.165*wind.x+.044*curl.x)*min(1.,y*1.95);
  vec4 m=nz(vec2(q*15.3+f*.76+uT*.064,41.+uT*.68-h*1.7));
  float edge=1.-smoothstep(uF.x+uF.y*.05,uF.x+uF.y*1.15,abs(q));
  #ifdef PIT
  edge=1.-smoothstep(.028,.17,length(p.xz)+.035*y);
  #endif
  float jet=.64*m.x+.36*(1.-abs(m.y*2.-1.));
  float top=(.045+1.18*jet*jet)*uAmp;
  float ratio=y/max(.03,top);
  float k=1.-ratio+(.56*wind.y+.91*curl.z)*min(1.,ratio);
  float film=smoothstep(-.20,.26,k)*(1.-.84*smoothstep(.14,.60,k));
  float gain=edge*(1.-smoothstep(BOX.y*.74,BOX.y,h))*(.11+smoothstep(.28,.81,jet+curl.w*.36));
  vec3 flame=mix(vec3(1.,.077,.004),vec3(1.,.305,.047),smoothstep(.02,.61,k+curl.y*.43));
  c+=gain*(flame*film*smoothstep(.003,.073,h+.033*curl.x)*GAIN+
       vec3(.043,.17,.48)*smoothstep(.39,.8,m.w+.54*curl.w)*smoothstep(.0,.012,h)*(1.-smoothstep(.0,.054,h+.04*curl.x)));
 }
 c*=3./float(N);
 gl_FragColor=vec4(c,1.);
 ${TAIL}
 gl_FragColor.a=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));
}`;
let flow;
function turbulence(){
  if(!flow){
    flow=new T.DataTexture(noise().image.data.subarray(0,128*128*4),128,128);
    flow.minFilter=flow.magFilter=T.LinearFilter;
    flow.wrapS=flow.wrapT=T.RepeatWrapping;
    flow.needsUpdate=true;
  }
  return flow;
}
const FLV=`varying vec3 vP;flat varying vec3 vC;void main(){vP=position;vC=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
// дроблёное стекло: тёмные грани ловят огонь сверху, в щелях у горелки светится снизу
const GLASS=`precision highp sampler3D;uniform sampler3D uNz;uniform float uCmp,uT;uniform vec4 uF,uFk;varying vec3 vP;varying vec3 vK;flat varying vec3 vC;
void main(){vec3 n=normalize(cross(dFdx(vP),dFdy(vP))),v=normalize(vC-vP);if(dot(n,v)<0.)n=-n;vec4 bb=textureLod(uNz,vP*1.3+n*.21+vK.x,0.);n=normalize(n+(bb.xyz-.5)*.36);
 float x=clamp(vP.x,-uF.x,uF.x);vec3 l=vec3(x,.07,0.)-vP;float l2=dot(l,l)+.011,near=exp(-dot(vec2(vP.x-x,vP.z),vec2(vP.x-x,vP.z))/(uF.w*uF.w));
 vec3 r=reflect(-v,n);vec3 hit=cross(vec3(x,.09,0.)-vP,r);float sp=exp(-dot(hit,hit)*9./l2)*step(0.,dot(r,l));
 float wav=.75+.25*sin(vP.x*9.+uT*1.7+sin(vP.x*23.-uT*2.3));
 vec3 alb=mix(vec3(.018,.016,.015),vec3(.22,.20,.18),vK.x*vK.x*vK.x);
 alb*=.55+.9*bb.w;float nl=dot(n,l)/sqrt(l2),thin=max(-nl,0.)*.55*bb.y+.05;vec3 c=(alb*vec3(1.,.47,.15)*max(nl,0.)+vec3(.19,.055,.012)*thin)*.055/l2*uFk.x*(1.-.8*exp(-dot(vec2(vP.x-x,vP.z),vec2(vP.x-x,vP.z))*(uF.x>0.?510.:95.)));
 c+=vec3(1.,.50,.17)*sp*(.055+.945*pow(1.-clamp(dot(n,v),0.,1.),4.))*1.65*uFk.x/(1.+l2*9.);
 c+=vec3(1.,.23,.035)*near*(1.-smoothstep(-.1,.7,vK.y))*wav*(vK.z>.5?.45:.31)*uFk.x;
 gl_FragColor=vec4(c,1.);${TAIL}}`;
const GLV=`attribute vec3 aK;varying vec3 vP,vK;flat varying vec3 vC;void main(){vP=position;vK=aK;vC=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
// искры: каждая живёт меньше секунды и появляется раз в несколько секунд в новом месте
const SPV=`attribute vec2 aS;uniform float uT,uPx;uniform vec4 uF;varying float vA;float h(float p){return fract(sin(p*127.1+aS.y*311.7)*43758.5453);}
void main(){float P=5.+6.*aS.x,g=uT/P+aS.y,i=floor(g),a=fract(g)*P/(.55+.5*h(i+.3));vec3 p=vec3(0.);vA=0.;gl_PointSize=1.;
 if(a<1.){float y=a*(1.5-.5*a);p=vec3((h(i)*2.-1.)*(uF.x+uF.y)+.05*sin(a*7.+h(i)*9.)*a+(h(i+.7)-.5)*.10*a,.05+y*(uF.z*(.9+.5*h(i+.5))),(h(i+.9)-.5)*uF.y+.02*sin(a*9.+aS.y*40.)*a);vA=(1.-a)*(1.-a)*smoothstep(0.,.12,a);}
 vec4 e=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*e;float s=.0042*uPx/max(-e.z,.2);gl_PointSize=max(s,1.6);vA*=min(1.,s*s/2.56);if(vA<=0.)gl_Position=vec4(2.,2.,2.,1.);}`;
const SPF=`uniform float uCmp;varying float vA;void main(){vec2 q=gl_PointCoord*2.-1.;float r=1.-dot(q,q);if(r<0.)discard;gl_FragColor=vec4(vec3(9.,3.4,.7)*vA*r,1.);${TAIL} gl_FragColor.a=max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b));}`;
function stones(o,rnd,lite){const V=[],K=[],I=[],ico=new T.IcosahedronGeometry(1,0),src=ico.getAttribute('position'),uniq=[],map=[];
  for(let i=0;i<src.count;i++){const p=[src.getX(i),src.getY(i),src.getZ(i)];let j=uniq.findIndex(q=>Math.abs(q[0]-p[0])+Math.abs(q[1]-p[1])+Math.abs(q[2]-p[2])<1e-4);if(j<0){j=uniq.length;uniq.push(p)}map.push(j)}ico.dispose();
  const e=new T.Euler(),v=new T.Vector3(),put=(x,z,r)=>{const b=V.length/3,sh=rnd();e.set(rnd()*6,rnd()*6,rnd()*6);const lift=o.W?.020*Math.exp(-z*z/.0055):.045*Math.exp(-(x*x+z*z)/.03);const sx=.75+rnd()*.6,sy=.55+rnd()*.35;
    for(const u of uniq){const k=r*(.78+rnd()*.44);v.set(u[0]*sx,u[1],u[2]).multiplyScalar(k).applyEuler(e);v.y*=sy;const yy=lift+r*.28+v.y;V.push(x+v.x,Math.max(yy,.001),z+v.z);K.push(sh,v.y/r*.5+.5,0)}for(const j of map)I.push(b+j)};
  const st=lite?.052:.040,R=o.W?0:.35;
  if(o.W)for(let x=-o.W+.02;x<o.W-.015;x+=st)for(let z=-o.D+.03;z<o.D-.022;z+=st)put(x+(rnd()-.5)*st*.9,z+(rnd()-.5)*st*.9,st*(.55+rnd()*rnd()*.55));
  else for(let x=-R;x<R;x+=st)for(let z=-R;z<R;z+=st){const a=x+(rnd()-.5)*st*.9,b=z+(rnd()-.5)*st*.9;if(a*a+b*b<R*R)put(a,b,st*(.55+rnd()*rnd()*.6))}
  // поддон закрывает старую белую полосу и светится в щелях
  if(o.W){const b=V.length/3,x=o.W-.086,z=.085,y=.0145;for(const[a,c]of[[-x,-z],[x,-z],[x,z],[-x,z]]){V.push(a,y,c);K.push(0,0,1)}for(const[a,c]of[[-x,-z],[x,-z],[x,z],[-x,z]]){V.push(a,0,c);K.push(0,0,1)}I.push(b,b+2,b+1,b,b+3,b+2);for(let i=0;i<4;i++){const j=(i+1)%4;I.push(b+i,b+j,b+4+j,b+i,b+4+j,b+4+i)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('aK',new T.Float32BufferAttribute(K,3));g.setIndex(I);return g}
// Размеры в метрах. Высоту облицовки задаёт модель, здесь только топка.
export function niche({center,width=2,height=.53,depth=.48,sill=.45,turn=false,materials=/^(shell|ceil|living)/}){
  return {p:center,W:width/2,H:height,D:depth/2,z:sill,turn:+turn,on:materials,
    L:width*.44,th:Math.min(.036,depth*.082),top:Math.min(.36,height*.59),lit:3.4}
}
export function addFire({kind,root,holder,mats,lite,places=PLACES[kind]}){
  const placesOverride=places!==PLACES[kind];
  const list=places;if(!list?.length)return null;
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;root.children.forEach(m=>{if(m.userData.k==='raw:fire')m.visible=false});
  let last=0;const px={value:900},all=[],box=[],fr=new T.Frustum(),m4=new T.Matrix4(),bw=new T.Box3();
  const screen={transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendEquation:T.AddEquation};
  list.forEach((o,oi)=>{let s=oi*77+5;const rnd=()=>{s=s*16807%2147483647;return s/2147483647};const pit=!o.W;
    const time={value:37+oi*4.7},F={value:new T.Vector4(o.L,o.th,o.top,pit?.17:.085)},K={value:new T.Vector4(1,0,0,0)},amp={value:1},base={uCmp:CMP,uT:time,uF:F,uFk:K};
    const g=new T.Group();g.position.set(o.p[0],o.z,-o.p[1]);if(o.turn)g.rotation.y=Math.PI/2;holder.add(g);
    const B=[pit?.24:o.W-.024,pit?.50:Math.min(o.H-.03,o.top*1.38),pit?.24:.075],bg=new T.BoxGeometry(B[0]*2,B[1],B[2]*2);bg.translate(0,B[1]/2,0);
    const def={N:lite?2:3,BOX:`vec3(${B.map(x=>x.toFixed(3))})`,GAIN:pit?'(1.65)':'(2.1)',...(pit?{PIT:1}:{})};
    const flame=new T.Mesh(bg,new T.ShaderMaterial({
      uniforms:{...base,uFlow:{value:turbulence()},uAmp:amp},
      vertexShader:FLV,fragmentShader:FLAME,defines:def,...screen
    }));
    flame.position.y=pit?.045:.023;
    flame.renderOrder=2;
    const bed=new T.Mesh(stones(o,rnd,lite),new T.ShaderMaterial({uniforms:{...base,uNz:{value:noise()}},vertexShader:GLV,fragmentShader:GLASS}));
    const n=lite?3:6,sg=new T.BufferGeometry(),A=new Float32Array(n*2);for(let i=0;i<n*2;i++)A[i]=rnd();sg.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(n*3),3));sg.setAttribute('aS',new T.BufferAttribute(A,2));
    const sparks=new T.Points(sg,new T.ShaderMaterial({uniforms:{...base,uPx:px},vertexShader:SPV,fragmentShader:SPF,...screen}));sparks.frustumCulled=false;sparks.renderOrder=3;
    for(const m of[bed,flame,sparks]){m.userData.k='fire';g.add(m);m.geometry.addEventListener('dispose',()=>m.material.dispose())}
    // комната: прибавка к карте света у материалов той же зоны
    const U={uFh:{value:holder.position},uFc:{value:new T.Vector3(o.p[0],o.z,-o.p[1])},uFs:{value:new T.Vector4(o.W,o.H,o.D,pit?.06:o.L)},uFk:K,uFq:{value:new T.Color(1,.40,.115).multiplyScalar(o.lit*(pit?3:1))},uFt:{value:o.turn}};
    for(const id in mats){const M=mats[id];if(!o.on.test(id))continue;
      if(!/oak_floor|marble|rug|boucle|terracotta|linen|olive|walnut|deck|dark|stone/.test(id)&&!placesOverride)continue;
      const was=M.onBeforeCompile,key=M.customProgramCacheKey;M.customProgramCacheKey=()=>key()+',fire';
      M.onBeforeCompile=s=>{was(s);Object.assign(s.uniforms,U);s.fragmentShader=LIT+s.fragmentShader.replace('irradiance += lightMapIrradiance;','irradiance += lightMapIrradiance+fireLit(cameraPosition-vViewPosition*mat3(viewMatrix),inverseTransformDirection(normal,viewMatrix));')}}
    if(o.zone)g.visible=false;all.push({o,K:K.value,amp,time,g,flame});const e=o.turn?[B[2],B[0]]:[B[0],B[2]];box.push(new T.Box3(new T.Vector3(o.p[0]-e[0],o.z,-o.p[1]-e[1]),new T.Vector3(o.p[0]+e[0],o.z+B[1],-o.p[1]+e[1])))});
  // дыхание: несколько медленных несоизмеримых волн, размах около 12%
  function breathe(a,p){
    a.time.value=p;
    const w=.45*Math.sin(p*1.31)+.30*Math.sin(p*2.17+1.3)+.25*Math.sin(p*3.73+.6*Math.sin(p*.71));
    a.K.x=1+.13*w;
    a.K.y=a.o.L*(.045*Math.sin(p*.83)+.03*Math.sin(p*1.9+2));
    a.amp.value=1+.10*w;
  }
  for(const a of all)breathe(a,a.time.value);
  // seen проверяет стены в плане. Через остекление видно в обе стороны.
  function visible(cam,seen){
    cam.updateMatrixWorld();
    fr.setFromProjectionMatrix(m4.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
    const x=cam.position.x-holder.position.x,y=holder.position.z-cam.position.z;
    let any=false;
    for(const [i,a] of all.entries()){
      if(a.o.zone&&!a.enabled){a.active=false;continue}
      const {p,turn,W,D}=a.o;
      const front=turn?Math.sign(x-p[0])*(D+.02):0;
      const side=turn?0:Math.sign(y-p[1])*(D+.02);
      const open=d=>{
        if(!seen)return true;
        const u=p[0]+front+(turn?0:d),v=p[1]+side+(turn?d:0);
        if(kind==='p')return seen([x,y,cam.position.y-holder.position.y],[u,v,a.o.z+.23]);
        if(y<-.12&&v<-.12)return true;
        if(y*v<0){
          const glass=x+(u-x)*y/(y-v);
          return y>0?seen([x,y],[glass,.05]):seen([glass,.05],[u,v]);
        }
        return seen([x,y],[u,v]);
      };
      a.active=fr.intersectsBox(bw.copy(box[i]).translate(holder.position))&&
        (open(0)||open(-W*.88)||open(W*.88));
      any ||= a.active;
    }
    return any;
  }
  return {places:list,all,
    get inView(){return all.some(a=>a.active)},
    step(dt,cam,seen){
      if(!holder.visible||!visible(cam,seen))return;
      for(const a of all)if(a.active)breathe(a,a.time.value+Math.min(dt,.1)*(calm?.018:1));
    },
    pre(R,cam,seen){
      if(!holder.visible)return;
      visible(cam,seen);
      px.value=R.domElement.height;
      for(const a of all)a.g.visible=a.active;
    },
    due(now,cam,seen){
      if(now-last<(calm?250:32))return false;
      last=now;return visible(cam,seen)
    },
    get time(){return all[0].time.value},
    set time(v){all.forEach((a,i)=>breathe(a,v+i*4.7))}
  }
}
