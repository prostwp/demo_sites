import * as T from 'three';
import {makePost,CMP} from './post.js';
import * as DOM from './dannye.js';
import {dva} from './dva.js';
import {zaranee} from './urovni.js';
import {build,makeSky,dome,lev,FLOORS,FRONT,FH,wave,terrace} from './world.js';
import {loadFlat,describe,files,nav,FINISH,picture} from './flat.js';
import {vzglyad} from './vzglyad.js';
const $=s=>document.querySelector(s),B=document.body,cv=$('#c'),touch=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lite=touch||innerWidth<761,weak=lite||SBOY.low||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*t*(t*(t*6-15)+10),V=(x,y,z)=>new T.Vector3(x,y,z);
import {ui,first,tall,flatWide} from './ui.js';
import {grab as fetch} from './svyaz.js';
import {smooth} from './povorot.js';
// нет трёхмерной графики: вместо пустого экрана показываем снимок дома и объяснение
const noGL=e=>{B.dataset.mode='nogl';throw e};let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:lite,powerPreference:'high-performance'})}catch(e){noGL(e)}R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.debug.checkShaderErrors=false;
// видеокарта сбросила страницу. Слушаем с самого начала: сбой бывает и до появления дома. Что делать дальше, решает SBOY в index.html
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();let n;try{if(mode!=='load')n=floor}catch{}SBOY.lost(n)});
let dirty=2;const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,1,9000);
const bar=$('#load i');bar.style.width='6%';
const img=u=>picture('assets/env/'+u+'.webp').then(t=>{t.colorSpace=T.NoColorSpace;t.anisotropy=8;return t},()=>null),wait=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms,null))]);
// небо нужно сразу; город и деревья появятся, когда догрузятся: медленная сеть не держит пустой экран
// вместе с ним описания трёх планировок по 5 КБ: по ним камера летит в квартиру, которая ещё грузится
const META={},metas=()=>Promise.all(Object.keys(DOM.PLANY).map(async k=>META[k]??=await describe('assets/',k))).catch(()=>{});
const [skA,skB]=await Promise.all([wait(img('sky_sun'),7000),wait(img('sky_east'),7000),wait(metas(),7000)]);
const sky=makeSky(R,lite?2048:4096,skA&&skB&&[skA,skB]),W=build(sky,lite);skA&&skA.dispose();skB&&skB.dispose();
const late=Promise.all([img('shore').then(t=>{if(t){W.U.uShore.value=t;W.root.userData.city.visible=true;dirty=2}}),img('plants').then(t=>{if(t){W.U.uPlants.value=t;W.root.userData.plants.visible=true;dirty=2}})]);
const D=dome(sky);S.add(D,W.root);S.environment=null;
// свои шейдеры тоже проходят тонмаппинг, когда рисуем прямо на экран (телефон)
S.traverse(o=>{const m=o.material;if(m&&m.isShaderMaterial){m.uniforms.uCmp=CMP;m.fragmentShader='uniform float uCmp;\n'+m.fragmentShader.replace(/\}\s*$/,'\nif(any(isnan(gl_FragColor))||any(isinf(gl_FragColor)))gl_FragColor=vec4(0.,0.,0.,1.);gl_FragColor.rgb=clamp(gl_FragColor.rgb,0.,40.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}')}});
const post=lite?null:makePost(R);
let VW=0,VH=0,dpr=Math.min(devicePixelRatio||1,lite?1.75:weak?1.25:1.5);
// после сбоя видеокарты просим у неё меньше
if(SBOY.low)dpr=Math.min(dpr,1);
function size(){VW=innerWidth;VH=innerHeight;R.setPixelRatio(dpr);R.setSize(VW,VH,false);if(post)post.size(Math.floor(VW*dpr),Math.floor(VH*dpr));cam.aspect=VW/VH;cam.updateProjectionMatrix();dirty=2}
addEventListener('resize',size);size();
// Данные дома и состав этажей в dannye.js
const fl=DOM.ETAZHI; // этажи, площади и цены в dannye.js

const KIND=DOM.PLANY,kindOf=DOM.plan,finOf=DOM.otdelka;let own=null;
const pl=(n,a,b,c)=>{const d=n%10,h=n%100;return d===1&&h!==11?a:d>1&&d<5&&(h<12||h>14)?b:c},m$=v=>v.toFixed(1).replace('.',',')+'\u00a0млн\u00a0₽';
// ---------- состояние
let mode='load',floor=24,hot=-1,flat=null,NV=null,fin=0,room='living',leaving=false,ROOMS={};
const orb={a:.42,e:.045,ta:.42,te:.045,z:1,tz:1,idle:1,av:0,ev:0,zv:0,dir:1,goal:false},me={x:1.5,y:.7,yaw:0,pitch:0,tyaw:0,tpitch:0,path:null,aim:null,v:0,va:0,vy:0,vp:0,kx:0,ky:0,kxv:0,kyv:0,settle:0,cx:1.5,cy:.7,cvx:0,cvy:0};
// комнаты берём из описания планировки; терраса зависит от этажа, точка обзора стоит у перил
function setRooms(){const meta=META[kindOf(floor)];if(meta.levels){ROOMS=LV.komnaty(meta,VW/VH<.8);return}const n=floor,port=VW/VH<.8,q={};for(const[k,r]of Object.entries(META[kindOf(n)].rooms))q[k]={...r,l:port?r.m:r.l};// От остекления вдоль настила, в сторону мебели и воды.
  q.terrace={n:'Терраса',s:`${terrace(n)} м², вид на ${n<5?'набережную и залив':'залив и город'}`,p:[-7.65,-.62],l:port?[-1,-2.35,.15]:[0,-3.45,.05]};ROOMS=q}
const setMode=m=>{mode=m;B.dataset.mode=m;dirty=2;LV.rezhim(m)};
const HOME={p:[1.5,.75],l:[2.7,6.6,1.18]},wv=(x,y,z)=>V(x,lev(floor)+z,FRONT-y); // координаты квартиры в мир
const up3=V(0,0,0),fw3=V(0,0,0),pt3=V(0,0,0),orbit=(a,e,d,hy)=>V(Math.sin(a)*Math.cos(e)*d,Math.max(4,hy+Math.sin(e)*d),Math.cos(a)*Math.cos(e)*d);
// квартира в два уровня: высота, план, кнопки, догрузка
const LV=dva({me,W,weak,get mode(){return mode},get flat(){return flat},get NV(){return NV},get ROOMS(){return ROOMS},get room(){return room},get floor(){return floor},get leaving(){return leaving},set dirty(v){dirty=v},frame:()=>frame(),compile:o=>compile(lite?[null,probeRT]:[post.rt],o),damp:(...a)=>damp(...a),walk:(...a)=>walk(...a),say:t=>say(t),hush:()=>hush()});
// где на экране земля и верх короны: -1 низ кадра, 1 верх
function ends(p,t,k,a,ys=[0,142]){fw3.copy(t).sub(p).normalize();up3.set(0,1,0).addScaledVector(fw3,-fw3.y).normalize();return ys.map(y=>{pt3.set(Math.sin(a)*12,y,Math.cos(a)*12).sub(p);return pt3.dot(up3)/pt3.dot(fw3)/k})}
// верх карточки на телефоне: выбранный этаж держим над ней
let above=1e9,titleEdge=0;orb.n=floor;orb.nv=0;
const measure=()=>{
  const intro=$('#intro');
  above=$('#card').offsetTop-26;titleEdge=intro.offsetTop+intro.offsetHeight+12;dirty=2;
};
if(window.ResizeObserver){
  const layout=new ResizeObserver(measure);
  layout.observe($('#card'));layout.observe($('#intro'));
}
addEventListener('resize',measure);measure();
function towerCam(o=orb){const port=VW/VH<.8,m=tall.matches,f=port?36:35,k=Math.tan(f*Math.PI/360),span=port?.54:VW/VH<1.25?.74:.85,zk=clamp((1-o.z)*1.5,0,1),hy=lerp(13,lev(floor)+2,zk);
  // камера смотрит ровно, а башню вписываем сдвигом кадра: вертикали не заваливаются, как у архитектурного фотографа.
  // Расстояние берём такое, чтобы дом от земли до короны занимал одну и ту же долю кадра под любым углом
  let d=142/(2*k*span);const g=V(0,13,0);for(let i=0;i<3;i++){const[b,t]=ends(orbit(o.a,o.e,d,13),g,k,o.a);d*=(t-b)/2/span}
  const p=orbit(o.a,o.e,d*o.z,hy),tgt=V(0,hy,0),[b,t]=ends(p,tgt,k,o.a),oy=-(b+t)/2*(1-zk)*VH/2,sel=ends(p,tgt,k,o.a,[lev(2)+(o.n-2)*FH])[0];
  const dy=m?Math.max(oy+VH*.005,(1-sel)*VH/2-above):oy-VH*.012*(1-zk);
  return{p,t:tgt,f,ox:m?0:flatWide.matches?VW*.065:-VW*.05,oy:dy,crown:(1-t)*VH/2-dy}}
function applyTower(){const c=towerCam();B.classList.toggle('close-up',tall.matches?c.crown<titleEdge:flatWide.matches&&orb.z<.85);cam.position.copy(c.p);cam.fov=c.f;cam.near=4;cam.setViewOffset(VW,VH,c.ox,c.oy,VW,VH);cam.lookAt(c.t);cam.updateProjectionMatrix()}
const lookAng=(p,l)=>[Math.atan2(l[0]-p[0],l[1]-p[1]),Math.atan2(l[2]-1.55,Math.hypot(l[0]-p[0],l[1]-p[1]))];
const inFov=()=>VW/VH<.8?74:VW/VH<1.3?66:58;
function applyFlat(){cam.clearViewOffset();cam.position.copy(wv(me.cx,me.cy,1.55+me.h));cam.fov=inFov();cam.near=.06;const c=Math.cos(me.pitch);cam.lookAt(cam.position.x+Math.sin(me.yaw)*c,cam.position.y+Math.sin(me.pitch),cam.position.z-Math.cos(me.yaw)*c);cam.updateProjectionMatrix()}
// ---------- этажи
const btns={};{const g=$('#btns');for(let n=FLOORS;n>=2;n-=2)for(const k of [n,n-1]){if(k<2)continue;const b=document.createElement('button');b.textContent=k;b.setAttribute('aria-label',`Этаж ${k}`);if(!fl[k].free)b.className='sold';b.onmouseenter=()=>hover(k);b.onmouseleave=()=>hover(-1);b.onclick=()=>pick(k);g.append(b);btns[k]=b}}
function hover(n){n=n>0?DOM.baza(n):n;if(n===hot)return;if(btns[hot])btns[hot].classList.remove('hot');hot=n;if(btns[n])btns[n].classList.add('hot');W.U.uHot.value=n>0?n:floor;$('#disp').textContent=LV.tablo(n>0?n:floor);LV.knopki(btns,floor);if(!lite)card(n>0?n:floor);dirty=2}
let shown=0;
let load={k:null,p:0,err:false};const ready=n=>flat&&flat.kind===kindOf(n)&&flat.floor===n;
function card(n){shown=n;const f=fl[n],m=Math.round(lev(n)),k=KIND[kindOf(n)];$('#cf').textContent=`${DOM.imyaEtazha(n)}, ${m} ${pl(m,'метр','метра','метров')} над водой`;$('#ct').textContent=DOM.svobodno(n);$('#cn').textContent=`«${k.n}», ${k.s}`;$('#cp').textContent=f.ours?`${DOM.ploshad(n,terrace(n))}\n${m$(f.mln)}`:'Квартиру на этом этаже можно посмотреть';$('#card').classList.add('on');btn()}
function btn(){const b=$('#enter'),err=load.err&&load.n===floor;b.disabled=shown!==floor;b.textContent=b.disabled?'Нажмите на этаж, чтобы выбрать':err?'Не загрузилась. Повторить':'Зайти в квартиру'}
// На компьютере в памяти до трёх планировок: с половинными картами света это 190 МБ, полные карты есть только у той, куда входят. На слабом две, на телефоне одна
const KEEP=lite?1:weak?2:3,cache=new Map(),busy=new Map();let job=0;const sleep=ms=>new Promise(r=>setTimeout(r,ms)),frame=()=>Promise.race([new Promise(requestAnimationFrame),sleep(120)]);
// шейдеры собираются в фоне и под тот буфер, куда потом рисуем; иначе видеокарта собирает их в момент нажатия и страница встаёт на секунды
// квартира собирает шейдеры по одному новому за кадр: всё сразу давало кадр 40-65 мс в самом начале полёта. При 30 кадрах в секунду (экономия батареи) по два, иначе камера ждала бы у окна. Пока сайт грузится, спешим и собираем разом
const compile=async(rts,o=S)=>{for(const rt of rts){if(o!==S&&window.READY){const L=new Map();o.traverse(m=>{if(m.material)L.set(m.material,m)});let n=R.info.programs.length,t=performance.now();for(const m of L.values()){R.setRenderTarget(rt);R.compile(m,cam,S);R.setRenderTarget(null);if(R.info.programs.length>n||performance.now()-t>3){await (mode==='flat'&&flat?.stream?frame():Promise.race([frame(),sleep(18)]));n=R.info.programs.length;t=performance.now()}}}
  R.setRenderTarget(rt);const c=R.compileAsync(o,cam,S);R.setRenderTarget(null);await wait(c,15000)}},probeRT=lite?new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType}):null;
// повторная просьба о том же этаже присоединяется к уже идущей загрузке, а не отменяет её
let run=null;function need(n){if(run&&run.n===n)return run.p;const r=run={n};r.p=prepare(n).finally(()=>{if(run===r)run=null});return r.p}
// Одну планировку могут ждать несколько вызовов prepare. Вытесняем только после последнего.
function trim(){for(const[q,b]of cache)if(cache.size>(flat?.stream?Math.min(KEEP,2):KEEP)&&q!==flat?.kind&&!busy.get(q)){cache.delete(q);b.stop.abort();b.done.then(x=>x.dispose(),()=>{})}}
// Файлы, шейдеры и видеопамять одной планировки. Готовится один раз, все просьбы присоединяются; от выбранного этажа не зависит
function make(k){let b=cache.get(k);if(b){cache.delete(k);cache.set(k,b);return b}
  b={stop:new AbortController(),net:true};cache.set(k,b);b.done=(async()=>{const hod=META[k].levels&&zaranee(META[k],frame),f=await loadFlat(R,'assets/',k,lite,META[k],p=>{if(!window.READY)bar.style.width=6+p*88+'%'},b.stop.signal);b.net=false;
    f.place(floor);f.finish(own??finOf(floor),1);const sh=compile(lite?[null,probeRT]:[post.rt],f.root);await Promise.all([sh,f.warm(frame,sh)]);await hod;return f})();b.done.catch(()=>{if(cache.get(k)===b)cache.delete(k)});return b}
async function prepare(n){const k=kindOf(n),my=++job,stale=()=>my!==job||kindOf(floor)!==k||mode==='flat'||mode==='fly'&&!(fly&&fly.inward);if(stale())return false;if(flat&&flat.kind===k){if(flat.floor!==floor)use(flat);return true}
  busy.set(k,(busy.get(k)||0)+1);load={k,n,err:false};try{if(!META[k]){await metas();if(!META[k])throw new Error('нет описания')}
    // человек ждёт эту квартиру: заготовки других планировок уступают ей сеть
    for(const[q,b]of cache)if(q!==k&&b.net){cache.delete(q);b.stop.abort()}
    const f=await make(k).done;if(stale())return false;
    if(!f.root.parent){S.add(f.root);f.root.visible=false}if(flat&&flat!==f)flat.root.visible=false;f.place(floor);f.finish(own??finOf(floor),1);
    // отражения гостиной снимаем до входа, по одной грани за кадр; дом в это время продолжает крутиться. Остальные комнаты доснимет цикл кадра
    while(f.glavnoe){if(stale())return false;shootRooms(f);await frame()}if(stale())return false;use(f);if(!post&&!f.seen){f.seen=true;rehearse()}
    load={k,n,err:false};btn();return true}catch(e){if(e.name!=='AbortError')console.warn('квартира',k,e.message);if(my===job){load={k,n,err:true};btn()}return false}finally{busy.set(k,busy.get(k)-1);trim()}}
// репетиция, только без постобработки (телефон): один кадр из квартиры, которого никто не видит. На компьютере она не нужна: шейдеры и карты уже готовы, а лишний полный кадр в полёте заметен. Бывает и в полёте, поэтому камера и этаж возвращаются на место
function rehearse(){const L=ROOMS.living,a=W.U.uOpen.value,k={...me},p=cam.position.clone(),q=cam.quaternion.clone(),{fov,near}=cam,v=cam.view&&{...cam.view};[me.cx,me.cy]=L.p;[me.yaw,me.pitch]=lookAng(L.p,L.l);W.U.uOpen.value=floor;flat.root.visible=true;applyFlat();
  R.render(S,cam);
  flat.root.visible=false;W.U.uOpen.value=a;Object.assign(me,k);cam.position.copy(p);cam.quaternion.copy(q);cam.fov=fov;cam.near=near;cam.view=v;cam.updateProjectionMatrix();draw()}
// этаж на время съёмки открыт, чтобы в окнах отражений был вид, а не фасад
const shootRooms=f=>{const o=W.U.uOpen.value;W.U.uOpen.value=f.floor;const r=f.renew(S);W.U.uOpen.value=o;return r};
function use(f){if(f.kind!==kindOf(floor))return;if(flat&&flat!==f)flat.soften();flat=f;f.place(floor);NV=nav(f.meta,floor);setRooms();chips();plan();const q=own??finOf(floor);if(f.fin!==q)f.finish(q,1);fin=q;otdelki();marks();dirty=2}
function pick(n){if(mode==='fly'||mode==='flat'){$('#rng').value=floor;return}n=DOM.baza(clamp(n,2,FLOORS));LV.knopki(btns,n);if(btns[floor])btns[floor].classList.remove('on');floor=n;btns[n].classList.add('on');$('#rng').value=n;$('#disp').textContent=LV.tablo(n);W.U.uHot.value=n;card(n);orb.idle=Math.max(orb.idle,0);orb.goal=false;soon();dirty=2}
// этаж выбран и на нём остановились: готовим квартиру заранее. Неудачную загрузку сами не повторяем, для этого есть кнопка
let sT;const thrift=()=>!!(navigator.connection&&(navigator.connection.saveData||/2g|3g/.test(navigator.connection.effectiveType||''))),soon=()=>{clearTimeout(sT);if(!window.READY||thrift())return;sT=setTimeout(()=>{if(mode==='tower'&&!ready(floor)&&!(load.err&&load.n===floor))need(floor);ahead()},600)};
// Пока человек смотрит на дом: сначала полные карты выбранной квартиры, потом планировки соседних этажей. Нажал «Зайти» или взялся за дом, и всё лишнее ждёт
let looking=false;async function ahead(){if(looking||thrift())return;looking=true;try{for(;;){await sleep(900);while(mode==='tower'&&(dn||run))await sleep(300);if(mode!=='tower'||document.hidden||load.err)return;
    if(ready(floor)&&flat.stream)return;
    if(!weak&&ready(floor)&&!flat.meta.levels&&flat.full<flat.meta.groups.length){const f=flat;await f.sharpen(frame,()=>flat===f&&mode!=='fly');continue}
    const k=[kindOf(Math.min(FLOORS,floor+1)),kindOf(Math.max(2,floor-1)),'c','b','a'].find(k=>!cache.has(k)&&META[k]&&!(lite&&fetched.has(k)));if(!k||cache.size>=KEEP&&!lite)return;
    if(lite){fetched.add(k);for(const u of files('assets/',k,META[k]))await fetch(u,{priority:'low'}).then(r=>r.blob());if(fetched.size>1)return}else await make(k).done}}catch{}finally{looking=false}}
const fetched=new Set();
$('#rng').oninput=e=>pick(+e.target.value);$('#up').onclick=()=>pick(floor+1);$('#dn').onclick=()=>pick(floor-1);
function placeCard(){if(tall.matches||flatWide.matches||mode!=='tower')return;const n=shown||floor,right=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),p=V(0,lev(n)+1.6,0).addScaledVector(right,17).project(cam),x=(p.x*.5+.5)*VW,y=(-p.y*.5+.5)*VH,ln=clamp(VW*.035,26,64),c=$('#card');c.style.setProperty('--ln',ln+'px');c.style.transform=`translate(${Math.min(x+ln,VW-(VH<500?428:450)).toFixed(1)}px,${clamp(y-34,20,VH-290).toFixed(1)}px)`}
// ---------- полёт
// Одна гладкая кривая. Оставшееся расстояние убывает по экспоненте: вблизи камера сама идёт медленнее, на глаз скорость ровная.
let fly=null;const soft=t=>{t=clamp(t,0,1);return t*t*t*t*(35+t*(-84+t*(70-20*t)))},near=(a,b)=>{let d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d};
const M4=new T.Matrix4(),UP=V(0,1,0),quat=(p,t)=>new T.Quaternion().setFromRotationMatrix(M4.lookAt(p,t,UP));
// Скругление двух лучей по длине дуги. Касательная плавно меняет угол, на концах кривизна нулевая.
function bend(p,u,v,w,wide=false){
  const n=96,arc=[V(0,0,0)],a=Math.acos(clamp(u.dot(v),-1,1)),axis=u.clone().cross(v).normalize();
  // На облёте почти круговая дуга с плавным входом и выходом по 6% длины.
  const ramp=t=>t<.06?t*t/.12:t-.03;
  for(let i=0;i<n;i++){const t=i/(n-1),k=wide?(t<.5?ramp(t)/.94:1-ramp(1-t)/.94):t*t*(3-2*t);
    arc.push(arc[i].clone().add(u.clone().applyAxisAngle(axis,a*k)))}
  const k=u.clone().add(v).length()*w/arc[n].length(),start=p.clone().addScaledVector(u,-w);
  for(const q of arc)q.multiplyScalar(k).add(start);
  // Кубический сплайн, снаружи продолжаем обе прямые.
  arc.unshift(start.clone().addScaledVector(u,-k));arc.push(arc[n+1].clone().addScaledVector(v,k));
  return{len:n*k,at:d=>{const x=clamp(d/k,0,n),i=Math.min(n-1,Math.floor(x)),t=x-i,r=1-t;
    return arc[i].clone().multiplyScalar(r*r*r/6).addScaledVector(arc[i+1],(4-6*t*t+3*t*t*t)/6).addScaledVector(arc[i+2],(4-6*r*r+3*r*r*r)/6).addScaledVector(arc[i+3],t*t*t/6)}}
}
import {planters,edge} from './world.js';
function flight(inward){
  // Точка B учитывает весь выбег по орбите, включая быстрый бросок.
  const spin=inward?Math.abs(orb.av):0,a0=near(0,orb.a);
  const J=inward&&(spin||orb.ev||orb.zv)?Math.min(.45,1.15/spin):0,shift=Math.min(J,.01/Math.abs(orb.zv));
  const a1=near(0,a0+J*orb.av),e1=clamp(orb.e+shift*orb.ev,-.05,.34),z1=clamp(orb.z+shift*orb.zv,.42,1);
  const A=towerCam(),B=J?towerCam({...orb,a:a1,e:e1,z:z1}):A;
  const L=ROOMS.living||HOME,end=wv(...L.p,1.55),qEnd=quat(end,wv(...L.l)),rail=wv(end.x,.12-wave(end.x+10,floor),1.55);
  // От окна наружу: прямая до перил, диагональ, при необходимости срезаем угол со стороны камеры.
  const delta=B.p.clone().sub(rail),dy=delta.y;delta.y=0;
  const az=Math.atan2(delta.x,delta.z),side=ease(clamp((Math.abs(a1)-.9)/.67,0,1)),back=ease(clamp((Math.abs(a1)-1.57)/1.57,0,1));
  // На зуме оставляем больше места для дуги перед фасадом.
  const dirX=Math.sign(az),zoom=ease(clamp((1-z1)/.55,0,1)),extend=1.35*back*zoom;
  rail.z+=extend;delta.z-=extend;
  // Проекция коробки кашпо на нормаль к траектории. Запас включает скругление у перил.
  let beta=Math.min(Math.abs(az),.94);
  for(const s of planters(floor)){
    if(s>20)continue;
    const [x,z,r]=edge(s,floor,.36),dx=dirX*(x-rail.x),dz=z-rail.z;
    if(dx<0)continue;
    while(beta>0&&dx*Math.cos(beta)-dz*Math.sin(beta)-1.1*Math.abs(Math.cos(r-dirX*beta))-.6*Math.abs(Math.sin(r-dirX*beta))<1.34)beta-=.01;
  }
  const angle=dirX*beta,u=V(Math.sin(angle),0,Math.cos(angle));
  // Для круговой дуги расстояние до угла равно R*tan(θ/2). Учитываем ещё
  // плавные края дуги и уточняем направление касательной из B.
  const straight=43-21*back,tail=delta.clone().addScaledVector(u,-straight),v=V(0,0,0);
  const base=Math.min(40,tail.length()*.45),arc=Math.max(back,side*zoom);
  let w=base;
  if(arc)for(let i=0;i<12;i++){
    v.copy(tail).addScaledVector(u,-w).normalize();
    const theta=Math.acos(clamp(u.dot(v),-1,1));
    w=lerp(base,25*(Math.tan(theta/2)+theta*.038),arc)}
  const D=straight+w,corner=rail.clone().addScaledVector(u,D);
  tail.addScaledVector(u,-w);v.copy(tail).normalize();
  const turn=bend(corner,u,v,w,true),run=straight+turn.len+tail.length()-w,slope=dy/run,h=Math.hypot(1,slope);
  const dir=u.clone().setY(slope).normalize(),out=V(0,0,1),r=2.25,lip=bend(rail,out,dir,r),inside=rail.z-end.z-r;
  const far=inside+lip.len+run*h-r,R0=7+side*9,K=Math.log1p(far/R0),T_=(inward?3.1:2.7)+side*(inward?.8:.65)+back*(inward?.9:.8);
  const path=d=>{if(d<inside)return end.clone().addScaledVector(out,d);
    d-=inside;if(d<lip.len)return lip.at(d);
    const x=(d-lip.len+r)/h,b=x-D+w;
    const pos=b<0?rail.clone().addScaledVector(u,x):b<turn.len?turn.at(b):corner.clone().addScaledVector(v,w+b-turn.len);
    return pos.setY(rail.y+slope*x)};
  // Интеграл плавного разгона и торможения с ровной серединой.
  const ramp=(t,w)=>t<=0?0:t>=w?t-w/2:w*(t/w)**3*(1-t/w/2);
  const glide=(t,w)=>(ramp(t,w)-ramp(t-1+w,w))/(1-w);
  const start=new T.Euler().setFromQuaternion(quat(A.p,A.t),'YXZ'),finish=new T.Euler().setFromQuaternion(qEnd,'YXZ');
  // На повороте ведём взгляд с упреждением, середина доворота — на траверзе башни.
  const heading=lerp(angle,dirX*.94,back),yaw=a1+near(a1,heading),da=near(a1,start.y);
  // Наклон и зум считаем в плоскости конечного азимута, до поворота камеры.
  const eps=1e-6,C=J?towerCam({...orb,a:a1,e:orb.e+eps*orb.ev,z:orb.z+eps*orb.zv}):A;
  const dp=A.p.clone().applyAxisAngle(UP,-da).sub(B.p);
  const dv=C.p.clone().sub(B.p).sub(dp).multiplyScalar(shift/eps).add(dp);
  const pitchV=J?(new T.Euler().setFromQuaternion(quat(C.p,C.t),'YXZ').x-start.x)/eps:0;
  const mid=.36+.07*Math.log(delta.length()/280),focus=V(end.x,end.y,FRONT-5);
  // Вертикальная координата стекла до сдвига кадра, в пикселях от центра вверх.
  const glass=wv(1.5,0,1.55),local=V(0,0,0),inv=new T.Quaternion(),fEnd=inFov();
  const project=(p,q,f)=>{local.subVectors(glass,p).applyQuaternion(inv.copy(q).invert());return local.multiplyScalar(-VH/(2*local.z*Math.tan(f*Math.PI/360)))};
  const yStart=project(A.p,quat(A.p,A.t),A.f).y+A.oy;
  const tilt=-Math.atan(slope),rot=new T.Euler(0,0,0,'YXZ'),fade=.58-.12*side-.03*back+.025*(1-side)*ease(clamp((Math.abs(angle)-.55)/.3,0,1));
  // Одна затухающая поправка для позиции и взгляда. В начале производная
  // равна -1/J, на конце и скорость, и ускорение поправки равны нулю.
  const decay=clamp(1.5-spin,0,1),k=2+ease(clamp((spin-1.5)/1.8,0,1)),release=k*J;
  const residual=u=>u>=1?0:(1-u)**3*(1+(3-k)*u+2*u*u*decay);
  const rampTime=.32-.08*side,span=.52+(.06+.06*(1-z1))*back;
  const pose=t=>{const s=t*T_,g=glide(t,rampTime),d=R0*Math.expm1(K*(1-g)),pos=path(d);
    const j=s<release?residual(s/release):0,drift=da*j;
    if(j){
      const h=shift===J?j:residual(s/(k*shift));
      pos.addScaledVector(dp,h).addScaledVector(dv,h*(1-h)).applyAxisAngle(UP,drift)}
    // С набором угла уже сокращаем радиус, чтобы дом не отдалялся при броске.
    if(spin&&s<.9){const scale=1-.02*(da*(1-j))**2*(1-ease(s/.9));pos.x*=scale;pos.z*=scale}
    const aim=glide(clamp(t/.4,0,1),.38),round=glide(clamp((t-mid)/span+.5,0,1),.29-.025*back);
    const room=glide(clamp(1-(1-t)/fade,0,1),.35-.04*back);
    const pitch=Math.atan2(focus.y-pos.y,Math.hypot(focus.x-pos.x,focus.z-pos.z));
    const y=lerp(a1,yaw,lerp(aim,round,side))+(finish.y-heading)*room+drift;
    const x0=pitchV?start.x+pitchV*(t*T_-ramp(t*T_,.32)):start.x,x=lerp(lerp(x0,lerp(pitch,tilt,.33*back),aim),finish.x,room);
    const q=new T.Quaternion().setFromEuler(rot.set(x,y,0)),w=soft((g-.12*(1-back))/(.8-.33*back)),f=lerp(A.f,fEnd,w);
    // Ведём окно в центр вместе со взглядом, перед стеклом плавно отпускаем кадр.
    const lock=soft((d-4)/11),win=lock?project(pos,q,f):local.set(0,0,0);
    const ox=A.ox*(1-aim)+(.25+.36*back)*side*aim*lock*win.x,oy=(yStart*(1-aim)-win.y)*lock;
    return{pos,q,g,w,o:{f,ox,oy}}};
  const p0=cam.position.clone(),q0=cam.quaternion.clone(),s0=pose(inward?0:1);
  return{release,pose,a1,e1,z1,t:0,T:calm?.01:T_,inward,dp:p0.sub(s0.pos),dq:q0.multiply(s0.q.clone().invert()),v0:orb.a}}
// Камера трогается сразу. Квартира догружается в пути: пока её нет, фасад закрыт, а у окна камера сбавляет ход и ждёт
async function enter(){if(mode!=='tower')return;const n=floor,k=kindOf(n);if(!META[k]){load={k,n,err:false};btn();await metas();if(mode!=='tower'||floor!==n)return;if(!META[k]){load={k,n,err:true};btn();return}}
  sT&&clearTimeout(sT);hover(-1);W.U.uHot.value=-1;setRooms();me.path=null;me.settle=0;me.done=null;me.kx=me.ky=me.kxv=me.kyv=0;leaving=false;applyTower();orb.goal=false;const f=fly=flight(true);setMode('fly');$('#card').classList.remove('on');
  // у окна, в 20 м от стекла
  const w=wv(1.5,0,1.55);f.hold=.95;for(let t=.3;t<.95;t+=.01)if(f.pose(t).pos.distanceTo(w)<20){f.hold=t;break}
  f.v=1;f.s=f.wait=f.glow=0;f.got=ready(n);if(!f.got)need(n).then(ok=>{if(fly!==f)return;if(ok&&ready(n))f.got=true;else f.back=true})}
// Окна этажа зажигаются изнутри: свет нарастает, под ним фасад сменяется настоящей квартирой, свет гаснет. Пока квартира в пути, окна тихо дышат
const veil=new T.Mesh(new T.PlaneGeometry(20,3.24),new T.ShaderMaterial({uniforms:{uCmp:CMP,uA:{value:0}},transparent:true,depthWrite:false,vertexShader:'varying vec2 vU;void main(){vU=vec2(uv.x*20.,uv.y*3.24);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float uCmp,uA;varying vec2 vU;void main(){float x=abs(fract(vU.x/1.6825+.5)-.5)*1.6825,w=fwidth(vU.x),m=1.-smoothstep(.035,.035+w*1.2,x);m=max(m,1.-smoothstep(.06,.06+fwidth(vU.y),min(vU.y,3.24-vU.y)));
float r=vU.x/5.,g=.72+.28*sin(floor(r)*2.4+1.),f=1.+.07*sin(vU.x*21.)*(1.-smoothstep(.1,.4,w));vec3 c=vec3(1.25,.80,.46)*g*f*mix(.55,1.1,smoothstep(0.,3.,vU.y));c=mix(c,vec3(.05,.04,.035),m*clamp(.09/w,.25,1.));gl_FragColor=vec4(c,uA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));veil.renderOrder=6;veil.visible=false;S.add(veil);
const light=a=>{veil.visible=a>.003;veil.material.uniforms.uA.value=a;veil.position.copy(wv(0,-.28,1.6))};
const reveal=()=>{W.U.uOpen.value=floor;flat.root.visible=true};
// Скорость полёта вдоль пути: 1 обычная, 0 стоим, меньше нуля летим назад к дому
function pace(f,dt){f.s+=dt;let want=1,lag=.45;
  if(f.back){want=-Math.min(1,(f.t+.004)/.09);if(f.t<.12)lag=.12}
  else if(!f.shown){want=clamp((f.hold-f.t)/.1,0,1);lag=want<1?.12:.45;if(calm)want=f.v=0;if(want<.15&&!cache.get(kindOf(floor))?.net&&(f.wait+=dt)>15){f.back=true;load={k:kindOf(floor),n:floor,err:true}}}
  f.v+=(want-f.v)*(1-Math.exp(-dt/lag));
  if(f.got&&!f.back){if(calm&&!f.shown){f.glow=0;f.shown=true;f.v=1;reveal()}else if(!f.shown){f.glow=Math.min(1,f.glow+dt/.32);if(f.glow===1){f.shown=true;reveal()}}else f.glow=Math.max(0,f.glow-dt/.8)}
  else f.glow+=((f.back?0:soft(f.s-.6)*(.20-.13*Math.cos(f.s*2.6)))-f.glow)*(1-Math.exp(-dt/.25));
  light(f.shown?f.glow*f.glow*(3-2*f.glow):f.glow);return dt/f.T*f.v}
// выход: сначала к окну, потом наружу. Пока идёт выход, мышь и клавиши его не сбивают, а по таймеру полёт начнётся в любом случае
function leave(then){if(mode!=='flat'||leaving)return;VZ.stop();leaving=true;const L=ROOMS.living;let gone=false;const go=()=>{if(gone||mode!=='flat')return;gone=true;clearTimeout(tm);me.path=null;me.settle=0;me.done=null;orb.tz=orb.z;orb.ta=orb.a;orb.te=orb.e;orb.av=orb.ev=orb.zv=0;applyFlat();fly=flight(false);fly.then=typeof then==='function'?then:null;setMode('fly');leaving=false},tm=setTimeout(go,LV.srok(14000));keys.clear();me.free=false;if(Math.hypot(me.x-L.p[0],me.y-L.p[1])>.5)walk(L.p,go,L.l);else go()}
const Q1=new T.Quaternion(),level=new T.Euler(0,0,0,'YXZ');
function stepFly(dt){const f=fly;f.t=clamp(f.t+(f.inward?pace(f,dt):dt/f.T),0,1);const s=f.pose(f.inward?f.t:1-f.t),r=1-soft(f.t/.4);
  cam.position.copy(s.pos).addScaledVector(f.dp,r);cam.quaternion.copy(s.q);
  if(r&&Math.abs(f.dq.w)<1-1e-12){level.setFromQuaternion(cam.quaternion.premultiply(Q1.identity().slerp(f.dq,r)));level.z=0;cam.quaternion.setFromEuler(level)}
  cam.near=clamp(cam.position.distanceTo(wv(1.5,0,1.5))*.06,.06,4);const w=s.w;cam.fov=s.o.f;cam.setViewOffset(VW,VH,s.o.ox,s.o.oy,VW,VH);cam.updateProjectionMatrix();expo(w);f.near=cam.position.distanceTo(wv(1.5,0,1.5))<34;
  $('#alt b').textContent=Math.max(0,Math.round(cam.position.y-1.55*w));W.U.uNear.value=1-soft((s.g-.05)/.5);dirty=2;
  // не загрузилась: камера вернулась туда, откуда вылетела
  if(f.back&&f.t<.0025){fly=null;light(0);orb.av=orb.ev=orb.zv=0;orb.ta=orb.a;orb.te=orb.e;orb.tz=orb.z;orb.idle=0;expo(0);W.U.uNear.value=1;setMode('tower');W.U.uHot.value=floor;card(floor);return}
  if(f.t>=1){fly=null;light(0);if(f.inward){orb.a=orb.ta=f.a1;orb.e=f.e1;orb.z=f.z1;orb.av=orb.ev=orb.zv=0;orb.te=orb.e;orb.tz=orb.z;cam.clearViewOffset();const L=ROOMS.living;[me.x,me.y]=L.p;[me.cx,me.cy]=L.p;me.cvx=me.cvy=0;[me.yaw,me.pitch]=lookAng(L.p,L.l);me.tyaw=me.yaw;me.tpitch=me.pitch;me.vy=me.vp=me.v=0;setMode('flat');setRoom('living');VZ.start(flat.meta.povorot,VW/VH<.8);if(!flat.stream&&!weak&&!thrift()){const q=flat;setTimeout(()=>q.sharpen(frame,()=>flat===q),700)}say(touch?'Ведите пальцем, чтобы осмотреться. Нажмите на пол, чтобы подойти':'Тяните мышью, чтобы осмотреться. Нажмите на пол, чтобы подойти')}
    else{W.U.uOpen.value=-1;W.U.uNear.value=1;flat.root.visible=false;orb.a=orb.ta;setMode('tower');pick(floor);if(f.then)f.then()}}}
const expo=k=>{R.toneMappingExposure=lerp(1.12,.86,k);if(post)post.strength=lerp(.34,.13,k)};
// ---------- квартира
const where=(x,y)=>{if(NV.urovni)return NV.komnata(x,y,NV.shag(x,y));if(y<0)return'terrace';for(const k in ROOMS){const r=ROOMS[k].r;if(r&&x>r[0]&&x<r[1]&&y>r[2]&&y<r[3])return k}return'living'};let rT;
function setRoom(r){room=r;flat?.stream?.focus(r);const q=ROOMS[r];const set=()=>{$('#rk').textContent=`${DOM.imyaEtazha(floor)}, «${KIND[flat.kind].n}», ${fl[floor].m2} м²`;$('#rt').textContent=q.n;$('#rp').textContent=q.s;$('#room').classList.remove('sw')};clearTimeout(rT);if(!calm&&mode==='flat'&&$('#rt').textContent&&$('#rt').textContent!==q.n){$('#room').classList.add('sw');rT=setTimeout(set,240)}else set();document.querySelectorAll('#chips button').forEach(b=>{const on=b.dataset.r===r;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(on&&$('#chips').scrollWidth>$('#chips').clientWidth)$('#chips').scrollTo({left:b.offsetLeft-60,behavior:calm?'instant':'smooth'})});offer()}
// пружина без перелёта: скорость поворота и шага меняется непрерывно
const damp=(o,x,v,target,time,max,dt)=>{const w=2/time,e=Math.exp(-w*dt),d0=clamp(o[x]-target,-max*time,max*time),t=o[x]-d0,k=(o[v]+w*d0)*dt;o[v]=(o[v]-w*k)*e;o[x]=t+(d0+k)*e};
function round(p){for(let n=0;n<3;n++){const q=[p[0]];for(let i=1;i<p.length-1;i++){const[a,b,c]=[p[i-1],p[i],p[i+1]],cut=(m,e)=>{const d=Math.hypot(m[0]-e[0],m[1]-e[1]),k=Math.min(.25,.45/d);return[m[0]+(e[0]-m[0])*k,m[1]+(e[1]-m[1])*k]},x=cut(b,a),y=cut(b,c),mid=[(x[0]+y[0])/2,(x[1]+y[1])/2];NV.free(...mid)&&NV.los(q.at(-1),x)&&NV.los(x,y)&&NV.los(y,c)?q.push(x,y):q.push(b)}q.push(p.at(-1));p=q}return p}
function walk(to,done,look){VZ.stop();let p=NV.path([me.x,me.y],to);if(!p)return;p=p.gotov?p:round(p);p.shift();me.path=p;me.done=done;me.aim=look||null;me.free=false;dirty=2;if(calm&&(!NV.urovni||NV.verh)){if(NV.urovni&&p.length){const [x,y,z]=p.at(-1);NV.cur=z;me.h=NV.vys(x,y,z);me.hv=0;me.cx=x;me.cy=y;me.cvx=me.cvy=0}[me.x,me.y]=p.at(-1)||[me.x,me.y];me.path=[]}}
const VZ=vzglyad(me,calm);for(const e of['pointerdown','wheel','keydown','touchstart'])addEventListener(e,()=>VZ.stop(),{capture:true,passive:true});
function stepWalk(dt){let act=VZ.shag(dt);let time=.09,max=14;
  if(me.path){act=true;let rest=0,px=me.x,py=me.y;for(const q of me.path){rest+=Math.hypot(q[0]-px,q[1]-py);[px,py]=q}
    let head=null;if(me.path.length&&rest>1.3){let a=1.7,tx=me.x,ty=me.y;for(const q of me.path){const d=Math.hypot(q[0]-tx,q[1]-ty);if(d>a){tx+=(q[0]-tx)/d*a;ty+=(q[1]-ty)/d*a;break}a-=d;[tx,ty]=q}head=Math.atan2(tx-me.x,ty-me.y)}
    if(!me.free){time=.6;max=2.1;if(me.aim){const[a,b]=lookAng([me.x,me.y],me.aim);if(head===null||rest<2.2){me.tyaw=me.yaw+near(me.yaw,a);me.tpitch=b;time=.65}else{me.tyaw=me.yaw+near(me.yaw,head);me.tpitch=LV.naklon()}}else if(head!==null&&rest>1.6){me.tyaw=me.yaw+near(me.yaw,head);me.tpitch=lerp(me.pitch,LV.naklon(),.5)}}
    // пока смотрим в другую сторону, идём медленнее: сначала поворот, потом шаг
    const turn=head===null||me.free?0:Math.abs(near(me.yaw,head)),want=Math.min(NV.urovni?LV.temp()*1.6:3.7,rest*1.6)*(1-.72*soft((turn-.5)/1.5));damp(me,'v','va',want,.3,14,dt);me.v=Math.max(.02,Math.min(me.v,rest*2.8+.02));
    let s=me.v*dt;while(me.path.length&&s>0){const q=me.path[0],d=Math.hypot(q[0]-me.x,q[1]-me.y);if(d<=s){[me.x,me.y]=q;me.path.shift();s-=d}else{me.x+=(q[0]-me.x)/d*s;me.y+=(q[1]-me.y)/d*s;s=0}}
    const r=where(me.x,me.y);if(r!==room)setRoom(r);
    if(!me.path.length||rest<.012){me.path=null;me.v=me.va=0;me.settle=me.free?0:1;if(me.aim&&!me.free){const[a,b]=lookAng([me.x,me.y],me.aim);me.tyaw=me.yaw+near(me.yaw,a);me.tpitch=b}}}
  if(me.settle&&!me.path){time=.65;max=2.1;if(Math.abs(me.tyaw-me.yaw)+Math.abs(me.tpitch-me.pitch)<.03){me.settle=0;const f=me.done;me.done=null;if(f){f();return true}}}
  let mx=0,my=0;if(keys.size&&!leaving){if(keys.has('w'))my++;if(keys.has('s'))my--;if(keys.has('a'))mx--;if(keys.has('d'))mx++}
  if(mx||my){me.path=null;me.settle=0}const stride=NV.urovni&&NV.cur===2?2.45:3.2;damp(me,'kx','kxv',mx*stride,.2,14,dt);damp(me,'ky','kyv',my*stride,.2,14,dt);
  if(Math.abs(me.kx)+Math.abs(me.ky)>.01){act=true;const c=Math.cos(me.yaw),n=Math.sin(me.yaw),dx=(n*me.ky+c*me.kx)*dt,dy=(c*me.ky-n*me.kx)*dt;if(NV.free(me.x+dx,me.y))me.x+=dx;if(NV.free(me.x,me.y+dy))me.y+=dy;const r=where(me.x,me.y);if(r!==room)setRoom(r)}
  // камера идёт за точкой маршрута с лёгкой инерцией: на изломах пути нет толчка
  if(Math.hypot(me.x-me.cx,me.y-me.cy)>1){me.cx=me.x;me.cy=me.y;me.cvx=me.cvy=0}else{const ox=me.cx,oy=me.cy;damp(me,'cx','cvx',me.x,.18,14,dt);damp(me,'cy','cvy',me.y,.18,14,dt);if(Math.abs(me.cx-ox)+Math.abs(me.cy-oy)>.00005)act=true}
  if(NV.urovni&&LV.vysota(dt))act=true;const o=me.yaw,q=me.pitch;damp(me,'yaw','vy',me.tyaw,time,max,dt);damp(me,'pitch','vp',me.tpitch,time,max,dt);if(Math.abs(me.yaw-o)+Math.abs(me.pitch-q)>.00005)act=true;return act}
// четверть оборота по кнопке или стрелке
const turnBy=k=>{orb.ta=(orb.goal?orb.ta:orb.a)+k*Math.PI/4;orb.goal=true;orb.idle=0;orb.dir=k;dirty=2};
// Вращение дома. Рука ведёт цель, дом идёт за ней; отпустили, и он катится с той же скоростью и гаснет. Сам дом медленно вращается всегда: с первого кадра, при наведении и после выбора этажа. Рука раскручивает сильнее, потом он сам возвращается к медленному ходу.
const SPIN=.105;function spin(dt){orb.idle+=dt;if(orb.hold)damp(orb,'a','av',orb.ta,.07,14,dt);else if(orb.goal){damp(orb,'a','av',orb.ta,.45,9,dt);if(Math.abs(orb.ta-orb.a)<.002&&Math.abs(orb.av)<.004)orb.goal=false}
  else{const rest=lite?1-soft((orb.idle-120)/4):1,want=calm||dn?0:orb.dir*SPIN*soft((orb.idle+.25)/1.1)*rest,k=Math.exp(-dt/.8);orb.a+=want*dt+(orb.av-want)*.8*(1-k);orb.av=want+(orb.av-want)*k;orb.ta=orb.a}
  const t=orb.hold?.07:.3;damp(orb,'e','ev',orb.te,t,9,dt);damp(orb,'z','zv',orb.tz,.28,9,dt);
  // дом поднимается к выбранному этажу плавно
  if(calm)orb.n=floor;else damp(orb,'n','nv',floor,.2,99,dt);
  return Math.abs(orb.av)+Math.abs(orb.ev)+Math.abs(orb.zv)+Math.abs(orb.nv)>.0004}
const keys=new Set(),KM={KeyW:'w',ArrowUp:'w',KeyS:'s',ArrowDown:'s',KeyA:'a',KeyD:'d'};
addEventListener('keydown',e=>{if($('#dlg').open||e.metaKey||e.ctrlKey)return;const inp=e.target===$('#rng');if(mode==='flat'){if(leaving)return;if(KM[e.code]){keys.add(KM[e.code]);e.preventDefault()}if(e.code==='ArrowLeft')me.tyaw-=.22;if(e.code==='ArrowRight')me.tyaw+=.22;if(e.code==='Escape')leave();dirty=2}else if(mode==='tower'&&!inp){if(e.code==='ArrowUp')pick(floor+1);if(e.code==='ArrowDown')pick(floor-1);if(e.code==='ArrowLeft')turnBy(-1);if(e.code==='ArrowRight')turnBy(1);if(e.code==='Enter'&&e.target===B){if(hot>0&&hot!==floor)pick(hot);enter()}}});
addEventListener('keyup',e=>keys.delete(KM[e.code]));addEventListener('blur',()=>keys.clear());
// ---------- указатель
const ray=new T.Raycaster(),nd=new T.Vector2(),ring=new T.Mesh(new T.RingGeometry(.13,.165,48),new T.MeshBasicMaterial({color:new T.Color(2,1.6,1.4),transparent:true,opacity:.85,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.visible=false;ring.renderOrder=6;S.add(ring);W.pick.updateMatrixWorld();
const cast=e=>{nd.set(e.clientX/VW*2-1,1-e.clientY/VH*2);cam.updateMatrixWorld();ray.setFromCamera(nd,cam)};
const floorHit=e=>{cast(e);const h=ray.intersectObject(W.pick)[0];return h?DOM.baza(W.floorOf(h.faceIndex)):-1};
const groundHit=e=>{cast(e);if(NV.urovni)return NV.luch(...LV.luch(ray.ray));const o=ray.ray.origin,d=ray.ray.direction;if(d.y>-.05)return null;const t=(lev(floor)-o.y)/d.y,x=o.x+d.x*t,y=FRONT-(o.z+d.z*t);if(x<-10||x>10||y<-6.6||y>7.7)return null;
  // точку за стеной не видно, туда не идём
  return NV.seen([me.x,me.y],[x,y])?[x,y]:null};
let dn=null,pts=new Map(),pinch=0;
cv.addEventListener('pointerdown',e=>{if(e.button)return;cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);dn={x:e.clientX,y:e.clientY,m:0,t:performance.now(),vx:0};cv.classList.add('drag');if(pts.size===2){const[a,b]=[...pts.values()];dn.m=99;pinch=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}});
cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(p&&dn){const dx=e.clientX-p.clientX,dy=e.clientY-p.clientY;pts.set(e.pointerId,e);if(pts.size===2){const[a,b]=[...pts.values()],q=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(mode==='tower')orb.tz=clamp(orb.tz*pinch/q,.42,1);pinch=q;dn.m=99;dirty=2;return}
    dn.m+=Math.abs(dx)+Math.abs(dy);if(dn.m<6)return;if(mode==='tower'){orb.ta=clamp(orb.ta-dx*Math.max(.0046,4.6/VW),orb.a-1.1,orb.a+1.1);orb.te=clamp(orb.te+dy*.0022,-.05,.34);orb.idle=0;orb.hold=true;orb.goal=false}else if(mode==='flat'&&!leaving){const k=cam.fov/VH*Math.PI/180*1.25;me.tyaw-=dx*k;me.tpitch=clamp(me.tpitch+dy*k,-.9,.8);me.free=true;me.settle=0;me.vx=dx*k}dirty=2;return}
  if(touch)return;if(mode==='tower'){const n=floorHit(e);hover(n);cv.classList.toggle('pt',n>0)}else if(mode==='flat'){const g=groundHit(e);if(g&&NV.free(...g)){ring.position.copy(wv(g[0],g[1],.03+(g[3]||0)));ring.visible=true}else ring.visible=false;cv.classList.toggle('pt',ring.visible);dirty=2}});
const up=e=>{const was=dn;if(was&&was.m>=6&&mode==='flat'&&!leaving&&me.vx)me.tyaw-=clamp(me.vx*7,-.5,.5);me.vx=0;pts.delete(e.pointerId);if(!pts.size){cv.classList.remove('drag');dn=null;if(orb.hold){orb.hold=false;orb.idle=0;if(Math.abs(orb.av)>.15)orb.dir=Math.sign(orb.av)}}if(e.type!=='pointerup'||e.button||!was||was.m>=6)return;if(mode==='tower'){const n=floorHit(e);if(n>0){if(DOM.baza(n)===floor)enter();else pick(n)}}else if(mode==='flat'&&!leaving){const g=groundHit(e);if(g){const q=NV.near(...g);if(q&&Math.hypot(q[0]-g[0],q[1]-g[1])<(g[1]<0?9:1.4))walk(q)}hush()}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>{if(mode==='tower'&&!dn)hover(-1);ring.visible=false;dirty=2});
cv.addEventListener('wheel',e=>{e.preventDefault();if(mode==='tower'){orb.tz=clamp(orb.tz*(1+e.deltaY*.0011),.42,1);orb.idle=0}else if(mode==='flat'&&!leaving){me.path=null;me.settle=0;me.ky=clamp(me.ky-e.deltaY*.012,-2.1,2.1)}dirty=2},{passive:false});
// ---------- интерфейс квартиры
function chips(){if(flat.meta.levels)return LV.chips();LV.ubrat();const c=$('#chips');c.innerHTML='';for(const r of['living','kitchen','bed','kid','bath','terrace']){if(!ROOMS[r])continue;const b=document.createElement('button');b.textContent=ROOMS[r].n;b.dataset.r=r;b.onclick=()=>{if(leaving)return;walk(ROOMS[r].p,null,ROOMS[r].l);hush()};c.append(b)}}
const otdelki=()=>[...$('#fin').children].forEach((c,j)=>{const o=flat.meta.gost?.otdelki?.[j]||FINISH[j];c.lastChild.textContent=o.name;c.title=o.name;c.setAttribute('aria-label','Отделка: '+o.name);c.firstChild.style.background=`conic-gradient(${o.sw[0]} 0 33%,${o.sw[1]} 0 66%,${o.sw[2]} 0)`}),imyaOtdelki=i=>(flat.meta.gost?.otdelki?.[i]||FINISH[i]).name;
const marks=()=>[...$('#fin').children].forEach((c,j)=>{c.classList.toggle('on',fin===j);c.setAttribute('aria-pressed',fin===j)});
FINISH.forEach((f,i)=>{const b=document.createElement('button');b.innerHTML=`<i style="background:conic-gradient(${f.sw[0]} 0 33%,${f.sw[1]} 0 66%,${f.sw[2]} 0)"></i><span>${f.name}</span>`;b.setAttribute('aria-label','Отделка: '+f.name);b.title=f.name;b.onclick=()=>{if(mode!=='flat'||leaving)return;fin=own=i;flat.finish(i);marks();if(getComputedStyle(b.lastChild).display==='none')say(`Отделка «${imyaOtdelki(i)}»`,2000);dirty=2};$('#fin').append(b)});
$('#tl').onclick=()=>turnBy(-1);$('#tr').onclick=()=>turnBy(1);$('#enter').onclick=enter;$('#out').onclick=()=>leave();
// ближайший этаж, где такая же планировка свободна
const twin=()=>{for(let d=1;d<FLOORS;d++)for(const n of[floor+d,floor-d])if(fl[n]&&fl[n].ours&&kindOf(n)===kindOf(floor))return n;return 0};
function offer(){const sold=!fl[floor].ours,n=sold?twin():0,w=$('#want');U.cost.textContent=sold?'Продана':m$(fl[floor].mln);w.disabled=sold&&!n;if(n)w.innerHTML=`<b>Посмотреть на\u00a0${n}\u00a0этаже</b> <small>${m$(fl[n].mln)}</small>`;else w.textContent=sold?'Нет свободных квартир':'Хочу эту квартиру'}
// та же планировка на другом этаже: экран темнеет, и мы уже там, в той же точке и с той же отделкой
function moveTo(n){if(!n||mode!=='flat'||leaving)return;leaving=true;keys.clear();hush();U.shade(()=>{leaving=false;if(mode!=='flat')return;btns[floor].classList.remove('on');floor=orb.n=n;btns[n].classList.add('on');$('#rng').value=n;$('#disp').textContent=n;own??=fin;use(flat);W.U.uOpen.value=n;
  me.path=me.done=null;me.settle=0;[me.x,me.y]=NV.near(me.x,me.y);me.cx=me.x;me.cy=me.y;me.cvx=me.cvy=me.kx=me.ky=0;setRoom(where(me.x,me.y));dirty=3;say(`Вы на ${n}-м этаже`,2600)})}
$('#want').onclick=()=>{if(mode!=='flat'||leaving)return;if(!fl[floor].ours){moveTo(twin());return}
  $('#sum').innerHTML='';for(const[k,v]of[['Этаж',DOM.nomer(floor)],['Планировка',`${KIND[flat.kind].n}, ${KIND[flat.kind].s}`],['Площадь',DOM.ploshad(floor,terrace(floor))],['Отделка',imyaOtdelki(fin)],['Цена',m$(fl[floor].mln)]]){const a=document.createElement('dt'),b=document.createElement('dd');a.textContent=k;b.textContent=v;$('#sum').append(a,b)}$('#dlg form').reset();$('#tel').setCustomValidity('');keys.clear();$('#dlg').classList.remove('done');$('#tel').setCustomValidity('');$('#dlg').showModal()};
$('#dlg').addEventListener('close',()=>{$('#tel').value='';dirty=2});
$('#dlg .x').onclick=()=>$('#dlg').close();$('#tel').oninput=e=>e.target.setCustomValidity('');
$('#dlg form').onsubmit=e=>{e.preventDefault();const t=$('#tel'),d=t.value.replace(/\D/g,'');if(d.length<10||d.length>15||!/^\s*\+?[\d\s()–-]+$/.test(t.value)){t.setCustomValidity('Введите телефон полностью, например +7 900 123-45-67');t.reportValidity();return}t.value='';$('#dlg').classList.add('done');$('#dlg .ok').focus()};
let hT;const say=(t,ms=5200)=>{const h=$('#hint');h.textContent=t;h.classList.add('on');clearTimeout(hT);hT=setTimeout(hush,ms)},hush=()=>$('#hint').classList.remove('on');
let youEl;function plan(){if(flat.meta.levels){youEl=LV.plan();return}const s=$('#plan svg'),M=flat.meta,n=flat.floor,N='http://www.w3.org/2000/svg';s.innerHTML='';const el=(t,a)=>{const e=document.createElementNS(N,t);for(const k in a)e.setAttribute(k,a[k]);s.append(e);return e},r=(x0,x1,y0,y1,f,o=1,rx=0)=>el('rect',{x:x0,y:-y1,width:x1-x0,height:y1-y0,fill:f,opacity:o,rx});
  let d='M-10 0';for(let x=-10;x<=10.01;x+=.5)d+=`L${x} ${(wave(Math.min(20,x+10),n)-.1).toFixed(2)}`;el('path',{d:d+'L10 0Z',fill:'#ffc9b8',opacity:.17});r(-10,10,0,7.6,'#fff4ea',.10);
  for(const o of[...M.obst.filter(o=>!(Math.abs(o[1]-o[0]-1)<.011&&Math.abs(o[3]-o[2]-1)<.011)),...NV.pots])r(...o,'#fff4ea',.30,.12);
  if(flat.kind==='a')el('path',{d:'M.35-3.55m-1.95-.35a1.95 1.95 0 0 1 3.9 0',fill:'none',stroke:'#fff4ea','stroke-opacity':.3,'stroke-width':.9,'stroke-linecap':'round'});
  for(const o of M.walls)r(...o,'#fff4ea',.95);// комната за закрытой дверью: закрашена, как на планах закрашивают чужое
  for(const o of NV.rooms)r(...o,'#120f16',.72);
  el('path',{d:'M-10 0H.4M2.6 0H10',stroke:'#ffc9b8','stroke-width':.12});
  youEl=el('g',{});youEl.innerHTML='<path d="M0 0L-1.5-2.7A3.1 3.1 0 0 1 1.5-2.7Z" fill="#ffc9b8" opacity=".55"/><circle r=".42" fill="#ffc9b8"/>';
  s.onclick=e=>{if(leaving)return;const m=s.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);if(NV.rooms.some(o=>p.x>o[0]&&p.x<o[1]&&-p.y>o[2]&&-p.y<o[3])){say('Эта комната в показ не входит',2600);return}walk(NV.near(p.x,-p.y));hush()}}
// ---------- связь с ui.js
const U=ui({btns,top:FLOORS,calm,floor:()=>floor,mode:()=>mode,fly:()=>fly,leaving:()=>leaving,leave,enter,pick,shut(){W.U.uOpen.value=-1;if(flat)flat.root.visible=false}});
// телефон повернули в полёте: путь считаем заново под новый экран, время полёта и направление те же
const turned=smooth(cam);addEventListener('resize',()=>{if(mode!=='fly'||!fly)return;measure();setRooms();turned.keep();const{pose,release,a1,e1,z1}=flight(fly.inward);Object.assign(fly,{pose,release,a1,e1,z1})});
// ---------- цикл
let flatIdle=0;
const wakeFlat=()=>{flatIdle=0};
for(const name of ['pointerdown','pointermove','wheel','keydown','resize','visibilitychange'])
  addEventListener(name,wakeFlat,{passive:true});
let odd=false,sdt=1/60,last=performance.now(),slow=0,fr=0,cut=null,fixed=false;
function draw(){W.root.userData.sort(cam.position);if(flat&&flat.fire&&flat.root.visible)flat.fire.pre(R,cam,mode==='flat'?NV.seen:null);W.U.uPx.value=2*Math.tan(cam.fov*Math.PI/360)/(VH*dpr);if(!lite&&flat&&flat.root.visible&&(mode==='flat'||mode==='fly'&&fly&&fly.near))flat.reflect(S,cam,W.root,VW*dpr,VH*dpr);if(post)post.render(S,cam);else R.render(S,cam)}
let resz=false;function loop(now){requestAnimationFrame(loop);if(resz){resz=false;size()}const raw=(now-last)/1000;last=now;sdt=raw>.06?Math.min(raw,.05):sdt*.8+raw*.2;const dt=sdt;let act=false;
  // под открытой формой картинка стоит, видеокарта отдыхает
  if(SBOY.dead||$('#dlg').open)return;
  if(mode==='fly'){stepFly(dt);if(fly)turned.apply(dt,(fly.back?fly.t:1-fly.t)*fly.T,VW,VH);else turned.reset();act=true}
  else if(mode==='tower'){if(spin(dt)||dirty){applyTower();act=true}}
  else if(mode==='flat'){if(stepWalk(dt)||dirty){applyFlat();act=true;youEl&&youEl.setAttribute('transform',`translate(${me.x.toFixed(2)} ${(-me.y).toFixed(2)}) rotate(${(me.yaw*180/Math.PI).toFixed(1)})`)}}
  flat?.fire?.step(dt,cam,mode==='flat'?NV.seen:null);
  if(flat&&flat.tick(dt))act=true;else if(flat&&flat.pending&&(!flat.stream||flat.verhGotov&&!flat.stream.busy)&&(mode==='flat'?!act:mode==='tower'?!dn&&flat.floor===floor:false)&&shootRooms(flat))dirty=2;odd=!odd;
  flatIdle=mode==='flat'&&!act&&!dirty&&!keys.size&&!me.path?flatIdle+dt:0;
  const restFlat=flatIdle>=60&&!flat?.fire?.inView;
  const son=mode==='tower'&&!lite&&orb.idle>60||restFlat;
  if(!(son&&odd)&&(act||dirty>0||!lite&&!calm&&(mode==='tower'||restFlat||odd)||(lite||calm)&&mode==='flat'&&flat.fire&&flat.fire.due(now,cam,NV.seen))){W.U.uTime.value+=Math.min(.05,!son&&(act||mode==='tower')?dt:dt*2);draw();dirty=Math.max(0,dirty-1);placeCard();
    // слабая видеокарта: ступенькой снижаем плотность пикселей. Не помогло, значит дело не в ней (айфон в режиме экономии сам держит 30 кадров): возвращаем чёткость
    if(act&&raw<.2&&!run&&!looking&&mode!=='fly'){slow=slow*.95+Math.min(raw,.04)*.05;if(++fr>50&&slow>.0192&&!fixed){if(cut&&slow>cut.s*.92){dpr=cut.d;fixed=true;resz=true}else if(dpr>.85){cut={s:slow,d:dpr};dpr=Math.max(.8,dpr*.82);resz=true}fr=0;slow=.016}}}}
if(post)await post.warm();await compile([post?post.rt:null]);
pick(first(FLOORS,24));orb.n=floor;orb.idle=2;if(!calm)orb.av=SPIN;setMode('tower');requestAnimationFrame(loop);
// показная квартира 24 этажа греется заранее, остальные грузятся по нажатию
// город и деревья пришли после съёмки отражений: переснимем, когда камера встанет
late.then(()=>{for(const b of cache.values())b.done.then(f=>f.stale(),()=>{})});
need(floor).then(ok=>{bar.style.width='100%';$('#load').style.opacity=0;card(shown||floor);dirty=2;window.READY=ok?1:2;if(!ready(floor)&&!(load.err&&load.n===floor))soon();else if(ok)ahead()});
addEventListener('resize',()=>{if(META[kindOf(floor)])setRooms()});
window.DBG={VZ,LV,DOM,get room(){return room},veil,post,setDpr:d=>{dpr=d;size()},spin,turnBy,cache,draw,towerCam,need,kindOf,fl,step:stepWalk,mk:d=>{applyTower();return flight(d)},orb,me,cam,pick,enter,leave,walk,get ROOMS(){return ROOMS},get floor(){return floor},get mode(){return mode},get fly(){return fly},get flat(){return flat},R,NV:()=>NV,W,set dirty(v){dirty=v},calls:()=>R.info.render,applyFlat};
