import * as T from 'three';
// Один владелец очереди загрузки. Уровень публикуем только после прогрева.
// Указаны реальные переходы, в том числе через комнаты без своей карты.
const edges={
 living:'dine study pool',hall:'dine study wc',dining:'dine work pool',kitchen:'dine work',
 terrace:'pool dine',work:'work dine',cloak:'work dine',study:'study guest wc',
 guest:'guest gbath wc',gbath:'gbath guest',wc:'wc study guest',gent:'guest gbath wc',
 lobby:'study guest wc',gallery:'bed bed2 cinema',mlobby:'bed dress',master:'bed dress mbath roof',
 dress:'dress bed mbath gym',mbath:'mbath bed dress',gym:'gym sauna dress',gymlob:'gym sauna dress',
 sauna:'sauna gym',gshower:'gym sauna',bed2:'bed2 bed3 roof',bed3:'bed3 bed2 roof',
 bath2:'bed2',bath3:'bed3',lob2:'bed2 cinema',lob3:'bed3 cinema',corr:'bed2 bed3 cinema roof',
 cinema:'cinema roof',laundry:'cinema roof',togon:'roof cinema bed3',thoz:'roof bed'
};
const living=new Set(['living','hall','dining','kitchen','terrace','study','lobby','gallery']);
export function rooms({meta,dir,lite,fetch,opts,lightmap,picture,gs,stage,upload}){
 const ready=new Set(),zones=meta.zones,abort=opts.signal;
 const tex=gs.tex,small=new Map(),full=new Map(),art=new Map(),extra=new Map();
 function setMap(g,t){
  for(const X of Object.values(gs.mats))if(X.userData.g===g)X.uniforms.uLm.value=t
 }
 function swap(a,b){
  for(const X of Object.values(gs.mats))if(X.uniforms.uM.value===a)X.uniforms.uM.value=b
 }
 function release(near){
  for(const [g,t] of full)if(!near.has(g)){
   setMap(g,small.get(g));t.dispose();full.delete(g)
  }
  for(const [g,t] of extra)if(!near.has(g)){
   swap(t,tex[art.get(g).name]);t.dispose();extra.delete(g)
  }
 }
 async function map(url,srgb,clamp,lm=false){
  const t=await (lm?lightmap:picture)(url,opts);
  t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace;
  t.wrapS=t.wrapT=clamp?T.ClampToEdgeWrapping:T.RepeatWrapping;
  t.anisotropy=lm||lite?4:8;
  t.generateMipmaps=true;
  return t
 }
 let limited=lite,focus='living',run=null,live=false,destroyed=false,serial=0;
 const active=()=>!destroyed&&!abort?.aborted;
 async function data(url,method){
  const res=await fetch(url,opts);
  if(!res.ok)throw Error(res.status+' '+url);
  return res[method]();
 }
 async function geo(path,size){
  const zip=typeof DecompressionStream==='function';
  let b=await data(path+'geo.pk'+(zip?'z':''),'arrayBuffer');
  if(zip)b=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  if(size!==b.byteLength)throw Error('Размер геометрии '+path);
  return new Uint8Array(b)
 }
 const path=g=>dir+'r/'+g+'/';
 async function load(g,frame,compile){
  const d=path(g),info=await data(d+'room.json','json');
  const pending=new Map();
  for(const q of Object.values(info.mat))for(const [k,s] of [['map',1],['nmap',0],['rm',0]]){
   const n=q[k];if(n&&!tex[n]&&!pending.has(n)){
    if(k!=='map')throw Error('Нет общей текстуры '+n);
    art.set(g,{name:n,clamp:q.clamp});
    pending.set(n,map(d+n+'_s.webp',s,q.clamp))
   }
  }
  const [bin,lm,...maps]=await Promise.all([geo(d,info.bytes),map(d+'lm_'+g+'_q.webp',true,true,true),...pending.values()]);
  if(!active()){for(const t of [lm,...maps])t.dispose();return}
  let i=0;
  for(const n of pending.keys()){const t=maps[i++];await upload(t,frame);tex[n]=t}
  await upload(lm,frame);
  small.set(g,lm);
  const group=await gs.addRoom(g,info,lm,bin);
  await frame();
  await stage(group,frame,compile);
  if(!active()){group.traverse(m=>m.geometry?.dispose());return}
  gs.group.add(group);group.updateWorldMatrix(true,true);ready.add(g);api.redraw?.();await frame();
 }
 async function level(l,frame,compile){
  const todo=Object.keys(zones).filter(g=>meta.rooms[zones[g]].lv===l&&!ready.has(g));
  while(todo.length&&active()){
   const close=(edges[focus]||'').split(' ');
   const i=todo.findIndex(g=>zones[g]===focus);
   const j=todo.findIndex(g=>close.includes(g));
   const [g]=todo.splice(i>=0?i:j>=0?j:0,1);
   await load(g,frame,compile);
  }
 }
 // Регулируем резкость только после завершения очереди геометрии. При смене
 // комнаты выбрасываем устаревший результат ещё до передачи на видеокарту.
 function refresh(){
  if(!live||run||!active())return run;
  const token=serial;
  run=(async()=>{
   const near=new Set((edges[focus]||'').split(' ').filter(g=>ready.has(g)));
   const inLiving=living.has(focus);
   const still=()=>live&&token===serial&&active()&&live.alive();
   release(near);
   if(!inLiving)gs.soften();
   for(const g of near){
    if(!still())return;
    if(!full.has(g)){
     const t=await map(path(g)+'lm_'+g+(limited?'_s':'')+'.webp',true,true,true);
     if(!still()){t.dispose();return}
     await upload(t,live.next);
     if(!still()){t.dispose();return}
     full.set(g,t);setMap(g,t);api.redraw?.()
    }
    const a=art.get(g);
    if(a&&!limited&&!extra.has(g)){
     const t=await map(path(g)+a.name+'.webp',true,a.clamp);
     if(!still()){t.dispose();return}
     await upload(t,live.next);
     if(!still()){t.dispose();return}
     extra.set(g,t);swap(tex[a.name],t)
    }
   }
   if(inLiving&&!limited&&still())await gs.sharpen(upload,live.next,still)
  })().catch(e=>{if(active())console.warn('Свет комнаты',e)}).finally(()=>{run=null;if(token!==serial)refresh()});
  return run;
 }
 const api={level,ready,limit(weak){limited=lite||weak},focus(k){if(focus!==k){focus=k;serial++;refresh()}return run},
  get busy(){return !!run},
  async sharpen(next,alive){
   live={next,alive};
   // Смена комнаты во время загрузки уже подняла serial. Дожидаемся актуальной карты.
   await refresh();while(run&&active()&&live)await run
  },
  get full(){return full.size},
  soften(){live=false;serial++;release(new Set());gs.soften()},
  dispose(){destroyed=true;this.soften()}};
 return api;
}
