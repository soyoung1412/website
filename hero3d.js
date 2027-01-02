// Puts Grace's 3D character on the page. In the opening she stands in front of the name and follows the pointer.
// As you scroll she shrinks into a small tile in the top left corner, where she turns into Grace's own drawing (stickers/me-draw-tile.webp). Click her: she winks and squeezes the bear. Click the tile: back to the top.
// If 3D is not available, the drawing in the opening simply stays.
import { createCharacter, lightScene, THREE } from "./character.js";

const opening = document.getElementById("opening"), stage = opening.querySelector(".op-stage");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const { min, max, sin, PI } = Math, mix = (a, b, t) => a + (b - a) * t, clamp = (n, a = 0, b = 1) => max(a, min(b, n));

const box = document.createElement("div"); box.id = "me3d";
box.innerHTML = '<canvas aria-hidden="true"></canvas><img src="stickers/me-draw-tile.webp" alt=""><button type="button"></button>';
const canvas = box.firstChild, button = box.lastChild;

let gl;
try { gl = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" }); } catch (e) { /* keep the drawing */ }
if (gl) start();

function start() {
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), girl = createCharacter(), cam = new THREE.PerspectiveCamera(24, 1, .1, 40);
  lightScene(scene); scene.add(girl.root);
  const s = { t: 0, lookX: 0, lookY: 0, hug: 0, winkL: 0, winkR: 0, blink: 0, happy: 0, swing: 0 };

  let big = 0, left = 0, top = 0, tile = 76, edge = 14, p = -1, sized = 0;
  function measure() {
    const r = stage.getBoundingClientRect(), phone = innerWidth <= 760, y = r.top + scrollY;
    big = phone ? min(innerWidth * 1.02, r.height * .66) : min(r.height * 1.12, innerWidth * .6);
    const [first, second] = document.getElementById("opName").children; // she stands in the gap between the two names
    const gap = phone ? r.width / 2 : (first.offsetLeft + first.offsetWidth + second.offsetLeft) / 2;
    left = r.left + gap - big / 2;
    top = phone ? y + r.height - big * .97 : y + r.height / 2 - big * .5;
    tile = phone ? 58 : 76; edge = phone ? 8 : 12;
    document.documentElement.style.setProperty("--me-tile", tile + edge + "px");
    sized = 0; place();
  }

  // p: 0 in the opening, 1 in the corner
  function place() {
    const was = p; p = clamp(scrollY / (opening.offsetHeight * .82));
    const e = p * p * (3 - 2 * p), size = mix(big, tile, e);
    box.style.transform = `translate(${mix(left, edge, e)}px,${mix(top, edge, e)}px) scale(${size / big})`;
    box.style.width = box.style.height = big + "px";
    box.style.setProperty("--tile", clamp((p - .6) / .2)); box.style.setProperty("--drawn", clamp((p - .78) / .2)); box.style.setProperty("--round", 18 * big / tile + "px");
    box.classList.toggle("docked", p === 1);
    button.setAttribute("aria-label", p === 1 ? "Back to the top" : "Say hi to Grace");
    const want = Math.round(big * min(2, devicePixelRatio || 1));
    if (want !== sized) { sized = want; gl.setSize(want, want, false); draw(); }
    // whole body in the opening, a close-up of her and the bear in the corner
    const c = clamp((p - .4) / .45), z = c * c * (3 - 2 * c);
    cam.position.set(mix(-.02, .04, z), mix(.46, 1.2, z), mix(8.5, 3.5, z)); cam.lookAt(mix(-.02, .04, z), mix(.34, 1.14, z), 0);
    if (was !== p) draw();
    if (p < 1) wake();
  }
  const draw = () => gl.render(scene, cam);

  // what she does: each move is a start time and a length
  let wink = -9, cuddle = -9, blink = 2.4, nextWink = 6.5, side = "winkR", mx = 0, my = 0, near = false, lastScroll = scrollY;
  const bump = (from, long, hold = .5) => { const t = (s.t - from) / long; return t < 0 || t > 1 ? 0 : clamp(min(t, 1 - t) / ((1 - hold) / 2)); };
  const greet = () => { wink = s.t; cuddle = s.t + .15; nextWink = s.t + 7 + Math.random() * 5; side = side === "winkR" ? "winkL" : "winkR"; };

  let raf = 0, last = 0;
  function frame(now) {
    raf = 0;
    if (p === 1) return; // in the corner she is the drawing, so the 3D can rest
    const dt = min(.05, (now - last) / 1000 || .016); last = now; s.t += dt;
    if (s.t > blink + .17) blink = s.t + 2 + Math.random() * 3.5;
    if (s.t > nextWink) greet();
    const k = 1 - Math.exp(-dt * 7);
    s.lookX += (mx - s.lookX) * k; s.lookY += (my - s.lookY) * k;
    s.blink = bump(blink, .17, .2); s.winkL = s.winkR = 0; s[side] = bump(wink, .95, .7);
    const squeeze = max(near ? 1 : 0, bump(cuddle, 1.5, .55));
    s.hug += (squeeze - s.hug) * k; s.happy = near && s.hug > .6 && s.winkL + s.winkR === 0 ? 1 : 0;
    s.swing += (clamp((scrollY - lastScroll) / 60, -1, 1) - s.swing) * k; lastScroll = scrollY;
    girl.pose(s); draw();
    if (!document.hidden) raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && !calm) { last = performance.now(); raf = requestAnimationFrame(frame); } }

  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const r = box.getBoundingClientRect();
    mx = clamp((e.clientX - r.left - r.width / 2) / (innerWidth * .36), -1, 1); my = clamp((e.clientY - r.top - r.height * .3) / (innerHeight * .42), -1, 1);
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { mx = my = 0; });
  button.addEventListener("pointerenter", (e) => { near = e.pointerType !== "touch"; });
  button.addEventListener("pointerleave", () => { near = false; });
  button.addEventListener("click", () => { near = false; greet(); if (p === 1) scrollTo({ top: 0, behavior: calm ? "instant" : "smooth" }); });
  addEventListener("scroll", place, { passive: true });
  addEventListener("resize", measure);
  document.addEventListener("visibilitychange", wake);

  document.body.append(box); document.documentElement.classList.add("has-3d");
  girl.pose(s); measure(); wake();
  if (document.fonts) document.fonts.ready.then(measure);
}
