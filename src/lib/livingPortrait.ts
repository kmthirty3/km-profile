// ===== LIVING PORTRAIT (KM ABDUL KAIUM 3D MOTION + 6 EXPRESSIONS) =====
// Soft elastic WebGL mesh driven at a fixed 1/240s damped wave step with untangle guard,
// cursor-tracking 3D head lean, elastic dough grab/pull, cursor rub ripples, breathing motion,
// and ghost-free elastic squash-and-snap morphs across 6 expressions matching natural hair & beard.

type ExprName = 'neutral' | 'pucker' | 'squint' | 'wink' | 'shock' | 'cool';

export function initLivingPortrait(): () => void {
  const win = window as unknown as { __faceEngine?: boolean };
  if (win.__faceEngine) return () => {};

  const EXPR_URLS: Record<ExprName, string> = {
    neutral: '/assets/portrait-transparent.png',
    pucker: '/assets/portrait-pucker.png',
    squint: '/assets/portrait-squint.png',
    wink: '/assets/portrait-wink.png',
    shock: '/assets/portrait-shock.png',
    cool: '/assets/portrait-cool.png',
  };

  const OVER = 1.7,
    N = 72,
    M = N + 1,
    SPAN = OVER / N,
    ORIGIN = 0.5 - OVER / 2;
  const WOBBLE = 2.3 * 2 * Math.PI,
    REACH = 0.085 / SPAN,
    C = REACH * WOBBLE,
    GAMMA = 2 * 0.14 * WOBBLE,
    NU = 0.2 * C;

  const wrapEl = document.getElementById('magnetWrap');
  const canvasEl = document.getElementById('faceGl') as HTMLCanvasElement | null;
  const flyEl = document.getElementById('faceFly');
  const handEl = document.getElementById('faceHand');
  if (!wrapEl || !canvasEl || !flyEl || !handEl) return () => {};

  const wrap = wrapEl;
  const canvas = canvasEl;
  const fly = flyEl;
  const hand = handEl;

  const glCtx = canvas.getContext('webgl', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: true,
  });
  if (!glCtx) return () => {};
  const gl = glCtx;

  win.__faceEngine = true;
  let disposed = false;
  let rafId = 0;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const VS = `attribute vec2 a, d; attribute float s; varying vec2 vUv; varying float vS;
    uniform vec2 lean; uniform float overS; uniform float tiltX; uniform float tiltY; uniform float pulse; uniform float morphSquash;
    void main(){
      vUv = a;
      vS = s;
      vec2 centered = a - 0.5;
      float depth = 1.0 + centered.x * tiltX * 0.22 + centered.y * tiltY * 0.17;
      vec2 squashScale = vec2(1.0 + morphSquash * 0.022, 1.0 - morphSquash * 0.028);
      vec2 p = vec2(0.5) + (centered * squashScale) * pulse * depth + d + lean;
      gl_Position = vec4(vec2(p.x-.5, .5-p.y)*2./overS, 0., 1.);
    }`;

  const FS = `precision highp float; varying vec2 vUv; varying float vS;
    uniform sampler2D texFrom;
    uniform sampler2D texTo;
    uniform float morphMix;

    void main(){
      if(vUv.x<0.||vUv.y<0.||vUv.x>1.||vUv.y>1.){ gl_FragColor = vec4(0.); return; }

      // Smooth S-curve swap centered at peak elastic squash -> smooth & ghost-free
      float t = smoothstep(0.35, 0.65, clamp(morphMix, 0.0, 1.0));
      vec4 cFrom = texture2D(texFrom, vUv);
      vec4 c = t <= 0.001 ? cFrom : (t >= 0.999 ? texture2D(texTo, vUv) : mix(cFrom, texture2D(texTo, vUv), t));

      if(c.a<.004){ gl_FragColor = vec4(0.); return; }

      vec3 straight = c.rgb / max(c.a, 0.004);
      gl_FragColor = vec4(straight * vS * c.a, c.a);
    }`;

  const sh = (t: number, s: string) => {
    const o = gl.createShader(t)!;
    gl.shaderSource(o, s);
    gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(o));
    }
    return o;
  };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(pr);
  gl.useProgram(pr);
  const U: Record<string, WebGLUniformLocation | null> = {
    over_: gl.getUniformLocation(pr, 'overS'),
  };
  for (const n of [
    'lean',
    'texFrom',
    'texTo',
    'tiltX',
    'tiltY',
    'pulse',
    'morphSquash',
    'morphMix',
  ]) {
    U[n] = gl.getUniformLocation(pr, n);
  }
  gl.uniform1f(U.over_, OVER);
  gl.uniform1i(U.texFrom, 0);
  gl.uniform1i(U.texTo, 1);

  // ---- the sheet: damped wave equation on displacement of each node ----
  const count = M * M,
    ux = new Float32Array(count),
    uy = new Float32Array(count),
    vx = new Float32Array(count),
    vy = new Float32Array(count);
  const rest = new Float32Array(count * 2),
    dyn = new Float32Array(count * 3);
  const sx = new Float32Array(count),
    sy = new Float32Array(count);
  for (let j = 0, k = 0; j < M; j++) {
    for (let i = 0; i < M; i++) {
      rest[k++] = ORIGIN + i * SPAN;
      rest[k++] = ORIGIN + j * SPAN;
    }
  }
  const idx = new Uint16Array(N * N * 6);
  for (let j = 0, k = 0; j < N; j++) {
    for (let i = 0; i < N; i++) {
      const a = j * M + i,
        b = a + 1,
        c = a + M,
        d = c + 1;
      idx[k++] = a;
      idx[k++] = c;
      idx[k++] = b;
      idx[k++] = b;
      idx[k++] = c;
      idx[k++] = d;
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, rest, gl.STATIC_DRAW);
  const aa = gl.getAttribLocation(pr, 'a');
  gl.enableVertexAttribArray(aa);
  gl.vertexAttribPointer(aa, 2, gl.FLOAT, false, 0, 0);
  const dynBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf);
  gl.bufferData(gl.ARRAY_BUFFER, dyn, gl.DYNAMIC_DRAW);
  const ad = gl.getAttribLocation(pr, 'd'),
    as = gl.getAttribLocation(pr, 's');
  gl.enableVertexAttribArray(ad);
  gl.vertexAttribPointer(ad, 2, gl.FLOAT, false, 12, 0);
  gl.enableVertexAttribArray(as);
  gl.vertexAttribPointer(as, 1, gl.FLOAT, false, 12, 8);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  let brush: {
    u: number;
    v: number;
    list: Array<[number, number, number, number]>;
    px: number;
    py: number;
  } | null = null;
  function takeHold(u: number, v: number, radius = 0.24) {
    const list: Array<[number, number, number, number]> = [];
    for (let k = 0; k < count; k++) {
      const dx = rest[k * 2] + ux[k] - u,
        dy = rest[k * 2 + 1] + uy[k] - v,
        w = Math.exp(-(dx * dx + dy * dy) / (radius * radius));
      if (w > 0.02) list.push([k, w, ux[k], uy[k]]);
    }
    brush = { u, v, list, px: 0, py: 0 };
  }

  const GAP = SPAN * 0.34,
    lineA = new Float32Array(M),
    lineB = new Float32Array(M),
    lineP = new Float32Array(M);
  function order(start: number, stride: number, field: Float32Array, base: Float32Array) {
    for (let i = 0; i < M; i++) {
      const k = start + i * stride;
      lineP[i] = base[k] + field[k];
    }
    lineA[0] = lineP[0];
    for (let i = 1; i < M; i++) lineA[i] = Math.max(lineP[i], lineA[i - 1] + GAP);
    lineB[N] = lineP[N];
    for (let i = N - 1; i >= 0; i--) lineB[i] = Math.min(lineP[i], lineB[i + 1] - GAP);
    for (let i = 0; i < M; i++) {
      const k = start + i * stride;
      field[k] = (lineA[i] + lineB[i]) / 2 - base[k];
    }
  }
  const restX = new Float32Array(count),
    restY = new Float32Array(count);
  for (let k = 0; k < count; k++) {
    restX[k] = rest[k * 2];
    restY[k] = rest[k * 2 + 1];
  }
  function untangle() {
    for (let pass = 0; pass < 2; pass++) {
      for (let j = 0; j < M; j++) order(j * M, 1, sx, restX);
      for (let i = 0; i < M; i++) order(i, M, sy, restY);
    }
  }

  const H = 1 / 240;
  let simLeft = 0;
  function step(dt: number) {
    const c2 = C * C,
      wo2 = WOBBLE * WOBBLE;
    for (let j = 1; j < N; j++) {
      for (let i = 1; i < N; i++) {
        const k = j * M + i,
          l = k - 1,
          r = k + 1,
          t = k - M,
          b = k + M;
        const lx = ux[l] + ux[r] + ux[t] + ux[b] - 4 * ux[k],
          ly = uy[l] + uy[r] + uy[t] + uy[b] - 4 * uy[k];
        const lvx = vx[l] + vx[r] + vx[t] + vx[b] - 4 * vx[k],
          lvy = vy[l] + vy[r] + vy[t] + vy[b] - 4 * vy[k];
        vx[k] += (c2 * lx - wo2 * ux[k] - GAMMA * vx[k] + NU * lvx) * dt;
        vy[k] += (c2 * ly - wo2 * uy[k] - GAMMA * vy[k] + NU * lvy) * dt;
      }
    }
    if (brush) {
      for (const [k, w, u0, v0] of brush.list) {
        const K = 3000 * w,
          D = 90 * w;
        vx[k] += ((u0 + brush.px * w - ux[k]) * K - vx[k] * D) * dt;
        vy[k] += ((v0 + brush.py * w - uy[k]) * K - vy[k] * D) * dt;
      }
    }
    for (let k = 0; k < count; k++) {
      ux[k] += vx[k] * dt;
      uy[k] += vy[k] * dt;
    }
  }

  function poke(u: number, v: number, dx: number, dy: number, radius = 0.1) {
    for (let k = 0; k < count; k++) {
      const ax = rest[k * 2] - u,
        ay = rest[k * 2 + 1] - v,
        w = Math.exp(-(ax * ax + ay * ay) / (radius * radius));
      vx[k] += dx * w;
      vy[k] += dy * w;
    }
  }

  const textures: Record<ExprName, WebGLTexture | null> = {
    neutral: null,
    pucker: null,
    squint: null,
    wink: null,
    shock: null,
    cool: null,
  };

  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  function uploadTex(img: HTMLImageElement): WebGLTexture | null {
    if (disposed) return null;
    const t = gl.createTexture()!;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return t;
  }

  let alphaMap: Uint8ClampedArray | null = null;
  function hitMap(img: HTMLImageElement) {
    const a = document.createElement('canvas');
    a.width = a.height = 128;
    const ac = a.getContext('2d', { willReadFrequently: true });
    if (!ac) return;
    ac.drawImage(img, 0, 0, 128, 128);
    alphaMap = ac.getImageData(0, 0, 128, 128).data;
  }

  let ready = false,
    last = performance.now();
  let pu = 0.5,
    pv = 0.5,
    onHead = false,
    pressed = false,
    downAt = 0,
    downU = 0,
    downV = 0,
    lastX = 0,
    lastY = 0;
  let leanX = 0,
    leanY = 0,
    lvX = 0,
    lvY = 0;
  let tiltX = 0,
    tiltY = 0,
    pulseVal = 1,
    targetPulse = 1;

  // 2-slot expression transition state (prevents overlapping ghost shades)
  let curExpr: ExprName = 'neutral';
  let nextExpr: ExprName = 'neutral';
  let morphT = 0;
  let candidateExpr: ExprName = 'neutral';
  let candidateSince = 0;
  let hoverContact = false;
  let squintBurstUntil = 0;
  let shockBurstUntil = 0;

  fly.style.opacity = '0';
  hand.style.opacity = '0';

  const toUv = (x: number, y: number): [number, number] => {
    const r = canvas.getBoundingClientRect();
    return [((x - r.left) / r.width - 0.5) * OVER + 0.5, ((y - r.top) / r.height - 0.5) * OVER + 0.5];
  };
  const solid = (u: number, v: number) =>
    Boolean(
      alphaMap &&
        u >= 0 &&
        v >= 0 &&
        u < 1 &&
        v < 1 &&
        alphaMap[(((v * 128) | 0) * 128 + ((u * 128) | 0)) * 4 + 3] > 40,
    );

  const isInHairZone = (u: number, v: number) => {
    const dx = u - 0.5;
    const hairlineV = 0.258 + 1.45 * dx * dx;
    return v < hairlineV || ((u < 0.31 || u > 0.69) && v < 0.46);
  };

  const resolveDesiredExpr = (now: number): ExprName => {
    if (pressed || now < squintBurstUntil) return 'squint';
    if (now < shockBurstUntil) return 'shock';
    if (hoverContact) return 'wink';
    if (!onHead) return 'neutral';

    if (isInHairZone(pu, pv)) return 'neutral';
    if (pu >= 0.34 && pu <= 0.66 && pv >= 0.25 && pv < 0.39) return 'shock';
    if (pu >= 0.31 && pu < 0.5 && pv >= 0.39 && pv < 0.52) return 'cool';
    if (pu >= 0.5 && pu <= 0.69 && pv >= 0.39 && pv < 0.52) return 'wink';
    if (pu >= 0.36 && pu <= 0.64 && pv >= 0.52 && pv <= 0.78) return 'pucker';
    if ((pu < 0.36 || pu > 0.64) && pv >= 0.47 && pv <= 0.8) return 'squint';

    return 'neutral';
  };

  const onPointerMove = (e: PointerEvent) => {
    const dx = e.clientX - lastX,
      dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    [pu, pv] = toUv(e.clientX, e.clientY);
    onHead = solid(pu, pv);
    wrap.style.cursor = pressed ? 'grabbing' : onHead ? 'grab' : '';
    if (onHead && !pressed) {
      poke(pu, pv, dx * 0.00028, dy * 0.00028, 0.095);
      if (dy < -42 && Math.abs(dy) > Math.abs(dx)) {
        shockBurstUntil = performance.now() + 720;
      }
    }
    if (pressed && brush) {
      let px = pu - brush.u,
        py = pv - brush.v;
      const L = Math.hypot(px, py),
        lim = 0.24;
      if (L > 0) {
        const k = (lim * (1 - Math.exp(-L / lim))) / L;
        px *= k;
        py *= k;
      }
      brush.px = px;
      brush.py = py;
    }
  };

  const onPointerDown = (e: PointerEvent) => {
    const [u, v] = toUv(e.clientX, e.clientY);
    if (!solid(u, v)) return;
    pressed = true;
    downAt = performance.now();
    downU = u;
    downV = v;
    takeHold(u, v);
    wrap.setPointerCapture(e.pointerId);
    e.preventDefault();
  };

  function release() {
    if (!pressed || !brush) return;
    const now = performance.now(),
      L = Math.hypot(brush.px, brush.py),
      held = now - downAt;
    pressed = false;
    brush = null;
    wrap.style.cursor = onHead ? 'grab' : '';
    if (L < 0.03 && held < 380) {
      poke(downU, downV, 0, isInHairZone(downU, downV) ? -0.35 : 0.45, 0.14);
      squintBurstUntil = now + 620;
      targetPulse = 1.024;
      setTimeout(() => {
        if (!disposed) targetPulse = 1;
      }, 240);
    }
  }

  window.addEventListener('pointermove', onPointerMove);
  wrap.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);

  const contactBtns = Array.from(document.querySelectorAll('.contact-btn'));
  const onContactEnter = () => {
    hoverContact = true;
    targetPulse = 1.045;
    poke(0.5, 0.5, 0, -0.45, 0.28);
  };
  const onContactLeave = () => {
    hoverContact = false;
    targetPulse = 1;
  };
  contactBtns.forEach((b) => {
    b.addEventListener('pointerenter', onContactEnter);
    b.addEventListener('pointerleave', onContactLeave);
  });

  let visible = true;
  const io = new IntersectionObserver(
    (es) => {
      visible = es[0].isIntersecting;
    },
    { threshold: 0 },
  );
  io.observe(canvas);

  const ro = new ResizeObserver(() => {
    const r = Math.min(window.devicePixelRatio || 1, 2),
      b = canvas.getBoundingClientRect();
    canvas.width = b.width * r;
    canvas.height = b.height * r;
    gl.viewport(0, 0, canvas.width, canvas.height);
  });
  ro.observe(canvas);

  function frame(now: number) {
    if (disposed) return;
    rafId = requestAnimationFrame(frame);
    const dt = Math.min(0.04, (now - last) / 1000);
    last = now;
    if (!ready || !visible || !textures.neutral) return;

    // 1. Resolve expression state with gentle 90ms hover settle debounce & calm 240ms morph
    const rawDesired = resolveDesiredExpr(now);
    const availableRaw: ExprName = textures[rawDesired] ? rawDesired : 'neutral';
    const immediate = pressed || hoverContact || now < squintBurstUntil || now < shockBurstUntil;

    if (availableRaw !== candidateExpr) {
      candidateExpr = availableRaw;
      candidateSince = now;
    }
    const desiredExpr: ExprName =
      immediate || now - candidateSince >= 90 ? candidateExpr : nextExpr;

    if (curExpr === nextExpr) {
      if (desiredExpr !== curExpr) {
        nextExpr = desiredExpr;
        morphT = 0;
        poke(0.5, 0.54, 0, 0.2, 0.22);
      }
    } else {
      morphT = Math.min(1, morphT + dt / 0.24);
      if (morphT >= 1) {
        curExpr = nextExpr;
        morphT = 0;
        if (desiredExpr !== curExpr) {
          nextExpr = desiredExpr;
          poke(0.5, 0.54, 0, 0.18, 0.2);
        }
      }
    }

    const morphSquash = curExpr !== nextExpr ? Math.sin(morphT * Math.PI) : 0;

    const floatX = reduced ? 0 : Math.sin(now * 0.0008) * 0.003;
    const floatY = reduced ? 0 : Math.sin(now * 0.00115) * 0.0045;
    const clampedX = Math.max(-1.0, Math.min(1.0, pu - 0.5));
    const clampedY = Math.max(-1.0, Math.min(1.0, pv - 0.46));
    const tx = (pressed && brush ? brush.px * 0.15 : clampedX * 0.032) + floatX;
    const ty = (pressed && brush ? brush.py * 0.15 : clampedY * 0.022) + floatY;
    lvX += ((tx - leanX) * 44 - lvX * 7.8) * dt;
    lvY += ((ty - leanY) * 44 - lvY * 7.8) * dt;
    leanX += lvX * dt;
    leanY += lvY * dt;

    const f = 1 - Math.exp(-dt * 5.2);
    tiltX += (Math.max(-0.75, Math.min(0.75, pu - 0.5)) - tiltX) * f;
    tiltY += (Math.max(-0.75, Math.min(0.75, pv - 0.5)) - tiltY) * f;
    const activeBounce = curExpr !== 'neutral' || nextExpr !== 'neutral' ? Math.max(targetPulse, 1.018) : targetPulse;
    pulseVal += (activeBounce - pulseVal) * (1 - Math.exp(-dt * 6.5));

    simLeft += dt;
    let steps = 0;
    while (simLeft >= H && steps < 9) {
      step(H);
      simLeft -= H;
      steps++;
    }
    if (steps === 9) simLeft = 0;
    for (let j = 0; j < M; j++) {
      for (let i = 0; i < M; i++) {
        const k = j * M + i,
          edge = i === 0 || j === 0 || i === N || j === N;
        sx[k] = edge ? ux[k] : (ux[k] * 4 + ux[k - 1] + ux[k + 1] + ux[k - M] + ux[k + M]) / 8;
        sy[k] = edge ? uy[k] : (uy[k] * 4 + uy[k - 1] + uy[k + 1] + uy[k - M] + uy[k + M]) / 8;
      }
    }
    untangle();
    for (let k = 0, o = 0; k < count; k++) {
      dyn[o++] = sx[k];
      dyn[o++] = sy[k];
      const r = k % M,
        c = (k / M) | 0;
      let shVal = 1;
      if (r > 0 && r < N && c > 0 && c < N) {
        // Gentle shading floor (0.97) prevents muddy gray deformation troughs on forehead/skin
        shVal = Math.max(
          0.97,
          Math.min(1.06, 1 - (sx[k + 1] - sx[k - 1] + (sy[k + M] - sy[k - M])) * 1.1),
        );
      }
      dyn[o++] = shVal;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, dynBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, dyn);

    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, textures[curExpr] ?? textures.neutral);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, textures[nextExpr] ?? textures.neutral);
    gl.uniform2f(U.lean, leanX, leanY);
    gl.uniform1f(U.tiltX, tiltX);
    gl.uniform1f(U.tiltY, tiltY);
    gl.uniform1f(U.pulse, pulseVal);
    gl.uniform1f(U.morphSquash, morphSquash);
    gl.uniform1f(U.morphMix, curExpr === nextExpr ? 0 : morphT);
    gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
  }

  const exprKeys = Object.keys(EXPR_URLS) as ExprName[];
  for (const key of exprKeys) {
    const im = new Image();
    im.onload = () => {
      if (disposed) return;
      textures[key] = uploadTex(im);
      if (key === 'neutral') {
        hitMap(im);
        const fb = document.getElementById('faceFallback');
        if (fb) fb.style.visibility = 'hidden';
        ready = true;
        rafId = requestAnimationFrame(frame);
      }
    };
    im.src = EXPR_URLS[key];
  }

  return () => {
    disposed = true;
    win.__faceEngine = false;
    cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onPointerMove);
    wrap.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointerup', release);
    window.removeEventListener('pointercancel', release);
    contactBtns.forEach((b) => {
      b.removeEventListener('pointerenter', onContactEnter);
      b.removeEventListener('pointerleave', onContactLeave);
    });
    io.disconnect();
    ro.disconnect();
  };
}
