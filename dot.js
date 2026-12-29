// Big dot that follows the mouse, on every page. Change the size or colour here.
(function () {
  const SIZE = 32, COLOR = "#FFCA91";
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return; // phones have no mouse
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dot = document.createElement("div");
  dot.setAttribute("aria-hidden", "true");
  dot.style.cssText = `position:fixed;left:0;top:0;width:${SIZE}px;height:${SIZE}px;margin:${-SIZE / 2}px 0 0 ${-SIZE / 2}px;padding:0;border:0;border-radius:50%;background:${COLOR};opacity:0;pointer-events:none;z-index:2147483647;transition:opacity .25s;will-change:transform`;
  document.body.append(dot);
  let x = 0, y = 0, tx = 0, ty = 0, s = 1, ts = 1, on = false, raf = 0, last = 0;
  function step(now) {
    const k = calm ? 1 : 1 - Math.exp(-(now - last) / 85); // trails a little behind the mouse
    last = now;
    x += (tx - x) * k; y += (ty - y) * k; s += (ts - s) * k;
    dot.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.1 || Math.abs(ts - s) > 0.01 ? requestAnimationFrame(step) : 0;
  }
  function hide() { on = false; dot.style.opacity = 0; }
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const home = document.querySelector("dialog[open]") || document.body; // stay above the open pin
    if (dot.parentNode !== home) home.append(dot);
    tx = e.clientX; ty = e.clientY;
    ts = e.target.closest && e.target.closest("a, button, label") ? 1.5 : 1; // grows over things you can click
    if (!on) { on = true; x = tx; y = ty; }
    dot.style.opacity = 0.75;
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", hide);
  addEventListener("pointerover", (e) => { if (e.target.tagName === "IFRAME") hide(); }); // videos and Spotify keep the mouse to themselves
})();
