// The globe on About me: "Places I've lived". script.js calls livedGlobe(box, places).
// The places, photos and captions live in LIVED in script.js. Coastlines are in land.json (Natural Earth, public domain).
(function () {
  const RAD = Math.PI / 180, { sin, cos, min, max, PI } = Math;
  const HOME = { at: [47, -160], tilt: 0 }; // the Pacific side, where all four places show at once
  const TILT = 69 * RAD;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const mix = (a, b, t) => a + (b - a) * t;
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2);
  const vec = ([lat, lon]) => [cos(lat * RAD) * sin(lon * RAD), sin(lat * RAD), cos(lat * RAD) * cos(lon * RAD)];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const esc = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

  // Point a fraction t of the way along the shortest path between two unit vectors
  function slerp(a, b, t) {
    const w = Math.acos(max(-1, min(1, dot(a, b))));
    if (w < 1e-6) return b;
    const p = sin((1 - t) * w) / sin(w), q = sin(t * w) / sin(w);
    return a.map((n, i) => n * p + b[i] * q);
  }

  let landData; // loaded once, and only when the globe is needed
  const loadLand = () => landData ||= fetch("land.json?v=1").then((r) => { if (!r.ok) throw r.status; return r.json(); }).then((d) => {
    const open = (rings) => rings.map((r) => {
      const ll = [], v = [];
      for (let i = 0, x = 0, y = 0; i < r.length; i += 2) { x += r[i]; y += r[i + 1]; ll.push([y / 50, x / 50]); v.push(vec([y / 50, x / 50])); }
      return { ll, v };
    });
    return { land: open(d.land), lakes: open(d.lakes) };
  }).catch(() => { landData = null; return { land: [], lakes: [] }; });

  function onLand(land, lat, lon) {
    return land.some(({ ll }) => {
      let inside = false;
      for (let i = 0, j = ll.length - 1; i < ll.length; j = i++) {
        const [a, b] = ll[i], [c, d] = ll[j];
        if ((a > lat) !== (c > lat) && lon < (d - b) * (lat - a) / (c - a) + b) inside = !inside;
      }
      return inside;
    });
  }

  // A little toy city around a place. Same seed, same city every visit.
  function buildCity(land, place, seed) {
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const [lat0, lon0] = place.at, turn = .5, step = .3, out = [];
    for (let i = -9; i <= 9; i++) for (let j = -9; j <= 9; j++) {
      const far = Math.hypot(i, j) / 9, r = [rnd(), rnd(), rnd(), rnd()];
      if (far > 1 || r[0] < .12 + far * .5) continue;
      const half = step * mix(.27, .4, r[1]), cx = i * step, cy = j * step;
      const spot = (x, y) => [lat0 + x * sin(turn) + y * cos(turn), lon0 + (x * cos(turn) - y * sin(turn)) / cos(lat0 * RAD)];
      const mid = spot(cx, cy);
      if (mid[0] > (place.north || 90) || !onLand(land, ...mid)) continue;
      const lit = r[2] < .5 - far * .25;
      out.push({
        mid: vec(mid), far,
        foot: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => vec(spot(cx + a * half, cy + b * half))),
        h: (lit ? mix(.006, .019, r[3] * (1 - far * .6)) : mix(.0015, .006, r[3])) * (place.tall || 1),
        paint: !lit ? ["#7a1512", "#3d0605", "#560b09"] : r[1] < .5 ? ["#ff4d62", "#9c0018", "#E60023"] : ["#FFE3BF", "#c98250", "#FFCA91"],
      });
    }
    return out;
  }

  window.livedGlobe = function (box, places) {
    const frame = (pic, tag = "figure") => { const [src, cap, alt = ""] = pic; return `<${tag}>${src ? `<img src="${src}" alt="${esc(alt)}">` : `<span class="no-pic"></span>`}<figcaption>${esc(cap)}</figcaption></${tag}>`; };
    box.innerHTML = `
      <div class="globe-chips" role="group" aria-label="Choose a place"><button type="button" data-go="-1">All places</button>${places.map((p, i) => `<button type="button" data-go="${i}">${esc(p.name)}</button>`).join("")}</div>
      <div class="globe-stage"><canvas aria-hidden="true"></canvas>${places.map((p, i) => `<button type="button" class="globe-pin ${p.label || "up"}" data-go="${i}" tabindex="-1" aria-hidden="true"><i>♥</i><span>${esc(p.name)}</span></button>`).join("")}</div>
      <div class="globe-info" aria-live="polite"></div>`;
    const stage = box.querySelector(".globe-stage"), canvas = stage.querySelector("canvas"), c = canvas.getContext("2d");
    const pins = [...stage.querySelectorAll(".globe-pin")], info = box.querySelector(".globe-info");
    const spots = places.map((p) => vec(p.at));
    let W = 0, H = 0, world = { land: [], lakes: [] }, cities = [];
    let here = -1, seen = false, running = false, start = 0, draw0 = 0, fromCam, cam, grow = places.map(() => 0), last = 0;

    const rest = (i) => i < 0
      ? { v: vec(HOME.at), R: min(W * .45, H * .45), tilt: 0, y: H * .5 }
      : { v: spots[i], R: max(2500, min(4300, W * 4.6)), tilt: TILT, y: H * .66 };

    function show(i, instant) {
      here = i;
      box.classList.toggle("close", i >= 0);
      box.querySelectorAll(".globe-chips button").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.go === i)));
      const p = places[i];
      info.innerHTML = p
        ? `<b>${esc(p.name)}</b><small>${esc(p.line)}</small><div class="lived-pics">${p.pics.map((x) => frame(x)).join("")}</div>`
        : "";
      fromCam = cam; start = performance.now();
      if (instant || calm.matches) { start = -1e9; grow = grow.map((_, k) => +(k === i)); }
      wake();
    }

    function camera(now) {
      const to = rest(here);
      if (!fromCam) return to;
      const away = Math.acos(max(-1, min(1, dot(fromCam.v, to.v))));
      const t = min(1, (now - start) / (1500 + away * 500)), e = ease(t);
      if (t === 1) { fromCam = null; return to; }
      const hop = fromCam.R > 1000 && to.R > 1000 ? sin(PI * e) : 0; // flying place to place: pull back, then dive in
      return {
        v: slerp(fromCam.v, to.v, e),
        R: Math.exp(mix(Math.log(fromCam.R), Math.log(to.R), e) - hop * min(2.2, .6 + away * 1.6)),
        tilt: mix(fromCam.tilt, to.tilt, e) * (1 - hop * .7), y: mix(fromCam.y, to.y, e),
      };
    }

    function paint(now) {
      cam = camera(now);
      const dt = min(.05, (now - last) / 1000 || 0); last = now;
      let look = cam.v;
      const open = max(0, 1 - cam.tilt / .3); // 1 when the whole globe is showing
      if (open && !calm.matches) { const a = sin(now / 3800) * .07 * open; look = [look[0] * cos(a) + look[2] * sin(a), look[1], look[2] * cos(a) - look[0] * sin(a)]; }
      const R = cam.R, cl = Math.hypot(look[0], look[2]), E = [look[2] / cl, 0, -look[0] / cl];
      const N = [look[1] * E[2], look[2] * E[0] - look[0] * E[2], -look[1] * E[0]];
      const st = sin(cam.tilt), ct = cos(cam.tilt), X = W / 2, Y = cam.y + R * st;
      const up = N.map((n, i) => n * ct + look[i] * st), out = look.map((n, i) => n * ct - N[i] * st);
      const at = (v, k = 1) => [X + dot(v, E) * R * k, Y - dot(v, up) * R * k, dot(v, out)];

      c.clearRect(0, 0, W, H);
      const halo = R * 1.09 + 14, glow = c.createRadialGradient(X, Y, R * .985, X, Y, halo);
      glow.addColorStop(0, "rgba(230,0,35,.5)"); glow.addColorStop(.25, "rgba(230,0,35,.2)"); glow.addColorStop(1, "rgba(230,0,35,0)");
      c.fillStyle = glow; c.beginPath(); c.arc(X, Y, halo, 0, 7); c.fill();
      c.fillStyle = "#170404"; c.beginPath(); c.arc(X, Y, R, 0, 7); c.fill();
      c.save(); c.clip();
      const shapes = (rings, fill, line) => {
        c.beginPath();
        for (const { v } of rings) trace(v, at, X, Y, R);
        c.fillStyle = fill; c.fill();
        if (line) { c.strokeStyle = line; c.lineWidth = 1; c.stroke(); }
      };
      shapes(world.land, "#5c0a08", "rgba(255,202,145,.45)");
      shapes(world.lakes, "#170404", "rgba(255,202,145,.25)");
      c.restore();

      // The way from one place to the next
      if (open) {
        const drawn = calm.matches ? 9 : max(0, (now - draw0 - 500) / 700);
        c.strokeStyle = "#FFCA91"; c.lineWidth = 2.5; c.lineCap = "round"; c.setLineDash([7, 8]); c.globalAlpha = open;
        for (let i = 0; i + 1 < spots.length; i++) {
          const part = min(1, drawn - i); if (part <= 0) break;
          const lift = .12 * Math.acos(dot(spots[i], spots[i + 1]));
          c.beginPath();
          for (let k = 0; k <= 40 * part; k++) { const q = at(slerp(spots[i], spots[i + 1], k / 40), 1 + lift * sin(PI * k / 40)); k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }
          c.stroke();
        }
        c.setLineDash([]); c.globalAlpha = 1;
      }

      // The city: buildings rise once we are close, and sink again when we leave
      const near = here >= 0 && (!fromCam || R > rest(here).R * .45);
      cities.forEach((city, i) => {
        grow[i] = max(0, min(1, grow[i] + (i === here && near ? dt / 1.3 : -dt / .5)));
        if (grow[i] && cam.tilt > .2) blocks(city, grow[i], at);
      });

      pins.forEach((pin, i) => {
        const q = at(spots[i]), hide = q[2] < .05 || q[0] < 0 || q[0] > W || q[1] < 10 || q[1] > H - 10 || (here >= 0 && i !== here);
        pin.classList.toggle("off", hide);
        pin.style.transform = `translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px)`;
      });
    }

    // Adds one coastline to the path. The part behind the globe is replaced by the globe's edge.
    function trace(v, at, X, Y, R) {
      const p = v.map((q) => at(q)), n = p.length, first = p.findIndex((q, i) => q[2] >= 0 && p[(i + n - 1) % n][2] < 0);
      if (first < 0) { if (p[0][2] < 0) return; p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); return c.closePath(); }
      const edge = (q) => Math.atan2(q[1] - Y, q[0] - X);
      let exit = null;
      for (let k = 0; k <= n; k++) {
        const q = p[(first + k) % n];
        if (q[2] < 0) { if (exit === null) exit = edge(p[(first + k - 1) % n]); continue; }
        if (exit !== null) {
          let d = edge(q) - exit; d -= 2 * PI * Math.round(d / (2 * PI)); // the short way round
          for (let s = 0, m = Math.ceil(Math.abs(d) / .05); s <= m; s++) { const a = exit + d * (m ? s / m : 0); c.lineTo(X + cos(a) * R, Y + sin(a) * R); }
          exit = null;
        }
        k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]);
      }
      c.closePath();
    }

    function blocks(city, g, at) {
      const face = (pts, color) => { c.fillStyle = color; c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fill(); };
      city.map((b) => [b, at(b.mid)]).sort((a, b) => a[1][1] - b[1][1]).forEach(([b]) => {
        const t = max(0, min(1, g * 2 - b.far)), k = 1 + b.h * (1 - (1 - t) ** 3);
        if (!t) return;
        const lo = b.foot.map((f) => at(f)), hi = b.foot.map((f) => at(f, k));
        for (let i = 0; i < 4; i++) { // only the two walls that face us
          const j = (i + 1) % 4;
          if (lo[j][0] > lo[i][0]) face([lo[i], lo[j], hi[j], hi[i]], b.paint[lo[j][1] > lo[i][1] ? 1 : 2]);
        }
        face(hi, b.paint[0]);
      });
    }

    function size() {
      const r = stage.getBoundingClientRect(), d = min(2, devicePixelRatio || 1);
      if (!r.width) return;
      W = r.width; H = r.height; canvas.width = W * d; canvas.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
      cam ||= rest(-1); paint(performance.now());
    }
    function loop(now) {
      if (!box.isConnected) { io.disconnect(); ro.disconnect(); running = false; return; }
      if (!seen) { running = false; return; }
      paint(now);
      const busy = fromCam || here < 0 || grow.some((g, i) => (i === here ? g < 1 : g > 0));
      if (calm.matches ? fromCam : busy) requestAnimationFrame(loop); else running = false;
    }
    function wake() { if (!running && seen) { running = true; last = performance.now(); requestAnimationFrame(loop); } }

    const ro = new ResizeObserver(size);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !draw0) draw0 = performance.now(); wake(); }, { threshold: .15 });
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b && +b.dataset.go !== here) show(+b.dataset.go); });
    show(-1, true);
    ro.observe(stage); io.observe(stage);
    loadLand().then((d) => { world = d; cities = places.map((p, i) => buildCity(d.land, p, 41 + i * 97)); if (W) paint(performance.now()); });
  };
})();
