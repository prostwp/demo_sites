// Дом снаружи там, где квартира занимает два этажа: открывает стекло на обоих, вырезает плиту верхней террасы над вторым светом, ставит перила по краям выреза.
// world.js не переписываем: после сборки дома меняем несколько мест в готовых шейдерах. Место не нашлось — ошибка в консоли, её ловит urovni.cjs.
import * as T from 'three';
import {DVA} from './dannye.js';
export const f1=v=>Number(v).toFixed(4);
export function fasad2(root,U,{core,wave,lev,PER,FRONT}){
  const n=DVA.n,[va,vb,rim]=DVA.vyrez,[sa,sb]=DVA.svet,Q=1.5*Math.PI,up=lev(n+1),glub=DVA.glub.map(y=>Q+y-3);U.uPara={value:n};U.uVerh={value:0};
  const OWN='uniform float uPara,uVerh;float own(float f,float u){return max(1.-step(.5,abs(f-u)),(1.-step(.5,abs(u-uPara)))*(1.-step(.5,abs(f-u-1.))));}\n';
  const mesta=[];const zam=(m,k,a,b)=>{if(!m[k].includes(a)){mesta.push(a.slice(0,60));return}m[k]=m[k].split(a).join(b)},golova=(m,k)=>{m[k]=OWN+m[k]};
  let plita=null,perila=null;const est={};
  root.traverse(o=>{const m=o.material;if(!m||!m.isShaderMaterial)return;const fs=m.fragmentShader,vs=m.vertexShader,g=o.geometry.attributes;
    // плиты: подсветка обоих этажей и вырез с сохранением обода
    if(g.aF&&g.color&&!o.isInstancedMesh){plita=m;est.plita=1;golova(m,'fragmentShader');zam(m,'fragmentShader','max(1.-step(.5,abs(vF-uHot)),1.-step(.5,abs(vF-uHot-1.)))','max(own(vF,uHot),own(vF-1.,uHot))');
      zam(m,'fragmentShader','void main(){',`void main(){if(abs(vF-uPara-1.)<.5&&vP.x>${f1(va-10)}&&vP.x<${f1(vb-10)}&&vP.z>${f1(FRONT-.5)}){float t=(vP.x+10.)/${f1(PER)}*6.2831853,wd=2.5+2.9*pow(.5+.5*sin(2.*t+${f1(n+1)}*.235+.4),1.25)+1.1*(.5+.5*sin(3.*t-${f1(n+1)}*.16+1.2));if(vP.z<${f1(FRONT-rim)}+wd)discard;}`)}
    else if(g.aE&&g.aS){perila=m;est.perila=1;zam(m,'fragmentShader','void main(){',`void main(){if(vP.y>${f1(up-.2)}&&vP.y<${f1(up+1.2)}&&vS>${f1(va)}&&vS<${f1(vb)})discard;`)}
    else if(g.aE&&g.aF){est.svet=1;golova(m,'fragmentShader');zam(m,'fragmentShader','max(1.-step(.5,abs(vF-uHot)),1.-step(.5,abs(vF-uHot-1.)))','max(own(vF,uHot),own(vF-1.,uHot))')}
    // стекло: нижний этаж открыт весь до внутренних стен, верхний над вторым светом сразу, остальное когда загружен
    else if(g.aUv){est.steklo=1;golova(m,'fragmentShader');zam(m,'fragmentShader','if(abs(fl-uOpen)<.5&&vU.x>.0&&vU.x<20.)discard;',`if(abs(fl-uOpen)<.5&&vU.x>.0&&vU.x<20.)discard;if(abs(uOpen-uPara)<.5){float sv=vU.x>${f1(PER/2)}?vU.x-${f1(PER)}:vU.x;if(abs(fl-uPara)<.5&&sv>${f1(-glub[0])}&&sv<${f1(20+glub[0])})discard;if(abs(fl-uPara-1.)<.5&&(sv>${f1(sa)}&&sv<${f1(sb)}||uVerh>.5&&sv>${f1(-glub[1])}&&sv<${f1(20+glub[1])}))discard;}`);
      zam(m,'fragmentShader','float hot=1.-step(.5,abs(fl-uHot));','float hot=own(fl,uHot);')}
    else if(g.aK){est.kusty=1;golova(m,'vertexShader');zam(m,'vertexShader','abs(aK.z-uOpen)<.5','own(aK.z,uOpen)>.5')}
    else if(g.aF&&o.isInstancedMesh){est.kashpo=1;golova(m,'vertexShader');zam(m,'vertexShader','abs(aF-uOpen)<.5?0.:1.','own(aF,uOpen)>.5?0.:1.')}});
  for(const k of['plita','perila','svet','steklo','kusty','kashpo'])if(!est[k])mesta.push('нет слоя '+k);if(mesta.length)console.error('fasad2: не нашёл в world.js:',mesta.join(' | '));
  // торцы плиты по вырезу: те же материалы и свет, что у плит
  const P=[],C=[],F=[],I=[],y0=up-.34,y1=up-.04,c0=[.30,.215,.165],c1=[.36,.27,.215],lenta=(l,c)=>{l.forEach(([x,z],i)=>{const q=P.length/3;P.push(x,y0,z,x,y1,z);C.push(...c.map(v=>v*.8),...c);F.push(n+1,n+1);if(i)I.push(q-2,q,q-1,q,q+1,q-1)})};
  const w=s=>wave(s,n+1),xa=va-10,xb=vb-10,obod=[];for(let i=0;i<=48;i++){const s=va+(vb-va)*i/48;obod.push([s-10,FRONT+w(s)-rim])}lenta([[xa,FRONT-.4],[xa,FRONT+w(va)-rim]],c0);lenta(obod,c1);lenta([[xb,FRONT+w(vb)-rim],[xb,FRONT-.4]],c0);
  const G=(p,ex,i)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));for(const k in ex)g.setAttribute(k,new T.Float32BufferAttribute(ex[k][0],ex[k][1]));g.setIndex(i);return g};
  const copy=m=>{const q=m.clone();q.uniforms=U;return q};
  if(plita)root.add(new T.Mesh(G(P,{color:[C,3],aF:[F.map(()=>-9),1]},I),copy(plita)));
  // перила поперёк террасы у обоих краёв выреза
  if(perila){const p=[],f=[],e=[],s=[],i=[];for(const[x,q]of[[xa,va],[xb,vb]]){const d=w(q)-.12,k=p.length/3;for(const[z,t]of[[FRONT,0],[FRONT+d,d]]){p.push(x,y1,z,x,y1+1.05,z);f.push(n+1,n+1);e.push(0,1);s.push(200+t,200+t)}i.push(k,k+2,k+1,k+2,k+3,k+1)}
    root.add(new T.Mesh(G(p,{aF:[f,1],aE:[e,1],aS:[s,1]},i),copy(perila)))}
  // тёмный пояс между стёклами двух этажей: пока квартира закрыта, в вырезе не видно щели
  const poyas=new T.Mesh(new T.PlaneGeometry(xb-xa,.40),new T.ShaderMaterial({uniforms:U,vertexShader:'uniform float uOpen,uPara;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position*(abs(uOpen-uPara)<.5?0.:1.),1.);}',fragmentShader:'void main(){gl_FragColor=vec4(.030,.027,.030,1.);}'}));poyas.position.set((xa+xb)/2,up-.19,FRONT+.012);root.add(poyas)}
