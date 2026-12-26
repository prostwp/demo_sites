import * as T from 'three';
import {makePost} from './post.js';
import {build,makeSky,dome,lev,FLOORS,FRONT,FH,wave,terrace} from './world.js';
import {loadFlat,nav,FINISH,picture} from './flat.js';
const $=s=>document.querySelector(s),B=document.body,cv=$('#c'),touch=matchMedia('(pointer:coarse)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lite=touch||innerWidth<761,weak=lite||(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*t*(t*(t*6-15)+10),V=(x,y,z)=>new T.Vector3(x,y,z);
// нет трёхмерной графики: вместо пустого экрана показываем снимок дома и объяснение
const noGL=e=>{B.dataset.mode='nogl';throw e};let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:lite,powerPreference:'high-performance'})}catch(e){noGL(e)}R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.debug.checkShaderErrors=false;
let dirty=2;const S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,1,9000);
const bar=$('#load i');bar.style.width='6%';
const img=u=>picture('assets/env/'+u+'.webp').then(t=>{t.colorSpace=T.NoColorSpace;t.anisotropy=8;return t},()=>null),wait=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms,null))]);
// небо нужно сразу; город и деревья появятся, когда догрузятся: медленная сеть не держит пустой экран
const [skA,skB]=await Promise.all([wait(img('sky_sun'),7000),wait(img('sky_east'),7000)]);
const sky=makeSky(R,lite?2048:4096,skA&&skB&&[skA,skB]),W=build(sky,lite);skA&&skA.dispose();skB&&skB.dispose();
const late=Promise.all([Promise.all([img('city_a'),img('city_b')]).then(([a,b])=>{if(a&&b){W.U.uCa.value=a;W.U.uCb.value=b;W.root.userData.city.visible=true;dirty=2}}),img('plants').then(t=>{if(t){W.U.uPlants.value=t;W.root.userData.plants.visible=true;dirty=2}})]);
const D=dome(sky);S.add(D,W.root);S.environment=null;
// свои шейдеры тоже проходят тонмаппинг, когда рисуем прямо на экран (телефон)
S.traverse(o=>{const m=o.material;if(m&&m.isShaderMaterial)m.fragmentShader=m.fragmentShader.replace(/\}\s*$/,'\nif(any(isnan(gl_FragColor))||any(isinf(gl_FragColor)))gl_FragColor=vec4(0.,0.,0.,1.);gl_FragColor.rgb=clamp(gl_FragColor.rgb,0.,40.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}')});
const post=lite?null:makePost(R);
let VW=0,VH=0,dpr=Math.min(devicePixelRatio||1,lite?1.75:weak?1.25:1.6);
function size(){VW=innerWidth;VH=innerHeight;R.setPixelRatio(dpr);R.setSize(VW,VH,false);if(post)post.size(Math.floor(VW*dpr),Math.floor(VH*dpr));cam.aspect=VW/VH;cam.updateProjectionMatrix();dirty=2}
addEventListener('resize',size);size();
// ---------- данные концепта: 4 квартиры на этаже, показная выходит на реку
const rnd=n=>{const s=Math.sin(n*91.7+4.1)*4375.5;return s-Math.floor(s)},free=n=>Math.floor(rnd(n)*5)%5,price=n=>Math.round((226+n*3.4)*150/100)/10,fl={};for(let n=2;n<=FLOORS;n++)fl[n]={free:free(n)>3?1:free(n),ours:free(n)>0};fl[24]={free:2,ours:true};
// планировки чередуются по этажам, последние четыре этажа отданы пентхаусам; отделка у соседних этажей тоже разная
const KIND={a:{n:'С библиотекой',s:'1 спальня'},b:{n:'Семейная',s:'2 спальни'},c:{n:'Пентхаус',s:'1 спальня, рояль и камин'}},kindOf=n=>n>=33?'c':n%2?'b':'a',finOf=n=>n===24?0:n>=33?[2,0,1,2][n-33]:(n*5+(n>>1))%3;let own=null;
const pl=(n,a,b,c)=>{const d=n%10,h=n%100;return d===1&&h!==11?a:d>1&&d<5&&(h<12||h>14)?b:c},m$=v=>v.toFixed(1).replace('.',',')+'\u00a0млн\u00a0₽';
// ---------- состояние
let mode='load',floor=24,hot=-1,flat=null,NV=null,fin=0,room='living',leaving=false,queued=0,ROOMS={};
const orb={a:.42,e:.045,ta:.42,te:.045,z:1,tz:1,idle:1,av:0,ev:0,zv:0,dir:1,goal:false},me={x:1.5,y:.7,yaw:0,pitch:0,tyaw:0,tpitch:0,path:null,aim:null,v:0,va:0,vy:0,vp:0,kx:0,ky:0,kxv:0,kyv:0,settle:0,cx:1.5,cy:.7,cvx:0,cvy:0};
// комнаты берём из описания планировки; терраса зависит от этажа, точка обзора стоит у перил
function setRooms(){const n=flat.floor,port=VW/VH<.8,q={};for(const[k,r]of Object.entries(flat.meta.rooms))q[k]={...r,l:port?r.m:r.l};const x=2.3;q.terrace={n:'Терраса',s:`${terrace(n)} м², вид на ${n<5?'парк':'реку и город'}`,p:[x,-(wave(x+10,n)-.78)],l:port?[-11,-20,n<5?.6:-1.6]:[-7.5,-21,n<5?.6:-2.4]};ROOMS=q}
const setMode=m=>{mode=m;B.dataset.mode=m;dirty=2};
const HOME={p:[1.5,.75],l:[2.7,6.6,1.18]},wv=(x,y,z)=>V(x,lev(floor)+z,FRONT-y); // координаты квартиры в мир
const up3=V(0,0,0),fw3=V(0,0,0),pt3=V(0,0,0),orbit=(a,e,d,hy)=>V(Math.sin(a)*Math.cos(e)*d,Math.max(4,hy+Math.sin(e)*d),Math.cos(a)*Math.cos(e)*d);
// где на экране земля и верх короны: -1 низ кадра, 1 верх
function ends(p,t,k,a){fw3.copy(t).sub(p).normalize();up3.set(0,1,0).addScaledVector(fw3,-fw3.y).normalize();return[0,142].map(y=>{pt3.set(Math.sin(a)*12,y,Math.cos(a)*12).sub(p);return pt3.dot(up3)/pt3.dot(fw3)/k})}
function towerCam(o=orb){const port=VW/VH<.8,m=VW<761,f=port?36:35,k=Math.tan(f*Math.PI/360),span=port?.54:VW/VH<1.25?.74:.85,zk=clamp((1-o.z)*1.5,0,1),hy=lerp(13,lev(floor)+2,zk);
  // камера смотрит ровно, а башню вписываем сдвигом кадра: вертикали не заваливаются, как у архитектурного фотографа.
  // Расстояние берём такое, чтобы дом от земли до короны занимал одну и ту же долю кадра под любым углом
  let d=142/(2*k*span);const g=V(0,13,0);for(let i=0;i<3;i++){const[b,t]=ends(orbit(o.a,o.e,d,13),g,k,o.a);d*=(t-b)/2/span}
  const p=orbit(o.a,o.e,d*o.z,hy),tgt=V(0,hy,0),[b,t]=ends(p,tgt,k,o.a);
  return{p,t:tgt,f,ox:m?0:VH<500?VW*.065:-VW*.05,oy:-(b+t)/2*(1-zk)*VH/2+(m?VH*(.005+Math.max(0,11-floor)*.022):-VH*.012*(1-zk))}}
function applyTower(){const c=towerCam();cam.position.copy(c.p);cam.fov=c.f;cam.near=4;cam.setViewOffset(VW,VH,c.ox,c.oy,VW,VH);cam.lookAt(c.t);cam.updateProjectionMatrix()}
const lookAng=(p,l)=>[Math.atan2(l[0]-p[0],l[1]-p[1]),Math.atan2(l[2]-1.55,Math.hypot(l[0]-p[0],l[1]-p[1]))];
const inFov=()=>VW/VH<.8?74:VW/VH<1.3?66:58;
function applyFlat(){cam.clearViewOffset();cam.position.copy(wv(me.cx,me.cy,1.55));cam.fov=inFov();cam.near=.06;const c=Math.cos(me.pitch);cam.lookAt(cam.position.x+Math.sin(me.yaw)*c,cam.position.y+Math.sin(me.pitch),cam.position.z-Math.cos(me.yaw)*c);cam.updateProjectionMatrix()}
// ---------- этажи
const btns={};{const g=$('#btns');for(let n=FLOORS;n>=2;n-=2)for(const k of [n,n-1]){if(k<2)continue;const b=document.createElement('button');b.textContent=k;b.setAttribute('aria-label',`Этаж ${k}`);if(!fl[k].free)b.className='sold';b.onmouseenter=()=>hover(k);b.onmouseleave=()=>hover(-1);b.onclick=()=>pick(k);g.append(b);btns[k]=b}}
function hover(n){if(n===hot)return;if(btns[hot])btns[hot].classList.remove('hot');hot=n;if(btns[n])btns[n].classList.add('hot');W.U.uHot.value=n>0?n:floor;$('#disp').textContent=n>0?n:floor;if(n>0&&!lite)card(n);else if(!lite)card(floor);dirty=2}
let shown=0;
let load={k:null,p:0,err:false};const ready=n=>flat&&flat.kind===kindOf(n)&&flat.floor===floor;
function card(n){shown=n;const f=fl[n],m=Math.round(lev(n)),k=KIND[kindOf(n)];$('#cf').textContent=`${n} этаж, ${m} ${pl(m,'метр','метра','метров')} над рекой`;$('#ct').textContent=f.free?`${f.free} из 4 ${pl(f.free,'свободна','свободны','свободны')}`:'Всё продано';$('#cn').textContent=`«${k.n}», ${k.s}`;$('#cp').textContent=f.ours?`150\u00a0м² и терраса ${terrace(n)}\u00a0м²\n${m$(price(n))}`:'Квартиру на этом этаже можно посмотреть';$('#card').classList.add('on');btn()}
function btn(){const b=$('#enter'),err=load.err&&load.k===kindOf(floor);b.disabled=false;b.textContent=err?'Не загрузилась. Повторить':queued?`Открываем… ${Math.round(load.p*100)}%`:'Зайти в квартиру';b.setAttribute('aria-busy',!!queued)}
// квартиры загружаются по одной планировке; в памяти держим две на компьютере и одну на телефоне
const cache=new Map();let job=0;const frame=()=>Promise.race([new Promise(requestAnimationFrame),new Promise(r=>setTimeout(r,120))]);
// шейдеры собираются в фоне и под тот буфер, куда потом рисуем; иначе видеокарта собирает их в момент нажатия и страница встаёт на секунды
const compile=async(rts,o=S)=>{for(const rt of rts){R.setRenderTarget(rt);const c=R.compileAsync(o,cam,S);R.setRenderTarget(null);await wait(c,15000)}},probeRT=lite?new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType}):null;
// повторная просьба о том же этаже присоединяется к уже идущей загрузке, а не отменяет её
let run=null;function need(n){if(run&&run.n===n)return run.p;const r=run={n};r.p=prepare(n).finally(()=>{if(run===r)run=null});return r.p}
async function prepare(n){const k=kindOf(n),my=++job;if(flat&&flat.kind===k){if(flat.floor!==n)use(flat);return true}load={k,p:0,err:false};try{let f=cache.get(k);if(!f){f=loadFlat(R,'assets/',k,lite,weak,p=>{if(load.k===k){load.p=p;if(!window.READY)bar.style.width=6+p*88+'%';if(queued)btn()}}).then(async f=>{f.place(n);f.finish(own??finOf(n),1);await compile(lite?[null,probeRT]:[post.rt],f.root);await f.warm(frame);return f});cache.set(k,f);f.catch(()=>cache.delete(k))}f=await f;if(my!==job)return false;await wait(late,4000);if(my!==job||mode==='fly'||mode==='flat')return false;
    cache.delete(k);cache.set(k,Promise.resolve(f));if(!f.root.parent){S.add(f.root);f.root.visible=false}if(flat&&flat!==f)flat.root.visible=false;f.place(floor);f.finish(own??finOf(floor),1);
    // отражения снимаем до входа, по комнате за кадр; дом в это время продолжает крутиться
    while(f.pending){if(my!==job||mode==='fly'||mode==='flat')return false;shootRooms(f);await frame()}if(my!==job||mode==='fly'||mode==='flat')return false;use(f);if(!f.seen){f.seen=true;rehearse()}
    for(const[q,p]of[...cache])if(cache.size>(lite?1:2)&&q!==k){cache.delete(q);p.then(x=>x!==flat&&x.dispose())}load.p=1;return true}catch(e){console.warn('квартира',k,e.message);if(my===job){load={k,p:0,err:true};queued=0;btn()}return false}}
// репетиция: один кадр из квартиры, тут же закрытый кадром дома. Видеокарта заранее готовит всё, что понадобится у окна
function rehearse(){const L=ROOMS.living,a=W.U.uOpen.value,k={...me};[me.cx,me.cy]=L.p;[me.yaw,me.pitch]=lookAng(L.p,L.l);W.U.uOpen.value=floor;flat.root.visible=true;applyFlat();if(post)flat.reflect(S,cam,W.root,VW*dpr,VH*dpr);if(post)post.render(S,cam);else R.render(S,cam);flat.root.visible=false;W.U.uOpen.value=a;Object.assign(me,k);applyTower();draw()}
// этаж на время съёмки открыт, чтобы в окнах отражений был вид, а не фасад
const shootRooms=f=>{const o=W.U.uOpen.value;W.U.uOpen.value=f.floor;const r=f.renew(S);W.U.uOpen.value=o;return r};
function use(f){flat=f;f.place(floor);NV=nav(f.meta,floor);setRooms();chips();plan();const q=own??finOf(floor);if(f.fin!==q)f.finish(q,1);fin=q;marks();dirty=2}
function pick(n){n=clamp(n,2,FLOORS);if(btns[floor])btns[floor].classList.remove('on');floor=n;btns[n].classList.add('on');$('#rng').value=n;$('#disp').textContent=n;W.U.uHot.value=n;queued=0;card(n);orb.idle=-5;orb.goal=false;soon();dirty=2}
// этаж выбран и на нём остановились: готовим квартиру заранее, вход будет без ожидания
let sT;const soon=()=>{clearTimeout(sT);if(!window.READY||navigator.connection&&navigator.connection.saveData)return;sT=setTimeout(()=>{if(mode==='tower'&&!queued&&!ready(floor))need(floor)},600)};
$('#rng').oninput=e=>pick(+e.target.value);$('#up').onclick=()=>pick(floor+1);$('#dn').onclick=()=>pick(floor-1);
function placeCard(){if(lite&&VW<761||mode!=='tower')return;const n=shown||floor,right=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),p=V(0,lev(n)+1.6,0).addScaledVector(right,17).project(cam),x=(p.x*.5+.5)*VW,y=(-p.y*.5+.5)*VH,ln=clamp(VW*.035,26,64),c=$('#card');c.style.setProperty('--ln',ln+'px');c.style.transform=`translate(${Math.min(x+ln,VW-(VH<500?428:450)).toFixed(1)}px,${clamp(y-34,20,VH-240).toFixed(1)}px)`}
// ---------- полёт
// Одна гладкая кривая. Оставшееся расстояние убывает по экспоненте: вблизи камера сама идёт медленнее, на глаз скорость ровная.
let fly=null;const soft=t=>{t=clamp(t,0,1);return t*t*t*t*(35+t*(-84+t*(70-20*t)))},near=(a,b)=>{let d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d};
const M4=new T.Matrix4(),UP=V(0,1,0),quat=(p,t)=>new T.Quaternion().setFromRotationMatrix(M4.lookAt(p,t,UP));
function flight(inward){const a0=near(0,orb.a),J=.45,v0=inward?[orb.av*J,orb.ev*J,orb.zv*J]:[0,0,0],a1=clamp(a0,-.5,.62),turn=Math.abs(a0+v0[0]-a1),L=ROOMS.living||HOME,end=wv(...L.p,1.55),endT=wv(...L.l),qEnd=quat(end,endT),y=lev(floor),R0=7,far=towerCam().p.distanceTo(end),K=Math.log((far+R0)/R0);
  const T_=(inward?6.6:5.6)+turn*1.15,wait=turn>.05?turn*1.75/T_:0;
  // t: 0 у дома, 1 в квартире
  const S5=t=>{t=clamp(t,0,1);return t*t*t*(t*(t*6-15)+10)};
  const pose=t=>{const m=clamp((t-wait)/(1-wait),0,1),g=S5(m)*.8+m*m*(3-2*m)*.2,run=1-Math.exp(-t*T_/J),o={...orb,a:a0+v0[0]*run+(a1-a0-v0[0])*S5(t/Math.max(.45,wait+.3)),e:orb.e+v0[1]*run,z:orb.z+v0[2]*run},A=towerCam(o);
    const left=((far+R0)*Math.exp(-K*g)-R0)/far,u=1-clamp(left,0,1),v=1-u,y1=lerp(A.p.y,y+3,S5(g*1.6));
    // вбок сходимся раньше, чем вперёд: к окну камера подходит уже прямо и ей не надо доворачивать у самого стекла
    const lat=Math.pow(v,1.0+1.1*u),pos=V(end.x+(A.p.x-end.x)*lat,lerp(y1,end.y,S5((g-.35)/.6)),end.z+(A.p.z-end.z)*v);
    const aim=A.t.clone().lerp(V(1.6,y+1.6,FRONT-12),S5(g*1.35));aim.y=lerp(A.t.y,y+1.6,S5(g*1.6));const q=quat(pos,aim).slerp(qEnd,S5((g-.12)/.86));return{pos,q,g,o:A}};
  const p0=cam.position.clone(),q0=cam.quaternion.clone(),s0=pose(inward?0:1);
  return{pose,a1,t:0,T:calm?.01:T_,inward,dp:p0.sub(s0.pos),dq:q0.multiply(s0.q.clone().invert()),v0:orb.a}}
async function enter(){if(mode!=='tower')return;const n=floor;if(!ready(n)){queued=n;btn();if(!await need(n))return;if(queued!==n||floor!==n||mode!=='tower')return}queued=0;btn();
  sT&&clearTimeout(sT);hover(-1);W.U.uHot.value=-1;W.U.uOpen.value=floor;flat.root.visible=true;me.path=null;me.settle=0;me.done=null;me.kx=me.ky=me.kxv=me.kyv=0;leaving=false;applyTower();orb.goal=false;fly=flight(true);setMode('fly');$('#card').classList.remove('on')}
// выход: сначала к окну, потом наружу. Пока идёт выход, мышь и клавиши его не сбивают, а по таймеру полёт начнётся в любом случае
function leave(then){if(mode!=='flat'||leaving)return;leaving=true;const L=ROOMS.living;let gone=false;const go=()=>{if(gone||mode!=='flat')return;gone=true;clearTimeout(tm);me.path=null;me.settle=0;me.done=null;orb.z=orb.tz=1;orb.ta=orb.a;orb.te=orb.e;orb.av=orb.ev=orb.zv=0;applyFlat();fly=flight(false);fly.then=typeof then==='function'?then:null;setMode('fly');leaving=false},tm=setTimeout(go,14000);keys.clear();me.free=false;if(Math.hypot(me.x-L.p[0],me.y-L.p[1])>.5)walk(L.p,go,L.l);else go()}
const Q1=new T.Quaternion();
function stepFly(dt){const f=fly;f.t=Math.min(1,f.t+dt/f.T);const s=f.pose(f.inward?f.t:1-f.t),r=1-soft(f.t/.4);
  cam.position.copy(s.pos).addScaledVector(f.dp,r);cam.quaternion.copy(s.q).premultiply(Q1.identity().slerp(f.dq,r));
  cam.near=clamp(cam.position.distanceTo(wv(1.5,0,1.5))*.06,.06,4);const w=soft((s.g-.12)/.8);cam.fov=lerp(s.o.f,inFov(),w);const c=1-soft(s.g/.75);cam.setViewOffset(VW,VH,s.o.ox*c,s.o.oy*c,VW,VH);cam.updateProjectionMatrix();expo(w);f.near=cam.position.distanceTo(wv(1.5,0,1.5))<34;
  $('#alt b').textContent=Math.max(0,Math.round(cam.position.y-1.55*w));W.U.uNear.value=1-soft((s.g-.05)/.5);dirty=2;
  if(f.t>=1){fly=null;if(f.inward){orb.a=orb.ta=f.a1;orb.av=orb.ev=orb.zv=0;orb.te=orb.e;orb.tz=orb.z;cam.clearViewOffset();const L=ROOMS.living;[me.x,me.y]=L.p;[me.cx,me.cy]=L.p;me.cvx=me.cvy=0;[me.yaw,me.pitch]=lookAng(L.p,L.l);me.tyaw=me.yaw;me.tpitch=me.pitch;me.vy=me.vp=me.v=0;setMode('flat');setRoom('living');say(touch?'Ведите пальцем, чтобы осмотреться. Нажмите на пол, чтобы подойти':'Тяните мышью, чтобы осмотреться. Нажмите на пол, чтобы подойти')}
    else{W.U.uOpen.value=-1;W.U.uNear.value=1;flat.root.visible=false;orb.a=orb.ta;setMode('tower');pick(floor);if(f.then)f.then()}}}
const expo=k=>{R.toneMappingExposure=lerp(1.12,.86,k);if(post)post.strength=lerp(.34,.13,k)};
// ---------- квартира
const where=(x,y)=>{if(y<0)return'terrace';for(const k in ROOMS){const r=ROOMS[k].r;if(r&&x>r[0]&&x<r[1]&&y>r[2]&&y<r[3])return k}return'living'};let rT;
function setRoom(r){room=r;const q=ROOMS[r];const set=()=>{$('#rk').textContent=`${floor} этаж, «${KIND[flat.kind].n}», 150 м²`;$('#rt').textContent=q.n;$('#rp').textContent=q.s;$('#room').classList.remove('sw')};clearTimeout(rT);if(mode==='flat'&&$('#rt').textContent&&$('#rt').textContent!==q.n){$('#room').classList.add('sw');rT=setTimeout(set,240)}else set();document.querySelectorAll('#chips button').forEach(b=>{const on=b.dataset.r===r;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(on&&$('#chips').scrollWidth>$('#chips').clientWidth)$('#chips').scrollTo({left:b.offsetLeft-60,behavior:'smooth'})});const sold=!fl[floor].ours;$('#want').textContent=sold?'Продана. Где есть такая?':'Хочу эту квартиру'}
// пружина без перелёта: скорость поворота и шага меняется непрерывно
const damp=(o,x,v,target,time,max,dt)=>{const w=2/time,e=Math.exp(-w*dt),d0=clamp(o[x]-target,-max*time,max*time),t=o[x]-d0,k=(o[v]+w*d0)*dt;o[v]=(o[v]-w*k)*e;o[x]=t+(d0+k)*e};
function round(p){for(let n=0;n<3;n++){const q=[p[0]];for(let i=1;i<p.length-1;i++){const[a,b,c]=[p[i-1],p[i],p[i+1]],cut=(m,e)=>{const d=Math.hypot(m[0]-e[0],m[1]-e[1]),k=Math.min(.25,.45/d);return[m[0]+(e[0]-m[0])*k,m[1]+(e[1]-m[1])*k]},x=cut(b,a),y=cut(b,c),mid=[(x[0]+y[0])/2,(x[1]+y[1])/2];NV.free(...mid)&&NV.los(q.at(-1),x)&&NV.los(x,y)&&NV.los(y,c)?q.push(x,y):q.push(b)}q.push(p.at(-1));p=q}return p}
function walk(to,done,look){let p=NV.path([me.x,me.y],to);if(!p)return;p=round(p);p.shift();me.path=p;me.done=done;me.aim=look||null;me.free=false;dirty=2;if(calm){[me.x,me.y]=p.at(-1)||[me.x,me.y];me.path=[]}}
function stepWalk(dt){let act=false;let time=.16,max=9;
  if(me.path){act=true;let rest=0,px=me.x,py=me.y;for(const q of me.path){rest+=Math.hypot(q[0]-px,q[1]-py);[px,py]=q}
    let head=null;if(me.path.length&&rest>1.3){let a=1.7,tx=me.x,ty=me.y;for(const q of me.path){const d=Math.hypot(q[0]-tx,q[1]-ty);if(d>a){tx+=(q[0]-tx)/d*a;ty+=(q[1]-ty)/d*a;break}a-=d;[tx,ty]=q}head=Math.atan2(tx-me.x,ty-me.y)}
    if(!me.free){time=1.05;max=1.02;if(me.aim){const[a,b]=lookAng([me.x,me.y],me.aim);if(head===null||rest<2.2){me.tyaw=me.yaw+near(me.yaw,a);me.tpitch=b;time=1.15}else{me.tyaw=me.yaw+near(me.yaw,head);me.tpitch=-.05}}else if(head!==null&&rest>1.6){me.tyaw=me.yaw+near(me.yaw,head);me.tpitch=lerp(me.pitch,-.05,.5)}}
    // пока смотрим в другую сторону, идём медленнее: сначала поворот, потом шаг
    const turn=head===null||me.free?0:Math.abs(near(me.yaw,head)),want=Math.min(2.1,rest*1.05)*(1-.72*soft((turn-.5)/1.5));damp(me,'v','va',want,.42,9,dt);me.v=Math.max(.02,Math.min(me.v,rest*1.9+.02));
    let s=me.v*dt;while(me.path.length&&s>0){const q=me.path[0],d=Math.hypot(q[0]-me.x,q[1]-me.y);if(d<=s){[me.x,me.y]=q;me.path.shift();s-=d}else{me.x+=(q[0]-me.x)/d*s;me.y+=(q[1]-me.y)/d*s;s=0}}
    const r=where(me.x,me.y);if(r!==room)setRoom(r);
    if(!me.path.length||rest<.012){me.path=null;me.v=me.va=0;me.settle=me.free?0:1;if(me.aim&&!me.free){const[a,b]=lookAng([me.x,me.y],me.aim);me.tyaw=me.yaw+near(me.yaw,a);me.tpitch=b}}}
  if(me.settle&&!me.path){time=1.15;max=1.02;if(Math.abs(me.tyaw-me.yaw)+Math.abs(me.tpitch-me.pitch)<.03){me.settle=0;const f=me.done;me.done=null;if(f){f();return true}}}
  let mx=0,my=0;if(keys.size&&!leaving){if(keys.has('w'))my++;if(keys.has('s'))my--;if(keys.has('a'))mx--;if(keys.has('d'))mx++}
  if(mx||my){me.path=null;me.settle=0}damp(me,'kx','kxv',mx*2.1,.28,9,dt);damp(me,'ky','kyv',my*2.1,.28,9,dt);
  if(Math.abs(me.kx)+Math.abs(me.ky)>.01){act=true;const c=Math.cos(me.yaw),n=Math.sin(me.yaw),dx=(n*me.ky+c*me.kx)*dt,dy=(c*me.ky-n*me.kx)*dt;if(NV.free(me.x+dx,me.y))me.x+=dx;if(NV.free(me.x,me.y+dy))me.y+=dy;const r=where(me.x,me.y);if(r!==room)setRoom(r)}
  // камера идёт за точкой маршрута с лёгкой инерцией: на изломах пути нет толчка
  if(Math.hypot(me.x-me.cx,me.y-me.cy)>1){me.cx=me.x;me.cy=me.y;me.cvx=me.cvy=0}else{const ox=me.cx,oy=me.cy;damp(me,'cx','cvx',me.x,.26,9,dt);damp(me,'cy','cvy',me.y,.26,9,dt);if(Math.abs(me.cx-ox)+Math.abs(me.cy-oy)>.00005)act=true}
  const o=me.yaw,q=me.pitch;damp(me,'yaw','vy',me.tyaw,time,max,dt);damp(me,'pitch','vp',me.tpitch,time,max,dt);if(Math.abs(me.yaw-o)+Math.abs(me.pitch-q)>.00005)act=true;return act}
// четверть оборота по кнопке или стрелке
const turnBy=k=>{orb.ta=(orb.goal?orb.ta:orb.a)+k*Math.PI/4;orb.goal=true;orb.idle=0;orb.dir=k;dirty=2};
// Вращение дома. Рука ведёт цель, дом идёт за ней; отпустили, и он катится с той же скоростью и гаснет. В простое сам делает оборот за минуту.
function spin(dt){orb.idle+=dt;if(orb.hold)damp(orb,'a','av',orb.ta,.13,5,dt);else if(orb.goal){damp(orb,'a','av',orb.ta,.75,9,dt);if(Math.abs(orb.ta-orb.a)<.002&&Math.abs(orb.av)<.004)orb.goal=false}
  else{const rest=lite?1-soft((orb.idle-75)/4):1,want=calm||dn?0:orb.dir*.105*soft((orb.idle-1.6)/2.6)*rest,k=Math.exp(-dt/.62);orb.a+=want*dt+(orb.av-want)*.62*(1-k);orb.av=want+(orb.av-want)*k;orb.ta=orb.a}
  const t=orb.hold?.13:.42;damp(orb,'e','ev',orb.te,t,9,dt);damp(orb,'z','zv',orb.tz,.5,9,dt);return Math.abs(orb.av)+Math.abs(orb.ev)+Math.abs(orb.zv)>.0004}
const keys=new Set(),KM={KeyW:'w',ArrowUp:'w',KeyS:'s',ArrowDown:'s',KeyA:'a',KeyD:'d'};
addEventListener('keydown',e=>{if($('#dlg').open||e.metaKey||e.ctrlKey)return;const inp=e.target===$('#rng');if(mode==='flat'){if(leaving)return;if(KM[e.code]){keys.add(KM[e.code]);e.preventDefault()}if(e.code==='ArrowLeft')me.tyaw-=.22;if(e.code==='ArrowRight')me.tyaw+=.22;if(e.code==='Escape')leave();dirty=2}else if(mode==='tower'&&!inp){if(e.code==='ArrowUp')pick(floor+1);if(e.code==='ArrowDown')pick(floor-1);if(e.code==='ArrowLeft')turnBy(-1);if(e.code==='ArrowRight')turnBy(1);if(e.code==='Enter'&&e.target===B){if(hot>0&&hot!==floor)pick(hot);enter()}}});
addEventListener('keyup',e=>keys.delete(KM[e.code]));addEventListener('blur',()=>keys.clear());
// ---------- указатель
const ray=new T.Raycaster(),nd=new T.Vector2(),ring=new T.Mesh(new T.RingGeometry(.13,.165,48),new T.MeshBasicMaterial({color:new T.Color(2,1.6,1.4),transparent:true,opacity:.85,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.visible=false;ring.renderOrder=6;S.add(ring);W.pick.updateMatrixWorld();
const cast=e=>{nd.set(e.clientX/VW*2-1,1-e.clientY/VH*2);cam.updateMatrixWorld();ray.setFromCamera(nd,cam)};
const floorHit=e=>{cast(e);const h=ray.intersectObject(W.pick)[0];return h?W.floorOf(h.faceIndex):-1};
const groundHit=e=>{cast(e);const o=ray.ray.origin,d=ray.ray.direction;if(d.y>-.05)return null;const t=(lev(floor)-o.y)/d.y,x=o.x+d.x*t,y=FRONT-(o.z+d.z*t);if(x<-10||x>10||y<-6.6||y>7.7)return null;
  // точку за стеной не видно, туда не идём
  return NV.seen([me.x,me.y],[x,y])?[x,y]:null};
let dn=null,pts=new Map(),pinch=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,e);dn={x:e.clientX,y:e.clientY,m:0,t:performance.now(),vx:0};cv.classList.add('drag');if(pts.size===2){const[a,b]=[...pts.values()];pinch=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}});
cv.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(p&&dn){const dx=e.clientX-p.clientX,dy=e.clientY-p.clientY;pts.set(e.pointerId,e);if(pts.size===2){const[a,b]=[...pts.values()],q=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(mode==='tower')orb.tz=clamp(orb.tz*pinch/q,.42,1);pinch=q;dn.m=99;dirty=2;return}
    dn.m+=Math.abs(dx)+Math.abs(dy);if(dn.m<6)return;if(mode==='tower'){orb.ta=clamp(orb.ta-dx*Math.max(.0042,3.9/VW),orb.a-1.1,orb.a+1.1);orb.te=clamp(orb.te+dy*.0022,-.05,.34);orb.idle=0;orb.hold=true;orb.goal=false}else if(mode==='flat'&&!leaving){const k=cam.fov/VH*Math.PI/180*1.25;me.tyaw-=dx*k;me.tpitch=clamp(me.tpitch+dy*k,-.9,.8);me.free=true;me.settle=0;me.vx=dx*k}dirty=2;return}
  if(touch)return;if(mode==='tower'){const n=floorHit(e);if(n>0)orb.idle=Math.min(orb.idle,0);hover(n);cv.classList.toggle('pt',n>0)}else if(mode==='flat'){const g=groundHit(e);if(g&&NV.free(...g)){ring.position.copy(wv(g[0],g[1],.03));ring.visible=true}else ring.visible=false;cv.classList.toggle('pt',ring.visible);dirty=2}});
const up=e=>{const was=dn;if(was&&was.m>=6&&mode==='flat'&&!leaving&&me.vx)me.tyaw-=clamp(me.vx*7,-.5,.5);me.vx=0;pts.delete(e.pointerId);if(!pts.size){cv.classList.remove('drag');dn=null;if(orb.hold){orb.hold=false;orb.idle=0;if(Math.abs(orb.av)>.15)orb.dir=Math.sign(orb.av)}}if(e.type!=='pointerup'||!was||was.m>=6)return;if(mode==='tower'){const n=floorHit(e);if(n>0){const same=n===floor;if(!same)pick(n);if(!touch||same)enter()}}else if(mode==='flat'&&!leaving){const g=groundHit(e);if(g){const q=NV.near(...g);if(Math.hypot(q[0]-g[0],q[1]-g[1])<1.4)walk(q)}hush()}};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>{if(mode==='tower'&&!dn)hover(-1);ring.visible=false;dirty=2});
cv.addEventListener('wheel',e=>{e.preventDefault();if(mode==='tower'){orb.tz=clamp(orb.tz*(1+e.deltaY*.0011),.42,1);orb.idle=0}else if(mode==='flat'&&!leaving){me.path=null;me.settle=0;me.ky=clamp(me.ky-e.deltaY*.012,-2.1,2.1)}dirty=2},{passive:false});
// ---------- интерфейс квартиры
function chips(){const c=$('#chips');c.innerHTML='';for(const r of['living','kitchen','bed','kid','bath','terrace']){if(!ROOMS[r])continue;const b=document.createElement('button');b.textContent=ROOMS[r].n;b.dataset.r=r;b.onclick=()=>{if(leaving)return;walk(ROOMS[r].p,null,ROOMS[r].l);hush()};c.append(b)}}
const marks=()=>[...$('#fin').children].forEach((c,j)=>{c.classList.toggle('on',fin===j);c.setAttribute('aria-pressed',fin===j)});
FINISH.forEach((f,i)=>{const b=document.createElement('button');b.innerHTML=`<i style="background:conic-gradient(${f.sw[0]} 0 33%,${f.sw[1]} 0 66%,${f.sw[2]} 0)"></i><span>${f.name}</span>`;b.setAttribute('aria-label','Отделка: '+f.name);b.title=f.name;b.onclick=()=>{fin=own=i;flat.finish(i);marks();dirty=2};$('#fin').append(b)});
$('#tl').onclick=()=>turnBy(-1);$('#tr').onclick=()=>turnBy(1);$('#enter').onclick=enter;$('#out').onclick=()=>leave();
$('#want').onclick=()=>{if(!fl[floor].ours){let k=0;for(let d=1;d<FLOORS&&!k;d++)for(const n of[floor+d,floor-d])if(fl[n]&&fl[n].ours&&kindOf(n)===kindOf(floor)){k=n;break}if(k)leave(()=>{pick(k)});return}
  $('#sum').innerHTML='';for(const[k,v]of[['Этаж',floor],['Планировка',`${KIND[flat.kind].n}, ${KIND[flat.kind].s}`],['Площадь',`150 м², терраса ${terrace(floor)} м²`],['Отделка',FINISH[fin].name],['Цена',m$(price(floor))]]){const a=document.createElement('dt'),b=document.createElement('dd');a.textContent=k;b.textContent=v;$('#sum').append(a,b)}$('#dlg form').reset();$('#dlg').classList.remove('done');$('#tel').setCustomValidity('');$('#dlg').showModal()};
$('#dlg .x').onclick=()=>$('#dlg').close();$('#tel').oninput=e=>e.target.setCustomValidity('');
$('#dlg form').onsubmit=e=>{e.preventDefault();const t=$('#tel'),d=t.value.replace(/\D/g,'');if(d.length<10||d.length>15){t.setCustomValidity('Введите телефон полностью, например +7 900 123-45-67');t.reportValidity();return}$('#dlg').classList.add('done')};
let hT;const say=t=>{const h=$('#hint');h.textContent=t;h.classList.add('on');clearTimeout(hT);hT=setTimeout(hush,5200)},hush=()=>$('#hint').classList.remove('on');
let youEl;function plan(){const s=$('#plan svg'),M=flat.meta,n=flat.floor,N='http://www.w3.org/2000/svg';s.innerHTML='';const el=(t,a)=>{const e=document.createElementNS(N,t);for(const k in a)e.setAttribute(k,a[k]);s.append(e);return e},r=(x0,x1,y0,y1,f,o=1,rx=0)=>el('rect',{x:x0,y:-y1,width:x1-x0,height:y1-y0,fill:f,opacity:o,rx});
  let d='M-10 0';for(let x=-10;x<=10.01;x+=.5)d+=`L${x} ${(wave(Math.min(20,x+10),n)-.1).toFixed(2)}`;el('path',{d:d+'L10 0Z',fill:'#ffc9b8',opacity:.17});r(-10,10,0,7.6,'#fff4ea',.10);
  for(const o of[...M.obst.filter(o=>!(Math.abs(o[1]-o[0]-1)<.011&&Math.abs(o[3]-o[2]-1)<.011)),...NV.pots])r(...o,'#fff4ea',.30,.12);
  if(flat.kind==='a')el('path',{d:'M.35-3.55m-1.95-.35a1.95 1.95 0 0 1 3.9 0',fill:'none',stroke:'#fff4ea','stroke-opacity':.3,'stroke-width':.9,'stroke-linecap':'round'});
  for(const o of M.walls)r(...o,'#fff4ea',.95);el('path',{d:'M-10 0H.4M2.6 0H10',stroke:'#ffc9b8','stroke-width':.12});
  youEl=el('g',{});youEl.innerHTML='<path d="M0 0L-1.5-2.7A3.1 3.1 0 0 1 1.5-2.7Z" fill="#ffc9b8" opacity=".55"/><circle r=".42" fill="#ffc9b8"/>';
  s.onclick=e=>{if(leaving)return;const m=s.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);walk(NV.near(p.x,-p.y));hush()}}
// ---------- цикл
let odd=false,sdt=1/60,last=performance.now(),slow=0,fr=0,cut=null,fixed=false;
function draw(){if(!lite&&flat&&flat.root.visible&&(mode==='flat'||mode==='fly'&&fly&&fly.near))flat.reflect(S,cam,W.root,VW*dpr,VH*dpr);if(post)post.render(S,cam);else R.render(S,cam)}
function loop(now){requestAnimationFrame(loop);const raw=(now-last)/1000;last=now;sdt=raw>.06?Math.min(raw,.05):sdt*.8+raw*.2;const dt=sdt;let act=false;
  if(mode==='fly'){stepFly(dt);act=true}
  else if(mode==='tower'){if(spin(dt)||dirty){applyTower();act=true}}
  else if(mode==='flat'){if(stepWalk(dt)||dirty){applyFlat();act=true;youEl&&youEl.setAttribute('transform',`translate(${me.x.toFixed(2)} ${(-me.y).toFixed(2)}) rotate(${(me.yaw*180/Math.PI).toFixed(1)})`)}}
  if(flat&&flat.tick(dt))act=true;else if(flat&&flat.pending&&(mode==='flat'?!act:mode==='tower'?!dn&&flat.floor===floor:false)&&shootRooms(flat))dirty=2;odd=!odd;if(act||dirty>0||!lite&&!calm&&(mode==='tower'||odd)){W.U.uTime.value+=Math.min(.05,act||mode==='tower'?dt:dt*2);draw();dirty=Math.max(0,dirty-1);placeCard();
    // слабая видеокарта: ступенькой снижаем плотность пикселей. Не помогло, значит дело не в ней (айфон в режиме экономии сам держит 30 кадров): возвращаем чёткость
    if(act&&raw<.2&&mode!=='fly'){slow=slow*.95+raw*.05;if(++fr>90&&slow>.0215&&!fixed){if(cut&&slow>cut.s*.92){dpr=cut.d;fixed=true;size()}else if(dpr>.95){cut={s:slow,d:dpr};dpr=Math.max(.9,dpr*.82);size()}fr=0;slow=.016}}}}
if(post)await post.warm();await compile([post?post.rt:null]);
pick(24);orb.idle=1;setMode('tower');requestAnimationFrame(loop);
// показная квартира 24 этажа греется заранее, остальные грузятся по нажатию
need(24).then(ok=>{bar.style.width='100%';$('#load').style.opacity=0;card(shown||floor);dirty=2;window.READY=ok?1:2});
addEventListener('resize',()=>{if(flat&&flat.floor)setRooms()});
R.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();location.reload()});
window.DBG={post,spin,turnBy,cache,draw,towerCam,need,kindOf,fl,step:stepWalk,mk:d=>{applyTower();return flight(d)},orb,me,cam,pick,enter,leave,walk,get ROOMS(){return ROOMS},get floor(){return floor},get mode(){return mode},get fly(){return fly},get flat(){return flat},R,NV:()=>NV,W,set dirty(v){dirty=v},calls:()=>R.info.render,applyFlat};
