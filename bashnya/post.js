// Постобработка: один сглаженный буфер, свечение от половинного размера вниз, вывод с зерном против полос на небе.
// Цвет в R11G11B10: вдвое легче HalfFloat, на глаз разницы нет.
import * as T from 'three';
export const hdr=R=>R.extensions.has('EXT_color_buffer_float')?{type:T.UnsignedInt101111Type,format:T.RGBFormat}:{type:T.HalfFloatType};
// Сглаживание усредняет точки до тонмаппинга, поэтому яркая кромка балкона побеждала фон и оставалась лесенкой.
// Пока рисуем в общий буфер, цвет сжат в 0..1 (uCmp=1), усредняется ровно, а при выводе разжимается обратно.
export const CMP={value:0};
T.ShaderChunk.common+='\nuniform float uCmp;\n';
T.ShaderChunk.tonemapping_fragment+='\nif(uCmp>.5)gl_FragColor.rgb/=1.+max(max(gl_FragColor.r,gl_FragColor.g),gl_FragColor.b);\n';
T.Material.prototype.onBeforeCompile=function(s){s.uniforms.uCmp=CMP};
const EX='vec3 ex(vec3 c){return c/max(1.-max(max(c.r,c.g),c.b),.024);}';
const VS='varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',N=6;
export function makePost(R){
  const F=hdr(R),rt=new T.WebGLRenderTarget(4,4,{...F,samples:4}),dn=[],up=[];for(let i=0;i<N;i++){dn.push(new T.WebGLRenderTarget(4,4,{...F,depthBuffer:false}));if(i<N-1)up.push(new T.WebGLRenderTarget(4,4,{...F,depthBuffer:false}))}
  const mat=(u,f,o={})=>new T.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:'varying vec2 vU;uniform sampler2D uT,uB;uniform vec2 uP;uniform float uK,uCmp;'+EX+f,depthTest:false,depthWrite:false,toneMapped:false,...o}),U=()=>({uT:{value:null},uB:{value:null},uP:{value:new T.Vector2()},uK:{value:1}});
  // светится только то, что ярче порога
  const bright=mat(U(),'void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec3 s=min(ex(texture2D(uT,vU+uP*vec2(i<2?-.5:.5,mod(float(i),2.)<.5?-.5:.5)).rgb),vec3(24.));c+=s*smoothstep(1.15,1.16,dot(s,vec3(.2126,.7152,.0722)));}gl_FragColor=vec4(c*.25,1.);}');
  const down=mat(U(),`vec3 t(float x,float y){return texture2D(uT,vU+uP*vec2(x,y)).rgb;}void main(){vec3 c=t(0.,0.)*.125+(t(-1.,-1.)+t(1.,-1.)+t(-1.,1.)+t(1.,1.))*.125+(t(-2.,0.)+t(2.,0.)+t(0.,-2.)+t(0.,2.))*.0625+(t(-2.,-2.)+t(2.,-2.)+t(-2.,2.)+t(2.,2.))*.03125;gl_FragColor=vec4(c,1.);}`);
  const upM=mat(U(),`vec3 t(float x,float y){return texture2D(uB,vU+uP*vec2(x,y)).rgb;}void main(){vec3 c=t(0.,0.)*.25+(t(-1.,0.)+t(1.,0.)+t(0.,-1.)+t(0.,1.))*.125+(t(-1.,-1.)+t(1.,-1.)+t(-1.,1.)+t(1.,1.))*.0625;gl_FragColor=vec4(texture2D(uT,vU).rgb*uK+c,1.);}`);
  const out=mat(U(),`void main(){gl_FragColor=vec4(ex(texture2D(uT,vU).rgb)+texture2D(uB,vU).rgb*uK,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;}`,{toneMapped:true});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));g.setAttribute('uv',new T.Float32BufferAttribute([0,0,2,0,0,2],2));const q=new T.Mesh(g,out),S=new T.Scene(),C=new T.Camera();q.frustumCulled=false;S.add(q);
  const pass=(m,to)=>{q.material=m;R.setRenderTarget(to);R.render(S,C)};
  return{rt,strength:.34,size(w,h){rt.setSize(w,h);for(let i=0;i<N;i++){const a=Math.max(2,w>>i+1),b=Math.max(2,h>>i+1);dn[i].setSize(a,b);if(up[i])up[i].setSize(a,b)}},
    async warm(){for(const[m,t]of[[bright,dn[0]],[down,dn[0]],[upM,dn[0]],[out,null]]){q.material=m;R.setRenderTarget(t);R.compile(S,C)}R.setRenderTarget(null)},
    render(scene,cam){const ac=R.autoClear;R.setRenderTarget(rt);CMP.value=1;R.render(scene,cam);CMP.value=0;R.autoClear=false;const px=(m,t)=>m.uniforms.uP.value.set(1/t.width,1/t.height);
      bright.uniforms.uT.value=rt.texture;px(bright,dn[0]);pass(bright,dn[0]);for(let i=1;i<N;i++){down.uniforms.uT.value=dn[i-1].texture;px(down,dn[i-1]);pass(down,dn[i])}
      for(let i=N-2;i>=0;i--){upM.uniforms.uT.value=dn[i].texture;upM.uniforms.uB.value=i===N-2?dn[N-1].texture:up[i+1].texture;px(upM,dn[i+1]);upM.uniforms.uK.value=.7;pass(upM,up[i])}
      out.uniforms.uT.value=rt.texture;out.uniforms.uB.value=up[0].texture;out.uniforms.uK.value=this.strength*1.9;pass(out,null);R.autoClear=ac}}}
