// Пол, до которого не дойти: за закрытой дверью или за кашпо на террасе. Клетки закрываем, чтобы нажатие вело к ближайшей доступной точке.
// Возвращает границы закрытых комнат, их закрашиваем на плане
export function shut(g,W,H,start,centre){
  const mark=new Uint8Array(W*H),fill=(k0,v)=>{const q=[k0],L=[];mark[k0]=v;while(q.length){const k=q.pop(),i=k%W;L.push(k);for(const n of[i?k-1:-1,i<W-1?k+1:-1,k-W,k+W])if(n>=0&&n<W*H&&!g[n]&&!mark[n]){mark[n]=v;q.push(n)}}return L};
  fill(start,1);const rooms=[];
  for(let k=0;k<W*H;k++)if(!g[k]&&!mark[k]){const L=fill(k,2);let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const n of L){const[x,y]=centre(n%W,n/W|0);a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)}
    // клетка отстоит от стены на радиус человека, на плане комната доходит до стены
    if(c>0&&L.length>50)rooms.push([a-.3,b+.3,c-.3,d+.3])}
  for(let k=0;k<W*H;k++)if(mark[k]===2)g[k]=1;
  return rooms}
