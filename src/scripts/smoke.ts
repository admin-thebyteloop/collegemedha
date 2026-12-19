// Flowing navy "smoke" behind every blue (dark) section, with a soft brand-blue
// glow that follows the pointer. No libraries.
//
// One hidden WebGL context renders the effect; each visible section gets a
// plain 2D canvas that the frame is copied into. The noise is sampled in page
// coordinates, so neighbouring blue sections join up seamlessly.
// Kept cheap for basic laptops and phones: rendered at a fraction of screen
// resolution, capped at 30 fps, only for sections on screen, paused when the
// tab is hidden, and drawn once (no animation) for reduced-motion visitors.
// Without WebGL the plain navy background stays.

const HOSTS = '.dark, .section--dark, [data-smoke]';

const frag = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;uniform float s;uniform vec2 o;uniform vec2 m;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+1.7;a*=.5;}return v;}
vec2 P(vec2 css){vec2 g=css+o;return vec2(g.x,-g.y)/440.;}
void main(){
vec2 css=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/s;
vec2 p=P(css);vec2 mp=P(m);
float d=distance(p,mp);
vec2 q=vec2(fbm(p+t*.04),fbm(p+vec2(5.2,1.3)-t*.035));
q+=(mp-p)*.35*exp(-d*d*1.6);
float f=fbm(p+1.8*q+vec2(t*.02,0.));
vec3 night=vec3(.071,.18,.46),navy=vec3(.13,.31,.68),sky=vec3(.25,.66,.96);
vec3 c=mix(night,navy,smoothstep(.35,.95,f));
c=mix(c,sky,smoothstep(.62,1.05,f)*.35);
c+=sky*.22*exp(-d*d*2.2);
c*=mix(.72,1.,smoothstep(.05,.75,css.x*s/r.x));
c+=(h(gl_FragCoord.xy+fract(t))-.5)*.018;
gl_FragColor=vec4(c,1.);}`;

type Host = {
  el: HTMLElement;
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  visible: boolean;
  mouse: { x: number; y: number };
  seed: number;
};

const init = () => {
  const els = [...document.querySelectorAll<HTMLElement>(HOSTS)].filter((el) => !el.closest('.site-header') && !el.parentElement?.closest(HOSTS));
  if (!els.length) return;

  const glCanvas = document.createElement('canvas');
  const gl = glCanvas.getContext('webgl', { antialias: false, depth: false, stencil: false, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;

  const sh = (type: number, src: string) => {
    const x = gl.createShader(type)!;
    gl.shaderSource(x, src);
    gl.compileShader(x);
    return x;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, frag));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (k: string) => gl.getUniformLocation(prog, k);
  const uR = u('r'), uS = u('s'), uO = u('o'), uM = u('m'), uT = u('t');

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scale = matchMedia('(max-width: 760px)').matches ? 0.35 : 0.5; // the image is soft anyway

  const hosts: Host[] = [];
  els.forEach((el, i) => {
    const canvas = document.createElement('canvas');
    canvas.className = 'smoke';
    canvas.setAttribute('aria-hidden', 'true');
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
    el.classList.add('has-smoke');
    el.prepend(canvas);
    hosts.push({ el, canvas, ctx, visible: false, mouse: { x: 0, y: 0 }, seed: i * 1.7 });
  });

  // Pointer in viewport coordinates, shared by all sections so the glow can
  // cross from one blue section into the next.
  const pointer = { x: -1e4, y: -1e4, seen: -1e9 };
  addEventListener('pointermove', (e) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.seen = performance.now(); }, { passive: true });

  const draw = (hst: Host, time: number, ease: number) => {
    const b = hst.canvas.getBoundingClientRect();
    if (!b.width || !b.height) return;
    const w = Math.max(1, Math.round(b.width * scale));
    const hgt = Math.max(1, Math.round(b.height * scale));
    if (hst.canvas.width !== w || hst.canvas.height !== hgt) { hst.canvas.width = w; hst.canvas.height = hgt; }
    if (glCanvas.width < w || glCanvas.height < hgt) {
      glCanvas.width = Math.max(glCanvas.width, w);
      glCanvas.height = Math.max(glCanvas.height, hgt);
    }

    // Glow target: the pointer, or a slow drift of its own when idle (phones).
    let tx: number, ty: number;
    if (time - pointer.seen < 4000) {
      tx = pointer.x - b.left;
      ty = pointer.y - b.top;
    } else {
      tx = b.width * (0.62 + 0.2 * Math.sin(time / 5200 + hst.seed));
      ty = Math.min(b.height, 700) * (0.45 - 0.2 * Math.cos(time / 6100 + hst.seed));
    }
    if (ease >= 1 || !hst.mouse.x) { hst.mouse.x = tx; hst.mouse.y = ty; }
    else { hst.mouse.x += (tx - hst.mouse.x) * ease; hst.mouse.y += (ty - hst.mouse.y) * ease; }

    gl.viewport(0, 0, w, hgt);
    gl.uniform2f(uR, w, hgt);
    gl.uniform1f(uS, scale);
    gl.uniform2f(uO, b.left + scrollX, b.top + scrollY);
    gl.uniform2f(uM, hst.mouse.x, hst.mouse.y);
    gl.uniform1f(uT, time / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // The viewport sits at the bottom-left of the GL canvas.
    hst.ctx.drawImage(glCanvas, 0, glCanvas.height - hgt, w, hgt, 0, 0, w, hgt);
    hst.canvas.classList.add('is-on');
  };

  let raf = 0;
  let last = 0;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (now - last < 33) return; // ~30 fps is plenty for a slow background
    last = now;
    for (const hst of hosts) if (hst.visible) draw(hst, now, 0.06);
  };
  const run = () => {
    cancelAnimationFrame(raf);
    if (!still && !document.hidden && hosts.some((x) => x.visible)) raf = requestAnimationFrame(loop);
  };

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const hst = hosts.find((x) => x.canvas === e.target);
      if (!hst) continue;
      hst.visible = e.isIntersecting;
      if (hst.visible) draw(hst, still ? 12000 : performance.now(), 1);
    }
    run();
  }, { rootMargin: '100px 0px' });
  hosts.forEach((x) => io.observe(x.canvas));
  document.addEventListener('visibilitychange', run);

  let rt = 0;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = window.setTimeout(() => { for (const x of hosts) if (x.visible) draw(x, still ? 12000 : performance.now(), 1); }, 150);
  }, { passive: true });
};

init();
