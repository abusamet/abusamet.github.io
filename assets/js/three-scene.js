/*
 * Decorative hero background: the brand starfield, turning slowly around a
 * fixed north point the way the night sky turns around Polaris. About one star
 * per 90 px square, one in five mint. Hand-written WebGL, no library.
 * 30 fps cap, DPR 1.5 max, paused when hidden or off-screen, and it removes
 * itself if frames are slow. The still starfield in the CSS is the fallback.
 */
const VERT = `
attribute vec4 p; uniform float t; uniform vec2 r; uniform float k; varying float a; varying float g;
void main(){
  float w=p.x+t*.012*(.6+p.w);
  vec2 c=vec2(r.x>r.y?.74:.5,.62)*r;
  vec2 q=c+vec2(cos(w),sin(w))*p.y*length(r);
  gl_Position=vec4(q/r*2.-1.,0.,1.);
  g=step(.8,p.z);
  gl_PointSize=(2.4+p.w*1.8)*k;
  a=(.24+.32*p.w)*(.8+.2*sin(t*(.4+p.z)+p.x*9.));
}`;
const FRAG = `
precision mediump float; varying float a; varying float g; uniform vec3 c1; uniform vec3 c2;
void main(){float d=length(gl_PointCoord-.5);float m=smoothstep(.5,.3,d)*a;gl_FragColor=vec4(mix(c1,c2,g)*m,m);}`;

export function start(canvas) {
  if (!canvas) return;
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true });
  if (!gl) return;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);

  // The disc is wider than the hero, so scale the count from the visible area.
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const n = Math.min(900, Math.round((Math.PI * (w * w + h * h)) / 8100));
  const pts = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) pts.set([Math.random() * 6.2832, Math.sqrt(Math.random()), Math.random(), Math.random()], i * 4);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const u = Object.fromEntries(['t', 'r', 'k', 'c1', 'c2'].map((n) => [n, gl.getUniformLocation(pr, n)]));

  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  const size = () => {
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.r, canvas.width, canvas.height);
    gl.uniform1f(u.k, dpr);
  };
  new ResizeObserver(size).observe(canvas);
  size();
  gl.uniform3f(u.c1, 0.788, 0.847, 0.949); // Mist
  gl.uniform3f(u.c2, 0.212, 0.902, 0.706); // Aurora

  let raf = 0, last = 0, time = 0, seen = true, slow = 0, dead = false;
  const stop = () => { cancelAnimationFrame(raf); raf = 0; last = 0; };
  const kill = () => { dead = true; stop(); io.disconnect(); canvas.classList.remove('on'); };
  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    if (last && now - last < 32) return; // 30 fps cap
    const dt = last ? now - last : 33;
    last = now;
    slow = dt > 70 ? slow + 1 : Math.max(0, slow - 0.25);
    if (slow > 12) { kill(); return; }
    time += Math.min(dt, 60) / 1000;
    gl.uniform1f(u.t, time);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, n);
  };
  const sync = () => { if (dead) return; if (seen && !document.hidden) { if (!raf) raf = requestAnimationFrame(frame); } else stop(); };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); });
  io.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  canvas.addEventListener('webglcontextlost', kill);
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', (e) => { if (e.matches) kill(); });
  canvas.classList.add('on');
  sync();
}
