// Подключение двухуровневой квартиры к app.js: высота глаз, догрузка верха, план и кнопки по уровням.
// c это доступ к состоянию app.js: у него всё лежит в замыкании, поэтому сюда передаются короткие функции.
import {wave,planters,edge,FRONT,lev} from './world.js';
import {uStekla} from './urovni.js';
import {DVA} from './dannye.js';
const $=s=>document.querySelector(s),N='http://www.w3.org/2000/svg',PER=72+6*Math.PI,Q=1.5*Math.PI;
export function dva(c){
  const me=c.me;let vid=0,svoy=0,marker=null,staryy=null;me.h=me.hv=0;
  const nv=()=>c.NV,dv=()=>nv()&&nv().urovni;
  // ---------- переключатель этажей: у кнопок комнат и на плане, оба показывают одно и то же
  const perekl=()=>{const g=document.createElement('div');g.className='etazh';g.setAttribute('role','group');g.setAttribute('aria-label','Этаж квартиры');c.flat.meta.levels.forEach((L,z)=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<b>${L.n}</b><span> этаж</span>`;b.setAttribute('aria-label',L.imya);b.dataset.z=z;b.onclick=e=>{e.stopPropagation();pokazat(z)};g.append(b)});return g};
  function pokazat(z){vid=z;knopkiKomnat();risovat();c.dirty=2}
  const otmetit=()=>document.querySelectorAll('.etazh button').forEach(b=>{const on=+b.dataset.z===vid;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.classList.toggle('ya',+b.dataset.z===svoy)});
  function knopkiKomnat(){const b=$('#chips');b.innerHTML='';for(const[k,r]of Object.entries(c.ROOMS)){if(!r.k||r.lv-1!==vid)continue;const q=document.createElement('button');q.textContent=r.k;q.dataset.r=k;const on=k===c.room;q.classList.toggle('on',on);q.setAttribute('aria-pressed',on);q.onclick=()=>{if(c.leaving)return;c.walk(c.ROOMS[k].p,null,c.ROOMS[k].l);c.hush()};b.append(q)}b.scrollLeft=0;otmetit()}
  function chips(){if(!$('#bar .etazh'))$('#bar').prepend(perekl());vid=svoy=nv().cur===1?1:0;knopkiKomnat()}
  // ---------- план
  function risovat(){const s=$('#plan svg'),M=c.flat.meta,L=M.levels[vid],n=L.n,f=v=>v.toFixed(2);s.innerHTML='';s.setAttribute('viewBox','-20 -12.4 40 19.2');
    const el=(t,a)=>{const e=document.createElementNS(N,t);for(const k in a)e.setAttribute(k,a[k]);s.append(e);return e},r=(x0,x1,y0,y1,fill,o=1,rx=0)=>el('rect',{x:x0,y:-y1,width:x1-x0,height:y1-y0,fill,opacity:o,rx});
    const krai=(d,yb)=>{let p='';const a=-Q-(yb-3),b=20+Q+(yb-3);for(let i=0;i<=120;i++){const q=a+(b-a)*i/120,[x,y]=tochka(q,typeof d==='function'?d(q):d);p+=(i?'L':'M')+f(x)+' '+f(-y)}return p+'Z'};
    el('path',{d:krai(q=>wave((q+PER)%PER,n)-.1,L.yb),fill:'#ffc9b8',opacity:.17});el('path',{d:krai(0,L.yb),fill:'#fff4ea',opacity:.10});
    if(L.proem){const[a,b,y0,y1]=L.proem,[va,vb,rim]=L.vyrez;let p=`M${va-10} 0`;for(let i=0;i<=16;i++){const q=va+(vb-va)*i/16;p+=`L${f(q-10)} ${f(wave(q,n)-rim)}`}el('path',{d:p+`L${vb-10} 0Z`,fill:'#1d1720',opacity:.75});r(a,b,y0,y1,'#1d1720',.75);el('path',{d:`M${a} ${-y1}L${b} ${-y0}M${b} ${-y1}L${a} ${-y0}`,stroke:'#fff4ea','stroke-width':.07,opacity:.35})}
    for(const o of M.obst)if((o[4]||1)===vid+1)r(o[0],o[1],o[2],o[3],'#fff4ea',.26,.12);
    for(const[x,y,q]of nv().pots[vid])el('rect',{x:-.85,y:-.3,width:1.7,height:.6,rx:.12,fill:'#fff4ea',opacity:.3,transform:`translate(${f(x)} ${f(-y)}) rotate(${f(-q*180/Math.PI)})`});
    // лестница: ступени и стрелка вверх
    const S=M.stair,[x0,x1]=S.x,[y0,y1]=S.y;r(x0,x1,y0,y1,'#ffc9b8',.22);let t='';for(let i=1;i<S.prof.length;i++){const[a,h]=S.prof[i-1],[b,g]=S.prof[i];if(g>h)for(let k=0;k<=9;k+=1.5)t+=`M${x0} ${f(-(a+(b-a)*k/9))}H${x1}`}el('path',{d:t,stroke:'#fff4ea','stroke-width':.07,opacity:.6});const m=(x0+x1)/2;el('path',{d:`M${m} ${-y0-.4}V${-y1+.5}m-.4 .55l.4 -.55l.4 .55`,fill:'none',stroke:'#ffc9b8','stroke-width':.16});
    for(const o of M.walls)if((o[4]||1)===vid+1)r(o[0],o[1],o[2],o[3],'#fff4ea',.95);
    let g='';for(const o of M.glass)if(o[6]===vid+1&&(o[4]<=L.z+1))g+=`M${f(o[0])} ${f(-o[1])}L${f(o[2])} ${f(-o[3])}`;el('path',{d:g,stroke:'#ffc9b8','stroke-width':.16,'stroke-linecap':'round'});
    marker=el('g',{});marker.innerHTML='<path d="M0 0L-2.1-3.8A4.3 4.3 0 0 1 2.1-3.8Z" fill="#ffc9b8" opacity=".55"/><circle r=".62" fill="#ffc9b8"/>';marker.style.display=vid===svoy?'':'none';
    s.onclick=e=>{if(c.leaving)return;const k=s.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(k),q=nv().near(p.x,-p.y,vid);if(q)c.walk(q);c.hush()};otmetit()}
  function plan(){if(staryy===null)staryy=$('#plan svg').getAttribute('viewBox');if(!$('#plan .etazh'))$('#plan').append(perekl());risovat();return{setAttribute:(k,v)=>marker&&marker.setAttribute(k,v)}}
  // квартира в один уровень: возвращаем обычный вид
  function ubrat(){document.querySelectorAll('.etazh').forEach(e=>e.remove());if(staryy!==null)$('#plan svg').setAttribute('viewBox',staryy)}
  // ---------- догрузка: верх сразу после влёта, потом полные карты вместо половинных
  const otkryt=f=>{c.W.U.uVerh.value=f.verhGotov?1:0;if(dv())nv().verh=!!f.verhGotov;c.dirty=2};
  async function dogruzka(){const f=c.flat;if(!f||!f.verh)return;if(f.stream){f.stream.limit(c.weak);f.stream.redraw=()=>{if(c.flat===f)c.dirty=2}}const zhiv=()=>c.flat===f&&c.mode==='flat';for(let k=0;k<3&&!f.verhGotov;k++){try{await f.verh(c.frame,c.compile)}catch(e){console.warn('верхний уровень',e.message);await new Promise(r=>setTimeout(r,1500*(k+1)))}if(c.flat!==f)return}
    if(!zhiv())return;
    otkryt(f);if(!f.verhGotov){c.say("Верхний этаж не загрузился. Выйдите к дому и зайдите снова.");return}if(f.stream||!c.weak)await f.sharpen(c.frame,zhiv).catch(e=>console.warn('полные карты',e.message))}
  let tm;
  return{chips,plan,ubrat,pokazat,dogruzka,get vid(){return vid},
    komnaty(meta,port){const q={};for(const[k,r]of Object.entries(meta.rooms))q[k]={...r,p:Object.assign([...r.p],{lv:r.lv}),l:port?r.m:r.l};return q},
    // оба этажа квартиры подсвечены на панели лифта
    knopki(b,n){const v=b[DVA.n+1];if(v)v.classList.toggle('on',n===DVA.n)},
    tablo(n){$('#disp').classList.toggle('para',n===DVA.n);return n===DVA.n?`${DVA.n}–${DVA.n+1}`:n},
    rezhim(m){clearTimeout(tm);if(m==='tower'){if(c.flat?.stream)c.flat.soften();me.h=me.hv=0;if(c.flat)c.flat.pol=0;return}if(!c.flat||!c.flat.meta.levels)return;otkryt(c.flat);if(m==='flat'){nv().cur=0;me.h=me.hv=0;svoy=vid=0;knopkiKomnat();risovat();tm=setTimeout(dogruzka,0)}},
    luch:r=>[[r.origin.x,FRONT-r.origin.z,r.origin.y-lev(c.floor)],[r.direction.x,-r.direction.z,r.direction.y]],
    temp(){const t=nv().temp(me.x,me.y,me.path);if(!t)c.say('Открываем верхний этаж…');return t*(c.leaving?1.5:1)},
    // на лестнице смотрим вперёд по маршу: вверх чуть выше, вниз под ноги
    naklon(){if(!dv()||nv().cur!==2)return-.05;const e=me.path&&me.path.find(q=>q[2]!==2),k=e?e[2]===1:Math.cos(me.yaw)>0;return k?.10:-.34},
    // высота глаз идёт за полом с мягкой пружиной; свой уровень на плане включается сам
    vysota(dt){const v=nv(),o=me.h;c.damp(me,'h','hv',v.glaza(me.cx,me.cy,v.cur),.092,6,dt);const z=v.cur===2?(me.h>1.8?1:0):v.cur;if(z!==svoy){svoy=vid=z;knopkiKomnat();risovat()}c.flat.pol=v.cur===1?v.meta.levels[1].z:0;return Math.abs(me.h-o)>.00005},
    srok(ms){if(!dv())return ms;const p=nv().path([me.x,me.y],c.ROOMS.living.p);let d=0;if(p)for(let i=1;i<p.length;i++)d+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return Math.max(ms,d/1.6*1000+6000)}}}
const tochka=(s,d)=>{const R=3;if(s<0){if(s<=-Q)return[-13-d,3+(-Q-s)];const a=-s/R;return[-10-Math.sin(a)*(R+d),3-Math.cos(a)*(R+d)]}if(s<=20)return[s-10,-d];if(s>=20+Q)return[13+d,3+s-20-Q];const a=(s-20)/R;return[10+Math.sin(a)*(R+d),3-Math.cos(a)*(R+d)]};
export {tochka};
