/* bubbles.js - the Bubble Pop / Stroke Beat bubble effect, stand-alone (16 Dec 2026).
   Pulled out of Bubble Pop test 15 and Stroke Beat test 23. No game, doll, faces or kit needed: one canvas, plain JS, no libraries.

   What you get:
   - glossy cartoon bubbles with a soft gradient, navy outline, white rim arc and a highlight
   - "glom" physics: close bubbles pull together like weak magnets, rest stuck together with ONE flat shared wall, push back when squeezed
   - squash-and-wobble when bumped, a gentle side-to-side drift, rising to the surface where they fade and leave a flat ripple
   - pop: burst of coloured dots, two expanding rings, a shove that wobbles the neighbours, a few small bubbles thrown out, a little "pop" sound
   - optional rainbow (iridescent) rim, optional words on a bubble, optional "blorp" (a sad squashed non-pop)

   Use:
     const bub = Bubbles.create(document.querySelector("canvas"));   // clear glommed bubbles coming up in clumps
     bub.add({ x: 200, y: 600, r: 50, label: "POP ME" });
   See README.md for every option. */
(function (root) {
  "use strict";
  const TAU = 6.283;
  const up01 = v => Math.max(0, Math.min(1, v));
  const DEF = {
    look: "clear",            // "clear" = clear shiny soap bubbles with a rainbow film (default) | "pop" = Bubble Pop's coloured cue bubbles | "beat" = Stroke Beat's paler coloured ones
    colors: ["#39e6ff", "#86ffb0", "#ffe14a", "#ff8fd8", "#c9b0ff"],
    ink: "#062a4a",           // outline and word colour
    background: true,         // true = simple underwater gradient, false = transparent (draw your own behind), or a function(ctx, W, H, t)
    autoSpawn: true,          // keep a stream of bubbles coming up from the bottom
    clumpEvery: 6,            // seconds between glommed clumps when autoSpawn is on (0 = none)
    clumpSize: [4, 8],        // how many bubbles in a clump (fewest, most)
    bigEvery: 1.6,            // seconds between single bubbles in the stream (0 = none)
    singleSize: [24, 54],     // radius of a stream bubble (smallest, biggest), on a 390 px wide phone
    smallEvery: 1.1,          // seconds between tiny bubbles (0 = none)
    maxBubbles: 45,           // cap on everything on screen (lower it for slow phones)
    riseTime: 18,             // seconds for a bubble to rise from the bottom to the surface (bigger = slower)
    glom: 1,                  // how strongly bubbles stick together (0.5 = loose, 1 = foam, 1.5 = very sticky)
    surface: 0,               // y (CSS px) where bubbles reach the top and vanish; 0 = top of the canvas
    rainbow: 0.8,             // 0 to 1: the iridescent rainbow film (Bubble Pop turns it on with the combo)
    frost: 0,                 // 0 to 1: a milky inner frost ("beat" look only)
    popForce: 1,              // how hard a pop pushes the bubbles round it (big pops push most, small ones gently)
    tapToPop: true,           // tap or click a big bubble to pop it
    sound: true,              // the little pop sound (Web Audio, made in code, no files)
    volume: 0.3,
    reducedMotion: null,      // null = follow the device setting
    onPop: null               // function(bubble) called after a pop
  };

  function hex6(c) {           // the drawing appends alpha as two hex digits, so colours must be #rrggbb
    if (/^#[0-9a-f]{6}$/i.test(c)) return c;
    if (/^#[0-9a-f]{3}$/i.test(c)) return "#" + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
    return "#7fdcff";
  }

  function create(cv, opts) {
    const o = Object.assign({}, DEF, opts || {});
    o.colors = o.colors.map(hex6);
    const x = cv.getContext("2d");
    const RM = o.reducedMotion != null ? !!o.reducedMotion : !!(root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const CONIC = !!x.createConicGradient, RAIN = ["#ff5fc8", "#ffe14a", "#86ffb0", "#39e6ff", "#c9b0ff", "#ff5fc8"];
    const B = [], parts = [], rings = [], words = [];
    let W = 390, H = 700, DPR = 1, U = 1, age = 0, bigT = 0.3, smT = 0, clT = 0, running = false, raf = 0, lt = 0, dead = false;

    function size() {
      const r = cv.getBoundingClientRect();
      DPR = Math.min(2, root.devicePixelRatio || 1);
      W = Math.max(100, r.width || cv.width); H = Math.max(100, r.height || cv.height);
      cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
      x.setTransform(DPR, 0, 0, DPR, 0, 0);
      U = Math.max(.6, Math.min(1.5, Math.min(W / 390, H / 700)));   // the games' scale unit: 1 on a 390 x 700 phone
    }
    const ro = root.ResizeObserver ? new ResizeObserver(size) : null;
    if (ro) ro.observe(cv); else root.addEventListener("resize", size);
    size();

    const SURF = () => o.surface || 0;
    const RISE = () => (H - SURF()) / o.riseTime;

    /* ---------- making bubbles ---------- */
    function add(p) {
      p = p || {};
      const r = p.r != null ? p.r : (o.singleSize[0] + Math.random() * (o.singleSize[1] - o.singleSize[0])) * U;
      const b = { k: p.small ? "sm" : "big", x: p.x != null ? p.x : r + 8 + Math.random() * (W - 2 * r - 16), y: p.y != null ? p.y : H + r + 4,
        vx: p.vx || 0, vy: p.vy || 0, r, m: r * r, col: hex6(p.color || o.colors[Math.floor(Math.random() * o.colors.length)]),
        sq: 0, sv: 0, sa: 0, age: 0, ph: Math.random() * TAU, a: 1, hue: Math.random() * TAU, label: p.label || "", lines: null, data: p.data };
      if (b.k === "sm") b.col = "#ffffff";
      if (b.label) fitWords(b, p.r == null);
      B.push(b); return b;
    }
    function addSmall(px, py, vx, vy, r) {
      if (B.length > 40) return null;
      const b = { k: "sm", x: px, y: py, vx: vx || 0, vy: vy || 0, r: r || (7 + Math.random() * 9) * U, m: 0, col: "#ffffff", sq: 0, sv: 0, sa: 0, age: 0, ph: Math.random() * TAU, a: 1, hue: Math.random() * TAU };
      b.m = b.r * b.r; B.push(b); return b;
    }
    const FONT = () => "800 " + Math.round(16.5 * U) + "px Impact,Haettenschweiler,'Arial Narrow',sans-serif";
    function fitWords(b, grow) {   // pick the line breaks that make the smallest bubble; words stay upright
      x.font = FONT(); const ws = b.label.toUpperCase().split(/\s+/), n = ws.length, lh = 19 * U; let best = null;
      for (let m = 0; m < (1 << Math.min(n - 1, 10)); m++) {
        const L = []; let cur = ws[0];
        for (let i = 1; i < n; i++) { if (m >> (i - 1) & 1) { L.push(cur); cur = ws[i] } else cur += " " + ws[i] }
        L.push(cur); if (L.length > 3) continue;
        let w = 0; for (const l of L) w = Math.max(w, x.measureText(l).width);
        const rad = Math.hypot(w / 2, L.length * lh / 2); if (!best || rad < best.rad) best = { rad, L };
      }
      if (!best) best = { rad: 40 * U, L: [b.label.toUpperCase()] };
      b.lines = best.L;
      if (grow) { b.r = Math.max(44 * U, Math.min(74 * U, best.rad + 11 * U)); b.m = b.r * b.r }
    }
    /* a clump: a few big bubbles with medium and small ones packed round them, coming up together already glommed */
    let GID = 0;
    function addClump(cx, n) {
      const gid = ++GID;
      n = n || Math.round(o.clumpSize[0] + Math.random() * (o.clumpSize[1] - o.clumpSize[0]));
      if (B.length + n > o.maxBubbles) return [];
      const rs = [];
      for (let i = 0; i < n; i++) { const q = Math.random(); rs.push((i < 2 + (n > 5 ? 1 : 0) ? 36 + Math.random() * 30 : q < .65 ? 18 + Math.random() * 16 : 8 + Math.random() * 9) * U) }
      rs.sort((a, b) => b - a);
      const span = Math.min(W * .4, 120 * U);
      if (cx == null) { let best = 0, bd = -1; for (let t = 0; t < 6; t++) { const c = span * .5 + Math.random() * Math.max(1, W - span); let d = 1e9; for (const z of B) if (z.y > H * .55) d = Math.min(d, Math.abs(z.x - c) - z.r); if (d > bd) { bd = d; best = c } } cx = best }
      const pl = [], out = [];
      for (const r of rs) {
        let px = cx, py = 0;
        if (pl.length) {   // sit it against the clump: try a few spots touching an earlier bubble and keep the one nearest the middle
          let best = null;
          for (let t = 0; t < 14; t++) {
            const o2 = pl[Math.floor(Math.random() * pl.length)], a = Math.random() * TAU, d = (o2.r + r) * .82, qx = o2.x + Math.cos(a) * d, qy = o2.y + Math.sin(a) * d;
            let bad = false; for (const z of pl) if (Math.hypot(z.x - qx, z.y - qy) < (z.r + r) * .7) { bad = true; break }
            const sc = Math.hypot(qx - cx, qy * 1.3); if (!bad && (!best || sc < best.sc)) best = { qx, qy, sc };
          }
          if (!best) continue; px = best.qx; py = best.qy;
        }
        pl.push({ x: px, y: py, r });
      }
      let maxDy = 0; for (const q of pl) maxDy = Math.min(maxDy, q.y - q.r);
      for (const q of pl) {
        const big = q.r > 17 * U, b = big ? add({ x: q.x, y: H + 20 * U + (q.y - maxDy), r: q.r }) : addSmall(q.x, H + 20 * U + (q.y - maxDy), 0, 0, q.r);
        if (b) { b.g = gid; out.push(b) }
      }
      return out;
    }
    function kick(b, ux, uy, amt) { b.sa = Math.atan2(uy, ux); b.sv += amt }

    /* ---------- physics (Bubble Pop's, run at 120 steps a second) ---------- */
    function phys(dt) {
      const rise = RISE();
      for (const b of B) {
        b.age += dt;
        if (b.k === "blorp") { b.vy += 60 * dt; b.y += b.vy * dt; b.a -= dt * .8; continue }
        const up = rise * (b.k === "sm" ? 1.06 : 1);   // nearly one speed, so a clump stays together
        /* the drift comes from a slow current that depends on where the bubble is, so neighbours sway together instead of tearing apart */
        const cur = (Math.sin(age * .37 + b.y * .0045) + .6 * Math.sin(age * .23 + b.x * .006 + 1.7)) * 9 * U;
        b.vy += (-up - b.vy) * 1.6 * dt; b.vx += (cur - b.vx) * 1.1 * dt + Math.sin(b.age * 1.1 + b.ph) * 2 * U * dt;
        b.sv += (-170 * b.sq - 8 * b.sv) * dt; b.sq += b.sv * dt; if (b.sq > .2) b.sq = .2; if (b.sq < -.2) b.sq = -.2;
      }
      /* pairs: close bubbles pull together like weak magnets, rest stuck with a shared wall, and push back softly when squeezed */
      for (let i = 0; i < B.length; i++) {
        const a = B[i]; if (a.k === "blorp") continue;
        for (let j = i + 1; j < B.length; j++) {
          const b = B[j]; if (b.k === "blorp") continue; const sa = a.k === "sm", sb = b.k === "sm";
          const dx = b.x - a.x, dy = b.y - a.y, R = a.r + b.r; if (Math.abs(dx) > R + 60 * U || Math.abs(dy) > R + 60 * U) continue;
          const d = Math.hypot(dx, dy) || .01, ux = dx / d, uy = dy / d;
          const G = o.glom, same = a.g && a.g === b.g, rest = R - (sa || sb ? .4 : .3) * Math.min(a.r, b.r), range = same ? R + (sa && sb ? 14 : 40) * U * G : R + 4 * U; if (d >= range) continue;
          let f; if (d < rest) f = (d - rest) * (sa && sb ? 30 : 46); else f = Math.min(d - rest, 18 * U) * (sa && sb ? 9 : 16) * G;
          const wa = b.m / (a.m + b.m), wb = 1 - wa, rel = (b.vx - a.vx) * ux + (b.vy - a.vy) * uy, g = (f + rel * 3.2) * dt;
          a.vx += ux * g * wa * 2; a.vy += uy * g * wa * 2; b.vx -= ux * g * wb * 2; b.vy -= uy * g * wb * 2;
          if (d < rest - 3 * U && rel < -40 * U) { const k = Math.min(1.6, -rel / (160 * U)); if (!sa) kick(a, ux, uy, k * wa * 2); if (!sb) kick(b, ux, uy, k * wb * 2) }
        }
      }
      for (let i = B.length - 1; i >= 0; i--) {
        const b = B[i]; b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.k === "blorp") { if (b.a <= 0) B.splice(i, 1); continue }
        const lo = b.r + 4, hi = W - b.r - 4; if (b.x < lo) b.vx += (lo - b.x) * 40 * dt; if (b.x > hi) b.vx += (hi - b.x) * 40 * dt;
        /* at the top a bubble reaches the surface and is gone: it fades and leaves a flat ripple */
        const topY = SURF() + b.r * .5; if (b.y < topY + 26 * U) b.a = up01((b.y - topY) / (26 * U));
        if (b.y < topY) { rings.push({ x: b.x, y: SURF() + 6 * U, r: b.r * .5, t: 0, flat: 1, c: "#ffffff" }); B.splice(i, 1) }
      }
    }
    function shove(px, py, r0, pow) {
      if (pow == null) pow = 330;
      for (const b of B) {
        if (b.k === "blorp") continue; const dx = b.x - px, dy = b.y - py, d = Math.hypot(dx, dy) || 1, reach = (r0 || 0) + b.r + (40 + 1.1 * (r0 || 30 * U)) * U; if (d > reach) continue;
        /* a light bubble is pushed a little more than a heavy one, but never flung: small ones get at most 1.3 times the push */
        const k = 1 - d / reach, p = pow * k * Math.min(1.3, Math.max(.7, 34 * U / b.r)) * U; b.vx += dx / d * p; b.vy += dy / d * p; kick(b, dx / d, dy / d, (1.5 * k + .3) * Math.min(1, pow / 260));
      }
    }
    function burst(b, n, cols) {
      for (let i = 0; i < n; i++) {
        const a = i / n * TAU + Math.random() * .4, v = (60 + Math.random() * 150) * U * Math.max(.35, Math.min(1, b.r / (55 * U)));
        parts.push({ x: b.x + Math.cos(a) * b.r * .6, y: b.y + Math.sin(a) * b.r * .6, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, r: (2.5 + Math.random() * 3.5) * U, c: cols[i % cols.length] });
      }
    }

    /* ---------- pop, blorp, beat ---------- */
    function pop(b, cols) {
      const i = B.indexOf(b); if (i < 0) return false; B.splice(i, 1);
      const clr = o.look === "clear" || b.k === "sm", n = Math.max(6, Math.min(18, Math.round(b.r / (3 * U))));
      burst(b, RM ? Math.min(8, n) : n, cols || (clr ? ["#ffffff", "#ffd6f5", "#d6fbff", "#fff6c8", "#e2d8ff"] : [b.col, "#ffffff", "#ffe14a"]));
      rings.push({ x: b.x, y: b.y, r: b.r, t: 0, c: "#ffffff" }); rings.push({ x: b.x, y: b.y, r: b.r * .6, t: -.06, c: clr ? "#c9f4ff" : b.col });
      /* pop energy grows with the bubble: a big one (60 px) pushes like Bubble Pop's cue pop, a small one barely nudges */
      const E = Math.max(.12, Math.min(1.1, Math.pow(b.r / (60 * U), 1.6))) * o.popForce;
      shove(b.x, b.y, b.r, 300 * E);
      if (!RM && b.r > 24 * U) for (let k = 0; k < (b.r > 40 * U ? 4 : 2); k++) { const a = Math.random() * TAU, v = (40 + 70 * E) * U; addSmall(b.x + Math.cos(a) * b.r * .4, b.y + Math.sin(a) * b.r * .4, Math.cos(a) * v, Math.sin(a) * v, (5 + Math.random() * 6) * U) }
      popSound(b.k === "sm" ? .5 : 1);
      if (o.onPop) try { o.onPop(b) } catch (e) { console.error(e) }
      return true;
    }
    function blorp(b) {   // a "wrong" tap: the bubble goes grey, squashes flat and sinks away
      if (B.indexOf(b) < 0) return false; b.k = "blorp"; b.vy = 10; b.vx = 0; b.age = 0; shove(b.x, b.y, b.r, 120); return true;
    }
    function hitAt(px, py) { let hit = null, hd = 1e9; for (const b of B) { if (b.k === "blorp" || b.r < 9 * U) continue; const d = Math.hypot(b.x - px, b.y - py); if (d < b.r + 12 * U && d - b.r < hd) { hd = d - b.r; hit = b } } return hit }
    function popAt(px, py) { const b = hitAt(px, py); if (b) { pop(b); return b } shove(px, py, 0, 110 * o.popForce); return null }
    function beat(k) { if (RM) return; k = k == null ? .5 : k; for (const b of B) if (b.k === "big") { b.sa = Math.PI / 2; b.sv += k } }   // a squash on the music's beat

    /* ---------- the pop sound (Bubble Pop's: a quick rising sine blip with a hiss of high noise) ---------- */
    let AC = null, nb = null;
    function audio() {
      if (AC || !o.sound) return AC; const C = root.AudioContext || root.webkitAudioContext; if (!C) return null;
      AC = new C(); nb = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return AC;
    }
    function popSound(v) {
      if (!o.sound || !AC) return; if (AC.state === "suspended") AC.resume(); const t = AC.currentTime + .005, vol = o.volume * (v || 1);
      const os = AC.createOscillator(), g = AC.createGain(); os.type = "sine"; os.frequency.setValueAtTime(420, t); os.frequency.exponentialRampToValueAtTime(1500, t + .05);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .004); g.gain.exponentialRampToValueAtTime(.0008, t + .07); os.connect(g); g.connect(AC.destination); os.start(t); os.stop(t + .09);
      const s = AC.createBufferSource(); s.buffer = nb; const f = AC.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 5000; const g2 = AC.createGain();
      g2.gain.setValueAtTime(0, t); g2.gain.linearRampToValueAtTime(.12 * (v || 1), t + .004); g2.gain.exponentialRampToValueAtTime(.0008, t + .03); s.connect(f); f.connect(g2); g2.connect(AC.destination); s.start(t, Math.random() * .5); s.stop(t + .05);
    }

    /* ---------- drawing ---------- */
    function bg() {
      if (o.background === false) { x.clearRect(0, 0, W, H); return }
      if (typeof o.background === "function") { o.background(x, W, H, age); return }
      /* drawn once into two pictures (the water, the light shafts) and reused; the shafts sway a little */
      const key = W + "|" + H + "|" + DPR;
      if (!BG || BG.key !== key) {
        const mk = () => { const c = document.createElement("canvas"); c.width = Math.ceil(W * DPR); c.height = Math.ceil(H * DPR); const g = c.getContext("2d"); g.scale(DPR, DPR); return [c, g] };
        const [c1, g1] = mk(), gr = g1.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#5fd0ff"); gr.addColorStop(.5, "#1a8fd6"); gr.addColorStop(1, "#073f86"); g1.fillStyle = gr; g1.fillRect(0, 0, W, H);
        const [c2, g2] = mk(); g2.globalAlpha = .1; g2.fillStyle = "#ffffff";
        for (let i = 0; i < 4; i++) { const cx = W * (.15 + .25 * i); g2.beginPath(); g2.moveTo(cx - 20, 0); g2.lineTo(cx + 20, 0); g2.lineTo(cx + 90, H); g2.lineTo(cx - 10, H); g2.fill() }
        BG = { key, water: c1, rays: c2 };
      }
      x.drawImage(BG.water, 0, 0, W, H); x.drawImage(BG.rays, Math.sin(age * .3) * 24, 0, W, H);
    }
    function fillBody(b, r, sm) {
      const g = x.createRadialGradient(-r * .3, -r * .35, r * .08, 0, 0, r);
      if (sm) { g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(.3, "rgba(255,255,255,.4)"); g.addColorStop(.85, "rgba(255,255,255,.3)"); g.addColorStop(1, "rgba(255,255,255,.9)") }
      else if (o.look === "beat") { g.addColorStop(0, "rgba(255,255,255,.88)"); g.addColorStop(.3, b.col + "7a"); g.addColorStop(.82, b.col + "52"); g.addColorStop(1, b.col + "ec") }
      else { g.addColorStop(0, "rgba(255,255,255,.9)"); g.addColorStop(.3, b.col + "d0"); g.addColorStop(.85, b.col + "9c"); g.addColorStop(1, b.col + "f0") }
      x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fillStyle = g; x.fill();
      if (!sm && o.look === "beat" && o.frost > 0) { x.beginPath(); x.arc(0, 0, r * .84, 0, TAU); x.fillStyle = "rgba(255,255,255," + (.3 * o.frost) + ")"; x.fill() }
    }
    function drawBubble(b) {
      const r = b.r; if (r < 1) return; const INK = o.ink, beatL = o.look === "beat"; x.save(); x.globalAlpha = b.a; const walls = [];
      /* the shared flat wall: where two bubbles overlap, each is clipped at the plane through their meeting circle */
      if (b.k !== "blorp") for (const q of B) {
        if (q === b || q.k === "blorp") continue; const dx = q.x - b.x, dy = q.y - b.y, R = r + q.r; if (Math.abs(dx) >= R || Math.abs(dy) >= R) continue;
        const d = Math.hypot(dx, dy); if (d >= R || d < 1) continue; const a = (d * d + r * r - q.r * q.r) / (2 * d); if (a >= r || a <= -r) continue;
        const ux = dx / d, uy = dy / d, h = Math.sqrt(Math.max(0, r * r - a * a)), px = b.x + ux * a, py = b.y + uy * a, L = r * 3.2 + 16 * U; walls.push(px, py, ux, uy, h);
      }
      /* one clip per bubble: the ball's outline cut by every wall (a polygon), much cheaper than one clip for each wall */
      if (walls.length) {
        let P = []; const N = 40, rr = r * (1 + Math.abs(b.sq)) + 2 * U; for (let i = 0; i < N; i++) { const t = i / N * TAU; P.push(b.x + Math.cos(t) * rr, b.y + Math.sin(t) * rr) }
        for (let w = 0; w < walls.length; w += 5) {   // keep the side of each wall line where this bubble's centre is
          const px = walls[w], py = walls[w + 1], ux = walls[w + 2], uy = walls[w + 3], Q = [], n = P.length;
          for (let i = 0; i < n; i += 2) {
            const ax = P[i], ay = P[i + 1], bx = P[(i + 2) % n], by = P[(i + 3) % n], da = (ax - px) * ux + (ay - py) * uy, db = (bx - px) * ux + (by - py) * uy;
            if (da <= 0) Q.push(ax, ay);
            if ((da <= 0) !== (db <= 0)) { const t = da / (da - db); Q.push(ax + (bx - ax) * t, ay + (by - ay) * t) }
          }
          P = Q; if (P.length < 6) break;
        }
        x.beginPath(); for (let i = 0; i < P.length; i += 2) { if (i) x.lineTo(P[i], P[i + 1]); else x.moveTo(P[i], P[i + 1]) } x.closePath(); x.clip();
      }
      x.save(); x.translate(b.x, b.y);
      if (b.k === "blorp") {
        const f = up01(b.age * 3.2); x.scale(1 + f * .25, 1 - f * .68); x.beginPath();
        for (let i = 0; i <= 40; i++) { const t = i / 40 * TAU, rr = r * (1 + .1 * f * Math.sin(t * 9)); if (i) x.lineTo(Math.cos(t) * rr, Math.sin(t) * rr); else x.moveTo(Math.cos(t) * rr, Math.sin(t) * rr) }
        x.closePath(); x.fillStyle = "rgba(200,208,232,.92)"; x.fill(); x.lineWidth = 3 * U; x.strokeStyle = INK; x.stroke(); x.restore(); x.restore(); return;
      }
      if (b.sq) { x.rotate(b.sa); x.scale(1 + b.sq, 1 - b.sq); x.rotate(-b.sa) }
      const sm = b.k === "sm";
      if (o.look === "clear") { drawClear(b, r); x.restore(); drawWalls(b, walls, true); x.restore(); return }
      fillBody(b, r, sm);
      if (!sm && o.rainbow > .02 && CONIC) {
        const ig = x.createConicGradient(b.hue + age * .6, 0, 0); RAIN.forEach((c, k) => ig.addColorStop(k / 5, c));
        x.strokeStyle = ig; x.lineWidth = r * (beatL ? .14 : .16); x.globalAlpha = b.a * .8 * o.rainbow; x.beginPath(); x.arc(0, 0, r * .93, 0, TAU); x.stroke(); x.globalAlpha = b.a;
      }
      x.beginPath(); x.arc(0, 0, r - 1.5 * U, 0, TAU); x.lineWidth = (sm ? 2 : (beatL && r <= 20 * U ? 2 : 3)) * U; x.strokeStyle = INK; x.stroke();
      if (!sm) { x.beginPath(); x.arc(0, 0, r - 6 * U, .5, 2.1); x.strokeStyle = "rgba(255,255,255,.6)"; x.lineWidth = Math.max(1.5, r * .06); x.lineCap = "round"; x.stroke() }
      x.beginPath(); x.ellipse(-r * .42, -r * .52, r * .2, r * .1, -.6, 0, TAU); x.fillStyle = "rgba(255,255,255,.95)"; x.fill();
      x.restore(); drawWalls(b, walls, false);
      x.restore();
    }
    function drawWalls(b, walls, clear) {   // still inside the clip, so walls stop where three bubbles meet
      const r = b.r, beatL = o.look === "beat"; x.lineCap = "butt";
      for (let i = 0; i < walls.length; i += 5) {
        const px = walls[i], py = walls[i + 1], ux = walls[i + 2], uy = walls[i + 3], h = walls[i + 4];
        x.beginPath(); x.moveTo(px - uy * h, py + ux * h); x.lineTo(px + uy * h, py - ux * h);
        if (clear) {
          x.lineWidth = Math.min(3.4 * U, r * .12); x.strokeStyle = o.ink; x.globalAlpha = b.a * .8; x.stroke();
          x.lineWidth = Math.min(1.6 * U, r * .06); x.strokeStyle = "rgba(255,255,255,.95)"; x.globalAlpha = b.a; x.stroke();
        } else {
          x.lineWidth = beatL ? Math.min(6 * U, r * .16) : 6 * U; x.strokeStyle = o.ink; x.stroke();
          x.lineWidth = beatL ? Math.min(2.4 * U, r * .07) : 2.4 * U; x.strokeStyle = "rgba(255,255,255,.85)"; x.stroke();
        }
      }
    }
    /* the clear look: almost no fill, a brighter rim like a soap film, a soft rainbow sheen sliding round the edge, a navy outline and the Bubble Pop shine */
    const FILM = ["#ff9be6", "#ffe58a", "#9dffd6", "#8fe3ff", "#c8b0ff", "#ff9be6"];
    /* drawn once per size into small pictures (sprites) and reused every frame: three layers, the ball, the turning rainbow film, then the outline and shine */
    const SPR = new Map(); let BG = null;
    function sprite(kind, R, sm) {
      const IR = Math.round(o.rainbow * 20) / 20, key = kind + "|" + R + "|" + (sm ? 1 : 0) + "|" + DPR + "|" + IR + "|" + o.ink;
      let c = SPR.get(key); if (c) return c;
      if (SPR.size > 400) SPR.clear();
      const M = 3, half = R + M; c = document.createElement("canvas"); c.width = c.height = Math.ceil(half * 2 * DPR); c.half = half;
      const g = c.getContext("2d"); g.scale(DPR, DPR); g.translate(half, half); const r = R;
      if (kind === "body") {
        const q = g.createRadialGradient(-r * .25, -r * .3, r * .05, 0, 0, r);
        q.addColorStop(0, "rgba(255,255,255,.16)"); q.addColorStop(.55, "rgba(220,245,255,.05)"); q.addColorStop(.84, "rgba(235,250,255,.14)"); q.addColorStop(1, "rgba(255,255,255,.5)");
        g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fillStyle = q; g.fill();
      } else if (kind === "film") {
        if (IR > .02 && g.createConicGradient) {
          const ig = g.createConicGradient(0, 0, 0); FILM.forEach((c2, k) => ig.addColorStop(k / 5, c2));
          if (!sm) {
            g.globalAlpha = .16 * IR; g.fillStyle = ig; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill();
            g.globalAlpha = .7 * IR; g.strokeStyle = ig; g.lineWidth = r * .14; g.beginPath(); g.arc(0, 0, r * .91, 0, TAU); g.stroke();
            g.globalAlpha = .35 * IR; g.lineWidth = r * .05; g.beginPath(); g.arc(0, 0, r * .78, 0, TAU); g.stroke();
          } else { g.globalAlpha = .5 * IR; g.strokeStyle = ig; g.lineWidth = r * .18; g.beginPath(); g.arc(0, 0, r * .86, 0, TAU); g.stroke() }
        }
      } else {
        g.beginPath(); g.arc(0, 0, r - 1 * U, 0, TAU); g.lineWidth = (sm ? 1.4 : r > 40 * U ? 2.4 : 2) * U; g.strokeStyle = o.ink; g.globalAlpha = .85; g.stroke(); g.globalAlpha = 1;
        if (!sm) { g.beginPath(); g.arc(0, 0, r - 5 * U, .45, 2.15); g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = Math.max(1.4, r * .05); g.lineCap = "round"; g.stroke() }
        g.beginPath(); g.ellipse(-r * .42, -r * .5, r * .22, r * .1, -.6, 0, TAU); g.fillStyle = "rgba(255,255,255,.95)"; g.fill();
        if (!sm) { g.beginPath(); g.arc(-r * .14, -r * .66, r * .045, 0, TAU); g.fill(); g.beginPath(); g.ellipse(r * .5, r * .44, r * .09, r * .045, -.6, 0, TAU); g.fillStyle = "rgba(255,255,255,.55)"; g.fill() }
      }
      SPR.set(key, c); return c;
    }
    function stamp(c, k) { const h = c.half * k; x.drawImage(c, -h, -h, h * 2, h * 2) }
    function drawClear(b, r) {
      const sm = r < 14 * U, R = Math.max(2, Math.round(r / 2) * 2), k = r / R;
      stamp(sprite("body", R, sm), k);
      if (o.rainbow > .02 && CONIC) { x.save(); x.rotate(b.hue + age * .35); stamp(sprite("film", R, sm), k); x.restore() }
      stamp(sprite("shine", R, sm), k);
    }
    function draw() {
      bg();
      for (const b of B) if (b.k === "sm") drawBubble(b);
      for (const b of B) if (b.k !== "sm") drawBubble(b);
      for (const b of B) if (b.lines) drawWords(b);
      for (const r of rings) { if (r.t < 0) continue; const k = r.t / .5; x.globalAlpha = 1 - k; x.strokeStyle = r.c; x.lineWidth = (4 - 3 * k) * U; x.beginPath(); if (r.flat) x.ellipse(r.x, r.y, r.r * (1 + k * 2), r.r * .3 * (1 + k), 0, 0, TAU); else x.arc(r.x, r.y, r.r * (1 + k * .9), 0, TAU); x.stroke() }
      x.globalAlpha = 1;
      for (const p of parts) { x.globalAlpha = up01(1 - p.t / .7); x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, p.r, 0, TAU); x.fill(); x.strokeStyle = o.ink; x.lineWidth = 1.2 * U; x.stroke() }
      x.globalAlpha = 1;
    }

    /* ---------- the clock ---------- */
    function update(dt) {
      age += dt;
      if (o.autoSpawn) {
        const room = B.length < (RM ? o.maxBubbles * .5 : o.maxBubbles);
        if (o.clumpEvery > 0) { clT -= dt; if (clT <= 0) { clT = o.clumpEvery * (.75 + Math.random() * .5); if (room) addClump() } }
        if (o.bigEvery > 0) { bigT -= dt; if (bigT <= 0) { bigT = o.bigEvery * (.7 + Math.random() * .6); if (room) { const b = add(); b.g = ++GID; let bx = b.x, bd = -1; for (let t = 0; t < 6; t++) { const c = b.r + 8 + Math.random() * Math.max(1, W - 2 * b.r - 16); let d = 1e9; for (const z of B) if (z !== b && z.y > H * .6) d = Math.min(d, Math.abs(z.x - c) - z.r); if (d > bd) { bd = d; bx = c } } b.x = bx } } }
        if (o.smallEvery > 0) { smT -= dt; if (smT <= 0) { smT = RM ? o.smallEvery * 2.5 : o.smallEvery; if (room) addSmall(14 + Math.random() * (W - 28), H + 12) } }
      }
      const h = 1 / 120; let left = dt, n = 0; while (left > 1e-4 && n < 8) { const s = Math.min(h, left); phys(s); left -= s; n++ }
      for (const p of parts) { p.t += dt; p.vy -= 120 * U * dt; p.vx *= 1 - 1.5 * dt; p.vy *= 1 - 1.5 * dt; p.x += p.vx * dt; p.y += p.vy * dt }
      for (let i = parts.length - 1; i >= 0; i--) if (parts[i].t > .7) parts.splice(i, 1);
      for (const r of rings) r.t += dt; for (let i = rings.length - 1; i >= 0; i--) if (rings[i].t > .5) rings.splice(i, 1);
    }
    function frame(ts) { if (!running) return; const dt = Math.min(.05, (ts - lt) / 1000 || 0); lt = ts; update(dt); draw(); raf = requestAnimationFrame(frame) }
    function start() { if (running || dead) return; running = true; lt = performance.now(); raf = requestAnimationFrame(frame) }
    function stop() { running = false; cancelAnimationFrame(raf) }

    /* ---------- tap to pop ---------- */
    function onDown(e) {
      audio(); if (!o.tapToPop) return; const r = cv.getBoundingClientRect(); popAt(e.clientX - r.left, e.clientY - r.top);
    }
    cv.addEventListener("pointerdown", onDown);
    cv.style.touchAction = cv.style.touchAction || "none";

    const api = {
      bubbles: B, options: o,
      add, addSmall, addClump, pop, blorp, popAt, hitAt, shove: (px, py, pow) => shove(px, py, 0, pow), beat,
      set(k, v) { if (typeof k === "object") Object.assign(o, k); else o[k] = v; if (o.colors) o.colors = o.colors.map(hex6); },
      clear() { B.length = 0; parts.length = 0; rings.length = 0; },
      start, stop, update, draw, resize: size,
      unlockAudio: audio,
      warm(sec) { const sv = o.sound; o.sound = false; for (let t = 0; t < (sec || 8); t += 1 / 30) update(1 / 30); o.sound = sv; },   // run ahead so the screen starts full
      destroy() { stop(); dead = true; cv.removeEventListener("pointerdown", onDown); if (ro) ro.disconnect(); else root.removeEventListener("resize", size); if (AC) AC.close(); }
    };
    start();
    return api;
  }

  root.Bubbles = { create, defaults: DEF };
})(typeof window !== "undefined" ? window : this);
