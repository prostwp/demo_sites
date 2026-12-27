// Башня на мысе, залив, город на том берегу, небо. Свет башни посчитан один раз в цвет вершин, поэтому дёшево и на телефоне.
import * as T from 'three';
import {NOISE,SKY,SKYTEX,SHORE,CAPE,WY,SR,SUN} from './glsl.js';
import {hdr} from './post.js';
import {fasad2} from './fasad2.js';
import {KASHPO} from './dannye.js';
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
export function planters(n){if(KASHPO[n])return KASHPO[n];const r=rng(n*7919+13),o=[];for(const s of[2.4,5.7,8.3,15.7,18.1])if(r()<.62)o.push(s);for(let s=22;s<PER-1.5;s+=3.1)if(r()<.5)o.push(s+r());return o}
// мыс и дамба: те же формулы стоят в шейдерах (CAPE)
const capeR=f=>{const d=((f+2.512+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;let s=0;for(const[a,r]of[[0,40],[1.02,64],[1.86,61],[2.62,82],[-.98,57],[-1.8,63],[-2.5,86],[Math.PI,92]])s+=Math.max(0,Math.cos(f-a)/r)**10;return s**-.1+24*Math.exp(-d*d*13)};
const dam=(l,o)=>{const k=o+8*Math.sin(Math.min(1,Math.max(0,l/1912))*Math.PI);return[-52-.5887*l+.8083*k,-71.4-.8083*l-.5887*k]};
function geo(P,C,I,extra){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));if(C)g.setAttribute('color',new T.Float32BufferAttribute(C,3));for(const k in extra)g.setAttribute(k,new T.Float32BufferAttribute(extra[k][0],extra[k][1]));g.setIndex(I);return g}
const mixc=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
function skyish(nx,ny,nz){const s=Math.max(0,nx*sun.x+ny*sun.y+nz*sun.z),a=.5+.5*(nx*sun.x+nz*sun.z);const up=.5+.5*ny;return[.045+.05*a+.02*up+.62*s,.048+.025*a+.035*up+.27*s,.085+.015*a+.06*up+.15*s]}
function rng(s){return()=>(s=Math.imul(s^s>>>15,1|s),s^=s+Math.imul(s^s>>>7,61|s),((s^s>>>14)>>>0)/4294967296)}
export function build(sky,mobile){
  const root=new T.Group(),U={uSky:{value:sky},uOpen:{value:-1},uHot:{value:-1},uSel:{value:-1},uTime:{value:0},uGlow:{value:1},uPx:{value:.001},uNear:{value:1},uPlants:{value:null},uShore:{value:null}};
  const M=mobile?120:208,W=[1,.60,.30];
  // --- плиты, кромки, подсветка
  {const P=[],C=[],F=[],I=[];const put=(x,y,z,c,f)=>{P.push(x,y,z);C.push(...c);F.push(f);return P.length/3-1};
  const led={P:[],F:[],I:[],E:[]},rail={P:[],F:[],I:[],E:[],S:[]};
  for(let n=2;n<=FLOORS+1;n++){const y1=lev(n)-.04,y0=y1-.30,last=n===FLOORS+1;let pr=null,pl=null,pa=null;
    for(let i=0;i<=M;i++){const s=i/M*PER,[x,z,a,b]=core(s),d=wave(s,n)*(last?1.12:1);const X=k=>x+a*k,Z=k=>z+b*k;
      const alb=[.80,.76,.72],E=skyish(a,0,b).map((v,k)=>v*alb[k]);
      const wm=k=>W.map(v=>v*.62*Math.exp(-k/2.1));
      const top=k=>skyish(0,1,0).map((v,j)=>(v*.8+wm(k)[j]*.40)*alb[j]*.75),bot=k=>skyish(a*.3,-1,b*.3).map((v,j)=>(v*.30+wm(k)[j]*.55)*alb[j]);
      const r=[put(X(last?-12:-.4),y1,Z(last?-12:-.4),top(0),n),put(X(d*.45),y1,Z(d*.45),top(d*.45),n),put(X(d-.07),y1,Z(d-.07),top(d),n),put(X(d),y1-.07,Z(d),E,n),put(X(d),y0+.09,Z(d),E,n),put(X(d-.10),y0,Z(d-.10),bot(d),n),put(X(d*.5),y0,Z(d*.5),bot(d*.5),n),put(X(-.4),y0,Z(-.4),bot(0),n)];
      if(pr)for(let k=0;k<7;k++)I.push(pr[k],pr[k+1],r[k],r[k],pr[k+1],r[k+1]);pr=r;
      const q=led.P.length/3;led.P.push(X(d+.012),y0+.08,Z(d+.012),X(d+.012),y0+.08,Z(d+.012));led.F.push(n,n);led.E.push(1,-1);if(pl!==null)led.I.push(pl,pl+1,q,q,pl+1,q+1);pl=q;
      if(!last){const w=rail.P.length/3;rail.P.push(X(d-.12),y1,Z(d-.12),X(d-.12),y1+1.05,Z(d-.12));rail.F.push(n,n);rail.E.push(0,1);rail.S.push(s,s);if(pa!==null)rail.I.push(pa,w,pa+1,w,w+1,pa+1);pa=w}
    }}
  const fr=`varying vec3 vC;varying float vF;varying vec3 vP;uniform float uHot,uSel;${SKYTEX}void main(){vec3 c=vC;float h=max(1.-step(.5,abs(vF-uHot)),1.-step(.5,abs(vF-uHot-1.)));c+=h*vec3(.10,.06,.05);gl_FragColor=vec4(haze(c,vP-cameraPosition,5200.),1.);}`;
  const vs=`attribute float aF;varying vec3 vC;varying float vF;varying vec3 vP;void main(){vC=color;vF=aF;vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
  root.add(new T.Mesh(geo(P,C,I,{aF:[F,1]}),new T.ShaderMaterial({uniforms:U,vertexColors:true,vertexShader:vs,fragmentShader:fr,side:T.DoubleSide})));
  // световая линия по кромке плиты: издали она тоньше пикселя и рвалась бы на штрихи, поэтому не даём ей стать уже 1,5 пикселя, а лишнюю яркость убираем прозрачностью
  root.add(new T.Mesh(geo(led.P,null,led.I,{aF:[led.F,1],aE:[led.E,1]}),new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,transparent:true,depthWrite:false,vertexShader:`attribute float aF,aE;uniform float uPx;varying float vF,vE,vH,vW;void main(){vF=aF;vec4 m=modelViewMatrix*vec4(position,1.);float px=-m.z*uPx;vH=max(.035,px*.75);vW=px;float o=vH+px;vE=aE*o;m=modelViewMatrix*vec4(position+vec3(0.,aE*o,0.),1.);gl_Position=projectionMatrix*m;}`,
    fragmentShader:`varying float vF,vE,vH,vW;uniform float uHot,uSel,uGlow;void main(){float h=max(1.-step(.5,abs(vF-uHot)),1.-step(.5,abs(vF-uHot-1.))),a=1.-smoothstep(vH-vW*.6,vH+vW*.9,abs(vE));gl_FragColor=vec4(mix(vec3(2.3,1.45,.80)*uGlow,vec3(3.4,1.75,1.5),h),a*mix(.35,1.,clamp(.035/vH,0.,1.)));}`})));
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
  {const n=mobile?120:176,g=new T.BoxGeometry(.15,1,.46),m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:U,vertexShader:`varying vec3 vP,vN;varying float vH;void main(){vH=position.y+.5;vec4 w=instanceMatrix*vec4(position,1.);vN=normalize(mat3(instanceMatrix)*(normal/vec3(1.)));vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`varying vec3 vP,vN;varying float vH;${SKYTEX}void main(){vec3 N=normalize(vN);float s=max(dot(N,normalize(vec3(-.6,.075,.8))),0.);vec3 c=vec3(.045,.045,.075)+vec3(.55,.24,.13)*s+vec3(1.,.52,.22)*1.5*exp(-vH*3.2);gl_FragColor=vec4(haze(c,vP-cameraPosition,5200.),1.);}`}),n),o=new T.Object3D();
  for(let i=0;i<n;i++){const s=i/n*PER,[x,z,a,b]=core(s),t=s/PER*2*Math.PI,h=6.2+3.0*Math.sin(2*t+9.0)+1.1*Math.sin(3*t-4.6),k=wave(s,FLOORS+1)*.55;o.position.set(x+a*k,TOP-.05+h/2,z+b*k);o.rotation.y=Math.atan2(a,b);o.scale.set(1,h,1);o.updateMatrix();m.setMatrixAt(i,o.matrix)}root.add(m)}
  // --- зелень: фотографии деревьев, повёрнутые к камере; на балконах кусты стоят в кашпо
  {const rnd=rng(77),list=[],pots=[];
  for(let n=2;n<=FLOORS;n++)for(const s of planters(n)){if(mobile&&s>20&&rnd()<.4)continue;const[x,z,r]=edge(s,n,.36);pots.push([x,lev(n)+.2,z,r,n]);for(const o of[-.52,0,.52]){const h=.55+rnd()*.42;list.push([x+Math.cos(r)*o,lev(n)+.36,z-Math.sin(r)*o,h*1.2,h,rnd()<.45?3:4,rnd(),n])}}
  // два ряда деревьев вдоль набережной по бокам и сзади; перед фасадом вид на воду открыт, у дамбы проезд
  for(const[e,step,from]of[[9.5,9.5,.95],[17.5,11,1.25]])for(let f=-Math.PI;f<Math.PI;){const r=capeR(f)-e,x=Math.sin(f)*r,z=Math.cos(f)*r,q=Math.abs(((f+2.512+3*Math.PI)%(2*Math.PI))-Math.PI);f+=step/r*(.88+rnd()*.24);if(Math.abs(Math.atan2(x,z))<from||q<.34||Math.hypot(x,z)<37)continue;const h=6.4+rnd()*2.8;list.push([x+rnd()-.5,-.1,z+rnd()-.5,h*.95,h,Math.floor(rnd()*2.4),rnd(),0])}
  for(let f=-Math.PI;f<Math.PI;f+=2.1/60){const q=Math.abs(((f+2.512+3*Math.PI)%(2*Math.PI))-Math.PI);if(q<.34||Math.max(Math.abs(Math.sin(f)*capeR(f)),-Math.cos(f)*capeR(f)*3)<46||mobile&&rnd()<.5)continue;for(const e of[12.2,14.6]){const r=capeR(f)-e-rnd(),h=.8+rnd()*.7;list.push([Math.sin(f)*r,-.05,Math.cos(f)*r,h*1.7,h,rnd()<.7?3:4,rnd(),0])}}
  const N=list.length,g=new T.PlaneGeometry(1,1);g.translate(0,.5,0);const m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,alphaToCoverage:true,vertexShader:`attribute vec3 aK;uniform float uOpen,uNear;varying vec2 vU;varying vec3 vP;varying float vT;void main(){vec3 o=instanceMatrix[3].xyz;float w=length(instanceMatrix[0].xyz),h=length(instanceMatrix[1].xyz);vec2 e=cameraPosition.xz-o.xz,d=normalize(e);
      // на открытом этаже стоят объёмные кашпо; рядом с летящей камерой деревья прижимаются, чтобы не закрывать дом
      if(aK.z>.5&&abs(aK.z-uOpen)<.5)w=h=0.;if(aK.z<.5)h*=mix(1.,smoothstep(16.,42.,length(e)),uNear);
      vec3 rt=vec3(d.y,0.,-d.x);vP=o+rt*position.x*w*sign(aK.y-.5)+vec3(0.,position.y*h,0.);vU=vec2((aK.x+uv.x*.98+.01)/5.,uv.y);vT=fract(aK.y*7.3);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
    fragmentShader:`varying vec2 vU;varying vec3 vP;varying float vT;uniform sampler2D uPlants;${SKYTEX}void main(){vec4 t=texture2D(uPlants,vU);float a=clamp((t.a-.5)/max(fwidth(t.a),.0001)+.5,0.,1.);if(a<.05)discard;vec3 c=pow(t.rgb,vec3(2.2));c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,.70)*vec3(1.08,.98,.92)*(.34+.26*vT)*mix(.45,1.15,vU.y);gl_FragColor=vec4(haze(c,vP-cameraPosition,4200.),a);}`}),N),o=new T.Object3D(),K=new Float32Array(N*3);
  list.forEach((q,i)=>{o.position.set(q[0],q[1],q[2]);o.scale.set(q[3],q[4],1);o.updateMatrix();m.setMatrixAt(i,o.matrix);K.set([q[5],q[6],q[7]],i*3)});const aK=new T.InstancedBufferAttribute(K,3),M0=m.instanceMatrix.array.slice(),K0=K.slice(),ord=Array.from({length:N},(_,i)=>i),dist=new Float32Array(N);g.setAttribute('aK',aK);m.frustumCulled=false;
  // деревья рисуем от ближних к дальним: закрытое ближним видеокарта не закрашивает. Порядок обновляем, когда камера обошла дом на 15 градусов
  let sec=null;root.userData.sort=p=>{const q=Math.round(Math.atan2(p.x,p.z)*12/Math.PI)+(Math.hypot(p.x,p.z)<60?100:0);if(q===sec)return;sec=q;for(let i=0;i<N;i++)dist[i]=(M0[i*16+12]-p.x)**2+(M0[i*16+14]-p.z)**2;ord.sort((a,b)=>dist[a]-dist[b]);const A=m.instanceMatrix.array;for(let i=0;i<N;i++){const o=ord[i];A.set(M0.subarray(o*16,o*16+16),i*16);K[i*3]=K0[o*3];K[i*3+1]=K0[o*3+1];K[i*3+2]=K0[o*3+2]}m.instanceMatrix.needsUpdate=aK.needsUpdate=true};root.add(m);root.userData.plants=m;m.visible=false;
  const bg=new T.BoxGeometry(1.7,.48,.38),bm=new T.InstancedMesh(bg,new T.ShaderMaterial({uniforms:U,vertexShader:`attribute float aF;uniform float uOpen;varying vec3 vP,vN;void main(){vec4 w=instanceMatrix*vec4(position*(abs(aF-uOpen)<.5?0.:1.),1.);vN=normalize(mat3(instanceMatrix)*normal);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`varying vec3 vP,vN;${SKYTEX}void main(){vec3 N=normalize(vN);vec3 c=vec3(.36,.30,.24)*(vec3(.075,.07,.095)+.05*N.y+vec3(.62,.27,.15)*max(dot(N,normalize(vec3(-.6,.075,.8))),0.)+vec3(.30,.18,.09));gl_FragColor=vec4(haze(c,vP-cameraPosition,5200.),1.);}`}),pots.length),bF=new Float32Array(pots.length);
  pots.forEach((q,i)=>{o.position.set(q[0],q[1],q[2]);o.rotation.set(0,q[3],0);o.scale.set(1,1,1);o.updateMatrix();bm.setMatrixAt(i,o.matrix);bF[i]=q[4]});bg.setAttribute('aF',new T.InstancedBufferAttribute(bF,1));bm.frustumCulled=false;root.add(bm)}
  // --- мыс: ровная площадка, каменная стенка до воды, светящаяся кромка
  const stone=`
    vec3 lampAt(vec2 p,float s,float off){float l=length(vec2((fract(s/off)-.5)*off,p.y));return vec3(1.,.60,.29)*exp(-l*l*.045);}
    float grid(vec2 p,float n){vec2 q=abs(fract(p/n)-.5)*n,w=fwidth(p)+.001;vec2 l=1.-smoothstep(vec2(.03),vec2(.03)+w,n*.5-q);return max(l.x,l.y)*clamp(.10/max(w.x,w.y),0.,1.);}`;
  {const n=mobile?144:288,P=[0,0,0],N=[0,1,0],I=[];for(let i=0;i<=n;i++){const f=i/n*2*Math.PI,r=capeR(f),x=Math.sin(f),z=Math.cos(f);P.push(x*r,0,z*r,x*r,0,z*r,x*(r+.5),WY-.6,z*(r+.5));N.push(0,1,0,x,0,z,x,0,z);if(i){const q=1+(i-1)*3;I.push(0,q,q+3,q+1,q+2,q+4,q+4,q+2,q+5)}}
    const cg=geo(P,null,I,{normal:[N,3]});root.add(new T.Mesh(cg,new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:`varying vec3 vP,vN;void main(){vN=normal;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 vP,vN;${NOISE}${SKYTEX}${CAPE}${stone}void main(){vec2 p=vP.xz;float r=length(p),e=capeD(p),f=atan(p.x,p.y),aa=fwidth(e)+.05,fine=vn(p*2.3),big=vn(p*.11);vec3 c;
      vec2 sd=normalize(vec2(-.60,.80));
      if(vN.y<.5){float rows=abs(fract(vP.y/.5)-.5);c=vec3(.115,.098,.086)*(.75+.35*vn(vec2(f*40.,vP.y*3.)))*(1.-.35*smoothstep(.42,.5,rows));c*=mix(.55,1.,smoothstep(${WY.toFixed(1)},-.5,vP.y))*(.75+.9*max(dot(normalize(vN.xz),sd),0.));}
      else{
        float dq=damS(p).y,road=length(p*vec2(.78,1.))-27.5;float drive=1.-smoothstep(3.4,3.4+aa,abs(road));drive=max(drive,(1.-smoothstep(4.6,4.6+aa,abs(dq)))*step(0.,damS(p).x+60.)*step(0.,road));
        float front=(1.-smoothstep(.50,.62,abs(f))),side=1.-front,neck=smoothstep(6.4,7.4,abs(dq))+step(damS(p).x,-60.);
        // набережная светлыми плитами, дальше клумбы полосой, у дома площадь
        c=vec3(.150,.126,.106)*(.86+.22*fine+.10*big);c*=1.-.38*grid(p,2.4);
        float prom=(1.-smoothstep(7.6,7.6+aa,e));c=mix(c,vec3(.178,.150,.126)*(.88+.2*fine)*(1.-.34*grid(p,1.2)),prom);
        float bed=smoothstep(10.8-aa,10.8,e)*(1.-smoothstep(16.2,16.2+aa,e))*smoothstep(33.,33.5,max(abs(p.x),-p.y*3.));float gap=smoothstep(2.2,2.2+aa,abs(fract(f*60./31.+.12)-.5)*31.*1.-0.);bed*=gap*clamp(neck,0.,1.)*step(4.6,road);
        c=mix(c,vec3(.022,.036,.016)*(.7+.7*vn(p*1.1)),bed*side);
        vec3 asph=vec3(.060,.055,.056)*(.9+.2*fine);c=mix(c,asph,drive);c=mix(c,vec3(.20,.17,.145),(1.-smoothstep(.35,.35+aa,abs(abs(road)-3.6)))*side*(1.-drive)*.7);
        c+=vec3(.30,.27,.24)*(1.-smoothstep(.12,.12+aa,abs(dq)))*step(.5,fract(damS(p).x/7.))*step(4.,road)*step(damS(p).x,60.)*step(-45.,damS(p).x)*.5;
        // свет: фонари по набережной, холл, тень дома от низкого солнца
        float lp=f*60.;c+=c*6.5*lampAt(vec2(0.,e-6.2),lp,15.708)*clamp(neck,0.,1.);
        float dh=max(length(max(abs(p)-vec2(13.,11.),0.)),.0);c+=c*vec3(1.,.62,.34)*5.5*exp(-dh*.16);
        float al=dot(p,-sd),ac=abs(dot(p,vec2(sd.y,-sd.x)));c*=1.-.34*(1.-smoothstep(13.,17.,ac))*smoothstep(4.,14.,al);
        c*=mix(vec3(.80,.80,.98),vec3(1.16,.98,.86),.5+.5*dot(p/60.,sd));
        c*=1.+.5*(1.-smoothstep(.2,.9,e));}
      gl_FragColor=vec4(haze(c,vP-cameraPosition,4200.),1.);}`})));
    // кромка света по краю набережной: повторяет линии балконов и показывает контур издали
    const lp={P:[],E:[],I:[]};for(let i=0;i<=n;i++){const f=i/n*2*Math.PI,r=capeR(f)+.14,x=Math.sin(f)*r,z=Math.cos(f)*r,q=lp.P.length/3;lp.P.push(x,.05,z,x,.05,z);lp.E.push(1,-1);if(i)lp.I.push(q-2,q-1,q,q,q-1,q+1)}
    root.add(new T.Mesh(geo(lp.P,null,lp.I,{aE:[lp.E,1]}),new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,transparent:true,depthWrite:false,vertexShader:`attribute float aE;uniform float uPx;varying float vE,vH,vW;void main(){vec4 m=modelViewMatrix*vec4(position,1.);float px=-m.z*uPx;vH=max(.05,px*.7);vW=px;vE=aE*(vH+px);gl_Position=projectionMatrix*modelViewMatrix*vec4(position+vec3(0.,vE,0.),1.);}`,
      fragmentShader:`varying float vE,vH,vW;void main(){float a=1.-smoothstep(vH-vW*.6,vH+vW*.9,abs(vE));gl_FragColor=vec4(vec3(1.7,.98,.50),a*mix(.30,.95,clamp(.05/vH,0.,1.)));}`})));}
  // --- дамба: низкая дорога от мыса к деловому центру
  {const P=[],N=[],S=[],I=[],n=90,put=(x,y,z,a,l,o)=>{P.push(x,y,z);N.push(...a);S.push(l,o)};for(let i=0;i<=n;i++){const l=-34+(i/n)**1.5*1962,y=i?-.42:-.05,L=dam(l,-7),K=dam(l,7),v=[.8083,0,-.5887],q=i*6;put(L[0],y,L[1],[0,1,0],l,-7);put(K[0],y,K[1],[0,1,0],l,7);put(L[0],y,L[1],v.map(t=>-t),l,0);put(L[0],WY-.6,L[1],v.map(t=>-t),l,1);put(K[0],y,K[1],v,l,0);put(K[0],WY-.6,K[1],v,l,1);if(i)for(const[a,b]of[[0,1],[2,3],[4,5]])I.push(q-6+a,q-6+b,q+a,q+a,q-6+b,q+b)}
    root.add(new T.Mesh(geo(P,null,I,{normal:[N,3],aS:[S,2]}),new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:`attribute vec2 aS;varying vec2 vS;varying vec3 vP,vN;void main(){vS=aS;vN=normal;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 vS;varying vec3 vP,vN;${NOISE}${SKYTEX}${CAPE}void main(){vec3 c;float o=abs(vS.y),aa=fwidth(vS.y)+.02,al=fwidth(vS.x);if(vN.y<.5){c=vec3(.12,.10,.088)*mix(.55,1.,(1.-smoothstep(.2,1.,vS.y)))*(.75+.9*max(dot(normalize(vN.xz),normalize(vec2(-.6,.8))),0.));}
        else{c=mix(vec3(.062,.056,.058),vec3(.165,.138,.116),smoothstep(4.7-aa,4.7+aa,o));c*=.92+.16*vn(vP.xz*1.7);float k=clamp(.22/aa,0.,1.);c+=vec3(.22,.20,.18)*(1.-smoothstep(.11,.11+aa,o))*mix(step(.5,fract(vS.x/7.)),.5,clamp(al/5.,0.,1.))*k;
          float l=(fract(vS.x/34.)-.5)*34.;c+=c*mix(5.*exp(-(l*l*.018+(vS.y-5.8)*(vS.y-5.8)*.05)),.9,clamp(al/22.,0.,1.))*vec3(1.,.62,.32);}
        gl_FragColor=vec4(haze(c,vP-cameraPosition,2600.),1.);}`})));}
  // --- фонари: столб и светлая точка, вторая половина списка это их отражение в воде
  {const L=[];for(let k=-12;k<12;k++){const f=(k+.5)*15.708/60;const q=Math.abs(((f+2.512+3*Math.PI)%(2*Math.PI))-Math.PI);if(q<.2)continue;const r=capeR(f)-6.2;L.push([Math.sin(f)*r,0,Math.cos(f)*r,4.6])}
    for(let l=17;l<1900;l+=mobile?68:34){const[x,z]=dam(l,5.8);L.push([x,-.42,z,7.2])}
    const n=L.length,g=new T.PlaneGeometry(1,1),m=new T.InstancedMesh(g,new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,transparent:true,depthWrite:false,vertexShader:`attribute vec4 aL;attribute float aM;uniform float uPx,uNear;varying vec2 vQ;varying float vH,vPx,vM,vF;varying vec3 vP;void main(){vec2 e=cameraPosition.xz-aL.xz,d=normalize(e);float D=length(cameraPosition-aL.xyz),h=aL.w*mix(1.,smoothstep(14.,40.,length(e)),uNear);vPx=D*uPx;float w=max(1.5,vPx*2.6);vH=h;vM=aM;
        float lo=aM>.5?-1.:-.0,y0=aM>.5?-h-7.:-.1,y1=aM>.5?-h*.55:h+w;float y=mix(y0,y1,uv.y);vQ=vec2(position.x*2.*w,y);vec3 b=vec3(aL.x,aL.y,aL.z);if(aM>.5)b.y=2.*(${WY.toFixed(1)})-aL.y;
        vP=b+vec3(d.y,0.,-d.x)*vQ.x+vec3(0.,y,0.);vF=h<.4?0.:1.;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
      fragmentShader:`varying vec2 vQ;varying float vH,vPx,vM,vF;varying vec3 vP;uniform float uTime;${NOISE}void main(){if(vF<.5)discard;float D=length(vP-cameraPosition);vec3 v=(vP-cameraPosition)/D;if(vM<.5){float r=length(vQ-vec2(0.,vH)),s=max(.16,vPx*.8);float core=1.-smoothstep(s*.6,s*1.3,r),gl=exp(-r*r*2.2)*.16;float pole=(1.-smoothstep(.05,.05+vPx,abs(vQ.x)))*step(vQ.y,vH)*clamp(.10/vPx,0.,1.);gl*=1.-.85*pole;float a=clamp(core*clamp(.16/s,.42,1.)+gl+pole*.9,0.,1.);gl_FragColor=vec4(mix(vec3(.05,.045,.045),vec3(3.2,1.95,.95),clamp((core+gl)/max(a,.001),0.,1.)),a);}
        else{float y=vQ.y+vH,wob=(vn(vec2(vP.x*.3+uTime,vQ.y*2.2-uTime*1.3))-.5)*(.5+abs(y)*.10);float xx=(vQ.x+wob)/max(.34,vPx*.9);float a=exp(-xx*xx)*exp(-abs(y)*.34)*(.55+.45*vn(vec2(uTime*.9,vQ.y*3.)));float F=.10+.9*pow(1.-clamp(-v.y,0.,1.),4.);gl_FragColor=vec4(vec3(1.5,.86,.40),a*F*.62*exp(-D/1500.));}}`}),n*2),A=new Float32Array(n*8),M=new Float32Array(n*2),o=new T.Matrix4();
    L.forEach((q,i)=>{A.set(q,i*4);A.set(q,(n+i)*4);M[n+i]=1});for(let i=0;i<n*2;i++)m.setMatrixAt(i,o);g.setAttribute('aL',new T.InstancedBufferAttribute(A,4));g.setAttribute('aM',new T.InstancedBufferAttribute(M,1));m.frustumCulled=false;root.add(m)}
  // --- город на том берегу: дальний ряд в дымке и ближний у воды, одна сетка, сначала дальний
  {const P=[],K=[],I=[],n=160,ring=(R,y0,y1,k)=>{const b=K.length;for(let i=0;i<=n;i++){const t=i/n*2*Math.PI,x=Math.cos(t)*R,z=Math.sin(t)*R;P.push(x,y0,z,x,y1,z);K.push(k,k);if(i){const q=b+i*2;I.push(q-2,q-1,q,q,q-1,q+1)}}};ring(2700,WY,WY+400,1);ring(SR,WY,WY+250,0);
    const m=new T.Mesh(geo(P,null,I,{aR:[K,1]}),new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,vertexShader:`attribute float aR;varying float vR;varying vec3 vP;void main(){vR=aR;vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying float vR;varying vec3 vP;${SKYTEX}${SHORE}void main(){float far=step(.5,vR),th0=atan(vP.z,vP.x),th=mix(th0,8.29-th0,far),dc=cos(th-4.084),k=mix(1.,mix(1.36,1.02,smoothstep(.88,.98,dc)),far),y=vP.y-WY;vec2 q=shoreUv(th,y,k);float r2=dot(vP.xz,vP.xz),s=13920./6.2831853;
        vec3 dx=dFdx(vP),dy=dFdy(vP);vec2 gx=vec2((vP.x*dx.z-vP.z*dx.x)/r2*s/3512.,dx.y/(MPX*k)/1200.),gy=vec2((vP.x*dy.z-vP.z*dy.x)/r2*s/3512.,dy.y/(MPX*k)/1200.);vec4 t=textureGrad(uShore,q,gx,gy);if(t.a<.01)discard;
        gl_FragColor=vec4(shoreLit(t.rgb,vP-cameraPosition,y,mix(.20,.60,far)),t.a);}`}));m.frustumCulled=false;m.renderOrder=12;m.visible=false;root.add(m);root.userData.city=m}
  // --- залив: одна плоскость от мыса до того берега
  {const g=new T.CircleGeometry(2702,160);g.rotateX(-Math.PI/2);g.translate(0,WY,0);const gm=new T.Mesh(g,new T.ShaderMaterial({uniforms:U,depthWrite:false,vertexShader:`varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 vP;uniform float uTime;${NOISE}${SKYTEX}${SHORE}${CAPE}void main(){vec3 V=vP-cameraPosition,v=normalize(V);float D=length(V),px=fwidth(vP.x)+fwidth(vP.z);
      // за линией берега уже суша: между рядами домов видна тёмная дымка, а не вода
      if(length(vP.xz)>SR+25.+px*2.){gl_FragColor=vec4(mix(vec3(.05,.042,.05),skyAt(normalize(vec3(v.x,.03,v.z)),4.)*.80,.62),1.);return;}
      // рябь мельче пикселя не рисуем, а превращаем в вертикальное размытие отражения
      float t=uTime*.5,k=1./(1.+px*.55),kb=1./(1.+px*.09);vec2 p=vP.xz*.40;float gust=.55+.9*smoothstep(.30,.72,vn(vP.xz*vec2(.011,.017)+t*.03));
      mat2 m1=mat2(.80,.60,-.60,.80),m2=mat2(.28,-.96,.96,.28);vec2 p1=(m1*p)*vec2(.62,1.9)+t*vec2(.5,.9),p2=(m2*p)*vec2(1.5,3.9)-t*vec2(.7,1.3),p3=(m1*m2*p)*vec2(4.6,8.5)+t*1.9;
      // волны вытянуты поперёк ветра; мелкая рябь видна только вблизи
      vec2 s=(vec2(vn(p1)-.5,vn(p1+17.3)-.5)*vec2(.050,.080)+vec2(vn(p2)-.5,vn(p2+9.1)-.5)*vec2(.055,.085)+vec2(vn(p3)-.5,vn(p3+5.7)-.5)*.075/(1.+px*1.6))*k*gust+vec2(vn(m2*vP.xz*.045+t*.16)-.5,vn(m1*vP.xz*.05+9.-t*.13)-.5)*.018*kb;
      vec3 n=normalize(vec3(s.x,1.,s.y)),r=reflect(v,n);r.y=max(abs(r.y),.004);r=normalize(r);float F=.03+.97*pow(clamp(1.+dot(v,n),0.,1.),4.2),rough=1.-k;
      vec3 rs=normalize(vec3(r.x,r.y+.05*rough,r.z)),rf=skyAt(rs,4.9-.4*rough)*.96;
      // отражение города: луч от точки воды до стены домов
      {vec2 h=normalize(r.xz);float b=dot(vP.xz,h),q=max(-b+sqrt(max(b*b-dot(vP.xz,vP.xz)+SR*SR,0.)),0.);vec2 c=vP.xz+h*q;float y=q*r.y/length(r.xz),st=6.+q*.018;vec4 a=vec4(0.);float th=atan(c.y,c.x);for(int i=0;i<3;i++){float yy=max(y+(float(i)-1.)*st*.9,0.);vec4 e=textureLod(uShore,shoreUv(th,yy,1.),2.2+rough);a+=vec4(e.rgb*e.a,e.a);}a/=3.;if(a.a>.01){vec3 cc=shoreLit(a.rgb/a.a,vec3(h.x,0.,h.y),y+70.,.24)*.86;rf=mix(rf,cc,a.a*.9*(1.-smoothstep(200.,260.,y)));}}
      // солнечная дорожка
      {float az=dot(normalize(r.xz),normalize(vec2(-.60,.80)));rf+=vec3(2.1,.86,.30)*pow(max(az,0.),260.)*exp(-pow(abs(r.y-.075)*6.,1.5))*.55;}
      // отражение башни: луч от воды в коробку дома, этажи полосами
      vec3 ir=1./r,b1v=(vec3(-15.5,0.,-13.5)-vP)*ir,b2v=(vec3(15.5,138.,13.5)-vP)*ir;vec3 mn=min(b1v,b2v),mx=max(b1v,b2v);float tn=max(mn.x,max(mn.y,mn.z)),tf2=min(mx.x,min(mx.y,mx.z));
      if(tn<tf2&&tn>0.){vec3 hp=vP+r*tn;float fy=(hp.y-6.6)/3.6,al=(abs(hp.z)>13.4?hp.x:hp.z)/5.;float rl=mix(step(h21(vec2(floor(al),floor(fy))),.66),.66,clamp(px*.6,0.,1.)),fw=clamp(px*.5,0.,1.);float bd=mix(smoothstep(.0,.16,fract(fy))*(1.-smoothstep(.9,1.,fract(fy))),.8,fw);vec3 tw=mix(vec3(.10,.07,.07),vec3(.80,.42,.18)*mix(.10,1.,rl),bd)+vec3(.9,.45,.2)*.4*(1.-bd);rf=mix(rf,tw,.80*smoothstep(0.,15.,tf2-tn)*(.22+.78*exp(-max(hp.y,0.)/42.)));}
      // стенка мыса и деревья над ней в отражении, у камня вода темнее
      float e=dot(vP.xz,vP.xz)<26000.?-capeD(vP.xz):99.,fl=atan(vP.x,vP.z);if(e<45.){vec2 h=normalize(r.xz);float in1=dot(h,-normalize(vP.xz)),hh=e/max(in1,.15)*r.y/length(r.xz);float tr=6.8+2.4*vn(vec2(fl*9.,1.))+s.x*20.;float m=step(.05,in1)*(1.-smoothstep(1.1,1.7,hh)),g2=step(.05,in1)*(1.-smoothstep(tr-2.,tr,hh))*smoothstep(.85,1.05,abs(fl))*.72;rf=mix(rf,vec3(.018,.024,.016),g2);rf=mix(rf,vec3(.085,.060,.045),m);float hl=(hh-1.45)*2.2;rf+=vec3(1.,.52,.22)*.6*exp(-hl*hl-e*.10)*step(.05,in1);rf*=1.-.35*exp(-e*.25);}
      vec3 wc=vec3(.010,.017,.026)+rf*(F*.92+.03);gl_FragColor=vec4(haze(wc,V,3600.),1.);}`}));gm.renderOrder=11;root.add(gm)}
  // сначала ближнее, потом дальнее: небо, вода и город считаются только там, где их видно
  root.children.forEach(m=>{if(!m.renderOrder&&!m.material.transparent)m.renderOrder=m===root.userData.plants?2:1});
  // невидимая оболочка для выбора этажа: ступени по настоящей форме балконов
  const PN=56,pick=new T.Mesh((()=>{const P=[],I=[];for(let n=2;n<=FLOORS;n++){const y=lev(n)-.34,b=P.length/3;for(let i=0;i<=PN;i++){const[x,z,a,c]=core(i/PN*PER-1e-4*(i===PN)),d=wave(i/PN*PER,n);P.push(x,y,z,x+a*d,y,z+c*d,x+a*d,y+1.45,z+c*d,x,y+1.45,z,x,y+FH,z);if(i)for(let k=0;k<4;k++){const u=b+(i-1)*5+k,v=u+5;I.push(u,v,u+1,v,v+1,u+1)}}}return geo(P,null,I,{})})(),new T.MeshBasicMaterial({side:T.DoubleSide}));
  const floorOf=f=>2+Math.floor(f/(PN*8));
  fasad2(root,U,{core,wave,lev,PER,FRONT});
  return{root,U,pick,floorOf}}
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
