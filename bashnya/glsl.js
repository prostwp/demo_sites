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

// Город на том берегу стоит настоящей стеной по кругу радиусом 2 км, низ ровно на воде: с любой высоты он не всплывает и не тонет.
// Круг лежит в картинке четырьмя рядами по 90 градусов (собирает сцена/gorod.py).
export const WY=-1.5,SR=2000;
export const SHORE=`
uniform sampler2D uShore;
const float WY=-1.5,SR=2000.,MPX=.9028;
vec2 shoreUv(float th,float y,float k){float u=fract(th/6.2831853-.65)*4.,r=min(floor(u),3.);return vec2((16.+(u-r)*3480.)/3512.,1.-(r*300.+280.-clamp(y/(MPX*k),-14.,277.))/1200.);}
// свет: у солнца дома тёмные против света, напротив подсвечены закатом; дымка гуще у воды, горящие окна её пробивают
vec3 shoreLit(vec3 t,vec3 d,float y,float k){vec3 c=pow(t,vec3(2.2));float a=dot(normalize(d.xz),normalize(vec2(-.60,.80))),s=.5+.5*a,sun=smoothstep(.35,.95,s),win=clamp((c.r-c.b-.035)*1.5,0.,1.);
  c*=mix(vec3(1.25,.92,.98),vec3(.50,.32,.30),sun)*(1.-.75*win);
  vec3 h=skyAt(normalize(vec3(d.x,.03*length(d.xz),d.z)),4.)*mix(.80,.66,sun);float q=clamp(k+.24*exp(-max(y,0.)/22.),0.,.96);return mix(c,h,q)+win*vec3(1.75,.80,.27)*(1.-q*.62);}`;
// Мыс: контур одной формулой для меша, деревьев и воды. Угол от +z, прямые набережные со скруглёнными углами, сзади перешеек к дамбе
export const CAPE=`
float capeR(vec2 p){float f=atan(p.x,p.y),d=mod(f+2.512+3.14159265,6.2831853)-3.14159265;vec4 a=max(cos(f-vec4(0.,1.02,1.86,2.62))/vec4(40.,64.,61.,82.),0.),b=max(cos(f+vec4(.98,1.80,2.50,3.1416))/vec4(57.,63.,86.,92.),0.);a*=a;b*=b;vec4 q=a*a*a*a*a+b*b*b*b*b;return pow(q.x+q.y+q.z+q.w,-.1)+24.*exp(-d*d*13.);}
float capeD(vec2 p){float r=length(p),v=capeR(p)-r,h=.02;float g=(capeR(p+vec2(-p.y,p.x)*h/max(r,1.)*1.)-capeR(p))/h;return v/sqrt(1.+g*g);}
// дамба: x вдоль, y поперёк
const vec2 DP=vec2(-52.,-71.4),DD=vec2(-.5887,-.8083);
vec2 damS(vec2 p){vec2 q=p-DP;float l=dot(q,DD);return vec2(l,dot(q,vec2(-DD.y,DD.x))-8.*sin(clamp(l/1912.,0.,1.)*3.14159265));}`;
