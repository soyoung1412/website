// The name in the opening breaks into chunky pixels near the pointer, then snaps back. On phones it does it once, by itself.
// It reads each letter's font and colours (--f, --m, --d) from opening.css, so restyling the name there is enough.
(function () {
  const opening = document.getElementById("opening"), name = document.getElementById("opName");
  if (!opening || !name || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const PAD = .3, DEPTH = 5, STEPS = [0, .03, .05, .07, .095]; // pixel sizes, as a part of the letter size. 0 is the smooth letter.
  const HOLD = 260; // how long a letter stays broken after the pointer stops (ms)
  const small = document.createElement("canvas"), sc = small.getContext("2d", { willReadFrequently: true });

  const letters = [...name.querySelectorAll("i")].map((el) => {
    const canvas = document.createElement("canvas");
    canvas.className = "px";
    return { el, canvas, text: el.textContent, heat: 0, shown: 0, until: 0, art: null, key: "" };
  });

  // the colours some pixels flash in: --bits in opening.css
  const bits = getComputedStyle(name).getPropertyValue("--bits").split(",").map((t) => t.trim()).filter(Boolean).map((h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16)));

  // The letter with its ink edge, drawn once per size
  function art(l) {
    const css = getComputedStyle(l.el), size = parseFloat(css.fontSize), w = l.el.offsetWidth, h = l.el.offsetHeight, key = [size, w, css.fontFamily].join();
    if (l.key === key) return l.art;
    const c = document.createElement("canvas"), x = c.getContext("2d"), pad = size * PAD;
    c.width = Math.ceil(w + pad * 2); c.height = Math.ceil(h + pad * 2);
    x.font = `${css.fontWeight} ${size}px ${css.fontFamily}`;
    const m = x.measureText(l.text), up = m.fontBoundingBoxAscent, y = pad + (h - up - m.fontBoundingBoxDescent) / 2 + up;
    for (let k = DEPTH; k >= 0; k--) {
      x.fillStyle = css.getPropertyValue(k > DEPTH / 2 ? "--d" : k ? "--m" : "--f").trim();
      x.fillText(l.text, pad + k * .01 * size, y + k * .01 * size);
    }
    l.art = { c, size, pad }; l.key = key;
    return l.art;
  }

  function show(l, level) {
    if (!level) { l.canvas.remove(); l.el.classList.remove("broken"); l.shown = 0; return; }
    const { c, size, pad } = art(l), cell = Math.max(3, size * STEPS[level]);
    const w = small.width = Math.ceil(c.width / cell), h = small.height = Math.ceil(c.height / cell);
    sc.imageSmoothingEnabled = true; sc.imageSmoothingQuality = "high";
    sc.drawImage(c, 0, 0, c.width / cell, c.height / cell);
    const d = sc.getImageData(0, 0, w, h); // hard edges: every pixel is either on or off
    for (let i = 3; i < d.data.length; i += 4) {
      d.data[i] = d.data[i] > 110 ? 255 : 0;
      if (d.data[i] && bits.length && Math.random() < .06 * level) { const b = bits[Math.random() * bits.length | 0]; d.data[i - 3] = b[0]; d.data[i - 2] = b[1]; d.data[i - 1] = b[2]; }
    }
    sc.putImageData(d, 0, 0);
    const out = l.canvas, x = out.getContext("2d");
    out.width = w + 4; out.height = h;
    for (let r = 0; r < h; r++) { // a few rows slip sideways
      const slip = Math.random() < .07 * level ? (Math.random() < .5 ? -1 : 1) * (level > 2 ? 2 : 1) : 0;
      x.drawImage(small, 0, r, w, 1, 2 + slip, r, w, 1);
    }
    out.style.cssText = `left:${-pad - 2 * cell}px;top:${-pad}px;width:${(w + 4) * cell}px;height:${h * cell}px`;
    if (!out.isConnected) { l.el.append(out); l.el.classList.add("broken"); }
    l.shown = level;
  }

  let raf = 0, last = 0;
  function frame(now) {
    raf = 0;
    if (now - last > 55) { // chunky on purpose: about 18 pictures a second
      last = now;
      letters.forEach((l) => {
        if (now > l.until) l.heat = Math.max(0, l.heat - .2);
        const level = Math.ceil(l.heat * (STEPS.length - 1));
        if (level || l.shown) show(l, level);
      });
    }
    if (letters.some((l) => l.heat || l.shown)) raf = requestAnimationFrame(frame);
  }
  const wake = () => { raf ||= requestAnimationFrame(frame); };
  const hit = (l, heat, hold = HOLD) => { l.heat = Math.max(l.heat, heat); l.until = performance.now() + hold; wake(); };

  opening.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    letters.forEach((l) => {
      const r = l.el.getBoundingClientRect(), reach = r.height * .55;
      const far = Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom));
      if (far < reach) hit(l, 1 - far / reach);
    });
  }, { passive: true });

  // One wave across the name, right after the letters land
  const wave = () => letters.forEach((l, i) => setTimeout(() => hit(l, 1, 180), i * 70));
  const ready = document.fonts ? document.fonts.ready : Promise.resolve();
  ready.then(() => setTimeout(wave, opening.classList.contains("still") ? 600 : Math.max(0, 1700 - performance.now())));
})();
