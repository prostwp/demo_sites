// После влёта камера сама отходит внутрь комнаты и поворачивается к окну: одно плавное движение из покоя в покой. Любое касание, клавиша или колесо его отменяет.
export function vzglyad(me,calm){let d=null;const near=(a,b)=>{let q=(b-a)%(2*Math.PI);return q>Math.PI?q-2*Math.PI:q<-Math.PI?q+2*Math.PI:q};
  // скорость и ускорение на концах нулевые
  const e=t=>t*t*t*(t*(t*6-15)+10);
  return{get idet(){return!!d},
    // p описание из flat.json, tel вертикальный экран
    start(p,tel){if(!p||calm)return;const l=tel&&p.m||p.l,[X,Y]=p.p||[me.x,me.y],dx=l[0]-X,dy=l[1]-Y;d={t:-p.zhdat,T:p.dlit,x0:me.x,y0:me.y,X:X-me.x,Y:Y-me.y,y:me.yaw,q:me.pitch,dy:near(me.yaw,Math.atan2(dx,dy)),dq:Math.atan2(l[2]-1.55,Math.hypot(dx,dy))-me.pitch}},
    stop(){if(d){d=null;me.tyaw=me.yaw;me.tpitch=me.pitch;me.vy=me.vp=0}},
    shag(dt){if(!d)return false;d.t+=dt;if(d.t<=0)return false;const k=e(Math.min(1,d.t/d.T));me.x=me.cx=d.x0+d.X*k;me.y=me.cy=d.y0+d.Y*k;me.cvx=me.cvy=0;me.yaw=me.tyaw=d.y+d.dy*k;me.pitch=me.tpitch=d.q+d.dq*k;me.vy=me.vp=0;if(d.t>=d.T)d=null;return true}}}
