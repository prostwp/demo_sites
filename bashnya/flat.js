// Квартира: геометрия из flat.bin, свет из запечённых карт, отражения с живой пробы
import * as T from 'three';
import {wave,planters,edge,lev,FRONT} from './world.js';
import {hdr,CMP} from './post.js';
import {addFire} from './fire.js';
import {fasadKv,stekla,zatvory} from './chasti.js';
import {hodba} from './urovni.js';
import {gostinaya} from './gost.js';
import {znakomstvo} from './znak.js';
import {rooms} from './komnaty.js';
// материал: [картинка, размер плитки в метрах, шероховатость, сила рельефа]
const TX={oak_floor:['floor',2,.27,.5],oak:['wood',.95,.42,.35],walnut:['walnut',.95,.34,.3],plaster:['plaster',1.8,.88,.35],ceiling:['plaster',1.8,.95,.2],clay:['plaster',.7,.72,.6],pot:['plaster',.7,.8,.6],boucle:['boucle',.34,1,.9],olive:['boucle',.30,1,.9],terracotta:['linen',.26,.9,.7],linen:['linen',.26,.92,.6],curtain:['linen',.34,.95,.4],stone:['stone',1.2,.24,.2],marble:['marble',1.9,.12,0],rug:['rug',.62,1,.9],tile:['tile',1.0,.12,.7],deck:['floor',2,.6,.6],art:['art',1,.9,0]};
const FLAT={dark:['#191817',.36,.35],bronze:['#d3b88e',.30,1],white:['#efece6',.10,0],bark:['#4a3626',.9,0],soil:['#241c15',1,0],book1:['#d2c8b6',.7,0],book2:['#7d4a38',.7,0],book3:['#4b5a57',.7,0],nero:['#171414',.14,0],voda:['#1c5560',.06,0],ekran:['#20222c',.2,0]};
export const FINISH=[
 {id:'oak',name:'Дуб и глина',sw:['#b07a4c','#a14a2c','#e6d9c6'],c:{oak_floor:'#ba9068',oak:'#bd9364',walnut:'#744a2c',plaster:'#f0ebe2',boucle:'#ece5d8',olive:'#676a55',terracotta:'#94603f',linen:'#ebe4d7',curtain:'#e6ddcf',stone:'#e2d6c3',marble:'#f4f1ec',rug:'#e0d6c5',tile:'#a3b0a3',clay:'#94664d',pot:'#c0ad94',deck:'#a88f74'}},
 {id:'milk',name:'Молоко и лён',sw:['#dcc6a4','#8fa0a6','#f3eee4'],c:{oak_floor:'#dcc3a0',oak:'#dcc09a',walnut:'#cdb18b',plaster:'#f0ebe2',boucle:'#eee8dc',olive:'#93a3a8',terracotta:'#8aa0a8',linen:'#efe9df',curtain:'#ebe4d8',stone:'#ece6db',marble:'#f7f5f1',rug:'#e4dccd',tile:'#d9dcd6',clay:'#c9b8a4',pot:'#e0d6c7',deck:'#c0ad93'}},
 {id:'night',name:'Орех и графит',sw:['#5a3a28','#2f3b3f','#a79a8a'],c:{oak_floor:'#75543f',oak:'#6f4e3a',walnut:'#3b302b',plaster:'#a9a094',boucle:'#a79c8c',olive:'#33454a',terracotta:'#93683a',linen:'#c3b8a7',curtain:'#8f8779',stone:'#a39c94',marble:'#6f6a68',rug:'#7f7a72',tile:'#57666a',clay:'#6b4a3b',pot:'#7f766b',deck:'#6d5a4a'}}];
// отражения с учётом стен комнаты: блик на столешнице стоит там, где лампа, а не «плывёт» за камерой
const ENVBOX=T.ShaderChunk.envmap_physical_pars_fragment.replace('vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );',`{vec3 wp=cameraPosition-vViewPosition*mat3(viewMatrix),q=max((uPb-wp)/reflectVec,(uPa-wp)/reflectVec);reflectVec=normalize(wp+reflectVec*max(min(q.x,min(q.y,q.z)),0.)-uPc);}
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );`);
const roomOf=(g,m)=>g==='bed'?(/tile|white|marble/.test(m)?'bath':'bed'):g==='kid'?'kid':'living';
export const RF={uRf:{value:null},uRm:{value:new T.Matrix4()},uRk:{value:0}};
// картинки материалов общие для всех квартир, грузятся один раз
// картинка разворачивается в фоне (createImageBitmap), чтобы дом не дёргался, пока квартира грузится
const flips=(async()=>{try{const c=document.createElement('canvas');c.width=1;c.height=2;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#fff';x.fillRect(0,0,1,1);const b=await createImageBitmap(await new Promise(r=>c.toBlob(r)),{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'});x.clearRect(0,0,1,2);x.drawImage(b,0,0);return x.getImageData(0,1,1,1).data[3]>200}catch{return false}})();
// все загрузки этого файла идут через grab: 20 секунд тишины в сети, и просьба обрывается
import {grab as fetch} from './svyaz.js';
import {shut} from './dostup.js';
const L=new T.TextureLoader();
const recheck={cache:'no-cache'};
// Карту света раскрывает и режет на полосы отдельный поток. Из готовой картинки Safari на каждую полосу перечитывал её целиком (25-39 мс), и дом дёргался, пока грелись соседние квартиры
const slicer=(()=>{let w=null,id=0;const wait=new Map();return async blob=>{if(w===false||typeof OffscreenCanvas!=='function')return null;
  if(!w){try{const u=URL.createObjectURL(new Blob([`let q=Promise.resolve();onmessage=e=>{const{id,blob}=e.data;q=q.then(async()=>{const b=await createImageBitmap(blob,{premultiplyAlpha:'none',colorSpaceConversion:'none'}),W=b.width,H=b.height,st=Math.max(32,Math.floor(5e5/W/32)*32),c=new OffscreenCanvas(W,Math.min(st,H)),x=c.getContext('2d',{willReadFrequently:true}),P=[];x.imageSmoothingEnabled=false;x.globalCompositeOperation='copy';
    for(let y=0;y<H;y+=st){const n=Math.min(st,H-y);x.setTransform(1,0,0,-1,0,H-y);x.drawImage(b,0,0);P.push({y,n,d:x.getImageData(0,0,W,n).data})}b.close();postMessage({id,W,H,P},P.map(p=>p.d.buffer))}).catch(r=>postMessage({id,err:String(r)}))}`],{type:'text/javascript'}));
    w=new Worker(u);w.onmessage=e=>{const f=wait.get(e.data.id);wait.delete(e.data.id);f&&f(e.data.err?null:e.data)};w.onerror=()=>{w=false;for(const f of wait.values())f(null);wait.clear()}}catch{w=false;return null}}
  return new Promise(f=>{wait.set(++id,f);w.postMessage({id,blob})})}})();
const lightmap=async(u,opts)=>{const q=await fetch(u,opts);if(!q.ok)throw new Error(q.status+' '+u);const s=await slicer(await q.blob());if(!s)return picture(u,opts);
  const t=new T.DataTexture(null,s.W,s.H);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true;t.userData.P=s.P;return t};
export const picture=async(u,opts)=>{
  const q=await fetch(u,opts);if(!q.ok)throw new Error(q.status+' '+u);
  if(!await flips){
    const src=URL.createObjectURL(await q.blob());
    try{return await L.loadAsync(src)}finally{URL.revokeObjectURL(src)}
  }
  const t=new T.Texture(await createImageBitmap(await q.blob(),{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}));t.flipY=false;t.needsUpdate=true;return t};
const load=async(u,srgb,rep,an)=>{const t=await picture(u);t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=an}return t};
const shared=new Map();
async function materials(base,mobile,step,meta){
  const tex={},an=mobile?4:8;
  const need=new Set(meta.parts.map(p=>TX[p.m]?.[0]).filter(Boolean));
  async function getTex(n,srgb){
    const url=base+(mobile&&meta.zones?'p/lite/':'tex/')+n+'.webp',key=url+':'+an;
    let q=shared.get(key);
    if(!q){q=load(url,srgb,1,an);shared.set(key,q);q.catch(()=>shared.delete(key))}
    tex[n]=await q;if(srgb)step()
  }
  await Promise.all([...need].flatMap(n=>[getTex(n,true),
    n==='art'||n==='marble'||mobile&&/rug|linen|boucle/.test(n)?null:getTex(n+'_n',false)]));
  return tex
}
// геометрия: gzip раскрывает сам браузер, старые берут ту же укладку без сжатия
const mesh=async(dir,size,opts)=>{let b;if(typeof DecompressionStream==='function'){const r=await fetch(dir+'flat.pkz',opts);if(!r.ok)throw new Error(r.status+' '+dir);b=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}else b=await get(dir+'flat.pk','arrayBuffer',opts);if(b.byteLength!==size)throw new Error('геометрия повреждена');return new Uint8Array(b)};
const get=async(u,k,opts=recheck)=>{const r=await fetch(u,opts);if(!r.ok)throw new Error(r.status+' '+u);return r[k]()};
// общие для всех планировок: сборщики отражений, по одному на размер (внутри у них буфер этого размера)
const PM={},pmrem=(R,n)=>{if(!PM[n]){PM[n]=new T.PMREMGenerator(R);PM[n].compileCubemapShader()}return PM[n]};
// Пустое отражение: одно на размер для всех комнат и квартир. Нужно, чтобы шейдеры сразу собрались под нужный размер. Раньше его считали заново для каждой комнаты, и в полёте это стоило до 50 мс
const PUSTO={},pusto=(R,n)=>{if(!PUSTO[n]){const rt=new T.WebGLCubeRenderTarget(n,{type:T.HalfFloatType});R.initRenderTarget(rt);PUSTO[n]=pmrem(R,n).fromCubemap(rt.texture);rt.dispose()}return PUSTO[n].texture};
// описание планировки, 5 КБ: по нему камера знает, куда лететь, пока сама квартира ещё в пути
export const describe=(base,kind)=>get(base+kind+'/flat.json','json');
// файлы планировки, без которых в неё не войти. Телефон заранее кладёт их в кэш браузера, не занимая видеопамять
export const files=(base,kind,meta)=>[typeof DecompressionStream==='function'?'flat.pkz':'flat.pk',...meta.groups.filter(g=>meta.lev?.[g]!==2).map(g=>`lm_${g}_s.webp`),...(meta.gost?.fayly||[])].map(n=>`${base}${kind}/${n}`);
export async function loadFlat(renderer,base,kind,mobile,meta,onp,signal){
  const dir=base+kind+'/',SC=meta.scale||2000,
    RO=(g,m)=>meta.envof?.[g]||roomOf(g,m),hz=e=>meta.levels?.[(e[7]||1)-1].z||0,
    groups=meta.groups.filter(g=>meta.lev?.[g]!==2),lms={},opts={...recheck,signal};let k=0;const total=groups.length+13,step=()=>onp(Math.min(.97,++k/total));
  const light=async(g,size,o)=>{const t=await lightmap(`${dir}lm_${g}${size}.webp`,o);t.colorSpace=T.SRGBColorSpace;t.channel=1;t.anisotropy=4;t.generateMipmaps=true;t.onUpdate=()=>{t.onUpdate=null;t.image.close&&t.image.close()};return t};
  // чистовая гостиная живёт в своём файле: своя геометрия, свет и материалы
  const gsP=meta.gost?gostinaya({renderer,dir,meta,lite:mobile,opts,fetch,picture,lightmap}):null;if(gsP)gsP.catch(()=>{});
  const[bin,tex]=await Promise.all([mesh(dir,meta.bytes,opts).then(b=>(step(),b)),materials(base,mobile,step,meta),...groups.map(async g=>{lms[g]=await light(g,'_s',opts);step()})]);
  // границы комнат для отражений: из описания планировки
  const BU={};for(const k in meta.env)BU[k]={uPc:{value:new T.Vector3()},uPa:{value:new T.Vector3()},uPb:{value:new T.Vector3()}};
  const DK={uN:{value:24}},root=new T.Group(),plg=new T.Group(),mats={},byName={};
  function mat(g,m){const id=g+m;if(mats[id])return mats[id];const lm=lms[g],x=TX[m],f=FLAT[m],o={envMapIntensity:1};let M;
    if(x){const own=t=>{if(!t)return null;const c=t.clone();c.repeat.setScalar(1/(1000*x[1]));c.needsUpdate=true;return c};M=new T.MeshStandardMaterial({color:'#fff',roughness:x[2],map:own(tex[x[0]]),normalMap:x[3]?own(tex[x[0]+'_n']):null});if(x[3])M.normalScale.setScalar(x[3])}
    else if(f)M=new T.MeshStandardMaterial({color:f[0],roughness:f[1],metalness:f[2]});
    if(m==='curtain'||m==='art')M.side=T.DoubleSide;
    M.lightMap=lm;M.lightMapIntensity=meta.range[g]*Math.PI;
    const metal=f&&f[2]>=1,floorM=m==='oak_floor'&&!mobile,deck=m==='deck'&&!meta.levels;
    // без своего ключа three берёт из кэша чужой шейдер: у настила пропадала обрезка по кромке, у пола отражение
    M.customProgramCacheKey=()=>[floorM,deck,metal,!!M.normalMap].join();M.onBeforeCompile=s=>{s.uniforms.uCmp=CMP;if(deck){Object.assign(s.uniforms,DK);s.vertexShader='varying vec2 vDk;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvDk=position.xz/'+SC+'.;')}Object.assign(s.uniforms,BU[RO(g,m)]);if(floorM){Object.assign(s.uniforms,RF);s.vertexShader='varying vec4 vRf;uniform mat4 uRm;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvRf=uRm*modelMatrix*vec4(transformed,1.);')}
      s.fragmentShader='uniform vec3 uPc,uPa,uPb;\n'+(deck?'varying vec2 vDk;uniform float uN;\n':'')+(floorM?'varying vec4 vRf;uniform sampler2D uRf;uniform float uRk;\n':'')+s.fragmentShader.replace('#include <envmap_physical_pars_fragment>',ENVBOX).replace('#include <map_fragment>',deck?`#include <map_fragment>
{float t=(vDk.x+10.)/90.84956*6.2831853,wd=2.5+2.9*pow(.5+.5*sin(2.*t+uN*.235+.4),1.25)+1.1*(.5+.5*sin(3.*t-uN*.16+1.2));if(vDk.y>wd-.09)discard;diffuseColor.rgb*=mix(1.,.45,smoothstep(wd-.21,wd-.19,vDk.y));}`:'#include <map_fragment>').replace('#include <lights_fragment_maps>',T.ShaderChunk.lights_fragment_maps
      .replace(/iblIrradiance \+= getIBLIrradiance\([^;]*;/,'')
      // лёгкий боковой свет по карте нормалей, чтобы букле и лён не были плоскими; отражения гаснут там, где темно
      .replace('irradiance += lightMapIrradiance;',`${M.normalMap?'lightMapIrradiance*=clamp(1.+.55*(mapN.x+mapN.y),.4,1.6);':''}lightMapIrradiance*=vec3(.99,1.,1.05);irradiance += lightMapIrradiance;`)+`
      #ifdef USE_LIGHTMAP
      ${metal?'':'radiance*=clamp(dot(lightMapTexel.rgb,vec3(3.2)),.25,1.);'}
      ${floorM?`if(uRk>0.){vec2 ru=vRf.xy/vRf.w+(mapN.xy)*vec2(.012,.03);vec3 rc=vec3(0.);for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){float wg=(3.-abs(float(i)))*(3.-abs(float(j)));rc+=wg*min(textureLod(uRf,ru+vec2(float(i)*.0030,float(j)*.0062),2.2).rgb,vec3(3.));}radiance=mix(radiance,rc/81.*1.25,uRk);}`:''}
      #endif`)};
    M.userData.name=m;M.userData.g=g;M.userData.room=RO(g,m);(byName[m]=byName[m]||[]).push(M);return mats[id]=M}
  const lampM={lamp:new T.MeshBasicMaterial({color:new T.Color(1.75,1.42,1.05)}),led:new T.MeshBasicMaterial({color:new T.Color(3.4,2.4,1.5)}),spot:new T.MeshBasicMaterial({color:new T.Color(7,5.2,3.4)}),fire:new T.MeshBasicMaterial({color:new T.Color(3.4,1.15,.22)})};
  const mirror=new T.MeshStandardMaterial({color:'#e8ebea',metalness:1,roughness:0});mirror.customProgramCacheKey=()=>'mirror';mirror.onBeforeCompile=s=>{s.uniforms.uCmp=CMP;Object.assign(s.uniforms,BU.bath);s.fragmentShader='uniform vec3 uPc,uPa,uPb;\n'+s.fragmentShader.replace('#include <envmap_physical_pars_fragment>',ENVBOX)};const glass=new T.MeshStandardMaterial({color:'#9fb0b0',roughness:.03,transparent:true,opacity:.16,depthWrite:false});
  const leafM=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  // листья у самых глаз растворяются, а не закрывают вид
  leafM.customProgramCacheKey=()=>'leaf';leafM.onBeforeCompile=s=>{s.uniforms.uCmp=CMP;s.vertexShader='varying float vNr;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvNr=-mvPosition.z;');s.fragmentShader='varying float vNr;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(.35,.95,vNr))discard;')};
  // части разбираем порциями по 6 мс: между ними успевает нарисоваться кадр
  const razbor=async(bin,parts,root)=>{let at=0,t0=performance.now();for(const p of parts){if(performance.now()-t0>6){await new Promise(r=>setTimeout(r));t0=performance.now()}const n=p.v,P=new Int16Array(n*4),N=new Int8Array(n*4),A=new Int16Array(n*2),B=new Uint16Array(n*2),I=new(n>65535?Uint32Array:Uint16Array)(p.i);
    const s16=(o,st,k)=>{let v=0;for(let i=0,h=at+n;i<n;i++){const z=bin[at+i]|bin[h+i]<<8;v=v+(z>>>1^-(z&1))|0;o[i*st+k]=v}at+=2*n},s8=(o,st,k)=>{let v=0;for(let i=0;i<n;i++)o[i*st+k]=v=v+bin[at+i]|0;at+=n};
    s16(P,4,0);s16(P,4,1);s16(P,4,2);s16(A,2,0);s16(A,2,1);s16(B,2,0);s16(B,2,1);s8(N,4,0);s8(N,4,1);s8(N,4,2);for(let i=0,hw=0;i<p.i;i++){let c=bin[at++],v=c&127,q=7;while(c&128){c=bin[at++];v|=(c&127)<<q;q+=7}I[i]=hw-v;if(!v)hw++}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,4));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('uv',new T.BufferAttribute(A,2));g.setAttribute('uv1',new T.BufferAttribute(B,2,true));g.setIndex(new T.BufferAttribute(I,1));
    let M;if(p.g.startsWith('raw'))M=lampM[p.m]||(p.m==='mirror'?mirror:glass);else if(p.g.endsWith('_leaf')){const C=new Float32Array(n*3);for(let i=0;i<n;i++){const l=Math.min(1.6,B[i*2]/65535*4)*1.9+.05;C[i*3]=.105*l;C[i*3+1]=.150*l;C[i*3+2]=.055*l}g.setAttribute('color',new T.BufferAttribute(C,3));M=leafM}else M=mat(p.g,p.m);
    const m=new T.Mesh(g,M);m.userData.k=p.g+':'+p.m;(p.g.startsWith('pl')?plg:root).add(m)}};await razbor(bin,meta.levels?meta.parts.filter(p=>p.l===1):meta.parts,root);
  root.scale.setScalar(1/SC);
  // стёкла между импостами; проём с x от 0.4 до 2.6 открыт, вторая створка сдвинута влево
  const holder=new T.Group();holder.add(root);const gs=await gsP;if(gs){gs.dom=holder;holder.add(gs.group);root.children.forEach(m=>{if(m.userData.k.endsWith(':voda')){m.material=gs.voda;m.onBeforeRender=(r,s,c)=>{gs.vremya(performance.now()/1000%600);gs.kamera(c)}}})}const kv=fasadKv(meta),pane=new T.MeshStandardMaterial({color:'#0c1013',roughness:.02,metalness:0,transparent:true,opacity:.10,depthWrite:false,side:T.DoubleSide});
  holder.add(stekla(kv.glass,pane));
  // тёмная рама снаружи закрывает торцы стен и балку над окнами
  const frame=new T.MeshStandardMaterial({color:'#191817',roughness:.4});const dveri=zatvory(meta.zatvor,frame);holder.add(dveri);for(const[x,y,w,h]of kv.frames){const m=new T.Mesh(new T.BoxGeometry(w,h,.05),frame);m.position.set(x,y,.225);holder.add(m)}
  // боковые экраны: терраса квартиры не переходит в соседскую
  // рейки с тенью в щелях; к краю террасы их освещает закат, у стены темнее
  const scrM=new T.ShaderMaterial({uniforms:{uCmp:CMP,uC:{value:new T.Color('#a58a70')}},vertexShader:'varying vec3 vP,vW;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:`uniform float uCmp;uniform vec3 uC;varying vec3 vP,vW;float h(float p){return fract(sin(p*91.7)*4375.5);}
void main(){float y=(vP.y+.5)*2.1,b=y/.1,i=floor(b),f=fract(b),w=fwidth(b),fade=clamp(1.2-w*1.6,0.,1.),gap=1.-smoothstep(.07,.07+w,f)*(1.-smoothstep(.93-w,.93,f));
float out_=smoothstep(-.5,.5,vP.z),g=.86+.14*sin(vW.z*41.+i*7.)*sin(vW.z*13.+i*3.);vec3 c=uC*(.62+.14*(h(i)-.5))*mix(1.,g,fade);
c*=mix(vec3(.60,.58,.62),vec3(1.30,1.0,.80),out_)*(.72+.28*smoothstep(0.,.35,y));c*=1.-.72*gap*fade-.12*(1.-fade);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
  const scr=kv.screens.map(x=>{const m=new T.Mesh(new T.BoxGeometry(.05,1,1),scrM);m.userData.x=x;holder.add(m);return m});
  // кашпо с травой: копии одной модели по кромке этого этажа
  const kash=n=>meta.levels?meta.levels.flatMap(l=>planters(l.n).filter(s=>s<20+4.72+l.yb-3||s>90.85-4.72-l.yb+3).map(s=>[s,l.n,l.z])):planters(n).filter(s=>s<20).map(s=>[s,n,0]),pots=Array.from({length:meta.levels?kash(0).length:5},()=>{const g=new T.Group(),i=new T.Group();i.scale.setScalar(1/SC);i.position.z=-6.2;plg.children.forEach(m=>{const c=new T.Mesh(m.geometry,m.material);c.userData.k=m.userData.k;i.add(c)});g.add(i);holder.add(g);return g});
  const names=Object.keys(meta.env).filter(k=>(meta.env[k][7]||1)===1),todo=new Set(names),stale=()=>names.forEach(n=>todo.add(n));let floor=0;const place=n=>{if(n!==floor)stale();floor=n;const y=lev(n),z=FRONT;holder.position.set(0,y,z);DK.uN.value=n;for(const k in BU){const e=meta.env[k],q=BU[k],v=y+hz(e);q.uPc.value.set(e[0],v+1.35,z-e[1]);q.uPa.value.set(e[2],v,z-e[5]);q.uPb.value.set(e[3],v+e[6],z-e[4]+.05)}
    scr.forEach(m=>{const x=m.userData.x,d=wave(x+10,n)-.2;m.scale.set(1,2.1,d);m.position.set(x,1.03,d/2)});const L=kash(n);pots.forEach((g,i)=>{g.visible=i<L.length;if(g.visible){const[x,zz,r]=edge(L[i][0],L[i][1],.36);g.position.set(x,L[i][2],zz-z);g.rotation.y=r}});holder.updateMatrixWorld(true)};
  const target={};for(const m in FINISH[0].c)target[m]=new T.Color(FINISH[0].c[m]);const setNow=()=>{for(const m in target)(byName[m]||[]).forEach(M=>M.color.copy(target[m]))};setNow();
  let moving=0;let fin=-1;const finish=(i,now)=>{if(fin===i&&now&&moving<=0)return;fin=i;if(gs)gs.finish(i,now);for(const m in FINISH[i].c)target[m].set(FINISH[i].c[m]);if(gs){
      // В интерфейсе пентхауса графит второй, светлый ясень третий.
      for(const m in target)target[m].set(FINISH[[0,2,1][i]].c[m]);
      target.walnut.setRGB(...meta.gost.mat.oreh.tint).multiply(new T.Color(...[[1,1,1],[.42,.44,.47],[3.5,3.9,4.1]][i]));
    }if(now){setNow();moving=0;stale()}else moving=1};
  const tick=dt=>{const gt=gs?gs.tick(dt):false;if(moving<=0)return gt;moving-=dt*.7;const k=1-Math.exp(-dt*6);for(const m in target)(byName[m]||[]).forEach(M=>M.color.lerp(target[m],k));if(moving<=0){setNow();stale()}return true};
  // отражения: гостиная, спальня, ванная. После смены отделки или этажа снимаются заново, по одной комнате за кадр
  const env={},keep={},cubeSize=n=>mobile?128:n==='bath'?512:256,shoot=n=>{env[n]=pusto(renderer,cubeSize(n))},all=[...Object.values(byName).flat(),mirror];
  const put=(M,t)=>{if(!M.envMap)M.needsUpdate=true;M.envMap=t},snyato=new Set(),spread=()=>{for(const id in mats){const n=mats[id].userData.room;put(mats[id],env[snyato.has(n)||n==='bath'?n:'living'])}put(mirror,env.bath||env.living);put(glass,env.bath||env.living);put(pane,env.living)};
  // пока комната не снята, в ней отражения гостиной; у ванной куб другого размера, ей чужой нельзя: материал собрался бы заново
  // сначала пустые отражения того же размера: тогда материалы собираются один раз, а не заново после съёмки
  names.forEach(n=>shoot(n));spread();
  // Комната снимается за несколько кадров, по одной грани куба за раз: целиком это 60 мс, и камера в полёте спотыкалась. Гостиная первой: в неё входим, остальные доснимаются после посадки
  let shot=null;const renew=scene=>{if(shot&&shot.at!==floor){shot.rt.dispose();shot=null;stale()}if(!shot){const n=todo.has('living')?'living':todo.values().next().value;if(!n)return false;const e=meta.env[n],rt=new T.WebGLCubeRenderTarget(cubeSize(n),mobile?{type:T.HalfFloatType}:hdr(renderer)),c=new T.CubeCamera(.1,6000,rt);todo.delete(n);
      c.position.set(e[0],holder.position.y+hz(e)+1.35,holder.position.z-e[1]);c.coordinateSystem=renderer.coordinateSystem;c.updateCoordinateSystem();c.updateMatrixWorld(true);shot={n,rt,c,i:0,at:floor};renderer.initRenderTarget(rt);return true}
    const{n,rt,c}=shot;if(shot.i>5){keep[n]=pmrem(renderer,cubeSize(n)).fromCubemap(rt.texture,keep[n]||null);env[n]=keep[n].texture;snyato.add(n);rt.dispose();shot=null;spread();return true}
    const wasV=holder.visible,k=RF.uRk.value,v=all.map(M=>M.envMapIntensity),o=renderer.getRenderTarget();holder.visible=true;RF.uRk.value=0;all.forEach(M=>M.envMapIntensity=.4);
    renderer.setRenderTarget(rt,shot.i);renderer.render(scene,c.children[shot.i++]);renderer.setRenderTarget(o);all.forEach((M,i)=>M.envMapIntensity=v[i]);holder.visible=wasV;RF.uRk.value=k;return true};
  // прогрев: текстуры уходят в видеопамять по одной за кадр, большие полосами. Карта 4096 целиком держала страницу 100 мс, и дом замирал
  const upload=async(t,frame)=>{const P=t.userData.P;if(P){t.userData.P=null;const at=new T.Vector2(),w=t.image.width;t.source.dataReady=false;renderer.initTexture(t);t.source.dataReady=true;await frame();
      for(const p of P){const s=new T.DataTexture(new Uint8Array(p.d.buffer),w,p.n);s.colorSpace=t.colorSpace;at.set(0,p.y);t.generateMipmaps=p===P.at(-1);renderer.copyTextureToTexture(s,t,null,at);await frame(w*p.n)}return}
    const im=t.image,w=im.width,h=im.height,big=typeof ImageBitmap==='function'&&im instanceof ImageBitmap&&w*h>1.2e6;if(!big||renderer.properties.get(t).__webglInit){const n=renderer.info.memory.textures;renderer.initTexture(t);return frame(renderer.info.memory.textures>n?w*h:0)} // общая текстура уже в видеопамяти: кадр на неё не тратим
   
    const done=t.onUpdate,src=new T.Texture(im),box=new T.Box2(),at=new T.Vector2(),st=Math.max(64,Math.floor(1e6/w/64)*64);src.flipY=false;t.onUpdate=null;t.source.dataReady=false;renderer.initTexture(t);t.source.dataReady=true;await frame();
    for(let y=0;y<h;y+=st){const e=Math.min(h,y+st);box.min.set(0,y);box.max.set(w,e);at.set(0,y);t.generateMipmaps=e===h;renderer.copyTextureToTexture(src,t,box,at);await frame(w*(e-y))}
    if(done)done(t)};
  // за кадр уходит столько, сколько влезает в 2 мс (по одной полосе за кадр человек ждал влёта 1,6 с), но не больше полумиллиона точек: на четырёх полосах сразу движок Safari пропускал кадры по 50-120 мс
  const pace=(next,lim=2e5)=>{let t0=performance.now(),px=0;return async(n=0)=>{px+=n;if(performance.now()-t0>2||px>lim){await next();t0=performance.now();px=0}}},warmOne=(t,next)=>upload(t,pace(next));
  const zalit=async next=>{const frame=pace(next),seen=new Set(),L=[...Object.values(lms),...Object.values(mats).flatMap(M=>[M.map,M.normalMap])];for(const t of L)if(t&&!seen.has(t.source)){seen.add(t.source);await upload(t,frame)}if(gs){const po2=pace(next,5e5);await gs.warm(t=>upload(t,t.userData.P?frame:po2),next)}};
  const vse=o=>{const L=[];o.traverse(m=>{if(m.isMesh||m.isPoints)L.push(m)});return L};
  const warm=(next,sobrano)=>Promise.all([zalit(next),mobile?0:sobrano.then(()=>znakomstvo(renderer,vse(holder),next))]);
  // Входим с половинными картами света, полные приходят потом. Половинные остаются в памяти: уходя из квартиры, возвращаемся к ним и отдаём 190 МБ.
  // alive() говорит, что эта квартира ещё нужна; карта подменяется целиком, когда уже лежит в видеопамяти
  const full={};let sharp=false;
  // Прогрев новых пакетов идёт строго последовательно после посадки.
  async function stage(root,next,compile){
    if(!renderer.render)return;
    await compile(root);await next();
    if(!mobile)await znakomstvo(renderer,vse(root),next);
    await vpervye(root.children,next)
  }
  if(gs&&meta.zones)gs.stream=rooms({
    meta,dir,lite:mobile,fetch,opts,picture,lightmap,gs,stage,
    upload:(t,next)=>upload(t,()=>next())
  });
  const setLight=(g,t)=>{for(const id in mats)if(mats[id].userData.g===g)mats[id].lightMap=t};
  const sharpen=async(next,alive)=>{if(sharp||meta.levels&&!verhGotov)return;sharp=true;try{if(gs?.stream)return await gs.stream.sharpen(next,alive);if(gs)return await gs.sharpen(warmOne,next,alive);for(const g of (meta.levels?meta.groups:['living','shell','ceil','terrace','bed','kid','pl']))if(lms[g]&&!full[g]){if(!alive())return;const t=await light(g,'',recheck);if(!alive()){t.image.close&&t.image.close();return}
    await warmOne(t,next);if(!alive()){t.dispose();return}full[g]=t;setLight(g,t)}}finally{sharp=false}};
  const soften=()=>{if(gs?.stream)gs.stream.soften();else if(gs)gs.soften();for(const g in full){setLight(g,lms[g]);full[g].dispose();delete full[g]}};
  // отражение комнаты в полу
  const rt=mobile?null:new T.WebGLRenderTarget(4,4,{...hdr(renderer),generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),vc=new T.PerspectiveCamera(),hide=[];root.children.forEach(m=>{if(/oak_floor|rug|:deck/.test(m.userData.k))hide.push(m)});if(gs)hide.push(...gs.pol);const v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3(),pl=new T.Plane(),cp=new T.Vector4(),qq=new T.Vector4();
  function reflect(scene,cam,out,w,h){if(!rt)return;const y=holder.position.y+pol;cam.updateMatrixWorld();v1.setFromMatrixPosition(cam.matrixWorld);if(v1.y<y+.05){RF.uRk.value=0;return}rt.setSize(w>>1,h>>1);v2.set(0,0,-1).transformDirection(cam.matrixWorld);v3.set(0,1,0).transformDirection(cam.matrixWorld);
    vc.position.set(v1.x,2*y-v1.y,v1.z);vc.up.set(v3.x,-v3.y,v3.z);vc.lookAt(v1.x+v2.x,2*y-v1.y-v2.y,v1.z+v2.z);vc.updateMatrixWorld();vc.projectionMatrix.copy(cam.projectionMatrix);vc.matrixWorldInverse.copy(vc.matrixWorld).invert();RF.uRm.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
    // косая ближняя плоскость: всё, что ниже пола, в отражение не попадает
    pl.setFromNormalAndCoplanarPoint(new T.Vector3(0,1,0),v3.set(0,y+.003,0)).applyMatrix4(vc.matrixWorldInverse);cp.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const P=vc.projectionMatrix,e=P.elements;qq.set((Math.sign(cp.x)+e[8])/e[0],(Math.sign(cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cp.multiplyScalar(2/cp.dot(qq));e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1;e[14]=cp.w;vc.projectionMatrixInverse.copy(P).invert();
    RF.uRk.value=0;RF.uRf.value=null;hide.forEach(m=>m.visible=false);out.visible=false;const o=renderer.getRenderTarget();renderer.setRenderTarget(rt);renderer.clear();renderer.render(scene,vc);renderer.setRenderTarget(o);hide.forEach(m=>m.visible=true);out.visible=true;RF.uRf.value=rt.texture;RF.uRk.value=1}
  let pol=0,idet=null,verhGotov=false,shellReady=false;
  // Первая отрисовка каждого нового материала стоит процессору 1-3 мс, у верхнего уровня вместе 100. Рисуем его предметы в крошечный буфер по три за кадр, до показа
  const vpervye=async(list,next)=>{const t=new T.WebGLRenderTarget(8,8,hdr(renderer)),c=new T.PerspectiveCamera();let t0=performance.now(),k=0;for(const m of list){const o=renderer.getRenderTarget(),f=m.frustumCulled;m.frustumCulled=false;renderer.setRenderTarget(t);renderer.render(m,c);renderer.setRenderTarget(o);m.frustumCulled=f;if(++k>2||performance.now()-t0>4){await next();t0=performance.now();k=0}}t.dispose()};
  // verh(frame,compile): геометрия и половинные карты второго уровня, шейдеры и видеопамять заранее, показываем одним кадром
  const verh=!meta.levels?null:(frame,compile)=>idet??=(async()=>{if(gs?.stream)await gs.stream.level(1,frame,compile);
    if(!shellReady){const[b]=await Promise.all([mesh(dir+'verh/',meta.bytes2,recheck),...meta.groups.filter(g=>meta.lev[g]===2).map(async g=>{lms[g]=await light(g,'_s',recheck)})]);
    const g=new T.Group();g.scale.setScalar(1/SC);g.visible=false;await razbor(b,meta.parts.filter(p=>p.l===2),g);holder.add(g);setNow();for(const M of Object.values(byName).flat())if(!all.includes(M))all.push(M);
    const N2=Object.keys(meta.env).filter(k=>meta.env[k][7]===2);N2.forEach(n=>{names.push(n);shoot(n)});spread();await frame();for(const k of meta.groups.filter(g=>meta.lev[g]===2))await warmOne(lms[k],frame);await stage(g,frame,compile);g.updateMatrixWorld(true);g.children.forEach(m=>{if(/oak_floor|rug|:deck/.test(m.userData.k))hide.push(m)});g.visible=true;shellReady=true}
    if(gs?.stream)await gs.stream.level(2,frame,compile);
    dveri.visible=false;verhGotov=true;stale()})().catch(e=>{idet=null;throw e});
  const dispose=()=>{gs?.stream?.dispose();if(gs)gs.dispose();if(shot)shot.rt.dispose();holder.removeFromParent();holder.traverse(o=>o.geometry&&o.geometry.dispose());Object.values(mats).forEach(M=>{if(M.map)M.map.dispose();if(M.normalMap)M.normalMap.dispose();M.dispose()});[...Object.values(lms),...Object.values(full)].forEach(t=>t.dispose());Object.values(keep).forEach(t=>t.dispose());if(rt)rt.dispose()};
  if(gs)await new Promise(r=>setTimeout(r));const fire=addFire({kind,root,holder,mats,lite:mobile});if(gs&&fire){
    gs.ogon(fire.all[0].K);
    for(const a of fire.all)if(a.o.zone)Object.defineProperty(a,'enabled',{get:()=>!!gs.stream?.ready.has(a.o.zone)})
  }
  // отражение в полу общее; стол гостиной отражает своё
  const zerkala=gs?(scene,cam,out,w,h)=>{gs.raw(1);reflect(scene,cam,out,w,h);gs.raw(0);gs.otrazhenie(RF);gs.stol(scene,cam,holder,w,h)}:reflect;
  return{stream:gs?.stream,fire,root:holder,verh,get verhGotov(){return verhGotov},set pol(y){pol=y},kind,meta,finish,tick,renew,warm,sharpen,soften,stale,reflect:zerkala,place,dispose,get full(){return gs?gs.full+(gs.stream?.full||0):Object.keys(full).length},get pending(){return todo.size+(shot?1:0)},get glavnoe(){return todo.has('living')||!!shot&&shot.n==='living'},get fin(){return fin},get floor(){return floor}}}
// ---------- проходимость: сетка 0,2 м, обход мебели; по террасе можно подойти к перилам
export function nav(meta,n){if(meta.levels)return hodba(meta);const X0=-10,Y0=-7.1,S=.2,W=100,H=74,g=new Uint8Array(W*H),R=.2;const at=(x,y)=>[Math.floor((x-X0)/S),Math.floor((y-Y0)/S)],ctr=(i,j)=>[X0+(i+.5)*S,Y0+(j+.5)*S];
  const walls=[[-10,.42,-.12,.04],[2.58,10,-.12,.04],...meta.walls],pots=planters(n).filter(s=>s<20).map(s=>{const[x,z]=edge(s,n,.36);return[x-.85,x+.85,FRONT-z-.3,FRONT-z+.3]}),obst=[...meta.obst,...pots];
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const[x,y]=ctr(i,j);let b=y<-(wave(clampS(x+10),n)-.55)||x<-9.75||x>9.75||y>7.4;for(const o of walls)if(x>o[0]-R&&x<o[1]+R&&y>o[2]-R&&y<o[3]+R)b=1;for(const o of obst)if(x>o[0]-R*.6&&x<o[1]+R*.6&&y>o[2]-R*.6&&y<o[3]+R*.6)b=1;g[j*W+i]=b?1:0}
  // видно ли точку пола напрямую: отрезок не должен резать стену
  const seen=(a,b)=>!walls.some(o=>{let t0=0,t1=1;for(const[p,d,l,h]of[[a[0],b[0]-a[0],o[0],o[1]],[a[1],b[1]-a[1],o[2],o[3]]]){if(Math.abs(d)<1e-6){if(p<l||p>h)return false}else{let u=(l-p)/d,v=(h-p)/d;if(u>v)[u,v]=[v,u];t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1)return false}}return true});
  const free=(x,y)=>{const[i,j]=at(x,y);return i>=0&&j>=0&&i<W&&j<H&&!g[j*W+i]};
  const near=(x,y)=>{if(free(x,y))return[x,y];let best=null,bd=1e9;for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(!g[j*W+i]){const c=ctr(i,j),d=(c[0]-x)**2+(c[1]-y)**2;if(d<bd){bd=d;best=c}}return best};
  // пол за закрытой дверью и за кашпо закрываем: туда не дойти
  const s0=at(...near(...meta.rooms.living.p)),rooms=shut(g,W,H,s0[1]*W+s0[0],ctr);
  // настоящее касание: ближе 6 см к стене или предмету
  const hit=(x,y)=>[...walls,...obst].some(o=>x>o[0]-.06&&x<o[1]+.06&&y>o[2]-.06&&y<o[3]+.06);
  const los=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/.025);const nx=-(b[1]-a[1])/(d||1)*.03,ny=(b[0]-a[0])/(d||1)*.03;for(let k=0;k<=n;k++){const x=a[0]+(b[0]-a[0])*k/n,y=a[1]+(b[1]-a[1])*k/n;if(!free(x,y)||k>0&&k<n&&(!free(x+nx,y+ny)||!free(x-nx,y-ny)))return false}return true};
  const path=(a,b)=>{a=near(...a);b=near(...b);const s=at(...a),e=at(...b),D=new Float32Array(W*H).fill(1e9),F=new Int32Array(W*H).fill(-1),open=[[0,s[1]*W+s[0]]],goal=e[1]*W+e[0];D[open[0][1]]=0;
    while(open.length){let m=0;for(let i=1;i<open.length;i++)if(open[i][0]<open[m][0])m=i;const[,c]=open.splice(m,1)[0];if(c===goal)break;const ci=c%W,cj=c/W|0;for(let dj=-1;dj<2;dj++)for(let di=-1;di<2;di++){if(!di&&!dj)continue;const i=ci+di,j=cj+dj,q=j*W+i;if(i<0||j<0||i>=W||j>=H||g[q]||g[cj*W+i]||g[j*W+ci])continue;const d=D[c]+Math.hypot(di,dj);if(d<D[q]-1e-5){D[q]=d;F[q]=c;open.push([d+Math.hypot(i-e[0],j-e[1]),q])}}}
    if(F[goal]<0&&goal!==s[1]*W+s[0])return null;let p=[b],c=F[goal];while(c>=0&&c!==s[1]*W+s[0]){p.push(ctr(c%W,c/W|0));c=F[c]}p.push(a);p.reverse();const r=[p[0]];let i=0;while(i<p.length-1){let j=p.length-1;while(j>i+1&&!los(p[i],p[j]))j--;r.push(p[j]);i=j}return r};
  return{free,hit,near,los,path,seen,pots,rooms,grid:g,W,H}}
const clampS=s=>Math.min(20,Math.max(0,s));
