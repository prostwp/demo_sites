// Квартира: геометрия из flat.bin, свет из запечённых карт, отражения с живой пробы
import * as T from 'three';
import {wave,planters,edge,lev,FRONT} from './world.js';
import {hdr} from './post.js';
// материал: [картинка, размер плитки в метрах, шероховатость, сила рельефа]
const TX={oak_floor:['floor',2,.27,.5],oak:['wood',.95,.42,.35],walnut:['walnut',.95,.34,.3],plaster:['plaster',1.8,.88,.35],ceiling:['plaster',1.8,.95,.2],clay:['plaster',.7,.72,.6],pot:['plaster',.7,.8,.6],boucle:['boucle',.34,1,.9],olive:['boucle',.30,1,.9],terracotta:['linen',.26,.9,.7],linen:['linen',.26,.92,.6],curtain:['linen',.34,.95,.4],stone:['stone',1.2,.24,.2],marble:['marble',1.9,.12,0],rug:['rug',.62,1,.9],tile:['tile',1.0,.12,.7],deck:['floor',2,.6,.6],art:['art',1,.9,0]};
const FLAT={dark:['#191817',.36,.35],bronze:['#d3b88e',.30,1],white:['#efece6',.10,0],bark:['#4a3626',.9,0],soil:['#241c15',1,0],book1:['#d2c8b6',.7,0],book2:['#7d4a38',.7,0],book3:['#4b5a57',.7,0]};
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
const L=new T.TextureLoader();
export const picture=async u=>{if(!await flips)return new Promise((r,j)=>L.load(u,r,0,()=>j(new Error('не загрузилось '+u))));const q=await fetch(u);if(!q.ok)throw new Error(q.status+' '+u);const t=new T.Texture(await createImageBitmap(await q.blob(),{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'}));t.flipY=false;t.needsUpdate=true;return t};
const load=async(u,srgb,rep,an)=>{const t=await picture(u);t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=an}return t};
let shared=null;const materials=(base,mobile,step)=>{if(shared)return shared;const tex={},need=[...new Set(Object.values(TX).map(v=>v[0]))],an=mobile?4:8;shared=Promise.all(need.flatMap(n=>[load(`${base}tex/${n}.webp`,true,1,an).then(t=>{tex[n]=t;step()}),n==='art'||n==='marble'||(mobile&&/rug|linen|boucle/.test(n))?0:load(`${base}tex/${n}_n.webp`,false,1,an).then(t=>tex[n+'_n']=t)])).then(()=>tex);shared.catch(()=>shared=null);return shared};
// геометрия: gzip раскрывает сам браузер, старые берут ту же укладку без сжатия
const mesh=async(dir,size)=>{let b;if(typeof DecompressionStream==='function'){const r=await fetch(dir+'flat.pkz');if(!r.ok)throw new Error(r.status+' '+dir);b=await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}else b=await get(dir+'flat.pk','arrayBuffer');if(b.byteLength!==size)throw new Error('геометрия повреждена');return new Uint8Array(b)};
const get=async(u,k)=>{const r=await fetch(u);if(!r.ok)throw new Error(r.status+' '+u);return r[k]()};
// общие для всех планировок: сборщики отражений, по одному на размер (внутри у них буфер этого размера)
const PM={},pmrem=(R,n)=>{if(!PM[n]){PM[n]=new T.PMREMGenerator(R);PM[n].compileCubemapShader()}return PM[n]};
export async function loadFlat(renderer,base,kind,mobile,half,onp){
  const dir=base+kind+'/',meta=await get(dir+'flat.json','json'),groups=meta.groups,lms={};let k=0;const total=groups.length+13,step=()=>onp(Math.min(.97,++k/total));
  const[bin,tex]=await Promise.all([mesh(dir,meta.bytes).then(b=>(step(),b)),materials(base,mobile,step),...groups.map(async g=>{const t=await load(`${dir}lm_${g}${half?'_s':''}.webp`,true);t.channel=1;t.anisotropy=4;t.generateMipmaps=true;t.onUpdate=()=>{t.onUpdate=null;t.image.close&&t.image.close()};lms[g]=t;step()})]);
  // границы комнат для отражений: из описания планировки
  const BU={};for(const k in meta.env)BU[k]={uPc:{value:new T.Vector3()},uPa:{value:new T.Vector3()},uPb:{value:new T.Vector3()}};
  const DK={uN:{value:24}},root=new T.Group(),plg=new T.Group(),mats={},byName={};
  function mat(g,m){const id=g+m;if(mats[id])return mats[id];const lm=lms[g],x=TX[m],f=FLAT[m],o={envMapIntensity:1};let M;
    if(x){const own=t=>{if(!t)return null;const c=t.clone();c.repeat.setScalar(1/(1000*x[1]));c.needsUpdate=true;return c};M=new T.MeshStandardMaterial({color:'#fff',roughness:x[2],map:own(tex[x[0]]),normalMap:x[3]?own(tex[x[0]+'_n']):null});if(x[3])M.normalScale.setScalar(x[3])}
    else if(f)M=new T.MeshStandardMaterial({color:f[0],roughness:f[1],metalness:f[2]});
    if(m==='curtain'||m==='art')M.side=T.DoubleSide;
    M.lightMap=lm;M.lightMapIntensity=meta.range[g]*Math.PI;
    const metal=f&&f[2]>=1,floorM=m==='oak_floor'&&!mobile,deck=m==='deck';
    // без своего ключа three берёт из кэша чужой шейдер: у настила пропадала обрезка по кромке, у пола отражение
    M.customProgramCacheKey=()=>[floorM,deck,metal,!!M.normalMap].join();M.onBeforeCompile=s=>{if(deck){Object.assign(s.uniforms,DK);s.vertexShader='varying vec2 vDk;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvDk=position.xz/2000.;')}Object.assign(s.uniforms,BU[roomOf(g,m)]);if(floorM){Object.assign(s.uniforms,RF);s.vertexShader='varying vec4 vRf;uniform mat4 uRm;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvRf=uRm*modelMatrix*vec4(transformed,1.);')}
      s.fragmentShader='uniform vec3 uPc,uPa,uPb;\n'+(deck?'varying vec2 vDk;uniform float uN;\n':'')+(floorM?'varying vec4 vRf;uniform sampler2D uRf;uniform float uRk;\n':'')+s.fragmentShader.replace('#include <envmap_physical_pars_fragment>',ENVBOX).replace('#include <map_fragment>',deck?`#include <map_fragment>
{float t=(vDk.x+10.)/90.84956*6.2831853,wd=2.5+2.9*pow(.5+.5*sin(2.*t+uN*.235+.4),1.25)+1.1*(.5+.5*sin(3.*t-uN*.16+1.2));if(vDk.y>wd-.09)discard;diffuseColor.rgb*=mix(1.,.45,smoothstep(wd-.21,wd-.19,vDk.y));}`:'#include <map_fragment>').replace('#include <lights_fragment_maps>',T.ShaderChunk.lights_fragment_maps
      .replace(/iblIrradiance \+= getIBLIrradiance\([^;]*;/,'')
      // лёгкий боковой свет по карте нормалей, чтобы букле и лён не были плоскими; отражения гаснут там, где темно
      .replace('irradiance += lightMapIrradiance;',`${M.normalMap?'lightMapIrradiance*=clamp(1.+.55*(mapN.x+mapN.y),.4,1.6);':''}lightMapIrradiance*=vec3(.99,1.,1.05);irradiance += lightMapIrradiance;`)+`
      #ifdef USE_LIGHTMAP
      ${metal?'':'radiance*=clamp(dot(lightMapTexel.rgb,vec3(3.2)),.25,1.);'}
      ${floorM?`if(uRk>0.){vec2 ru=vRf.xy/vRf.w+(mapN.xy)*vec2(.012,.03);vec3 rc=vec3(0.);for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){float wg=(3.-abs(float(i)))*(3.-abs(float(j)));rc+=wg*min(textureLod(uRf,ru+vec2(float(i)*.0030,float(j)*.0062),2.2).rgb,vec3(3.));}radiance=mix(radiance,rc/81.*1.25,uRk);}`:''}
      #endif`)};
    M.userData.name=m;M.userData.room=roomOf(g,m);(byName[m]=byName[m]||[]).push(M);return mats[id]=M}
  const lampM={lamp:new T.MeshBasicMaterial({color:new T.Color(1.75,1.42,1.05)}),led:new T.MeshBasicMaterial({color:new T.Color(3.4,2.4,1.5)}),spot:new T.MeshBasicMaterial({color:new T.Color(7,5.2,3.4)}),fire:new T.MeshBasicMaterial({color:new T.Color(3.4,1.15,.22)})};
  const mirror=new T.MeshStandardMaterial({color:'#e8ebea',metalness:1,roughness:0});mirror.customProgramCacheKey=()=>'mirror';mirror.onBeforeCompile=s=>{Object.assign(s.uniforms,BU.bath);s.fragmentShader='uniform vec3 uPc,uPa,uPb;\n'+s.fragmentShader.replace('#include <envmap_physical_pars_fragment>',ENVBOX)};const glass=new T.MeshStandardMaterial({color:'#9fb0b0',roughness:.03,transparent:true,opacity:.16,depthWrite:false});
  const leafM=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
  // листья у самых глаз растворяются, а не закрывают вид
  leafM.customProgramCacheKey=()=>'leaf';leafM.onBeforeCompile=s=>{s.vertexShader='varying float vNr;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvNr=-mvPosition.z;');s.fragmentShader='varying float vNr;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>smoothstep(.35,.95,vNr))discard;')};
  // части разбираем порциями по 6 мс: между ними успевает нарисоваться кадр
  let at=0,t0=performance.now();for(const p of meta.parts){if(performance.now()-t0>6){await new Promise(r=>setTimeout(r));t0=performance.now()}const n=p.v,P=new Int16Array(n*4),N=new Int8Array(n*4),A=new Int16Array(n*2),B=new Uint16Array(n*2),I=new(n>65535?Uint32Array:Uint16Array)(p.i);
    const s16=(o,st,k)=>{let v=0;for(let i=0,h=at+n;i<n;i++){const z=bin[at+i]|bin[h+i]<<8;v=v+(z>>>1^-(z&1))|0;o[i*st+k]=v}at+=2*n},s8=(o,st,k)=>{let v=0;for(let i=0;i<n;i++)o[i*st+k]=v=v+bin[at+i]|0;at+=n};
    s16(P,4,0);s16(P,4,1);s16(P,4,2);s16(A,2,0);s16(A,2,1);s16(B,2,0);s16(B,2,1);s8(N,4,0);s8(N,4,1);s8(N,4,2);for(let i=0,hw=0;i<p.i;i++){let c=bin[at++],v=c&127,q=7;while(c&128){c=bin[at++];v|=(c&127)<<q;q+=7}I[i]=hw-v;if(!v)hw++}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,4));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('uv',new T.BufferAttribute(A,2));g.setAttribute('uv1',new T.BufferAttribute(B,2,true));g.setIndex(new T.BufferAttribute(I,1));
    let M;if(p.g==='raw')M=lampM[p.m]||(p.m==='mirror'?mirror:glass);else if(p.g.endsWith('_leaf')){const C=new Float32Array(n*3);for(let i=0;i<n;i++){const l=Math.min(1.6,B[i*2]/65535*4)*1.9+.05;C[i*3]=.105*l;C[i*3+1]=.150*l;C[i*3+2]=.055*l}g.setAttribute('color',new T.BufferAttribute(C,3));M=leafM}else M=mat(p.g,p.m);
    const m=new T.Mesh(g,M);m.userData.k=p.g+':'+p.m;(p.g.startsWith('pl')?plg:root).add(m)}
  root.scale.setScalar(1/2000);
  // стёкла между импостами; проём с x от 0.4 до 2.6 открыт, вторая створка сдвинута влево
  const holder=new T.Group();holder.add(root);const MX=[-10,-8.35,-6.7,-5.05,-3.08,-1.35,.4,2.6,4.45,6.3,8.15,10],pane=new T.MeshStandardMaterial({color:'#0c1013',roughness:.02,metalness:0,transparent:true,opacity:.10,depthWrite:false,side:T.DoubleSide});
  for(let i=0;i<MX.length-1;i++){if(i===6)continue;const w=MX[i+1]-MX[i],m=new T.Mesh(new T.PlaneGeometry(w,3.18),pane);m.position.set(MX[i]+w/2,1.6,.04);m.renderOrder=5;holder.add(m)}
  // тёмная рама снаружи закрывает торцы стен и балку над окнами
  const frame=new T.MeshStandardMaterial({color:'#191817',roughness:.4});for(const[x,y,w,h]of[[-10.1,1.63,.24,3.26],[10.1,1.63,.24,3.26],[-6.6,3.1,7.2,.34]]){const m=new T.Mesh(new T.BoxGeometry(w,h,.05),frame);m.position.set(x,y,.225);holder.add(m)}
  // боковые экраны: терраса квартиры не переходит в соседскую
  const scr=[-10,10].map(x=>{const m=new T.Mesh(new T.BoxGeometry(.05,1,1),new T.MeshBasicMaterial({color:'#8a7a6c'}));m.userData.x=x;holder.add(m);return m});
  // кашпо с травой: копии одной модели по кромке этого этажа
  const pots=Array.from({length:5},()=>{const g=new T.Group(),i=new T.Group();i.scale.setScalar(1/2000);i.position.z=-6.2;plg.children.forEach(m=>{const c=new T.Mesh(m.geometry,m.material);c.userData.k=m.userData.k;i.add(c)});g.add(i);holder.add(g);return g});
  const names=Object.keys(meta.env),todo=new Set(names),stale=()=>names.forEach(n=>todo.add(n));let floor=0;const place=n=>{if(n!==floor)stale();floor=n;const y=lev(n),z=FRONT;holder.position.set(0,y,z);DK.uN.value=n;for(const k in BU){const e=meta.env[k],q=BU[k];q.uPc.value.set(e[0],y+1.35,z-e[1]);q.uPa.value.set(e[2],y,z-e[5]);q.uPb.value.set(e[3],y+e[6],z-e[4]+.05)}
    scr.forEach(m=>{const x=m.userData.x,d=wave(x+10,n)-.2;m.scale.set(1,2.1,d);m.position.set(x,1.03,d/2)});const L=planters(n).filter(s=>s<20);pots.forEach((g,i)=>{g.visible=i<L.length;if(g.visible){const[x,zz,r]=edge(L[i],n,.36);g.position.set(x,0,zz-z);g.rotation.y=r}});holder.updateMatrixWorld(true)};
  const target={};for(const m in FINISH[0].c)target[m]=new T.Color(FINISH[0].c[m]);const setNow=()=>{for(const m in target)(byName[m]||[]).forEach(M=>M.color.copy(target[m]))};setNow();
  let moving=0;let fin=-1;const finish=(i,now)=>{if(fin===i&&now&&moving<=0)return;fin=i;for(const m in FINISH[i].c)target[m].set(FINISH[i].c[m]);if(now){setNow();moving=0;stale()}else moving=1};
  const tick=dt=>{if(moving<=0)return false;moving-=dt*.7;const k=1-Math.exp(-dt*6);for(const m in target)(byName[m]||[]).forEach(M=>M.color.lerp(target[m],k));if(moving<=0){setNow();stale()}return true};
  // отражения: гостиная, спальня, ванная. После смены отделки или этажа снимаются заново, по одной комнате за кадр
  const env={},keep={},cubeSize=n=>mobile?128:n==='bath'?512:256,shoot=(n,f)=>{const z=cubeSize(n),rt=new T.WebGLCubeRenderTarget(z,{type:T.HalfFloatType});renderer.initRenderTarget(rt);if(f)f(rt);keep[n]=pmrem(renderer,z).fromCubemap(rt.texture,keep[n]||null);env[n]=keep[n].texture;rt.dispose()},all=[...Object.values(byName).flat(),mirror];
  const put=(M,t)=>{if(!M.envMap)M.needsUpdate=true;M.envMap=t},spread=()=>{for(const id in mats)put(mats[id],env[mats[id].userData.room]);put(mirror,env.bath);put(glass,env.bath);put(pane,env.living)};
  // сначала пустые отражения того же размера: тогда материалы собираются один раз, а не заново после съёмки
  names.forEach(n=>shoot(n));spread();
  const renew=scene=>{const n=todo.values().next().value;if(!n)return false;todo.delete(n);const e=meta.env[n],wasV=holder.visible,k=RF.uRk.value,v=all.map(M=>M.envMapIntensity);holder.visible=true;RF.uRk.value=0;all.forEach(M=>M.envMapIntensity=.4);
    shoot(n,rt=>{const c=new T.CubeCamera(.1,6000,rt);c.position.set(e[0],holder.position.y+1.35,holder.position.z-e[1]);scene.add(c);c.update(renderer,scene);scene.remove(c)});all.forEach((M,i)=>M.envMapIntensity=v[i]);holder.visible=wasV;RF.uRk.value=k;spread();return true};
  // прогрев: текстуры уходят в видеопамять по одной за кадр
  const warm=async frame=>{const seen=new Set(),L=[...Object.values(lms),...Object.values(mats).flatMap(M=>[M.map,M.normalMap])];for(const t of L)if(t&&!seen.has(t.source)){seen.add(t.source);renderer.initTexture(t);await frame()}};
  // отражение комнаты в полу
  const rt=mobile?null:new T.WebGLRenderTarget(4,4,{...hdr(renderer),generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),vc=new T.PerspectiveCamera(),hide=[];root.children.forEach(m=>{if(/oak_floor|rug|:deck/.test(m.userData.k))hide.push(m)});const v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3(),pl=new T.Plane(),cp=new T.Vector4(),qq=new T.Vector4();
  function reflect(scene,cam,out,w,h){if(!rt)return;const y=holder.position.y;cam.updateMatrixWorld();v1.setFromMatrixPosition(cam.matrixWorld);if(v1.y<y+.05){RF.uRk.value=0;return}rt.setSize(w>>1,h>>1);v2.set(0,0,-1).transformDirection(cam.matrixWorld);v3.set(0,1,0).transformDirection(cam.matrixWorld);
    vc.position.set(v1.x,2*y-v1.y,v1.z);vc.up.set(v3.x,-v3.y,v3.z);vc.lookAt(v1.x+v2.x,2*y-v1.y-v2.y,v1.z+v2.z);vc.updateMatrixWorld();vc.projectionMatrix.copy(cam.projectionMatrix);vc.matrixWorldInverse.copy(vc.matrixWorld).invert();RF.uRm.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
    // косая ближняя плоскость: всё, что ниже пола, в отражение не попадает
    pl.setFromNormalAndCoplanarPoint(new T.Vector3(0,1,0),v3.set(0,y+.003,0)).applyMatrix4(vc.matrixWorldInverse);cp.set(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant);const P=vc.projectionMatrix,e=P.elements;qq.set((Math.sign(cp.x)+e[8])/e[0],(Math.sign(cp.y)+e[9])/e[5],-1,(1+e[10])/e[14]);cp.multiplyScalar(2/cp.dot(qq));e[2]=cp.x;e[6]=cp.y;e[10]=cp.z+1;e[14]=cp.w;vc.projectionMatrixInverse.copy(P).invert();
    RF.uRk.value=0;RF.uRf.value=null;hide.forEach(m=>m.visible=false);out.visible=false;const o=renderer.getRenderTarget();renderer.setRenderTarget(rt);renderer.clear();renderer.render(scene,vc);renderer.setRenderTarget(o);hide.forEach(m=>m.visible=true);out.visible=true;RF.uRf.value=rt.texture;RF.uRk.value=1}
  const dispose=()=>{holder.removeFromParent();holder.traverse(o=>o.geometry&&o.geometry.dispose());Object.values(mats).forEach(M=>{if(M.map)M.map.dispose();if(M.normalMap)M.normalMap.dispose();M.dispose()});Object.values(lms).forEach(t=>t.dispose());Object.values(keep).forEach(t=>t.dispose());if(rt)rt.dispose()};
  return{root:holder,kind,meta,finish,tick,renew,warm,stale,reflect,place,dispose,get pending(){return todo.size},get fin(){return fin},get floor(){return floor}}}
// ---------- проходимость: сетка 0,2 м, обход мебели; по террасе можно подойти к перилам
export function nav(meta,n){const X0=-10,Y0=-7.1,S=.2,W=100,H=74,g=new Uint8Array(W*H),R=.2;const at=(x,y)=>[Math.floor((x-X0)/S),Math.floor((y-Y0)/S)],ctr=(i,j)=>[X0+(i+.5)*S,Y0+(j+.5)*S];
  const walls=[[-10,.42,-.12,.04],[2.58,10,-.12,.04],...meta.walls],pots=planters(n).filter(s=>s<20).map(s=>{const[x,z]=edge(s,n,.36);return[x-.85,x+.85,FRONT-z-.3,FRONT-z+.3]}),obst=[...meta.obst,...pots];
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const[x,y]=ctr(i,j);let b=y<-(wave(clampS(x+10),n)-.55)||x<-9.75||x>9.75||y>7.4;for(const o of walls)if(x>o[0]-R&&x<o[1]+R&&y>o[2]-R&&y<o[3]+R)b=1;for(const o of obst)if(x>o[0]-R*.6&&x<o[1]+R*.6&&y>o[2]-R*.6&&y<o[3]+R*.6)b=1;g[j*W+i]=b?1:0}
  // видно ли точку пола напрямую: отрезок не должен резать стену
  const seen=(a,b)=>!walls.some(o=>{let t0=0,t1=1;for(const[p,d,l,h]of[[a[0],b[0]-a[0],o[0],o[1]],[a[1],b[1]-a[1],o[2],o[3]]]){if(Math.abs(d)<1e-6){if(p<l||p>h)return false}else{let u=(l-p)/d,v=(h-p)/d;if(u>v)[u,v]=[v,u];t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1)return false}}return true});
  const free=(x,y)=>{const[i,j]=at(x,y);return i>=0&&j>=0&&i<W&&j<H&&!g[j*W+i]};
  const near=(x,y)=>{if(free(x,y))return[x,y];let best=null,bd=1e9;for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(!g[j*W+i]){const c=ctr(i,j),d=(c[0]-x)**2+(c[1]-y)**2;if(d<bd){bd=d;best=c}}return best};
  // настоящее касание: ближе 6 см к стене или предмету
  const hit=(x,y)=>[...walls,...obst].some(o=>x>o[0]-.06&&x<o[1]+.06&&y>o[2]-.06&&y<o[3]+.06);
  const los=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/.025);const nx=-(b[1]-a[1])/(d||1)*.03,ny=(b[0]-a[0])/(d||1)*.03;for(let k=0;k<=n;k++){const x=a[0]+(b[0]-a[0])*k/n,y=a[1]+(b[1]-a[1])*k/n;if(!free(x,y)||k>0&&k<n&&(!free(x+nx,y+ny)||!free(x-nx,y-ny)))return false}return true};
  const path=(a,b)=>{a=near(...a);b=near(...b);const s=at(...a),e=at(...b),D=new Float32Array(W*H).fill(1e9),F=new Int32Array(W*H).fill(-1),open=[[0,s[1]*W+s[0]]],goal=e[1]*W+e[0];D[open[0][1]]=0;
    while(open.length){let m=0;for(let i=1;i<open.length;i++)if(open[i][0]<open[m][0])m=i;const[,c]=open.splice(m,1)[0];if(c===goal)break;const ci=c%W,cj=c/W|0;for(let dj=-1;dj<2;dj++)for(let di=-1;di<2;di++){if(!di&&!dj)continue;const i=ci+di,j=cj+dj,q=j*W+i;if(i<0||j<0||i>=W||j>=H||g[q]||g[cj*W+i]||g[j*W+ci])continue;const d=D[c]+Math.hypot(di,dj);if(d<D[q]-1e-5){D[q]=d;F[q]=c;open.push([d+Math.hypot(i-e[0],j-e[1]),q])}}}
    if(F[goal]<0&&goal!==s[1]*W+s[0])return null;let p=[b],c=F[goal];while(c>=0&&c!==s[1]*W+s[0]){p.push(ctr(c%W,c/W|0));c=F[c]}p.push(a);p.reverse();const r=[p[0]];let i=0;while(i<p.length-1){let j=p.length-1;while(j>i+1&&!los(p[i],p[j]))j--;r.push(p[j]);i=j}return r};
  return{free,hit,near,los,path,seen,pots,grid:g,W,H}}
const clampS=s=>Math.min(20,Math.max(0,s));
