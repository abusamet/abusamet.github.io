/*
 * A small city block in 3D: drawn plots, buildings, moving lights on the roads
 * and one gold plot. Decorative, not a map of a real project. Hand-written
 * WebGL. Drag sideways to turn it. 30 fps cap, paused when off-screen; with
 * reduced motion it draws one still frame. Without WebGL the plot drawing stays.
 */
const VERT = `
attribute vec3 p; attribute vec4 c; uniform mat4 m; uniform float g; varying vec4 v;
void main(){gl_Position=m*vec4(p.x,p.y*g,p.z,1.);gl_PointSize=max(2.,46./gl_Position.w);v=c;}`;
const FRAG = `precision mediump float; varying vec4 v; uniform float dot_; void main(){float a=v.a;if(dot_>.5)a*=smoothstep(.5,.32,length(gl_PointCoord-.5));gl_FragColor=vec4(v.rgb*a,a);}`;
const rgb = (hex, a = 1) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).concat(a);
const TOP = rgb('#24396B'), FRONT = rgb('#16294A'), SIDE = rgb('#101D38'), EDGE = rgb('#5F7BB5', 0.75), PLOT = rgb('#0E1A33');
const MINT = rgb('#36E6B4'), WINDOW = rgb('#C9D8F2', 0.55), GOLD = rgb('#FFC247'), GOLD_SIDE = rgb('#B9862A');

// Fixed seed, so the block looks the same on every visit.
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

function build() {
  const tris = [], lines = [];
  const tri = (c, ...ps) => ps.forEach((p) => tris.push(...p, ...c));
  const quad = (c, a, b, d, e) => tri(c, a, b, d, a, d, e);
  const line = (c, a, b) => lines.push(...a, ...c, ...b, ...c);
  const box = (x, z, w, d, y, h, cols = [TOP, FRONT, SIDE], edge = EDGE) => {
    const X = x + w, Z = z + d, Y = y + h;
    quad(cols[0], [x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z]);
    quad(cols[1], [x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z]);
    quad(cols[1], [x, y, z], [X, y, z], [X, Y, z], [x, Y, z]);
    quad(cols[2], [X, y, z], [X, y, Z], [X, Y, Z], [X, Y, z]);
    quad(cols[2], [x, y, z], [x, y, Z], [x, Y, Z], [x, Y, z]);
    [[[x, Y, z], [X, Y, z]], [[X, Y, z], [X, Y, Z]], [[X, Y, Z], [x, Y, Z]], [[x, Y, Z], [x, Y, z]], [[x, y, Z], [x, Y, Z]], [[X, y, Z], [X, Y, Z]], [[X, y, z], [X, Y, z]], [[x, y, z], [x, Y, z]]].forEach(([a, b]) => line(edge, a, b));
  };
  const windows = (x, z, w, d, h) => {
    const e = 0.012;
    for (let y = 0.16; y < h - 0.1; y += 0.17) for (let i = 0.14; i < w - 0.1; i += 0.17) {
      if (rnd() < 0.42) { const c = rnd() < 0.22 ? MINT : WINDOW; quad(c, [x + i, y, z + d + e], [x + i + 0.07, y, z + d + e], [x + i + 0.07, y + 0.07, z + d + e], [x + i, y + 0.07, z + d + e]); }
      if (rnd() < 0.42) { const c = rnd() < 0.22 ? MINT : WINDOW; quad(c, [x + w + e, y, z + i], [x + w + e, y, z + i + 0.07], [x + w + e, y + 0.07, z + i + 0.07], [x + w + e, y + 0.07, z + i]); }
      if (rnd() < 0.3) quad(WINDOW, [x + i, y, z - e], [x + i + 0.07, y, z - e], [x + i + 0.07, y + 0.07, z - e], [x + i, y + 0.07, z - e]);
      if (rnd() < 0.3) quad(WINDOW, [x - e, y, z + i], [x - e, y, z + i + 0.07], [x - e, y + 0.07, z + i + 0.07], [x - e, y + 0.07, z + i]);
    }
  };
  // 5 x 3 blocks, each split into 2 x 2 plots, with roads between them.
  for (let bx = 0; bx < 5; bx++) for (let bz = 0; bz < 3; bz++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const x = (bx - 2.5) * 2.6 + 0.2 + i * 1.12, z = (bz - 1.5) * 2.6 + 0.2 + j * 1.12;
    if (bx === 2 && bz === 1 && i === 1 && j === 1) {
      box(x, z, 1.06, 1.06, 0, 0.08, [GOLD, GOLD_SIDE, GOLD_SIDE], GOLD);
      line(GOLD, [x + 0.53, 0.08, z + 0.53], [x + 0.53, 2.6, z + 0.53]); // the bearing
      continue;
    }
    box(x, z, 1.06, 1.06, 0, 0.03, [PLOT, PLOT, PLOT], rgb('#24396B', 0.9));
    if (rnd() < 0.2) continue; // plot still open
    const mid = 1 - Math.hypot(x, z) / 8;
    const h = 0.35 + rnd() * 1.1 + Math.max(0, mid) * rnd() * 1.9;
    const w = 0.62 + rnd() * 0.22, d = 0.62 + rnd() * 0.22, ox = x + (1.06 - w) / 2, oz = z + (1.06 - d) / 2;
    box(ox, oz, w, d, 0.03, h);
    windows(ox, oz, Math.min(w, d), d, h);
    if (h > 1.6) box(ox + w * 0.25, oz + d * 0.25, w * 0.5, d * 0.5, h + 0.03, 0.22);
  }
  return [new Float32Array(tris), new Float32Array(lines)];
}

// Column-major 4x4 helpers.
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
const persp = (f, asp, n, fr) => new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (fr + n) / (n - fr), -1, 0, 0, (2 * fr * n) / (n - fr), 0]);
const rotY = (a) => new Float32Array([Math.cos(a), 0, -Math.sin(a), 0, 0, 1, 0, 0, Math.sin(a), 0, Math.cos(a), 0, 0, 0, 0, 1]);
const rotX = (a) => new Float32Array([1, 0, 0, 0, 0, Math.cos(a), Math.sin(a), 0, 0, -Math.sin(a), Math.cos(a), 0, 0, 0, 0, 1]);
const move = (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]);

export function start(canvas, { still = false } = {}) {
  if (!canvas) return;
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) return;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const p = gl.getAttribLocation(pr, 'p'), c = gl.getAttribLocation(pr, 'c');
  const uM = gl.getUniformLocation(pr, 'm'), uG = gl.getUniformLocation(pr, 'g'), uDot = gl.getUniformLocation(pr, 'dot_');
  gl.enableVertexAttribArray(p); gl.enableVertexAttribArray(c);
  const buf = (data) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return { b, n: data.length / 7 }; };
  const [t, l] = build();
  const tris = buf(t), lines = buf(l);

  // Lights: each runs along one road.
  const cars = Array.from({ length: 22 }, (_, i) => ({ along: i % 2, lane: i % 2 ? (Math.floor(rnd() * 6) - 2.5) : (Math.floor(rnd() * 4) - 1.5), at: rnd(), v: (0.03 + rnd() * 0.04) * (rnd() < 0.5 ? -1 : 1), col: i % 5 ? MINT : GOLD }));
  const carData = new Float32Array(cars.length * 7);
  const carBuf = gl.createBuffer();
  const draw = (b, n, mode) => { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(p, 3, gl.FLOAT, false, 28, 0); gl.vertexAttribPointer(c, 4, gl.FLOAT, false, 28, 12); gl.drawArrays(mode, 0, n); };

  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
  gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1, 1);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  let angle = -0.62, spin = 0, grow = still ? 1 : 0, time = 0, raf = 0, last = 0, seen = false, drag = null;
  const dpr = Math.min(devicePixelRatio || 1, 1.75);
  const render = () => {
    const w = canvas.width, h = canvas.height, asp = w / h;
    const far = asp < 1.5 ? 15.5 : 11.5; // stand back on narrow screens
    const view = mul(move(asp < 1.5 ? 0 : 1.6, asp < 1.5 ? 1.1 : 0.35, -far), mul(rotX(0.52), rotY(angle + Math.sin(time * 0.12) * 0.35)));
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniformMatrix4fv(uM, false, mul(persp(1.9, asp, 1, 40), view));
    gl.uniform1f(uG, 1 - (1 - grow) ** 3);
    gl.uniform1f(uDot, 0);
    draw(tris.b, tris.n, gl.TRIANGLES);
    draw(lines.b, lines.n, gl.LINES);
    cars.forEach((k, i) => {
      const s = (((k.at + time * k.v) % 1) + 1) % 1;
      const pos = k.along ? [k.lane * 2.6, 0.06, (s - 0.5) * 7.8] : [(s - 0.5) * 13, 0.06, k.lane * 2.6];
      carData.set([...pos, ...k.col], i * 7);
    });
    gl.bindBuffer(gl.ARRAY_BUFFER, carBuf);
    gl.bufferData(gl.ARRAY_BUFFER, carData, gl.DYNAMIC_DRAW);
    gl.uniform1f(uDot, 1);
    draw(carBuf, cars.length, gl.POINTS);
  };
  const size = () => { canvas.width = Math.round(canvas.clientWidth * dpr); canvas.height = Math.round(canvas.clientHeight * dpr); render(); };
  new ResizeObserver(size).observe(canvas);
  size();
  canvas.parentElement.classList.add('has-city');

  const frame = (now) => {
    raf = requestAnimationFrame(frame);
    if (last && now - last < 32) return;
    const dt = last ? Math.min(now - last, 60) / 1000 : 0.033;
    last = now;
    time += dt;
    grow = Math.min(1, grow + dt / 1.6);
    if (!drag) { angle += spin; spin *= 0.94; }
    render();
  };
  const sync = () => { if (still) return; if (seen && !document.hidden) { if (!raf) raf = requestAnimationFrame(frame); } else { cancelAnimationFrame(raf); raf = 0; last = 0; } };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { threshold: 0.05 }).observe(canvas);
  document.addEventListener('visibilitychange', sync);
  canvas.addEventListener('webglcontextlost', () => { cancelAnimationFrame(raf); canvas.parentElement.classList.remove('has-city'); });

  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x; drag.x = e.clientX; spin = dx * 0.006; angle += spin; if (still) render(); });
  const drop = () => { drag = null; };
  canvas.addEventListener('pointerup', drop);
  canvas.addEventListener('pointercancel', drop);
}
