/* Casa Profumo — hero: living smoke background (WebGL), bottle tilt, hold-to-spray, auto-advancing rail.
   No libraries. Pauses when off screen or when the tab is hidden. Respects prefers-reduced-motion. */
(() => {
  const hero = document.querySelector('[data-hero]');
  if (!hero || hero.dataset.ready) return;
  hero.dataset.ready = '1';

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const products = [...hero.querySelectorAll('[data-hero-product]')];
  const picks = [...hero.querySelectorAll('[data-hero-pick]')];
  const ghost = hero.querySelector('[data-hero-ghost]');
  const spray = hero.querySelector('[data-spray]');
  const autoMs = (parseFloat(hero.dataset.auto) || 7) * 1000;

  const state = { i: 0, mx: 0.62, my: 0.42, tmx: 0.62, tmy: 0.42, spray: 0, sprayTarget: 0, paused: false, visible: true };

  /* ---------- product switching ---------- */
  let timer = null;
  function show(i, user) {
    if (!products.length) return;
    state.i = (i + products.length) % products.length;
    products.forEach((p, k) => {
      const on = k === state.i;
      p.classList.toggle('is-active', on);
      if (on) p.removeAttribute('aria-hidden'); else p.setAttribute('aria-hidden', 'true');
    });
    picks.forEach((b, k) => b.setAttribute('aria-current', k === state.i ? 'true' : 'false'));
    if (ghost) {
      const t = products[state.i].dataset.title || '';
      const span = document.createElement('span');
      span.textContent = t;
      ghost.replaceChildren(span);
    }
    // restart the rail progress animation
    hero.classList.remove('is-auto'); void hero.offsetWidth;
    if (!reduce && products.length > 1) hero.classList.add('is-auto');
    schedule(user ? autoMs * 1.6 : autoMs);
  }
  function schedule(ms) {
    clearTimeout(timer);
    if (reduce || products.length < 2) return;
    timer = setTimeout(() => { if (!state.paused && state.visible) show(state.i + 1); else schedule(1000); }, ms);
  }
  picks.forEach((b) => b.addEventListener('click', () => show(+b.dataset.heroPick, true)));
  const setPaused = (v) => { state.paused = v; hero.classList.toggle('is-paused', v); };
  hero.addEventListener('pointerenter', () => setPaused(true));
  hero.addEventListener('pointerleave', () => setPaused(false));
  hero.addEventListener('focusin', () => setPaused(true));
  hero.addEventListener('focusout', () => setPaused(false));

  /* ---------- tilt + light ---------- */
  if (fine) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      state.tmx = (e.clientX - r.left) / r.width;
      state.tmy = (e.clientY - r.top) / r.height;
      if (reduce) return;
      const tilt = products[state.i] && products[state.i].querySelector('[data-hero-tilt]');
      if (tilt) tilt.style.transform = `rotateY(${((state.tmx - 0.5) * 26).toFixed(1)}deg) rotateX(${((state.tmy - 0.5) * -12).toFixed(1)}deg)`;
    });
  }

  /* ---------- hold to spray ---------- */
  if (spray) {
    const on = (e) => {
      if (e && e.type === 'pointerdown') spray.setPointerCapture && spray.setPointerCapture(e.pointerId);
      hero.classList.add('is-spraying'); spray.setAttribute('aria-pressed', 'true');
      state.sprayTarget = 1; setPaused(true);
    };
    const off = () => {
      hero.classList.remove('is-spraying'); spray.setAttribute('aria-pressed', 'false');
      state.sprayTarget = 0; setPaused(false);
    };
    spray.addEventListener('pointerdown', on);
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => spray.addEventListener(t, off));
    spray.addEventListener('keydown', (e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); on(); } });
    spray.addEventListener('keyup', (e) => { if (e.key === ' ' || e.key === 'Enter') off(); });
    spray.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  /* ---------- visibility ---------- */
  new IntersectionObserver(([en]) => { state.visible = en.isIntersecting; if (state.visible) loop(); }, { threshold: 0.05 }).observe(hero);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loop(); });

  /* ---------- WebGL smoke ---------- */
  const canvas = hero.querySelector('[data-hero-canvas]');
  let gl = null, prog, uni = {}, start = performance.now(), raf = 0;

  const css = getComputedStyle(document.documentElement);
  const rgb = (name, fb) => {
    const v = (css.getPropertyValue(name) || '').split(',').map((n) => parseFloat(n) / 255);
    return v.length === 3 && v.every((n) => !isNaN(n)) ? v : fb;
  };
  const cP = rgb('--c-primary-rgb', [0.102, 0.071, 0.125]);
  const cS = rgb('--c-secondary-rgb', [0.933, 0.91, 0.941]);
  const ctaHex = (css.getPropertyValue('--c-cta') || '#F0A23B').trim().replace('#', '');
  const cC = ctaHex.length === 6 ? [0, 2, 4].map((k) => parseInt(ctaHex.substr(k, 2), 16) / 255) : [0.94, 0.635, 0.231];

  const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FRAG = `
precision mediump float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uSpray;uniform vec2 uNozzle;
uniform vec3 uP;uniform vec3 uS;uniform vec3 uC;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){v+=a*n(p);p=m*p;a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/uRes;float ar=uRes.x/uRes.y;
 vec2 p=vec2(uv.x*ar,uv.y);vec2 m=vec2(uMouse.x*ar,uMouse.y);vec2 nz=vec2(uNozzle.x*ar,uNozzle.y);
 float t=uTime*.035;
 vec2 d=p-m;float dm=length(d);
 p+=vec2(-d.y,d.x)*exp(-dm*3.2)*.55;
 vec2 dn=p-nz;p+=vec2(-dn.y,dn.x)*exp(-length(dn)*4.)*uSpray*.8;
 vec2 q=vec2(fbm(p*1.3+vec2(0.,t)),fbm(p*1.3+vec2(5.2,1.3)-t));
 vec2 r=vec2(fbm(p*1.5+3.*q+vec2(1.7,9.2)+t*1.4),fbm(p*1.5+3.*q+vec2(8.3,2.8)-t*1.2));
 float f=fbm(p*1.15+2.6*r+vec2(0.,-t*2.));
 float silk=smoothstep(.5,.95,f)+pow(f,3.)*.55;
 float vig=1.-smoothstep(.15,1.35,length((uv-vec2(.62,.5))*vec2(1.15,1.)));
 float plume=exp(-dot(dn*vec2(1.1,1.8),dn*vec2(1.1,1.8))*5.)*uSpray;
 plume*=.55+.9*fbm(p*4.+vec2(0.,-uTime*.5));
 float glow=exp(-dm*2.4);
 float cone=1.-smoothstep(0.,.6,abs(uv.x-uNozzle.x)*ar/(.12+(1.-uv.y)*.6));
 float spot=cone*(.3+.9*f)*smoothstep(-.2,.9,uv.y);
 vec3 col=uP;
 col=mix(col,uS,clamp(silk*.38*vig+spot*.2+glow*.08+plume*.5,0.,.85));
 col+=uC*(plume*.16+glow*.025);
 col+=(h(gl_FragCoord.xy+fract(uTime))-.5)*.022;
 gl_FragColor=vec4(col,1.);
}`;

  function initGL() {
    if (!canvas || !window.WebGLRenderingContext) return false;
    gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return false;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
    const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return false;
    prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['uRes', 'uTime', 'uMouse', 'uSpray', 'uNozzle', 'uP', 'uS', 'uC'].forEach((k) => (uni[k] = gl.getUniformLocation(prog, k)));
    gl.uniform3fv(uni.uP, cP); gl.uniform3fv(uni.uS, cS); gl.uniform3fv(uni.uC, cC);
    resize(); addEventListener('resize', resize, { passive: true });
    return true;
  }
  function resize() {
    if (!gl) return;
    const scale = Math.min(devicePixelRatio || 1, 1.5) * (innerWidth < 700 ? 0.45 : 0.6);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uni.uRes, canvas.width, canvas.height);
  }
  function nozzle() {
    const b = products[state.i] && products[state.i].querySelector('[data-hero-bottle]');
    if (!b) return [0.7, 0.75];
    const hr = hero.getBoundingClientRect(), br = b.getBoundingClientRect();
    return [(br.left + br.width / 2 - hr.left) / hr.width, 1 - (br.top + br.height * 0.06 - hr.top) / hr.height];
  }
  function frame(now) {
    raf = 0;
    state.mx += (state.tmx - state.mx) * 0.06; state.my += (state.tmy - state.my) * 0.06;
    state.spray += (state.sprayTarget - state.spray) * (state.sprayTarget ? 0.05 : 0.12);
    if (gl) {
      const nz = nozzle();
      gl.uniform1f(uni.uTime, (now - start) / 1000);
      gl.uniform2f(uni.uMouse, state.mx, 1 - state.my);
      gl.uniform1f(uni.uSpray, state.spray);
      gl.uniform2f(uni.uNozzle, nz[0], nz[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (!reduce || state.sprayTarget || Math.abs(state.spray) > 0.01) loop();
  }
  function loop() { if (!raf && state.visible && !document.hidden) raf = requestAnimationFrame(frame); }

  if (initGL()) {
    canvas.classList.add('is-ready');
    loop();
    if (spray) spray.addEventListener('pointerdown', loop);
  }

  show(0);
})();
