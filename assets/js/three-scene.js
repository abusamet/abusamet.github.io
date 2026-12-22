/*
 * Decorative hero background: a field of points shaped like land, with a few
 * gold plots. Hand-written WebGL (no library, no CDN), about 2 KB gzipped.
 * 30 fps cap, DPR 1.5 max, paused when hidden or off-screen, and it removes
 * itself if frames are slow. The page is complete without it.
 */
const VERT = `
attribute vec2 p; uniform float t; uniform vec2 r; uniform float k; varying float a; varying float g;
float h(vec2 v){return fract(sin(dot(v,vec2(41.3,289.1)))*43758.5);}
void main(){
  vec3 q=vec3(p.x*7.0,0.0,p.y*7.0+4.6);
  q.y=sin(q.x*.9+t*.35)*.22+sin(q.z*1.1-t*.28)*.2+sin((q.x+q.z)*.45+t*.2)*.3;
  float c=cos(t*.03),s=sin(t*.03);
  q.x+=s*.8; q.y-=1.35;
  float z=q.z+1.0;
  gl_Position=vec4(q.x*1.55*(r.y/r.x)/z,(q.y*1.55+.12)/z-.18,0.,1.);
  vec2 cell=floor(p*13.0);
  g=step(.9,h(cell));
  gl_PointSize=(g>.5?3.4:2.1)*k*3.2/z+k*.6;
  a=smoothstep(11.5,4.0,z)*smoothstep(.6,2.2,z)*(g>.5?.6+.4*sin(t*.8+h(cell)*6.3):.5);
}`;
const FRAG = `
precision mediump float; varying float a; varying float g; uniform vec3 c1; uniform vec3 c2;
void main(){float d=length(gl_PointCoord-.5);float m=smoothstep(.5,.2,d)*a;gl_FragColor=vec4(mix(c1,c2,g)*m,m);}`;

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

  const cols = innerWidth < 760 ? 56 : 110;
  const rows = innerWidth < 760 ? 44 : 72;
  const pts = new Float32Array(cols * rows * 2);
  for (let j = 0, n = 0; j < rows; j++) for (let i = 0; i < cols; i++) { pts[n++] = (i / (cols - 1)) * 2 - 1; pts[n++] = (j / (rows - 1)) * 2 - 1; }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, pts, gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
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
  const paint = () => {
    const light = document.documentElement.dataset.theme === 'light';
    gl.uniform3f(u.c1, ...(light ? [0.2, 0.32, 0.58] : [0.42, 0.55, 0.85]));
    gl.uniform3f(u.c2, ...(light ? [0.62, 0.47, 0.05] : [0.93, 0.77, 0.3]));
  };
  paint();
  const themeWatch = new MutationObserver(paint);
  themeWatch.observe(document.documentElement, { attributeFilter: ['data-theme'] });

  let raf = 0, last = 0, time = 0, seen = true, slow = 0, dead = false;
  const stop = () => { cancelAnimationFrame(raf); raf = 0; last = 0; };
  const kill = () => { dead = true; stop(); io.disconnect(); themeWatch.disconnect(); canvas.classList.remove('on'); };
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
    gl.drawArrays(gl.POINTS, 0, cols * rows);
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
