// Что у квартиры не из Blender: стёкла, рамы, экраны террасы и временные двери. Списки берутся из flat.json; у старых планировок их нет, для них прежние размеры стоят здесь.
import * as T from 'three';
const MX=[-10,-8.35,-6.7,-5.05,-3.08,-1.35,.4,2.6,4.45,6.3,8.15,10];
const STAR={ // стекло: [x0,y0,x1,y1,низ,верх]; створка от 0,4 до 2,6 открыта. Рама: [x,z,ширина,высота]. Экран: x
  glass:MX.slice(1).map((b,i)=>[MX[i],-.04,b,-.04,.01,3.19]).filter((_,i)=>i!==6),
  frames:[[-10.1,1.63,.24,3.26],[10.1,1.63,.24,3.26],[-6.6,3.1,7.2,.34]],screens:[-10,10]};
export const fasadKv=meta=>({glass:meta.glass||STAR.glass,frames:meta.frames||STAR.frames,screens:meta.screens||STAR.screens});
// Все стёкла квартиры одной сеткой: скруглённые углы набраны прямыми кусками
export function stekla(list,M){const P=[],N=[],I=[];list.forEach(([x0,y0,x1,y1,a,b],k)=>{const l=Math.hypot(x1-x0,y1-y0),nx=(y1-y0)/l,nz=(x1-x0)/l;for(const[x,y,z]of[[x0,y0,a],[x1,y1,a],[x1,y1,b],[x0,y0,b]]){P.push(x,z,-y);N.push(nx,0,nz)}k*=4;I.push(k,k+1,k+2,k,k+2,k+3)});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);const m=new T.Mesh(g,M);m.renderOrder=5;return m}
// Пока верхний уровень грузится, его проёмы закрыты тёмными дверями
export function zatvory(list,M){const g=new T.Group();for(const[x0,x1,y0,y1,a,b]of list||[]){const m=new T.Mesh(new T.BoxGeometry(x1-x0,b-a,y1-y0),M);m.position.set((x0+x1)/2,(a+b)/2,-(y0+y1)/2);g.add(m)}return g}
// Сколько видеопамяти занимает карта: 4 байта на точку и треть сверху на уменьшенные копии
export const ves=t=>{const i=t&&t.image;return i&&i.width?i.width*i.height*4*(t.generateMipmaps===false?1:4/3):0};
