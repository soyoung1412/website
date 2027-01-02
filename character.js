// Grace's character in real 3D: her own drawing (stickers/me-draw.webp) rebuilt as a clay figure hugging the big bear.
// Her eyes and head follow the pointer, she blinks, squeezes the bear and winks. This file only builds and poses her; hero3d.js puts her on the page.
import * as THREE from "./three.module.min.js";

const C = { // colours picked from the drawing
  skin: "#F7CDA6", hair: "#4A0D0A", hairLit: "#7E1A12", bear: "#F3CFA4", bearDeep: "#E2743A", sole: "#F6D9B4",
  shirt: "#FFF6E8", shorts: "#B3231B", frame: "#2E0705", lens: "#E9A766", ink: "#3A0B08", shoe: "#FFF1DC",
};
const clamp01 = (n) => Math.max(0, Math.min(1, n));
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// Soft, slightly bumpy surface for the plush bear
function fluff() {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const x = c.getContext("2d"); x.fillStyle = "#808080"; x.fillRect(0, 0, 256, 256);
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 5200; i++) {
    const g = 70 + r() * 130 | 0, a = r() * 6.3, px = r() * 256, py = r() * 256;
    x.strokeStyle = `rgba(${g},${g},${g},.55)`; x.lineWidth = 1 + r();
    x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * 6, py + Math.sin(a) * 6); x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 4); return t;
}

// A tube that gets thinner or thicker along the way, and can be flattened. Used for hair, arms and legs.
function limb(points, radius, { flat = 1, seg = 48, round = 16 } = {}) {
  const path = new THREE.CatmullRomCurve3(points), geo = new THREE.TubeGeometry(path, seg, 1, round, false), p = geo.attributes.position, v = V(0, 0, 0), long = path.getLength();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, mid = path.getPointAt(t), wide = radius(t), end = Math.min(1, Math.min(t, 1 - t) * long / Math.min(wide, long / 2)), r = wide * Math.max(.02, Math.sqrt(1 - (1 - end) ** 2)); // round ends
    for (let j = 0; j <= round; j++) {
      const k = i * (round + 1) + j; v.fromBufferAttribute(p, k).sub(mid).multiplyScalar(r); v.z *= flat; v.add(mid); p.setXYZ(k, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals(); return geo;
}

// The head: a slim oval with a pointed chin. front: only the front half, for the face picture.
function headShape(size, front) {
  const g = front ? new THREE.SphereGeometry(size, 64, 64, Math.PI * .1, Math.PI * .8, Math.PI * .2, Math.PI * .66) : new THREE.SphereGeometry(size, 64, 48), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const d = Math.max(0, -y / size);
    x *= .88 * (1 - .36 * d * d); z *= (1 - .12 * d * d) * .95; y *= 1.16;
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals(); return g;
}

// The dark ink line around every shape, like in the drawing
const INK = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { w: { value: .017 } },
  vertexShader: "uniform float w; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); p.xyz += normalize(normalMatrix * normal) * w; gl_Position = projectionMatrix * p; }",
  fragmentShader: "void main(){ gl_FragColor = linearToOutputTexel(vec4(.045, .006, .005, 1.)); }" });

export function createCharacter() {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const clay = (color, o = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .62, sheen: .35, sheenRoughness: .6, sheenColor: new THREE.Color("#ffb38a"), ...o });
  const fur = fluff(), plush = (color) => clay(color, { roughness: .95, sheen: 1, sheenRoughness: .45, sheenColor: new THREE.Color("#ffd9ad"), bumpMap: fur, bumpScale: 2.2 });
  const M = { skin: clay(C.skin), hair: clay(C.hair, { roughness: .42, sheenColor: new THREE.Color("#ff5a36"), sheen: .8 }), lit: clay(C.hairLit, { roughness: .42 }), bear: plush(C.bear), deep: plush(C.bearDeep), sole: plush(C.sole),
    shirt: clay(C.shirt), shorts: clay(C.shorts), frame: clay(C.frame, { roughness: .25 }), ink: clay(C.ink, { roughness: .2, sheen: 0 }), shoe: clay(C.shoe),
    lens: new THREE.MeshPhysicalMaterial({ color: C.lens, roughness: .08, metalness: .1, clearcoat: 1 }) };
  const add = (to, geo, mat, pos, scale, rot, line = true) => {
    const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true;
    if (line) m.add(new THREE.Mesh(geo, INK));
    if (pos) m.position.set(...pos); if (scale) m.scale.set(...scale); if (rot) m.rotation.set(...rot); to.add(m); return m;
  };
  const ball = new THREE.SphereGeometry(1, 36, 26);

  // ---- her body: slim, in a cream tank top and red shorts
  add(body, limb([V(0, .8, -.01), V(0, .5, .01), V(0, .18, .01), V(0, -.16, 0)], (t) => .235 - .085 * Math.sin(Math.PI * Math.min(1, t * 1.25)) + .02 * t, { flat: .72 }), M.shirt);
  add(body, limb([V(0, -.1, 0), V(0, -.24, 0), V(0, -.42, 0)], (t) => .2 + .05 * t, { flat: .8 }), M.shorts);
  for (const s of [-1, 1]) {
    add(body, limb([V(.11 * s, -.28, .01), V(.125 * s, -.45, .02), V(.13 * s, -.62, .02)], () => .135), M.shorts);
    add(body, limb([V(.125 * s, -.5, .02), V(.13 * s, -.8, .03), V(.122 * s, -1.0, .01), V(.12 * s, -1.24, .01)], (t) => .092 - .036 * t + .012 * Math.sin(Math.PI * clamp01((t - .45) * 2.2))), M.skin);
    add(body, ball, M.shoe, [.125 * s, -1.3, .07], [.085, .07, .165]);
    add(body, limb([V(.17 * s, .8, .1), V(.185 * s, .92, .03), V(.17 * s, .84, -.1)], () => .02), M.ink, 0, 0, 0, false); // straps
  }
  add(body, limb([V(-.29, .8, -.01), V(0, .88, -.02), V(.29, .8, -.01)], (t) => .085 + .02 * Math.sin(Math.PI * t), { flat: .9 }), M.skin); // shoulders
  add(body, limb([V(0, .8, -.01), V(.005, .98, 0), V(.01, 1.15, .01)], () => .078), M.skin);

  // ---- her head
  const head = new THREE.Group(); head.position.set(.02, 1.04, .01); body.add(head);
  const skull = new THREE.Group(); skull.position.y = .42; head.add(skull);
  add(skull, headShape(.4), M.skin);
  for (const s of [-1, 1]) add(skull, ball, M.skin, [.362 * s, -.04, -.01], [.045, .09, .055], [0, 0, -.15 * s]);

  const pic = document.createElement("canvas"); pic.width = pic.height = 1024;
  const pen = pic.getContext("2d"), tex = new THREE.CanvasTexture(pic); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const face = new THREE.Mesh(headShape(.4025, true), new THREE.MeshPhysicalMaterial({ map: tex, transparent: true, roughness: .85, specularIntensity: .25, depthWrite: false })); face.receiveShadow = true; face.renderOrder = 2; skull.add(face);

  // hair: close to her head, parted in the middle, tucked behind her ears
  const shell = new THREE.SphereGeometry(.44, 56, 40), sp = shell.attributes.position;
  for (let i = 0; i < sp.count; i++) { let x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i); if (z > 0) z *= .05 + .9 * THREE.MathUtils.smoothstep(y, .17, .36); sp.setXYZ(i, x * .9, y * (y < 0 ? 1.05 : 1.17), z); }
  shell.computeVertexNormals(); add(skull, shell, M.hair, [0, .015, -.045]);
  const lock = (pts, r, mat = M.hair, line) => add(skull, limb(pts.map((p) => V(...p)), (t) => r * (.35 + .75 * Math.sin(Math.PI * clamp01(.14 + t * .72))), { flat: .75 }), mat, 0, 0, 0, line);
  for (const s of [-1, 1]) {
    lock([[.01 * s, .485, .13], [.15 * s, .43, .25], [.3 * s, .22, .23], [.375 * s, .02, .11], [.37 * s, -.1, -.05]], .085);
    lock([[.01 * s, .505, .05], [.2 * s, .45, .15], [.36 * s, .22, .11], [.405 * s, .0, -.02], [.36 * s, -.18, -.14]], .09);
    lock([[.01 * s, .51, -.05], [.22 * s, .45, 0], [.39 * s, .18, -.05], [.39 * s, -.06, -.14], [.28 * s, -.26, -.24]], .1);
    lock([[.01 * s, .48, -.16], [.2 * s, .36, -.26], [.32 * s, .08, -.28], [.28 * s, -.2, -.27], [.16 * s, -.32, -.24]], .12);
    // red shine lines
    lock([[.05 * s, .515, .12], [.2 * s, .44, .24], [.34 * s, .22, .21], [.4 * s, .06, .1]], .017, M.lit, false);
    lock([[.05 * s, .54, .03], [.25 * s, .46, .13], [.41 * s, .22, .1], [.45 * s, .04, .0]], .019, M.lit, false);
    lock([[.06 * s, .545, -.07], [.27 * s, .46, 0], [.43 * s, .2, -.04], [.445 * s, .0, -.11]], .017, M.lit, false);
  }
  lock([[-.02, .47, .17], [-.17, .37, .3], [-.3, .14, .27], [-.345, -.1, .2], [-.315, -.3, .17]], .042); // the loose piece by her face

  // the braid: three strands that cross over each other, over her shoulder
  const braid = new THREE.Group(); braid.position.set(.31, -.16, -.13); skull.add(braid);
  const spine = new THREE.CatmullRomCurve3([V(0, 0, 0), V(.15, -.12, .08), V(.25, -.3, .24), V(.275, -.55, .34), V(.25, -.84, .36), V(.21, -1.06, .34)]);
  for (let n = 0; n < 3; n++) {
    const pts = []; for (let k = 0; k <= 46; k++) { const t = k / 46, a = t * 17 + n * Math.PI * 2 / 3, q = spine.getPointAt(t), w = 1 - .42 * t; pts.push(V(q.x + Math.sin(a) * .066 * w, q.y, q.z + Math.sin(a * 2) * .034 * w)); }
    add(braid, limb(pts, (t) => .066 * (1 - .4 * t), { seg: 150, round: 12 }), M.hair);
    add(braid, limb(pts.map((q, k) => V(q.x - .004, q.y + .004, q.z + .05 * (1 - .4 * k / 46))), () => .0115, { seg: 150, round: 6 }), M.lit, 0, 0, 0, false);
  }
  add(braid, new THREE.TorusGeometry(.042, .02, 10, 24), M.shorts, [.21, -1.07, .34], 0, [Math.PI / 2, 0, 0]);
  for (const [dx, dz] of [[-.035, 0], [.035, .01], [0, .03], [.005, -.02]]) add(braid, limb([V(.21, -1.07, .34), V(.2 + dx, -1.16, .34 + dz), V(.19 + dx * .6, -1.27, .34 + dz)], (t) => .034 * (1 - .75 * t)), M.hair);

  // sunglasses pushed up on her head
  const shades = new THREE.Group(); shades.position.set(-.02, .4, .33); shades.rotation.set(-.62, 0, .1); skull.add(shades);
  for (const s of [-1, 1]) {
    add(shades, new THREE.TorusGeometry(.122, .017, 14, 40), M.frame, [.145 * s, 0, 0], [1.08, .9, 1], [0, .2 * s, -.12 * s], false);
    add(shades, ball, M.lens, [.145 * s, 0, 0], [.126, .104, .026], [0, .2 * s, -.12 * s], false);
    add(shades, limb([V(.27 * s, .03, -.03), V(.38 * s, .02, -.16), V(.41 * s, -.05, -.34)], () => .014), M.frame, 0, 0, 0, false);
  }
  add(shades, limb([V(-.035, .03, .01), V(0, .05, .02), V(.035, .03, .01)], () => .014), M.frame, 0, 0, 0, false);

  // ---- the bear: big and floppy, leaning across her like in the drawing
  const bear = new THREE.Group(); bear.position.set(-.1, .28, .4); body.add(bear);
  add(bear, ball, M.deep, [0, -.12, 0], [.36, .46, .29]);
  add(bear, ball, M.sole, [-.02, -.1, .12], [.24, .32, .2], 0, false);
  const bearHead = new THREE.Group(); bearHead.position.set(.03, .2, .06); bear.add(bearHead);
  const bh = new THREE.Group(); bh.position.y = .3; bearHead.add(bh);
  add(bh, ball, M.bear, [0, 0, 0], [.47, .42, .4]);
  for (const s of [-1, 1]) {
    add(bh, ball, M.bear, [.37 * s, .29, -.03], [.155, .155, .09], [0, .25 * s, 0]);
    add(bh, ball, M.deep, [.375 * s, .285, .035], [.1, .1, .05], [0, .25 * s, 0], false);
    add(bh, ball, M.ink, [.17 * s, .0, .37], [.04, .046, .03], 0, false);
  }
  add(bh, ball, M.deep, [0, -.14, .32], [.2, .15, .14]);
  add(bh, ball, M.ink, [0, -.085, .452], [.062, .043, .034], 0, false);
  add(bh, limb([V(0, -.12, .468), V(0, -.155, .47), V(0, -.18, .466)], () => .009, { seg: 8 }), M.ink, 0, 0, 0, false);
  for (const s of [-1, 1]) add(bh, limb([V(0, -.18, .466), V(.04 * s, -.2, .457), V(.08 * s, -.178, .44)], () => .009, { seg: 12 }), M.ink, 0, 0, 0, false);
  const paws = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(.27 * s, .06, .08); bear.add(g); add(g, limb([V(0, 0, 0), V(.16 * s, -.11, .09), V(.24 * s, -.29, .12)], (t) => .115 + .025 * t), M.deep); return g; });
  const feet = [-1, 1].map((s) => { const g = new THREE.Group(); g.position.set(.17 * s, -.4, .08); bear.add(g);
    add(g, limb([V(0, 0, 0), V(.06 * s, -.16, .15), V(.09 * s, -.36, .24), V(.1 * s, -.48, .28)], (t) => .145 + .03 * t), M.deep);
    add(g, ball, M.sole, [.1 * s, -.42, .425], [.105, .125, .04], [.05, .08 * s, 0], false); return g; });

  // ---- her arms: thin, wrapped round the bear
  const arms = new THREE.Group(); body.add(arms);
  const arm = (pts) => add(arms, limb(pts.map((p) => V(...p)), (t) => .082 - .034 * t, { seg: 64 }), M.skin);
  arm([[-.3, .8, -.01], [-.5, .58, .1], [-.58, .3, .38], [-.42, .15, .66], [-.16, .14, .77]]);
  arm([[.3, .8, -.01], [.44, .54, .08], [.44, .22, .36], [.25, .06, .67], [-.04, .03, .78]]);
  for (const [x, y, z, r, m] of [[-.12, .14, .775, .12, 1], [-.08, .03, .785, .1, -1]]) {
    const hand = new THREE.Group(); hand.position.set(x, y, z); hand.rotation.z = r; hand.scale.set(m, 1, 1); arms.add(hand);
    add(hand, ball, M.skin, [0, 0, 0], [.078, .058, .04]);
    for (let f = 0; f < 4; f++) add(hand, limb([V(.03, .037 - f * .025, .008), V(.09, .04 - f * .027, .018), V(.14, .034 - f * .025, .0)], () => .0165, { seg: 12, round: 8 }), M.skin);
  }

  // ---- the face, painted like the drawing. look: -1..1, left/right: 1 open, 0 shut
  function paintFace({ lookX, lookY, left, right, joy, brow }) {
    const x = pen; x.clearRect(0, 0, 1024, 1024); x.lineCap = x.lineJoin = "round";
    for (const s of [-1, 1]) {
      const cx = 512 + s * 158, cy = 470, open = s < 0 ? left : right, rx = 76, ry = 60;
      x.save(); x.translate(cx, cy);
      const g = x.createRadialGradient(s * 34, 128, 4, s * 34, 128, 84); g.addColorStop(0, "rgba(232,84,52,.42)"); g.addColorStop(1, "rgba(232,84,52,0)"); x.fillStyle = g; x.fillRect(-120, 40, 240, 200);
      x.strokeStyle = "#CE3A22"; x.lineWidth = 8; for (let k = -1; k < 2; k++) { x.beginPath(); x.moveTo(s * 36 + k * 24 + 6, 112); x.lineTo(s * 36 + k * 24 - 6, 142); x.stroke(); }
      // soft red shadow over the eye
      x.strokeStyle = "rgba(226,110,70,.55)"; x.lineWidth = 20; x.beginPath(); x.moveTo(-s * 66, -58); x.quadraticCurveTo(s * 6, -106, s * 88, -52); x.stroke();
      if (open > .12) {
        const lid = ry * open, eye = () => { x.beginPath(); x.moveTo(-s * rx, 16); x.bezierCurveTo(-s * rx * .6, -lid * 1.12, s * rx * .55, -lid * 1.3, s * rx, -12); x.bezierCurveTo(s * rx * .7, lid * .98, -s * rx * .45, lid * 1.06, -s * rx, 16); x.closePath(); };
        x.save(); eye(); x.fillStyle = "#FFF6E6"; x.fill(); x.clip();
        const ix = lookX * 25, iy = lookY * 16 - 1;
        const iris = x.createLinearGradient(0, iy - 54, 0, iy + 54); iris.addColorStop(0, "#4A1006"); iris.addColorStop(.42, "#B94E10"); iris.addColorStop(1, "#FFB63A");
        x.fillStyle = iris; x.beginPath(); x.ellipse(ix, iy, 46, 53, 0, 0, 7); x.fill(); x.strokeStyle = "#2E0705"; x.lineWidth = 8; x.stroke();
        x.fillStyle = "#1E0302"; x.beginPath(); x.ellipse(ix + lookX * 4, iy + lookY * 3, 20, 25, 0, 0, 7); x.fill();
        x.fillStyle = "#fff"; x.beginPath(); x.ellipse(ix - 16, iy - 19, 12, 15, 0, 0, 7); x.fill(); x.fillStyle = "#FFE0A0"; x.beginPath(); x.ellipse(ix + 15, iy + 24, 9, 9, 0, 0, 7); x.fill();
        x.restore();
        x.strokeStyle = "#2A0604"; x.lineWidth = 17; x.beginPath(); x.moveTo(-s * rx, 14); x.bezierCurveTo(-s * rx * .6, -lid * 1.12, s * rx * .55, -lid * 1.3, s * rx, -12); x.stroke();
        x.lineWidth = 10; x.beginPath(); x.moveTo(s * rx * .9, -18); x.lineTo(s * (rx + 24), -40); x.moveTo(s * rx * .62, -lid * .62 - 8); x.lineTo(s * rx * .84, -lid * .62 - 32); x.stroke();
        x.lineWidth = 6; x.beginPath(); x.moveTo(s * rx * .94, 4); x.bezierCurveTo(s * rx * .7, lid * .98, -s * rx * .2, lid * 1.04, -s * rx * .55, lid * .68); x.stroke();
      } else { // shut: a curve when she is happy or winking, a plain lash line for a blink
        const up = s < 0 ? joy[0] : joy[1];
        x.strokeStyle = "#2A0604"; x.lineWidth = 17; x.beginPath(); x.moveTo(-rx, 20); x.quadraticCurveTo(0, 20 - 84 * up + 34 * (1 - up), rx, 20); x.stroke();
        x.lineWidth = 10; x.beginPath(); x.moveTo(s * rx, 20); x.lineTo(s * (rx + 22), 6); x.stroke();
      }
      x.strokeStyle = "#8A2A18"; x.lineWidth = 13; x.beginPath(); x.moveTo(-s * 62, -104 - brow * 12); x.quadraticCurveTo(s * 20, -148 - brow * 20, s * 92, -104 - brow * 12); x.stroke();
      x.restore();
    }
    // nose: one line down the side and a small red shadow, as in the drawing
    x.strokeStyle = "#3A0B08"; x.lineWidth = 7; x.beginPath(); x.moveTo(470, 500); x.quadraticCurveTo(476, 560, 466, 594); x.quadraticCurveTo(474, 612, 494, 608); x.stroke();
    x.fillStyle = "rgba(214,74,44,.6)"; x.beginPath(); x.ellipse(508, 600, 26, 13, 0, 0, 7); x.fill();
    x.strokeStyle = "#3A0B08"; x.lineWidth = 10; x.beginPath(); x.moveTo(462, 690); x.quadraticCurveTo(520, 716, 574, 668); x.stroke();
    tex.needsUpdate = true;
  }

  let key = "";
  // s: { t, lookX, lookY, hug 0..1, winkL 0..1, winkR 0..1, blink 0..1, happy 0..1, swing }
  function pose(s) {
    const breath = Math.sin(s.t * 1.9), h = s.hug;
    body.rotation.z = -.05 + Math.sin(s.t * .9) * .016 + h * Math.sin(s.t * 9) * .01; body.rotation.y = s.lookX * .2; body.rotation.x = s.lookY * .04;
    body.scale.y = 1 + breath * .005 - h * .01;
    head.rotation.set(.06 + s.lookY * .18 + h * .16, -.1 + s.lookX * .45, .1 - s.lookX * .05 + h * .12 + (s.winkR - s.winkL) * .08); head.position.y = 1.04 - h * .03 + breath * .005;
    braid.rotation.set(-s.lookY * .1 + s.swing * .25, -s.lookX * .25, Math.sin(s.t * 1.3) * .025 - s.lookX * .07 - h * .05);
    bear.rotation.z = -.2 - h * .03; bear.scale.set(1 - h * .07, 1 + h * .04, 1 - h * .1); bear.position.z = .4 - h * .05;
    bearHead.rotation.set(.2 + s.lookY * .1 - h * .04, -.08 + s.lookX * .24, .02 + Math.sin(s.t * 1.2 - .6) * .03 - h * .1);
    arms.scale.set(1 - h * .05, 1, 1 - h * .08); arms.position.y = breath * .004 + h * .02;
    feet.forEach((f, i) => { f.rotation.x = Math.sin(s.t * 1.5 + i * 1.3) * .07 + s.swing * .5 - h * .22; f.rotation.z = (i ? 1 : -1) * (.05 + h * .1); });
    paws.forEach((p, i) => { p.rotation.z = (i ? 1 : -1) * (h * .5 + Math.sin(s.t * 1.7 + i) * .04); });
    const q = (n, k = 24) => Math.round(n * k) / k, both = Math.max(s.blink, s.happy);
    const f = { lookX: q(s.lookX), lookY: q(s.lookY), left: q(1 - Math.max(both, s.winkL), 10), right: q(1 - Math.max(both, s.winkR), 10), joy: [q(Math.max(s.happy, s.winkL), 4), q(Math.max(s.happy, s.winkR), 4)], brow: q(Math.max(s.happy, s.winkL, s.winkR), 6) };
    const k = JSON.stringify(f); if (k !== key) { key = k; paintFace(f); }
  }
  return { root, pose };
}

// Lights for the clay look: a warm key with soft shadows, a red glow from the side like the pins, and a cool sky fill.
export function lightScene(scene) {
  scene.add(new THREE.HemisphereLight("#fff3e6", "#c4512f", 2));
  const key = new THREE.DirectionalLight("#fff0dc", 3.1); key.position.set(-2.6, 4.2, 4.6); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; key.shadow.bias = -.0006; key.shadow.normalBias = .02;
  Object.assign(key.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 1, far: 12 }); scene.add(key);
  const rim = new THREE.DirectionalLight("#ff4a3a", 3.2); rim.position.set(3.4, 1.6, -2.6); scene.add(rim);
  const cool = new THREE.DirectionalLight("#7fc4d6", 1.1); cool.position.set(-3.5, .5, -2); scene.add(cool);
}
export { THREE };
