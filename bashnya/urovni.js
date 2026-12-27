// Ходьба по квартире в два уровня: где можно стоять, на какой высоте глаза, куда попало нажатие, как пройти.
// Работает только по описанию из flat.json (levels, walls, obst, rooms, glass, stair). Рисования и DOM здесь нет.
// Точка это [x,y,зона]: 0 нижний уровень, 1 верхний, 2 лестница. Координаты квартиры: x вдоль фасада, y вглубь, стекло на y=0.
import {wave,planters,edge,FRONT} from './world.js';
const PER=72+6*Math.PI,Q=1.5*Math.PI,S=.2,R=.2,LES=2;
// Место у стекла: [длина вдоль остекления, насколько наружу]. Внутри дома второе число отрицательное
export function uStekla(x,y){if(Math.abs(x)<=10&&y<3)return[(x+10+PER)%PER,-y];if(y>=3)return x<0?[PER-Q-(y-3),-x-13]:[20+Q+(y-3),x-13];
  const k=Math.abs(x)-10,a=Math.atan2(k,3-y);return[x>0?20+3*a:PER-3*a,Math.hypot(k,3-y)-3]}
const otrezok=(x,y,a,b,c,d)=>{const u=c-a,v=d-b,t=Math.max(0,Math.min(1,((x-a)*u+(y-b)*v)/(u*u+v*v||1)));return Math.hypot(x-a-t*u,y-b-t*v)};
// ближайшее первым: двоичная куча вместо перебора всего списка
class Kucha{constructor(){this.k=[];this.v=[]}get size(){return this.k.length}
  put(k,v){const K=this.k,V=this.v;let i=K.length;while(i){const p=i-1>>1;if(K[p]<=k)break;K[i]=K[p];V[i]=V[p];i=p}K[i]=k;V[i]=v}
  take(){const K=this.k,V=this.v,r=V[0],k=K.pop(),v=V.pop(),n=K.length;if(n){let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&K[c+1]<K[c])c++;if(K[c]>=k)break;K[i]=K[c];V[i]=V[c];i=c}K[i]=k;V[i]=v}return r}}
// сетка строится один раз на планировку: у двухуровневой квартиры этаж всегда один
// Целиком это 100 мс, поэтому её строят заранее по кусочку за кадр (zaranee), пока квартира грузится. Понадобилась раньше: достраивается сразу
const gotovye=new WeakMap(),stroyka=new WeakMap(),shag=meta=>{let g=stroyka.get(meta);if(!g)stroyka.set(meta,g=sobrat(meta));const q=g.next();if(q.done)gotovye.set(meta,q.value);return q.done};
export function hodba(meta){while(!gotovye.has(meta))shag(meta);const q=gotovye.get(meta);q.cur=0;return q}
export async function zaranee(meta,next){let t=performance.now();while(!gotovye.has(meta)&&!shag(meta))if(performance.now()-t>3){await next();t=performance.now()}}
function* sobrat(meta){
  const LV=meta.levels,st=meta.stair,X0=Math.floor(Math.min(...LV.map(l=>l.x[0]))/S)*S,Y0=Math.floor(Math.min(...LV.map(l=>l.y[0]))/S)*S;
  const W=Math.ceil((Math.max(...LV.map(l=>l.x[1]))-X0)/S),H=Math.ceil((Math.max(...LV.map(l=>l.y[1]))-Y0)/S),N=W*H,G=new Uint8Array(N*3).fill(1);
  const at=(x,y)=>[Math.floor((x-X0)/S+1e-6),Math.floor((y-Y0)/S+1e-6)],ctr=(i,j)=>[X0+(i+.5)*S,Y0+(j+.5)*S];
  // границы лестницы сдвинуты на линии сетки, иначе на стыке осталась бы полоса без пола
  const sx=st.x,sy=[Math.round((st.y[0]-Y0)/S)*S+Y0,Math.ceil((st.y[1]-Y0)/S-1e-6)*S+Y0],mid=(sx[0]+sx[1])/2,poly=(sx[1]-sx[0])/2-.22;
  const uroven=l=>o=>(o[4]||1)===l,stup=(x,y)=>x>sx[0]&&x<sx[1]&&y>sy[0]&&y<sy[1];
  const pots=[];
  // Готовая сетка лежит в flat.json (считает инструменты/setka.mjs); нет её, строим по кусочкам
  const got=meta.setka&&meta.setka.w===W&&meta.setka.h===H?atob(meta.setka.b):null;if(got)for(let i=0;i<N*3;i++)G[i]=got.charCodeAt(i>>3)>>(i&7)&1;
  for(const[z,L]of LV.entries()){const l=z+1,walls=meta.walls.filter(uroven(l)),obst=meta.obst.filter(uroven(l)),okno=(meta.okno||[]).filter(uroven(l)),stekla=meta.glass.filter(g=>g[6]===l&&g[4]<=L.z+1),kash=planters(L.n).map(s=>edge(s,L.n,.36)).map(([x,q,r])=>[x,FRONT-q,r]);
    pots.push(kash);if(got)continue;const pr=L.proem,vy=L.vyrez;
    for(let j=0;j<H;j++){yield;for(let i=0;i<W;i++){const[x,y]=ctr(i,j),[s,d]=uStekla(x,y);let b=false;
      if(d>0){const w=wave(s,L.n);b=d>w-.55||y>L.y[1]-.25;if(vy){const q=s>PER/2?s-PER:s;b=b||q>vy[0]-R&&q<vy[1]+R}
        for(const[a,c,r]of kash)if(!b){const u=(x-a)*Math.cos(r)+(y-c)*Math.sin(r),v=(y-c)*Math.cos(r)-(x-a)*Math.sin(r);b=Math.abs(u)<.95&&Math.abs(v)<.4}}
      else{b=y>L.yb-.1;if(pr)b=b||x>pr[0]-R*.9&&x<pr[1]+(y>pr[3]-.01?0:R)&&y<pr[3]+R*.9}
      if(!b)for(const o of walls)if(x>o[0]-R&&x<o[1]+R&&y>o[2]-R&&y<o[3]+R){b=true;break}
      if(!b)for(const o of okno)if(x>o[0]-R&&x<o[1]+R&&y>o[2]-R&&y<o[3]+R)b=true;
      if(!b)for(const o of obst)if(x>o[0]-.095&&x<o[1]+.095&&y>o[2]-.095&&y<o[3]+.095){b=true;break}
      if(!b)for(const g of stekla)if(otrezok(x,y,g[0],g[1],g[2],g[3])<R){b=true;break}
      // нижний марш сбоку закрыт, под верхним можно пройти, пока хватает высоты
      if(!b&&z===0)b=x>sx[0]-R*.6&&x<sx[1]+R&&y>sy[0]&&y<st.pod;
      G[z*N+j*W+i]=b?1:0}}}
  if(!got)for(let j=0;j<H;j++)for(let i=0;i<W;i++){const[x,y]=ctr(i,j);if(y>sy[0]&&y<sy[1]&&Math.abs(x-mid)<poly)G[LES*N+j*W+i]=0}
  // соседняя клетка другой зоны: только через нижнюю и верхнюю кромку лестницы
  const perehod=(z,i,j,dj)=>{const y=ctr(i,j)[1];if(z===0&&dj===1&&Math.abs(y+S/2-sy[0])<.01)return LES;if(z===1&&dj===-1&&Math.abs(y-S/2-sy[1])<.01)return LES;if(z===LES&&dj===-1&&Math.abs(y-S/2-sy[0])<.01)return 0;if(z===LES&&dj===1&&Math.abs(y+S/2-sy[1])<.01)return 1;return -1};
  const sosedi=(c,f)=>{const z=c/N|0,q=c%N,ci=q%W,cj=q/W|0,o=z*N;for(let dj=-1;dj<2;dj++)for(let di=-1;di<2;di++){if(!di&&!dj)continue;const i=ci+di,j=cj+dj;if(i<0||j<0||i>=W||j>=H)continue;if(di&&dj&&(G[o+cj*W+i]||G[o+j*W+ci]))continue;
    let t=o+j*W+i;const p=di?-1:perehod(z,ci,cj,dj);if(p>=0)t=p*N+j*W+i;if(!G[t])f(t,Math.hypot(di,dj))}};
  const id=p=>{const[i,j]=at(p[0],p[1]);return i<0||j<0||i>=W||j>=H?-1:p[2]*N+j*W+i};
  const zoneOf=(x,y,z)=>{if(z===LES)return y<=sy[0]?0:y>=sy[1]?1:LES;if(stup(x,y)&&(z===0?y<st.pod:1))return LES;return z};
  const vol=(x,y,z)=>{const c=id([x,y,z]);return c>=0&&!G[c]};
  // Оставляем только то, куда можно дойти от точки входа: замкнутые карманы и шахта лифта не примут ни шага, ни нажатия
  if(!got){const s0=id([...meta.rooms.living.p,0]),seen=new Uint8Array(N*3),q=[s0];seen[s0]=1;while(q.length)sosedi(q.pop(),t=>{if(!seen[t]){seen[t]=1;q.push(t)}});for(let i=0;i<N*3;i++)if(!seen[i])G[i]=1}
  // ---------- высота пола под ногами
  const lin=y=>{const p=st.prof;if(y<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(y<=p[i][0]){const[a,h]=p[i-1],[b,g]=p[i];return h+(g-h)*(y-a)/(b-a)}return p.at(-1)[1]};
  // изломы марша у площадки сглажены на 0,35 м: глаза не получают толчка
  // Середины проступей через 29 см, высота 18 см. Плавно входим на марш с площадки.
  const marsh=y=>{
    const ramp=y=>Math.max(0,Math.min(1.8,y*(.18/.29)));
    let h=0;for(let i=-4;i<=4;i++)h+=ramp(y+i*.085-.86)+ramp(y+i*.085-4.57);
    return h/9
  };
  // Вход сбоку на первую ступень и выход на галерею. Смешиваем
  // высоту в полосе у марша, пока камера ещё догоняет точку шага.
  const vys=(x,y,z)=>z===LES?marsh(y):podezd(x,y,z)+podium(x,y,z);
  // Считаем по координатам самой камеры. Она проходит кромку позднее точки пути.
  function glaza(x,y,z){
    if(x>sx[0]-.1&&x<sx[1]+.1&&y>.42&&y<7.98&&(z!==0||y<st.pod))return marsh(y);
    return vys(x,y,z)
  }
  function podium(x,y,z){
    if(z===1&&x>5.33&&x<7.6&&y>8.85){
      const k=Math.max(0,Math.min(1,(y-8.91)/.77))*Math.max(0,Math.min(1,(7.58-x)/.49));
      return .32*k*k*(3-2*k);
    }
    return 0
  }
  function podezd(x,y,z){
    const h=LV[z].z;
    if(z===1?y<sy[1]-.85:y>sy[0]+.85)return h;
    const k=Math.max(0,Math.min(1,(.96-Math.abs(x-mid))/.65));
    return h+(marsh(y)-h)*k*k*(3-2*k);
  }
  // ---------- путь
  const los=(a,b,z)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/.025),nx=-(b[1]-a[1])/(d||1)*.03,ny=(b[0]-a[0])/(d||1)*.03;for(let k=0;k<=n;k++){const x=a[0]+(b[0]-a[0])*k/n,y=a[1]+(b[1]-a[1])*k/n;if(!vol(x,y,z)||k>0&&k<n&&(!vol(x+nx,y+ny,z)||!vol(x-nx,y-ny,z)))return false}return true};
  const near=(x,y,z=nv.cur)=>{if(vol(x,y,z))return[x,y,z];let best=null,bd=1e9;for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(!G[z*N+j*W+i]){const c=ctr(i,j),d=(c[0]-x)**2+(c[1]-y)**2;if(d<bd){bd=d;best=c}}return best&&[...best,z]};
  const cena=new Float32Array(N*3),otkuda=new Int32Array(N*3);
  function krug(p){for(let n=0;n<3;n++){const q=[p[0]];for(let i=1;i<p.length-1;i++){const[a,b,c]=[p[i-1],p[i],p[i+1]],z=b[2];if(a[2]!==z||c[2]!==z){q.push(b);continue}
      const cut=(m,e)=>{const d=Math.hypot(m[0]-e[0],m[1]-e[1])||1,k=Math.min(.25,.45/d);return[m[0]+(e[0]-m[0])*k,m[1]+(e[1]-m[1])*k,z]},x=cut(b,a),y=cut(b,c);los(q.at(-1),x,z)&&los(x,y,z)&&los(y,c,z)?q.push(x,y):q.push(b)}q.push(p.at(-1));p=q}return p}
  function path(a,b){a=near(a[0],a[1],a[2]??nv.cur);b=near(b[0],b[1],b[2]??(b.lv?b.lv-1:nv.cur));if(!a||!b)return null;const s=id(a),e=id(b),[ei,ej]=at(b[0],b[1]),ez=e/N|0;cena.fill(1e9);otkuda.fill(-1);
    // оценка снизу: на другой уровень только через лестницу
    const [li,lj0]=at(mid,sy[0]),lj1=at(mid,sy[1])[1],h=c=>{const z=c/N|0,q=c%N,i=q%W,j=q/W|0,d=(p,r)=>Math.hypot(i-p,j-r);if(z===ez||z===LES||ez===LES)return z===ez?d(ei,ej):0;return Math.max(0,d(li,z===0?lj0:lj1)-6)+(lj1-lj0)};
    const o=new Kucha();cena[s]=0;o.put(h(s),s);const done=new Uint8Array(N*3);while(o.size){const c=o.take();if(c===e)break;if(done[c])continue;done[c]=1;sosedi(c,(t,d)=>{const q=cena[c]+d;if(q<cena[t]-1e-5){cena[t]=q;otkuda[t]=c;o.put(q+h(t),t)}})}
    if(s!==e&&otkuda[e]<0)return null;let p=[b],c=otkuda[e];while(c>=0&&c!==s){const q=c%N;p.push([...ctr(q%W,q/W|0),c/N|0]);c=otkuda[c]}p.push(a);p.reverse();
    const r=[p[0]];let i=0;while(i<p.length-1){let j=i+1;while(j<p.length-1&&p[j+1][2]===p[i][2])j++;if(p[j][2]!==p[i][2])j=i+1;while(j>i+1&&!los(p[i],p[j],p[i][2]))j--;r.push(p[j]);i=j}
    return Object.assign(krug(r),{gotov:true})}
  // ---------- нажатие: луч [начало],[направление] в координатах квартиры
  const korob=(o,d,w)=>{let a=0,b=1e9;for(const[p,v,l,h]of[[o[0],d[0],w[0],w[1]],[o[1],d[1],w[2],w[3]],[o[2],d[2],w[5]??0,w[6]??9]]){if(Math.abs(v)<1e-7){if(p<l||p>h)return 1e9}else{let q=(l-p)/v,r=(h-p)/v;if(q>r)[q,r]=[r,q];a=Math.max(a,q);b=Math.min(b,r);if(a>b)return 1e9}}return a};
  const naPolu=(x,y,l)=>{const L=LV[l];if(x<L.x[0]||x>L.x[1]||y<L.y[0]||y>L.y[1])return false;const[s,d]=uStekla(x,y);if(d>0){if(d>wave(s,L.n)-.2)return false;const q=s>PER/2?s-PER:s;return!(L.vyrez&&q>L.vyrez[0]&&q<L.vyrez[1])}
    return y<L.yb&&!(L.proem&&x>L.proem[0]&&x<L.proem[1]&&y<L.proem[3])};
  function luch(o,d){const T=[];const tochka=t=>[o[0]+d[0]*t,o[1]+d[1]*t,o[2]+d[2]*t];
    if(d[2]<-.03)for(const l of[1,0]){const t=(LV[l].z-o[2])/d[2];if(t>0){const p=tochka(t);if(naPolu(p[0],p[1],l))T.push([t,p[0],p[1],l])}}
    // ступени: сверху по наклону марша и сбоку по торцам и стеклу перил
    for(let i=1;i<st.prof.length;i++){const[a,h]=st.prof[i-1],[b,g]=st.prof[i],k=(g-h)/(b-a),v=d[2]-k*d[1];if(v<-1e-4){const t=(h+k*(o[1]-a)-o[2])/v,p=tochka(t);if(t>0&&p[0]>sx[0]&&p[0]<sx[1]&&p[1]>=a&&p[1]<=b)T.push([t,mid,p[1],LES])}}
    if(o[0]<sx[0]&&d[0]>1e-4){const t=(sx[0]-o[0])/d[0],p=tochka(t),u=p[2]-lin(p[1]);if(p[1]>st.y[0]&&p[1]<st.y[1]&&u>-.3&&u<1.1)T.push([t,mid,p[1],LES])}
    // галерея снизу: нажали на мост или его перила
    const m=meta.most;if(m&&o[1]<m.y&&d[1]>1e-4){const t=(m.y-o[1])/d[1],p=tochka(t);if(p[0]>m.x[0]&&p[0]<m.x[1]&&p[2]>m.z[0]&&p[2]<m.z[1])T.push([t,p[0],m.to,m.lv-1])}
    if(!T.length)return null;T.sort((a,b)=>a[0]-b[0]);const q=T[0];if(meta.walls.some(w=>korob(o,d,w)<q[0]-.02))return null;
    return[q[1],q[2],q[3],vys(q[1],q[2],q[3])]}
  // ---------- комнаты
  const komnaty=Object.entries(meta.rooms).filter(([,r])=>r.rs);
  function komnata(x,y,z){if(z===LES)return y<(sy[0]+sy[1])/2?'living':'gallery';if(uStekla(x,y)[1]>.02)return z===0?'terrace':x<0?'thoz':'togon';let best=null,bd=1e9;for(const[k,r]of komnaty)if(r.lv===z+1)for(const q of r.rs){const d=Math.hypot(Math.max(q[0]-x,0,x-q[1]),Math.max(q[2]-y,0,y-q[3]));if(d<bd-1e-6){bd=d;best=k}}return best}
  // закрытые проёмы, пока верх не догрузился
  const dver=(x,y,z,k)=>z!==0&&!nv.verh&&(meta.zatvor||[]).some(o=>x>o[0]-k&&x<o[1]+k&&y>o[2]-k&&y<o[3]+k);
  // Видимость огня с другого уровня проходит через проём второго света.
  // Стекло и мебель не считаем непрозрачными стенами.
  function seen(o,p){
    const d=[p[0]-o[0],p[1]-o[1],p[2]-o[2]];
    if(Math.abs(d[2])>1e-6){
      const t=(LV[1].z-o[2])/d[2];
      if(t>0&&t<1&&naPolu(o[0]+t*d[0],o[1]+t*d[1],1))return false
    }
    return !meta.walls.some(w=>korob(o,d,w)<.999)
  }
  const nv={urovni:true,seen,cur:0,verh:false,W,H,N,grid:G,meta,pots,ctr,zoneOf,near,path,luch,komnata,vys,glaza,marsh,naPolu,los:(a,b,z=nv.cur)=>los(a,b,z),
    free:(x,y,z)=>{const q=z??zoneOf(x,y,nv.cur);return vol(x,y,q)&&!(z===undefined&&dver(x,y,q,.3))},
    // куда пришли: зона меняется только через кромку лестницы
    shag:(x,y)=>nv.cur=zoneOf(x,y,nv.cur),
    // скорость шага: на ступенях спокойнее, перед закрытой дверью ждём
    temp:(x,y,put)=>{const t=nv.cur===LES||Math.abs(x-mid)<.85&&y>.2&&y<8.08?1.18:2.1;if(nv.verh||!put)return t;let left=.9;for(const q of put){const d=Math.hypot(q[0]-x,q[1]-y);for(let k=.1;k<=d&&k<=left;k+=.1)if(dver(x+(q[0]-x)*k/d,y+(q[1]-y)*k/d,q[2]??nv.cur,.06))return 0;left-=d;if(left<0)break;[x,y]=q}return t}};
  return nv}
