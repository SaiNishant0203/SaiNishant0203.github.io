/*
  Hero figure: a phantom traffic jam on a ring road.
  22 vehicles follow the Intelligent Driver Model (Treiber, Hennecke and Helbing, 2000) on a 230 m ring,
  the setting of the Sugiyama et al. (2008) experiment. Uniform flow is unstable at this density, so a
  small disturbance grows into a stop-and-go wave that moves backwards against traffic.
  Left: the ring. Right: the time-space diagram (x: time, y: position), coloured by speed.
*/
(function () {
  const canvas = document.getElementById("ring");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Model
  const L = 230, N = 22, LEN = 4.5;
  const V0 = 14, T = 1.0, A = 0.5, B = 1.5, S0 = 2;
  const DT = 0.05, SPEED = 3, SAMPLE = 0.25, VMAX = 8; // VMAX: colour scale, m/s
  const x = new Float64Array(N), v = new Float64Array(N), acc = new Float64Array(N);

  // Start in uniform equilibrium, then disturb one driver.
  const gap = L / N - LEN;
  let lo = 0, hi = V0;
  for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; const ss = S0 + m * T; (1 - (m / V0) ** 4 - (ss / gap) ** 2 > 0 ? (lo = m) : (hi = m)); }
  for (let i = 0; i < N; i++) { x[i] = (i * L) / N; v[i] = lo; }
  v[0] *= 0.6;

  function step() {
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      const s = Math.max(0.1, ((x[j] - x[i] + L) % L) - LEN);
      const dv = v[i] - v[j];
      const ss = S0 + Math.max(0, v[i] * T + (v[i] * dv) / (2 * Math.sqrt(A * B)));
      acc[i] = A * (1 - (v[i] / V0) ** 4 - (ss / s) ** 2);
    }
    for (let i = 0; i < N; i++) { v[i] = Math.max(0, v[i] + acc[i] * DT); x[i] = (x[i] + v[i] * DT) % L; }
  }

  // History for the time-space diagram
  const MAXH = 900;
  const hist = [];
  const record = () => { hist.push([Float32Array.from(x), Float32Array.from(v)]); if (hist.length > MAXH) hist.shift(); };
  let tSample = 0;
  const advance = (sec) => {
    const n = Math.round(sec / DT);
    for (let k = 0; k < n; k++) { step(); tSample += DT; if (tSample >= SAMPLE) { tSample -= SAMPLE; record(); } }
  };
  advance(240); // let the wave form before the page shows it

  // Colours
  let C;
  const hex = (s) => { s = s.trim().replace("#", ""); return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16)); };
  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    C = { slow: hex(cs.getPropertyValue("--slow")), fast: hex(cs.getPropertyValue("--ink-2")), ink: cs.getPropertyValue("--ink").trim(),
      ink3: cs.getPropertyValue("--ink-3").trim(), rule: cs.getPropertyValue("--rule").trim(), bg: cs.getPropertyValue("--bg").trim() };
  };
  const speedColor = (sp) => {
    const t = Math.min(1, sp / VMAX), u = 1 - (1 - t) ** 2;
    return `rgb(${C.slow.map((c, i) => Math.round(c + (C.fast[i] - c) * u)).join(",")})`;
  };
  readColors();

  // Layout
  let W = 0, H = 0;
  const resize = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  };

  function draw() {
    if (!W) return;
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    const size = H, cx = size / 2 + 4, cy = H / 2, R = size / 2 - 26;

    // Road
    ctx.strokeStyle = C.rule; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();

    // Vehicles
    const carL = (LEN / L) * 2 * Math.PI * R;
    let mean = 0;
    for (let i = 0; i < N; i++) {
      mean += v[i];
      const th = (x[i] / L) * Math.PI * 2 - Math.PI / 2;
      ctx.save(); ctx.translate(cx + R * Math.cos(th), cy + R * Math.sin(th)); ctx.rotate(th + Math.PI / 2);
      ctx.fillStyle = speedColor(v[i]); ctx.fillRect(-carL / 2, -3, carL, 6); ctx.restore();
    }
    mean = (mean / N) * 3.6;

    // Centre readout
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = C.ink;
    ctx.font = "600 20px 'Source Sans 3', system-ui, sans-serif"; ctx.fillText(mean.toFixed(0) + " km/h", cx, cy - 5);
    ctx.fillStyle = C.ink3; ctx.font = "12px 'Source Sans 3', system-ui, sans-serif"; ctx.fillText("mean speed", cx, cy + 14);

    // Time-space diagram
    const x0 = size + 18, x1 = W - 12, y0 = 22, y1 = H - 24;
    const dw = Math.max(0, Math.floor(x1 - x0)), dh = y1 - y0;
    if (dw < 40) return;
    ctx.strokeStyle = C.rule; ctx.lineWidth = 1; ctx.strokeRect(x0 - 0.5, y0 - 0.5, dw + 1, dh + 1);
    const cols = Math.min(dw, hist.length), start = hist.length - cols;
    for (let c = 0; c < cols; c++) {
      const [hx, hv] = hist[start + c];
      const px = x0 + dw - cols + c;
      for (let i = 0; i < N; i++) { ctx.fillStyle = speedColor(hv[i]); ctx.fillRect(px, y1 - (hx[i] / L) * dh - 1, 1.4, 1.6); }
    }
    ctx.fillStyle = C.ink3; ctx.font = "11.5px 'Source Sans 3', system-ui, sans-serif"; ctx.textBaseline = "alphabetic";
    ctx.textAlign = "left"; ctx.fillText("position", x0, y0 - 7);
    ctx.textAlign = "right"; ctx.fillText("time →", x1, H - 8);
  }

  // Animation (paused off screen and in hidden tabs)
  let raf = 0, last = 0, visible = true;
  function tick(now) {
    raf = 0;
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
    advance(dt * SPEED);
    draw();
    if (visible && !document.hidden) raf = requestAnimationFrame(tick);
  }
  const start = () => { if (!reduce && !raf) { last = 0; raf = requestAnimationFrame(tick); } };
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(canvas);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) start(); });

  // Interaction: one driver brakes hard
  const brake = () => {
    let k = 0, best = Infinity;
    for (let i = 0; i < N; i++) if (v[i] > 1 && Math.abs(x[i] - L * 0.75) < best) { best = Math.abs(x[i] - L * 0.75); k = i; }
    v[k] = 0;
    if (reduce) { advance(20); draw(); }
  };
  canvas.addEventListener("click", brake);
  document.getElementById("brake")?.addEventListener("click", brake);

  window.addEventListener("themechange", () => { readColors(); draw(); });
  new ResizeObserver(resize).observe(canvas);
  if (document.fonts) document.fonts.ready.then(draw);
  resize();
  start();
})();
