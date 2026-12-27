// Телефон повернули во время полёта. Путь пересчитан под новый экран, а камера сводится к нему со старого места за 0,7 с
import * as T from 'three';
export function smooth(cam){let d=null;const I=new T.Quaternion(),Q=new T.Quaternion(),ease=t=>t*t*t*(t*(t*6-15)+10);
  const shift=()=>{const v=cam.view;return v&&v.enabled?[v.offsetX/v.fullWidth,v.offsetY/v.fullHeight]:[0,0]};
  return{
    reset(){d=null},
    // запомнить, где камера сейчас
    keep(){const[x,y]=shift();d={p:cam.position.clone(),q:cam.quaternion.clone(),f:cam.fov,x,y,t:0,T:0}},
    // вызывать после шага полёта; left сколько секунд полёта осталось
    apply(dt,left,w,h){if(!d)return;const[x,y]=shift();
      if(!d.T){d.p.sub(cam.position);d.q.multiply(cam.quaternion.clone().invert());d.f-=cam.fov;d.x-=x;d.y-=y;d.T=Math.max(.05,Math.min(.7,left))}
      d.t+=dt;const k=1-ease(Math.min(1,d.t/d.T));if(k<=0){d=null;return}
      cam.position.addScaledVector(d.p,k);cam.quaternion.premultiply(Q.copy(I).slerp(d.q,k));cam.fov+=d.f*k;cam.setViewOffset(w,h,(x+d.x*k)*w,(y+d.y*k)*h,w,h);cam.updateProjectionMatrix()}}}
