// Вокруг сцены: кнопка «назад» и адрес этажа, клавиатура и фокус, логотип, затемнение при смене этажа.
// Режим и выбранный этаж узнаём по разметке (data-mode у body, класс on у кнопки этажа), поэтому app.js об этом файле почти не знает
const $=s=>document.querySelector(s),B=document.body;
const asked=n=>{const k=/^#\d+$/.test(location.hash)?+location.hash.slice(1):0;return k>=2&&k<=n?k:0};
// этаж из адреса: ссылка с #17 открывает 17 этаж
export const first=(top,usual)=>asked(top)||usual;
// карточка закреплена у края экрана: телефон стоя и телефон боком. Те же условия стоят в style.css
export const tall=matchMedia('(max-width:760px) and (orientation:portrait),(max-width:760px) and (min-height:501px)'),flatWide=matchMedia('(max-height:500px) and (orientation:landscape)');
export function ui({btns,top,calm,floor,mode,fly,leaving,leave,enter,pick,shut}){
  const dlg=$('#dlg'),inFlat=()=>!!history.state?.kv;
  const dim=()=>B.classList.toggle('out',mode()==='flat'&&leaving());
  const go=()=>{leave();dim()};
  const turn=()=>{
    const f=fly();
    // Иначе в конце полёта инерция успевает донести камеру до квартиры.
    if(f?.inward){f.back=true;f.v=Math.min(0,f.v)}
  };
  const save=()=>{
    if(asked(top)===floor())return;
    try{history.replaceState(history.state,'','#'+floor())}catch{}
  };
  const put=()=>{
    save();
    try{history.pushState({kv:1},'','#'+floor())}catch{}
  };
  // При перезагрузке внутри квартиры открываем дом на том же этаже.
  // После быстрой смены квартиры запись дома ещё может указывать прежний этаж.
  const restoredFloor=asked(top);
  let restoring=inFlat(),pendingBack=false;
  if(restoring)history.back();
  addEventListener('popstate',()=>{
    if(restoring){restoring=false;
      if(restoredFloor)try{history.replaceState(null,'','#'+restoredFloor)}catch{}
      return}
    const m=mode();
    if(dlg.open){dlg.close();if(!inFlat()&&m==='flat')put();return}
    if(!inFlat()){
      if(m==='flat'){
        if(leaving())pendingBack=true;
        else go();
      }else if(m==='fly')turn();
      else if(m==='tower'&&asked(top)&&asked(top)!==floor())pick(asked(top));
    }else if(m==='tower'){
      if(asked(top))pick(asked(top));
      enter();
    }
  });
  const focus=id=>$(id).focus({preventScroll:true});
  new MutationObserver(list=>{
    const m=mode(),was=list[0].oldValue;
    dim();
    if(m==='load'||m==='nogl'||m===was)return;
    const inside=m==='flat'||m==='fly'&&fly()?.inward&&!fly().back;
    if(inside){if(!inFlat())put()}
    else if(inFlat()&&!restoring)history.back();
    if(m==='tower'){
      shut();pendingBack=false;
      if(was==='fly'){
        save();
        requestAnimationFrame(()=>{if(mode()==='tower')focus('#enter')});
      }
    }
    if(m==='flat')focus('#rt');
  }).observe(B,{attributes:true,attributeFilter:['data-mode'],attributeOldValue:true});

  // В панели лифта одна остановка Tab. Стрелки идут по двум колонкам.
  const lift=$('#btns');
  for(const n in btns){
    if(btns[n].classList.contains('sold'))btns[n].setAttribute('aria-label',`Этаж ${n}, продано`);
  }
  let timer;
  const sync=()=>{
    for(const n in btns){
      const on=btns[n].classList.contains('on');
      if(btns[n].getAttribute('aria-pressed')!==String(on)){
        btns[n].setAttribute('aria-pressed',on);btns[n].tabIndex=on?0:-1;
      }
    }
    clearTimeout(timer);
    if(mode()==='flat')save();
    else timer=setTimeout(()=>{if(mode()==='tower'&&(asked(top)||floor()!==24))save()},400);
  };
  new MutationObserver(sync).observe(lift,{subtree:true,attributes:true,attributeFilter:['class']});sync();
  lift.addEventListener('keydown',e=>{
    const d={ArrowUp:2,ArrowDown:-2,ArrowLeft:1,ArrowRight:-1}[e.key];
    if(!d||mode()!=='tower')return;
    e.preventDefault();e.stopPropagation();pick(floor()+d);btns[floor()].focus();
  });
  addEventListener('keydown',e=>{
    if(e.key!=='Escape'||dlg.open)return;
    if(mode()==='fly')turn();else dim();
  });
  $('#out').addEventListener('click',dim);
  $('.logo').addEventListener('click',e=>{
    if(e.metaKey||e.ctrlKey||e.shiftKey||!/flat|fly/.test(mode()))return;
    e.preventDefault();mode()==='flat'?go():turn();
  });
  $('#rt').tabIndex=$('#dlg .ok').tabIndex=-1;
  const cost=document.createElement('p');cost.id='rc';$('#rk').after(cost);
  const dark=document.createElement('div');dark.id='shade';B.append(dark);
  return{cost,shade(act){
    const swap=()=>{
      act();
      if(pendingBack){pendingBack=false;go()}
      else if(mode()==='flat')focus('#rt');
    };
    if(calm){swap();return}
    dark.classList.add('on');
    setTimeout(()=>{swap();setTimeout(()=>dark.classList.remove('on'),90)},260);
  }};
}
