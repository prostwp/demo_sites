/* Живая вода. hero: рябь поверх фото по маске. plan: блики на дне для чаши в примерке. */
(() => {
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const NOISE = `
  float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}`;

  const HERO = `precision highp float;
  uniform vec2 uRes;uniform vec4 uCover;uniform float uT;uniform sampler2D uTex,uMask;uniform vec3 uDrop[10];
  ${NOISE}
  float waves(vec2 p){
    float t=uT;
    p+=.10*vec2(noise(p*2.1+t*.35),noise(p*2.3-t*.31+9.));
    float h=0.;
    h+=.50*sin(dot(p,vec2( 7.1, 2.3))+t*1.30);
    h+=.42*sin(dot(p,vec2(-5.2, 6.4))+t*1.55);
    h+=.30*sin(dot(p,vec2(12.6,-6.8))-t*2.10);
    h+=.22*sin(dot(p,vec2( 9.4,17.3))+t*2.45);
    h+=.16*sin(dot(p,vec2(-24.,11.0))-t*3.10);
    h+=.60*(noise(p*6.5+vec2(t*.6,-t*.45))-.5);
    return h;
  }
  void main(){
    vec2 c=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
    vec2 uv=c*uCover.xy+uCover.zw;               /* 0..1 по полному кадру 1600x1140 */
    float m=texture2D(uMask,uv).r;
    if(m<.004){gl_FragColor=vec4(0.);return;}
    vec2 px=uv*vec2(1600.,1140.);
    float d=max(px.y-641.,40.);                  /* 641: линия горизонта на фото */
    vec2 g=vec2((px.x-1239.)/d,1250./d);         /* плоскость воды */
    float far=smoothstep(110.,330.,d);
    float e=.012+.02*(1.-far);
    float h0=waves(g),hx=waves(g+vec2(e,0.)),hz=waves(g+vec2(0.,e));
    vec2 n=vec2(hx-h0,hz-h0)/e*.045*mix(.35,1.,far);
    float ring=0.;
    for(int i=0;i<10;i++){
      vec3 q=uDrop[i];float age=uT-q.z;
      if(q.z<0.||age>4.5)continue;
      vec2 v=g-q.xy;float r=length(v)+1e-4;
      float front=r-age*.62;
      float a=exp(-front*front*34.)*exp(-age*1.05)*smoothstep(0.,.12,age);
      float s=cos(front*30.)*a;
      n+=v/r*s*.95;ring+=s;
    }
    vec2 off=vec2(n.x*d,n.y*d*d/1250.)*.050;
    vec2 suv=(px+off*m)/vec2(1600.,1140.);
    /* не тянуть в воду каменный борт */
    float ms=texture2D(uMask,suv).r;suv=mix(uv,suv,smoothstep(.15,.7,ms));
    vec3 col=texture2D(uTex,suv).rgb;
    float slope=n.y*.75+n.x*.35;
    float glint=smoothstep(.32,.95,slope)*far;
    col+=vec3(.42,.62,.72)*glint*.34;
    col*=1.-smoothstep(.25,1.,-slope)*.16*far;
    col+=vec3(.5,.7,.8)*max(ring,0.)*.13;
    gl_FragColor=vec4(col*m,m);
  }`;

  const PLAN = `precision highp float;
  uniform vec2 uRes;uniform float uT,uScale;
  ${NOISE}
  float ridge(vec2 p){float n=noise(p)*.65+noise(p*2.03+7.3)*.35;return pow(1.-abs(n*2.-1.),7.);}
  void main(){
    vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uScale;     /* метры */
    float t=uT*.42;
    vec2 w=vec2(noise(p*1.1+t),noise(p*1.1-t+4.))*1.1;
    float c=ridge(p*1.65+w+vec2(t*.6,0.))+ridge(p*1.9-w+vec2(0.,t*.7)+3.);
    vec3 col=mix(vec3(.055,.50,.77),vec3(.10,.60,.86),noise(p*.6+t*.4));
    col+=vec3(.55,.80,.86)*min(c,1.35)*.46;
    gl_FragColor=vec4(col,1.);
  }`;

  function program(gl, fs) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    return n => gl.getUniformLocation(p, n);
  }
  const image = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* цикл крутится, только пока холст виден */
  function loop(canvas, draw) {
    let on = false, raf = 0;
    const tick = now => { draw(now / 1000); raf = on ? requestAnimationFrame(tick) : 0; };
    new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) raf = requestAnimationFrame(tick); }).observe(canvas);
  }

  async function hero() {
    const cv = document.getElementById('heroWater'), box = cv.parentElement, img = document.getElementById('heroImg');
    if (calm.matches) { cv.remove(); return; }
    const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) { cv.remove(); return; }
    const [photo, mask] = await Promise.all([image('img/hero.webp'), image('img/voda_maska.png')]);
    const u = program(gl, HERO);
    [photo, mask].forEach((im, i) => {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    });
    gl.uniform1i(u('uTex'), 0); gl.uniform1i(u('uMask'), 1);
    const U = { res: u('uRes'), cover: u('uCover'), t: u('uT'), drop: u('uDrop') };
    const drops = new Float32Array(30).fill(-1); let di = 0, map = null, t0 = performance.now() / 1000;

    /* повторяем object-fit: cover той картинки, которую выбрал браузер */
    function fit() {
      const r = box.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 1.5);
      cv.width = Math.round(r.width * k); cv.height = Math.round(r.height * k); gl.viewport(0, 0, cv.width, cv.height);
      const tall = /hero_m/.test(img.currentSrc);
      const x0 = tall ? 1500 / 4320 : 0, w = tall ? 2820 / 4320 : 1, ar = tall ? 2820 / 3078 : 4320 / 3078;
      const z = parseFloat(getComputedStyle(box).getPropertyValue('--zoom')) || 1, bw = r.width * z, bh = r.height * z;
      const s = Math.max(bw / ar, bh), iw = s * ar, ox = r.width - bw + (bw - iw) * .5, oy = r.height - s;
      map = { sx: w / iw, sy: 1 / s, ox: x0 - ox / iw * w, oy: -oy / s };
      gl.uniform2f(U.res, cv.width, cv.height);
      gl.uniform4f(U.cover, map.sx / k, map.sy / k, map.ox, map.oy);
    }
    function drop(cx, cy) {
      const r = box.getBoundingClientRect();
      const x = ((cx - r.left) * map.sx + map.ox) * 1600, y = ((cy - r.top) * map.sy + map.oy) * 1140, d = y - 641;
      if (d < 135) return;
      drops.set([(x - 1239) / d, 1250 / d, performance.now() / 1000 - t0], di * 3); di = (di + 1) % 10;
    }
    let last = 0, lx = 0, ly = 0;
    box.addEventListener('pointermove', e => {
      const n = performance.now(); if (n - last < 130 || Math.hypot(e.clientX - lx, e.clientY - ly) < 26) return;
      last = n; lx = e.clientX; ly = e.clientY; drop(lx, ly);
    }, { passive: true });
    box.addEventListener('pointerdown', e => drop(e.clientX, e.clientY), { passive: true });
    new ResizeObserver(fit).observe(box); img.addEventListener('load', fit); fit();
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); cv.remove(); });
    loop(cv, t => {
      gl.uniform1f(U.t, t - t0); gl.uniform3fv(U.drop, drops);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
    });
  }

  /* pxPerMeter() отдаёт масштаб плана */
  window.planWater = pxPerMeter => {
    const cv = document.getElementById('planWater');
    cv.style.background = '#1a86c4';
    const gl = cv.getContext('webgl', { antialias: false }); if (!gl) return;
    let u; try { u = program(gl, PLAN); } catch (e) { console.warn(e); return; }
    const U = { res: u('uRes'), t: u('uT'), s: u('uScale') };
    const draw = t => {
      const r = cv.parentElement.getBoundingClientRect(), k = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(r.width * k), h = Math.round(r.height * k);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(U.res, w, h); gl.uniform1f(U.t, t % 1000); gl.uniform1f(U.s, pxPerMeter() * k); gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    if (calm.matches) { draw(3); new ResizeObserver(() => draw(3)).observe(cv.parentElement); return; }
    loop(cv, draw);
  };

  hero().catch(e => { console.warn('вода на первом экране выключена:', e); document.getElementById('heroWater')?.remove(); });
})();
