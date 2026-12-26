// Башня, город, река, небо. Свет башни посчитан один раз в цвет вершин, поэтому дёшево и на телефоне.
import * as T from 'three';
import {NOISE,SKY,SKYTEX,CITY,SUN} from './glsl.js';
import {hdr} from './post.js';
export const FLOORS=36,FH=3.6,FRONT=11; const HW=13,R=3,PER=40+32+2*Math.PI*R;
export const lev=n=>n<2?0:6.6+(n-2)*FH;
export const TOP=lev(FLOORS)+FH;
const sun=new T.Vector3(...SUN).normalize();
// контур остекления: s=0 в левом углу фасада, фасад идёт вдоль +x при z=11
export function core(s){s=((s%PER)+PER)%PER;const q=Math.PI*R/2,seg=[[20,0],[q,1],[16,0],[q,1],[20,0],[q,1],[16,0],[q,1]];let a=0,x=-10,z=11;
  for(const [L,k] of seg){const n=[Math.sin(a),Math.cos(a)],t=[Math.cos(a),-Math.sin(a)];
    if(s<=L){if(!k)return[x+t[0]*s,z+t[1]*s,n[0],n[1]];const b=a+s/R,cx=x-n[0]*R,cz=z-n[1]*R;return[cx+Math.sin(b)*R,cz+Math.cos(b)*R,Math.sin(b),Math.cos(b)];}
    s-=L;if(!k){x+=t[0]*L;z+=t[1]*L}else{const cx=x-n[0]*R,cz=z-n[1]*R;a+=Math.PI/2;x=cx+Math.sin(a)*R;z=cz+Math.cos(a)*R}}
  return[-10,11,0,1]}
// вынос террасы: волна медленно закручивается от этажа к этажу
export const wave=(s,n)=>{const t=s/PER*2*Math.PI;return 2.5+2.9*(.5+.5*Math.sin(2*t+n*.235+.4))**1.25+1.1*(.5+.5*Math.sin(3*t-n*.16+1.2))};
// кромка террасы: точка на расстоянии k от перил внутрь и поворот вдоль края
export function edge(s,n,k){const q=t=>{const[x,z,a,b]=core(t),d=wave(t,n)-k;return[x+a*d,z+b*d]},[x,z]=q(s),A=q(s-.3),B=q(s+.3);return[x,z,Math.atan2(-(B[1]-A[1]),B[0]-A[0])]}
// площадь террасы показной квартиры, м²
export const terrace=n=>{let a=0;for(let i=0;i<40;i++)a+=wave((i+.5)/2,n)-.12;return Math.round(a/2)};
// кашпо у перил: одни и те же места видны и с улицы, и из квартиры
export function planters(n){const r=rng(n*7919+13),o=[];for(const s of[2.4,5.7,8.3,15.7,18.1])if(r()<.62)o.push(s);for(let s=22;s<PER-1.5;s+=3.1)if(r()<.5)o.push(s+r());return o}
// берега реки и дорожки парка: те же формулы стоят в шейдере земли
const bank0=x=>88+10*Math.sin(x/210+.6),bank1=x=>215+14*Math.sin(x/330+2),pathD=(x,z)=>Math.min(Math.abs(Math.hypot(x*.7,z)-34),Math.abs(z+95+22*Math.sin(x*.018)),Math.abs(x-118-26*Math.sin(z*.024)),Math.abs(x+132+24*Math.sin(z*.021+1)));
const RIVER=`float bank0(float x){return 88.+10.*sin(x/210.+.6);}float bank1(float x){return 215.+14.*sin(x/330.+2.);}float pathD(vec2 p){return min(min(abs(length(p*vec2(.7,1.))-34.),abs(p.y+95.+22.*sin(p.x*.018))),min(abs(p.x-118.-26.*sin(p.y*.024)),abs(p.x+132.+24.*sin(p.y*.021+1.))));}`;
function geo(P,C,I,extra){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));if(C)g.setAttribute('color',new T.Float32BufferAttribute(C,3));for(const k in extra)g.setAttribute(k,new T.Float32BufferAttribute(extra[k][0],extra[k][1]));g.setIndex(I);return g}
const mixc=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function skyish(nx,ny,nz){const s=Math.max(0,nx*sun.x+ny*sun.y+nz*sun.z),a=.5+.5*(nx*sun.x+nz*sun.z);const up=.5+.5*ny;return[.045+.05*a+.02*up+.62*s,.048+.025*a+.035*up+.27*s,.085+.015*a+.06*up+.15*s]}
function rng(s){return()=>(s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),((s^s>>>14)>>>0)/4294967296)}
export function build(sky,mobile){
  const root=new T.Group(),U={uSky:{value:sky},uOpen:{value:-1},uHot:{value:-1},uSel:{value:-1},uTime:{value:0},uGlow:{value:1},uNear:{value:1},uPlants:{value:null},uCa:{value:null},uCb:{value:null}};
  const M=mobile?120:208,W=[1,.60,.30];
  // --- плиты, кромки, подсветка
  {const P=[],C=[],F=[],I=[];const put=(x,y,z,c,f)=>{P.push(x,y,z);C.push(...c);F.push(f);return P.length/3-1};
  const led={P:[],F:[],I:[]},rail={P:[],F:[],I:[],E:[],S:[]};
  for(let n=2;n<=FLOORS+1;n++){const y1=lev(n)-.04,y0=y1-.30,last=n===FLOORS+1;let pr=null,pl=null,pa=null;
    for(let i=0;i<=M;i++){const s=i/M*PER,[x,z,a,b]=core(s),d=wave(s,n)*(last?1.12:1);const X=k=>x+a*k,Z=k=>z+b*k;
      const alb=[.80,.76,.72],E=skyish(a,0,b).map((v,k)=>v*alb[k]);
      const wm=k=>W.map(v=>v*.62*Math.exp(-k/2.1));
      const top=k=>skyish(0,1,0).map((v,j)=>(v*.8+wm(k)[j]*.40)*alb[j]*.75),bot=k=>skyish(a*.3,-1,b*.3).map((v,j)=>(v*.30+wm(k)[j]*.55)*alb[j]);
      const r=[put(X(last?-12:-.4),y1,Z(last?-12:-.4),top(0),n),put(X(d*.45),y1,Z(d*.45),top(d*.45),n),put(X(d-.07),y1,Z(d-.07),top(d),n),put(X(d),y1-.07,Z(d),E,n),put(X(d),y0+.09,Z(d),E,n),put(X(d-.10),y0,Z(d-.10),bot(d),n),put(X(d*.5),y0,Z(d*.5),bot(d*.5),n),put(X(-.4),y0,Z(-.4),bot(0),n)];
      if(pr)for(let k=0;k<7;k++)I.push(pr[k],pr[k+1],r[k],r[k],pr[k+1],r[k+1]);pr=r;
      const q=led.P.length/3;led.P.push(X(d+.012),y0+.115,Z(d+.012),X(d+.012),y0+.045,Z(d+.012));led.F.push(n,n);if(pl!==null)led.I.push(pl,pl+1,q,q,pl+1,q+1);pl=q;
      if(!last){const w=rail.P.length/3;rail.P.push(X(d-.12),y1,Z(d-.12),X(d-.12),y1+1.05,Z(d-.12));rail.F.push(n,n);rail.E.push(0,1);rail.S.push(s,s);if(pa!==null)rail.I.push(pa,w,pa+1,w,w+1,pa+1);pa=w}
    }}
  const fr=`varying vec3 vC;varying float vF;varying vec3 vP;uniform float uHot,uSel;${SKYTEX}void main(){vec3 c=vC;float h=max(1.-step(.5,abs(vF-uHot)),1.-step(.5,abs(vF-uHot-1.)));c+=h*vec3(.10,.06,.05);gl_FragColor=vec4(haze(c,vP-cameraPosition,5200.),1.);}`;
  const vs=`attribute float aF;varying vec3 vC;varying float vF;varying vec3 vP;void main(){vC=color;vF=aF;vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
  root.add(new T.Mesh(geo(P,C,I,{aF:[F,1]}),new T.ShaderMaterial({uniforms:U,vertexColors:true,vertexShader:vs,fragmentShader:fr,side:T.DoubleSide})));
  root.add(new T.Mesh(geo(led.P,null,led.I,{aF:[led.F,1]}),new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:`attribute float aF;varying float vF;void main(){vF=aF;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying float vF;uniform float uHot,uSel,uGlow;void main(){float h=max(1.-step(.5,abs(vF-uHot)),1.-step(.5,abs(vF-uHot-1.)));gl_FragColor=vec4(mix(vec3(2.3,1.45,.80)*uGlow,vec3(3.4,1.75,1.5),h),1.);}`})));
  root.add(new T.Mesh(geo(rail.P,null,rail.I,{aF:[rail.F,1],aE:[rail.E,1],aS:[rail.S,1]}),new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,transparent:true,depthWrite:false,vertexShader:`attribute float aF,aE,aS;varying float vE,vS;varying vec3 vP;void main(){vE=aE;vS=aS;vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader:`varying float vE,vS;varying vec3 vP;${SKYTEX}void main(){vec3 v=normalize(vP-cameraPosition),n=normalize(cross(dFdx(vP),dFdy(vP)));if(dot(n,v)>0.)n=-n;float f=pow(clamp(1.-abs(dot(n,v)),0.,1.),4.);float w=fwidth(vE),ws=fwidth(vS),e=smoothstep(1.-.045-w,1.-.045,vE)*clamp(.045/w,.3,1.);float q=abs(fract(vS/2.+.5)-.5)*2.;e=max(e,(1.-smoothstep(.022,.022+ws,q))*clamp(.045/ws,.0,1.));e=max(e,(1.-smoothstep(.05,.05+w,vE))*clamp(.05/w,0.,1.));gl_FragColor=vec4(mix(skyAt(reflect(v,n),2.),vec3(.20,.155,.125),e),mix(.10+.5*f,.96,e));}`})));}
  // --- остекление с «ложными комнатами»: внутри каждой ячейки луч считает стены, пол, потолок, мебель
  {const P=[],N=[],UV=[],F=[],I=[];const K=mobile?72:104;for(let n=1;n<=FLOORS;n++){const y0=lev(n)-.04,h=n===1?6.3:3.28;let p=null;
    const S=[];for(let i=0;i<=K;i++)S.push(i/K*PER);S.push(20);S.sort((a,b)=>a-b);
    for(const s of S){const [x,z,a,b]=core(Math.min(s,PER-1e-4)),q=P.length/3;P.push(x,y0,z,x,y0+h,z);N.push(a,0,b,a,0,b);UV.push(s,0,s,h);F.push(n,n);if(p!==null)I.push(p,q,p+1,q,q+1,p+1);p=q}}
  const g=geo(P,null,I,{aF:[F,1],aUv:[UV,2]});g.setAttribute('normal',new T.Float32BufferAttribute(N,3));
  root.add(new T.Mesh(g,new T.ShaderMaterial({uniforms:U,vertexShader:`attribute float aF;attribute vec2 aUv;varying float vF;varying vec2 vU;varying vec3 vP,vN;void main(){vF=aF;vU=aUv;vN=normal;vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader:`varying float vF;varying vec2 vU;varying vec3 vP,vN;uniform float uOpen,uHot;${NOISE}${SKYTEX}
    void main(){float fl=floor(vF+.5);if(abs(fl-uOpen)<.5&&vU.x>.0&&vU.x<20.)discard;
      vec3 N=normalize(vN),v=normalize(vP-cameraPosition),TT=vec3(N.z,0.,-N.x);float W=${(PER/18).toFixed(4)},H=fl<1.5?6.3:3.28,D=5.4;
      float ce=floor(vU.x/W);vec2 id=vec2(ce,fl);float h1=h21(id*1.7+3.),h2=h21(id*2.3+9.),h3=h21(id*3.1+1.);
      vec3 r=vec3(dot(v,TT),v.y,max(-dot(v,N),1e-3));vec3 o=vec3(vU.x-ce*W,vU.y,0.);
      float tx=(r.x>0.?W-o.x:-o.x)/(abs(r.x)<1e-4?1e-4:r.x),ty=(r.y>0.?H-o.y:-o.y)/(abs(r.y)<1e-4?1e-4:r.y),tz=D/r.z,t=min(tx,min(ty,tz));vec3 p=o+r*t;
      float lit=fl<1.5?1.:step(h1,.66);vec3 warm=mix(vec3(1.,.60,.30),vec3(1.,.80,.58),h2);float lamp=1./(1.+.22*dot(p-vec3(W*.5,H-.6,D*.55),p-vec3(W*.5,H-.6,D*.55)));
      vec3 wall=mix(vec3(.80,.72,.62),mix(vec3(.52,.37,.27),vec3(.40,.41,.33),step(.5,h3)),step(.72,h2)),c;
      if(t==ty)c=r.y>0.?vec3(.85)*(.55+.45*lamp):vec3(.42,.27,.16);else c=wall*(t==tz?1.:.78);
      if(t==tz){float a=step(abs(p.x-W*(.3+.4*h1)),.7)*step(abs(p.y-1.65),.5);c=mix(c,vec3(.25,.13,.09)+h3*.4,a);}
      float tf=(D*.55)/r.z;vec3 q=o+r*tf;if(tf<t){float sx=W*(.25+.5*h3);float so=step(abs(q.x-sx),1.15)*step(q.y,.75+.12*step(.75,abs(q.x-sx)));c=mix(c,vec3(.30,.24,.19)*(.6+h1),so);float ld=length((q.xy-vec2(W*(1.-h3)*.8+.4,1.45))*vec2(1.,1.2));c+=vec3(3.,1.9,1.)*(1.-smoothstep(.12,.20,ld))*step(.45,h2);}
      c*=warm*lamp*(1.35+1.9*h3);float cu=step(o.x,W*.17*step(.35,h2)*2.*h3)+step(W-o.x,W*.17*step(.3,h1)*2.*h2);vec3 cc=warm*vec3(.72,.62,.50)*(.62+.22*sin(o.x*34.))*(.6+.4*h3);c=mix(c,cc,clamp(cu,0.,1.)*.92);
      c*=mix(.045,1.,lit);if(lit<.5)c+=vec3(.012,.016,.03);
      if(fl<1.5)c*=1.35;
      float hot=1.-step(.5,abs(fl-uHot));c=mix(c,max(c,warm*.42)*1.35,hot);
      vec3 n2=normalize(N+.012*(vec3(h21(id),h21(id+5.),h21(id+8.))-.5));float F=.045+.955*pow(clamp(1.+dot(v,n2),0.,1.),5.);vec3 rf=skyAt(reflect(v,n2),1.);
      float m=W/3.,fx=abs(fract(vU.x/m+.5)-.5)*m,fw=max(fwidth(vU.x),.001);float mu=1.-smoothstep(.035,.035+fw*1.2,fx);mu=max(mu,1.-smoothstep(.06,.06+fwidth(vU.y),min(vU.y,H-vU.y)));
      c=c*(1.-F)+rf*(F+.05);c=mix(c,vec3(.035,.032,.035)+rf*.03,mu*clamp(.12/fw,.25,1.));
      gl_FragColor=vec4(haze(c,vP-cameraPosition,5200.),1.);}`})));}
  // --- корона: ламели, высота идёт той же волной, что потолок в квартире
  {const n=mobile?120:176,g=new T.BoxGeometry(.16,1,.9),m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:U,vertexShader:`varying vec3 vP,vN;varying float vH;void main(){vH=position.y+.5;vec4 w=instanceMatrix*vec4(position,1.);vN=normalize(mat3(instanceMatrix)*(normal/vec3(1.)));vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`varying vec3 vP,vN;varying float vH;${SKYTEX}void main(){vec3 N=normalize(vN);float s=max(dot(N,normalize(vec3(-.6,.075,.8))),0.);vec3 c=vec3(.045,.045,.075)+vec3(.55,.24,.13)*s+vec3(1.,.52,.22)*1.5*exp(-vH*3.2);gl_FragColor=vec4(haze(c,vP-cameraPosition,5200.),1.);}`}),n),o=new T.Object3D();
  for(let i=0;i<n;i++){const s=i/n*PER,[x,z,a,b]=core(s),t=s/PER*2*Math.PI,h=6.2+3.0*Math.sin(2*t+9.0)+1.1*Math.sin(3*t-4.6),k=wave(s,FLOORS+1)*.55;o.position.set(x+a*k,TOP-.05+h/2,z+b*k);o.rotation.y=Math.atan2(a,b);o.scale.set(1,h,1);o.updateMatrix();m.setMatrixAt(i,o.matrix)}root.add(m)}
  // --- зелень: фотографии деревьев, повёрнутые к камере; на балконах кусты стоят в кашпо
  {const rnd=rng(77),list=[],pots=[],H=(x,z)=>pathD(x,z)<4.2||vn2(x*.013+9,z*.013+4)>.70;
  for(let n=2;n<=FLOORS;n++)for(const s of planters(n)){if(mobile&&s>20&&rnd()<.4)continue;const[x,z,r]=edge(s,n,.36);pots.push([x,lev(n)+.2,z,r,n]);for(const o of[-.52,0,.52]){const h=.55+rnd()*.42;list.push([x+Math.cos(r)*o,lev(n)+.36,z-Math.sin(r)*o,h*1.2,h,rnd()<.45?3:4,rnd(),n])}}
  for(let i=0,N=mobile?1500:4600;i<N;){const a=rnd()*6.283,d=505*Math.sqrt(rnd()),x=Math.cos(a)*d,z=Math.sin(a)*d;if(z>bank0(x)-19&&z<bank1(x)+13||Math.abs(x)<23&&Math.abs(z)<21||H(x,z))continue;const h=8.5+rnd()*6.5;list.push([x,-.2,z,h*.92,h,Math.floor(rnd()*3),rnd(),0]);i++}
  // вдоль реки до самого горизонта
  for(let i=0,N=mobile?160:420;i<N;i++){const x=(rnd()<.5?-1:1)*(430+rnd()*800),h=8+rnd()*6,q=rnd()<.5;list.push([x,-.2,q?bank1(x)+12+rnd()*70:bank0(x)-18-rnd()*70,h*.92,h,Math.floor(rnd()*3),rnd(),0])}
  const N=list.length,g=new T.PlaneGeometry(1,1);g.translate(0,.5,0);const m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,alphaToCoverage:true,vertexShader:`attribute vec3 aK;uniform float uOpen,uNear;varying vec2 vU;varying vec3 vP;varying float vT;void main(){vec3 o=instanceMatrix[3].xyz;float w=length(instanceMatrix[0].xyz),h=length(instanceMatrix[1].xyz);vec2 e=cameraPosition.xz-o.xz,d=normalize(e);
      // на открытом этаже стоят объёмные кашпо; рядом с летящей камерой деревья прижимаются, чтобы не закрывать дом
      if(aK.z>.5&&abs(aK.z-uOpen)<.5)w=h=0.;if(aK.z<.5)h*=mix(1.,smoothstep(45.,120.,length(e)),uNear);
      vec3 rt=vec3(d.y,0.,-d.x);vP=o+rt*position.x*w*sign(aK.y-.5)+vec3(0.,position.y*h,0.);vU=vec2((aK.x+uv.x*.98+.01)/5.,uv.y);vT=fract(aK.y*7.3);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader:`varying vec2 vU;varying vec3 vP;varying float vT;uniform sampler2D uPlants;${SKYTEX}void main(){vec4 t=texture2D(uPlants,vU);float a=clamp((t.a-.5)/max(fwidth(t.a),.0001)+.5,0.,1.);if(a<.05)discard;vec3 c=pow(t.rgb,vec3(2.2));c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,.70)*vec3(1.08,.98,.92)*(.34+.26*vT)*mix(.45,1.15,vU.y);gl_FragColor=vec4(haze(c,vP-cameraPosition,4200.),a);}`}),N),o=new T.Object3D(),K=new Float32Array(N*3);
  list.forEach((q,i)=>{o.position.set(q[0],q[1],q[2]);o.scale.set(q[3],q[4],1);o.updateMatrix();m.setMatrixAt(i,o.matrix);K.set([q[5],q[6],q[7]],i*3)});g.setAttribute('aK',new T.InstancedBufferAttribute(K,3));m.frustumCulled=false;root.add(m);root.userData.plants=m;m.visible=false;
  const bg=new T.BoxGeometry(1.7,.48,.38),bm=new T.InstancedMesh(bg,new T.ShaderMaterial({uniforms:U,vertexShader:`attribute float aF;uniform float uOpen;varying vec3 vP,vN;void main(){vec4 w=instanceMatrix*vec4(position*(abs(aF-uOpen)<.5?0.:1.),1.);vN=normalize(mat3(instanceMatrix)*normal);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`varying vec3 vP,vN;${SKYTEX}void main(){vec3 N=normalize(vN);vec3 c=vec3(.36,.30,.24)*(vec3(.075,.07,.095)+.05*N.y+vec3(.62,.27,.15)*max(dot(N,normalize(vec3(-.6,.075,.8))),0.)+vec3(.30,.18,.09));gl_FragColor=vec4(haze(c,vP-cameraPosition,5200.),1.);}`}),pots.length),bF=new Float32Array(pots.length);
  pots.forEach((q,i)=>{o.position.set(q[0],q[1],q[2]);o.rotation.set(0,q[3],0);o.scale.set(1,1,1);o.updateMatrix();bm.setMatrixAt(i,o.matrix);bF[i]=q[4]});bg.setAttribute('aF',new T.InstancedBufferAttribute(bF,1));bm.frustumCulled=false;root.add(bm)}
  // --- город: фотопанорама до горизонта, рисуется поверх земли там, где кончается парк и река
  {const m=new T.Mesh(new T.SphereGeometry(1,64,8,0,2*Math.PI,1.32,.56),new T.ShaderMaterial({uniforms:U,side:T.BackSide,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,
    fragmentShader:`varying vec3 vD;${SKYTEX}${CITY}${RIVER}void main(){vec3 d=normalize(vD);vec4 c=cityAt(d);if(d.y<0.){vec2 g=cameraPosition.xz+d.xz/max(-d.y,1e-4)*cameraPosition.y;float land=smoothstep(478.,545.,length(g)),side=smoothstep(1300.,2000.,abs(g.x));c.a*=max(g.y>bank0(g.x)-4.&&g.y<bank1(g.x)+14.?0.:land,side);}if(c.a<.01)discard;gl_FragColor=c;}`}));m.frustumCulled=false;m.renderOrder=12;m.visible=false;root.add(m);root.userData.city=m}
  // --- земля и река
  {const g=new T.PlaneGeometry(14000,14000);g.rotateX(-Math.PI/2);const gm=new T.Mesh(g,new T.ShaderMaterial({uniforms:U,depthWrite:false,vertexShader:`varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader:`varying vec3 vP;uniform float uTime;${NOISE}${SKYTEX}${CITY}${RIVER}void main(){vec3 V=vP-cameraPosition,v=normalize(V);float D=length(V),x=vP.x,z=vP.z;float b0=bank0(x),b1=bank1(x),aa=fwidth(z)+.2;float w=smoothstep(b0-aa,b0+aa,z)*(1.-smoothstep(b1-aa,b1+aa,z));
      // газон, дорожки, набережная с плиткой и фонарями
      float gr=vn(vP.xz*.045),fine=vn(vP.xz*1.7);vec3 c=mix(vec3(.016,.026,.013),vec3(.034,.047,.021),gr)*(.82+.36*fine);
      float pd=pathD(vP.xz),ap=fwidth(pd);float path=1.-smoothstep(1.7,1.9+ap,pd);c=mix(c,vec3(.120,.098,.078)*(.9+.2*fine),path);
      float lm=length(vec2(pd-2.4,mod(x*.7+z*.7,17.)-8.5));c+=vec3(1.,.60,.29)*.16*exp(-lm*lm*.07);
      float pr=step(b0-15.,z)*step(z,b0+.5)+step(b1-.5,z)*step(z,b1+9.);vec2 tl=abs(fract(vP.xz/1.2)-.5);float jt=1.-smoothstep(.47,.5,max(tl.x,tl.y))*clamp(1.-fwidth(x)*1.5,0.,1.)*.35;c=mix(c,vec3(.135,.112,.092)*jt,clamp(pr,0.,1.));
      vec2 lq=vec2(mod(x,14.)-7.,z<150.?z-b0+3.:z-b1-3.);c+=vec3(1.,.62,.30)*exp(-dot(lq,lq)*.075)*.42*step(abs(x),900.);
      c=mix(c,vec3(.030,.028,.034),smoothstep(500.,560.,length(vP.xz))*.7);
      float pl=1.-smoothstep(16.,30.,length(vP.xz*vec2(.8,1.1)));c=mix(c,vec3(.150,.120,.095)*jt,pl);c+=vec3(1.,.60,.32)*(1.-smoothstep(18.,58.,length(vP.xz*vec2(.8,1.1))))*.05;
      if(w>.0){float px=fwidth(x)+fwidth(z),k=exp(-D/500.)/(1.+px*.45);vec2 p=vP.xz*.42;float t=uTime*.5,calm=.55+.9*smoothstep(.35,.7,vn(vP.xz*vec2(.012,.03)+t*.02));vec3 n=normalize(vec3(((vn(p+t)-.5)*.10+(vn(p*3.1-t*1.3)-.5)*.07)*k*calm,1.,((vn(p+7.-t*.8)-.5)*.15+(vn(p*2.7+3.+t)-.5)*.10)*k*calm));vec3 r=reflect(v,n);r.y=abs(r.y);float F=.05+.95*pow(clamp(1.+dot(v,n),0.,1.),4.);
        vec3 rf=skyAt(r,2.5);
        // отражение башни: луч от воды в коробку дома, этажи полосами
        vec3 ir=1./r,b1v=(vec3(-15.5,0.,-13.5)-vP)*ir,b2v=(vec3(15.5,138.,13.5)-vP)*ir;vec3 mn=min(b1v,b2v),mx=max(b1v,b2v);float tn=max(mn.x,max(mn.y,mn.z)),tf2=min(mx.x,min(mx.y,mx.z));
        if(tn<tf2&&tn>0.){vec3 hp=vP+r*tn;float fy=(hp.y-6.6)/3.6,al=(abs(hp.z)>13.4?hp.x:hp.z)/5.;float rl=step(h21(vec2(floor(al),floor(fy))),.66);float bd=smoothstep(.0,.16,fract(fy))*(1.-smoothstep(.9,1.,fract(fy)));rf=mix(vec3(.10,.07,.07),vec3(.85,.42,.17)*mix(.10,1.,rl),bd)+vec3(.9,.45,.2)*.4*(1.-bd);}
        else{vec3 r2=normalize(vec3(r.x,r.y*.82,r.z));vec4 ct=cityAt(r2);rf=mix(rf,ct.rgb*1.15,ct.a);}
        vec3 wc=vec3(.006,.010,.018)+rf*(F*.9+.05);c=mix(c,wc,w);}
      gl_FragColor=vec4(haze(c,V,2600.),1.);}`}));gm.renderOrder=11;root.add(gm)}
  // сначала ближнее, потом дальнее: небо, земля и город считаются только там, где их видно
  root.children.forEach(m=>{if(!m.renderOrder&&!m.material.transparent)m.renderOrder=m===root.userData.plants?2:1});
  // невидимая оболочка для выбора этажа: ступени по настоящей форме балконов
  const PN=56,pick=new T.Mesh((()=>{const P=[],I=[];for(let n=2;n<=FLOORS;n++){const y=lev(n)-.34,b=P.length/3;for(let i=0;i<=PN;i++){const[x,z,a,c]=core(i/PN*PER-1e-4*(i===PN)),d=wave(i/PN*PER,n);P.push(x,y,z,x+a*d,y,z+c*d,x+a*d,y+1.45,z+c*d,x,y+1.45,z,x,y+FH,z);if(i)for(let k=0;k<4;k++){const u=b+(i-1)*5+k,v=u+5;I.push(u,v,u+1,v,v+1,u+1)}}}return geo(P,null,I,{})})(),new T.MeshBasicMaterial({side:T.DoubleSide}));
  const floorOf=f=>2+Math.floor(f/(PN*8));
  return{root,U,pick,floorOf}}
function hs(x,y){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function vn2(x,y){const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(hs(i,j)*(1-u)+hs(i+1,j)*u)*(1-v)+(hs(i,j+1)*(1-u)+hs(i+1,j+1)*u)*v}
// небо считается один раз в текстуру
export function makeSky(renderer,w,ph){const rt=new T.WebGLRenderTarget(w,w/2,{...hdr(renderer),generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,depthBuffer:false});
  const m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',uniforms:{uA:{value:ph&&ph[0]},uB:{value:ph&&ph[1]}},fragmentShader:`varying vec2 vU;uniform sampler2D uA,uB;${SKY}
  vec3 lin(vec3 c){c=pow(c,vec3(2.2));float l=dot(c,vec3(.25,.6,.15));return mix(vec3(l),c,.88)*vec3(1.05,1.,.95);}
  // фотонебо: сторона заката и противоположная, стык растворён на 40 градусах, к зениту уходит в ровный цвет
  vec3 photo(vec3 d){float ph=atan(d.z,d.x)-atan(SUN.z,SUN.x);ph=mod(ph+3.14159265,6.2831853)-3.14159265;float el=asin(clamp(d.y,0.,1.)),v=clamp(el/1.13,0.,1.),y=.004+.99*pow(v,.92);
    float ua=ph/3.62+.5,pb=mod(ph+6.2831853,6.2831853)-3.14159265,ub=pb/4.20+.5;vec3 A=lin(texture2D(uA,vec2(clamp(ua,.002,.998),y)).rgb),B=lin(texture2D(uB,vec2(clamp(ub,.002,.998),y)).rgb);
    float k=smoothstep(1.06,1.76,abs(ph)+.16*(fbm(vec2(ph*3.,el*5.))-.5));vec3 c=mix(A,B,k);float s=max(dot(d,SUN),0.);c*=1.+1.4*pow(s,6.)*smoothstep(.25,.8,dot(c,vec3(.33)));
    vec3 z=mix(lin(textureLod(uA,vec2(.5,.97),7.).rgb),lin(textureLod(uB,vec2(.5,.97),7.).rgb),.5+.5*sin(ph*.5)*sin(ph*.5));return mix(c,z,smoothstep(.70,1.,v))*.80;}
  void main(){float a=(vU.x-.5)*6.2831853,b=(vU.y-.5)*3.1415927;vec3 d=vec3(cos(b)*cos(a),sin(b),cos(b)*sin(a));gl_FragColor=vec4(${ph?'photo(d)':'sky(d)'},1.);}`,depthTest:false,toneMapped:false}));m.frustumCulled=false;
  const s=new T.Scene();s.add(m);const old=renderer.getRenderTarget();renderer.setRenderTarget(rt);renderer.render(s,new T.Camera());renderer.setRenderTarget(old);rt.texture.colorSpace=T.LinearSRGBColorSpace;rt.texture.mapping=T.EquirectangularReflectionMapping;return rt.texture}
export function dome(sky){const m=new T.Mesh(new T.SphereGeometry(1,48,16,0,2*Math.PI,0,1.63),new T.ShaderMaterial({uniforms:{uSky:{value:sky}},side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,fragmentShader:`varying vec3 vD;${SKYTEX}void main(){vec3 d=normalize(vD);d.y=max(d.y,.004);gl_FragColor=vec4(skyAt(d,0.),1.);}`}));m.frustumCulled=false;m.renderOrder=10;return m}
