// Общие функции шейдеров: шум, небо, выборка неба по направлению
export const NOISE=`
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<7;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}`;
export const SUN=[-.60,.075,.80];
export const SKY=NOISE+`
const vec3 SUN=normalize(vec3(-.60,.075,.80));
vec3 sky(vec3 d){
  float y=max(d.y,0.),s=dot(d,SUN),az=clamp(.5+.5*dot(normalize(d.xz+1e-5),normalize(SUN.xz)),0.,1.);
  vec3 hor=mix(vec3(.34,.21,.24),vec3(1.30,.48,.17),pow(az,2.2));
  vec3 mid=mix(vec3(.095,.130,.255),vec3(.36,.24,.30),az),zen=vec3(.016,.038,.105);
  vec3 c=mix(hor,mid,smoothstep(0.,.17,y));c=mix(c,zen,smoothstep(.10,.62,y));
  c+=vec3(1.5,.50,.14)*pow(max(s,0.),14.)*.6+vec3(3.,1.7,.8)*pow(max(s,0.),420.);
  vec2 p=d.xz/(y+.16);
  float w=fbm(p*.55+4.),f=fbm(p*vec2(.95,1.5)+w*1.7+vec2(7.3,2.1)),f2=fbm(p*vec2(.95,1.5)+w*1.7+vec2(7.3,2.1)+normalize(SUN.xz)*.16);
  float dn=smoothstep(.51,.80,f)*smoothstep(0.,.09,y),lit=clamp((f-f2)*5.+.42,0.,1.);
  vec3 cl=mix(vec3(.075,.080,.150),mix(vec3(.50,.235,.22),vec3(1.7,.62,.25),pow(az,1.5)),lit);
  cl=mix(cl,hor,.45*(1.-smoothstep(.0,.25,y)));
  float th=smoothstep(.52,.80,fbm(p*vec2(.35,2.6)+11.))*smoothstep(.05,.2,y);
  c=mix(c,mix(c,vec3(.70,.32,.28),.6),th*.45);
  return mix(c,cl,dn*.86);
}`;
export const SKYTEX=`
uniform sampler2D uSky;
vec3 skyAt(vec3 d,float l){return textureLod(uSky,vec2(atan(d.z,d.x)/6.2831853+.5,asin(clamp(d.y,-1.,1.))/3.1415927+.5),l).rgb;}
vec3 haze(vec3 c,vec3 v,float k){float D=length(v);vec3 d=v/D;d.y=max(d.y,0.)*.5+.015;return mix(c,skyAt(normalize(d),4.)*.74,1.-exp(-D/k));}`;

// панорама: 8 кадров по 45 градусов, соседние зеркальны, поэтому без стыков.
// Кадр снят будто с высоты 75 м. Для другой высоты точка земли пересчитывается: с 36 этажа город мельче и виден дальше, со 2-го сжат к горизонту
export const CITY=`
uniform sampler2D uCa,uCb;
vec4 cityTx(float x,float v){float i=floor(x),f=x-i;if(mod(i,4.)>=2.)f=1.-f;vec2 p=vec2(f*.996+.002,v);vec2 gx=vec2(dFdx(x),dFdx(v)),gy=vec2(dFdy(x),dFdy(v));if(abs(gx.x)>.5)gx=vec2(0.);if(abs(gy.x)>.5)gy=vec2(0.);return mod(i,2.)<.5?textureGrad(uCa,p,gx,gy):textureGrad(uCb,p,gx,gy);}
vec4 cityAt(vec3 d){float az=atan(d.z,d.x)/6.2831853+.5,e=asin(clamp(d.y,-1.,1.))*57.29578;if(e<0.)e=atan(d.y/max(length(d.xz),1e-4)*pow(75./max(cameraPosition.y,12.),.85))*57.29578;// два кадра на весь круг: высота и ширина кварталов плавно меняются по кругу, чтобы за оборот не узнать одни и те же башни
  float q=az*6.2831853-1.1781,hk=.83+.14*cos(q)+.07*sin(q)+.27*cos(2.*q);if(e>0.)e/=hk;vec4 a=cityTx(az*8.+.22*sin(q+1.9),clamp(.455+e/18.75,.001,.999));if(e>9.9)a.a=0.;a.a*=smoothstep(-8.45,-7.9,e);
  vec3 c=pow(a.rgb,vec3(2.2));c=c*.55+max(c-.18,0.)*vec3(1.5,1.1,.7);vec3 h=skyAt(normalize(vec3(d.x,.02,d.z)),4.);return vec4(mix(c,h*.72,.20+.26*exp(-abs(e+.2)*.45)),a.a);}`;
