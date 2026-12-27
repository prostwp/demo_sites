// Дом «Изгиб»: этажи, площади, цены, планировки. Чистые данные, без three.js: их читают и сцена, и карточка, и форма.
// Принято Денисом 26.12.2026: обычный этаж это две квартиры по 150 м² с видом на воду и две по 85 м²; 35 и 36 этажи это один пентхаус 417 м² за 190 млн.
export const NIZ=2,VERH=36;
export const PLANY={
  a:{n:'С библиотекой',s:'1 спальня',m2:150},
  b:{n:'Семейная',s:'2 спальни',m2:150},
  c:{n:'С роялем',s:'1 спальня, рояль и камин',m2:150},
  p:{n:'Пентхаус',s:'4 спальни, два уровня',m2:417,terrasy:431,mln:190,etazhi:[35,36]}};
// Состав обычного этажа. Показная квартира первая. Цены квартир 85 м² не утверждены, поэтому их здесь нет и на сайте они не названы.
export const SOSTAV=[{m2:150,sht:2,voda:true},{m2:85,sht:2,voda:false}];
const vsego=SOSTAV.reduce((s,q)=>s+q.sht,0);
// Обычная квартира: 226 тыс. ₽ за м² внизу и плюс 3,4 тыс. за каждый этаж.
const stavka=n=>226+n*3.4,rnd=n=>{const s=Math.sin(n*91.7+4.1)*4375.5;return s-Math.floor(s)};
// Квартира в два уровня живёт на нижнем этаже: 36 это тот же вход, что 35.
const para=PLANY.p.etazhi,vPare=n=>para.includes(n);
export const baza=n=>vPare(n)?para[0]:n;
export const plan=n=>vPare(n)?'p':n>=33?'c':n%2?'b':'a';
export const otdelka=n=>n===24?0:vPare(n)?0:n===33?2:n===34?0:(n*5+(n>>1))%3;
export const ETAZHI={};
for(let n=NIZ;n<=VERH;n++){const k=plan(n),P=PLANY[k];
  if(vPare(n)){ETAZHI[n]={plan:k,free:1,vsego:1,ours:true,m2:P.m2,terrasy:P.terrasy,mln:P.mln};continue}
  const r=Math.floor(rnd(n)*5)%5;ETAZHI[n]={plan:k,free:r>3?1:r,vsego,ours:r>0,m2:P.m2,mln:Math.round(stavka(n)*P.m2/100)/10}}
Object.assign(ETAZHI[24],{free:2,ours:true});
// ---------- подписи
export const imyaEtazha=n=>vPare(n)?`${para[0]} и ${para[1]} этажи`:`${n} этаж`;
export const nomer=n=>vPare(n)?`${para[0]} и ${para[1]}`:n;
const F=(a,b)=>a===1?b[0]:a>1&&a<5?b[1]:b[2];
export const svobodno=n=>{const e=ETAZHI[n];return!e.free?'Всё продано':e.vsego===1?`${PLANY[e.plan].n} свободен`:`${e.free} из ${e.vsego} ${F(e.free,['свободна','свободны','свободны'])}`};
export const ploshad=(n,terrasa)=>{const e=ETAZHI[n];return e.terrasy?`${e.m2}\u00a0м² и террасы ${e.terrasy}\u00a0м²`:`${e.m2}\u00a0м² и терраса ${terrasa}\u00a0м²`};
// ---------- дом: что меняется у двухуровневой квартиры снаружи
// s это длина вдоль остекления от левого угла фасада; вырез и второй свет заданы в пент/plan_data.py
export const DVA={n:para[0],vyrez:[5.72,15.48,.95],svet:[5.8,15.4],glub:[9.45,12.1]};
// Кашпо у перил списком: внизу мешает бассейн, вверху вырез. На остальных этажах места случайные, см. planters() в world.js.
// Длина списков и число мест до 20 такие же, как давал случай: от этого зависит расстановка деревьев в парке, и она не должна сдвинуться.
export const KASHPO={35:[17.9,21.5,24.6,30.5,36,41,46,51,56,61,66,71,75.5,79.5,83.2],36:[1.6,4.2,17.3,19.6,23,27,31,35,39,43,47,51,55,59,63,67,71,75,78.5,81.5,85,88.4]};
