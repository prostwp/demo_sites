// Знакомство видеокарты с квартирой. Каждый материал она готовит отдельно под каждый вид буфера, и у нового посетителя это 10-15 мс на штуку.
// Без этого всё падало на первый кадр с квартирой: влёт вставал на 120-190 мс. Рисуем каждый по разу в крошечные буферы тех же видов (кадр, отражение в полу и в комнате, а предметам на слое 5 ещё и отражение в столе), пока квартира грузится.
// Вместо текстур точка: шейдеру всё равно, а настоящие в это время ещё заливаются.
import * as T from 'three';
import {hdr} from './post.js';
let bufy=null;const videl=new Set(),cam=new T.PerspectiveCamera(),tochki={};
const tochka=k=>{if(!tochki[k]){const t=tochki[k]=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);t.channel=k;t.needsUpdate=true}return tochki[k]};
// ждём, пока видеокарта разберёт всё поставленное в очередь, и не останавливаем при этом кадр: спросить её напрямую значит встать
const svobodna=async(gl,next)=>{const s=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);let k=0;gl.flush();do await next();while(++k<20&&gl.clientWaitSync(s,0,0)===gl.TIMEOUT_EXPIRED);gl.deleteSync(s);return k};
export async function znakomstvo(R,list,next){
  bufy??=[new T.WebGLRenderTarget(4,4,{...hdr(R),samples:4}),new T.WebGLRenderTarget(4,4,hdr(R)),new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType})];
  const gl=R.getContext();await svobodna(gl,next);let t0=performance.now(),n=0,za=1;
  for(const m of list){const M=m.material,g=m.geometry;if(!M||Array.isArray(M))continue;const pr=R.properties.get(M).currentProgram;if(!pr)continue;
    const id=[pr.id,M.side,M.transparent,M.depthWrite,M.depthTest,M.blending,...Object.entries(g.attributes).map(([k,a])=>k+a.itemSize+a.array.constructor.name+a.normalized)].join();if(videl.has(id))continue;videl.add(id);
    for(const b of m.layers.isEnabled(5)?bufy:bufy.slice(0,2)){const o=R.getRenderTarget(),c=m.frustumCulled,v=m.visible,put=[];
      for(const k of['map','normalMap','lightMap'])if(M[k]){put.push([M,k,M[k]]);M[k]=tochka(M[k].channel)}
      if(M.uniforms)for(const k of['uM','uNm','uRx','uLm'])if(M.uniforms[k]){put.push([M.uniforms[k],'value',M.uniforms[k].value]);M.uniforms[k].value=tochka(0)}
      m.frustumCulled=false;m.visible=true;R.setRenderTarget(b);R.render(m,cam);R.setRenderTarget(o);m.frustumCulled=c;m.visible=v;for(const[q,k,x]of put)q[k]=x;
      // кадр уложился: видеокарта всё это уже знает, берём больше за раз; затянулся: снова по одному
      if(++n>=za){const k=await svobodna(gl,next),t=performance.now();za=k<2&&t-t0<24?Math.min(4,za+1):1;t0=t;n=0}}}}
