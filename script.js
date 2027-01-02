// ---------- My pins ----------
// Photo pin: [image, width, height, title, section]. To add one, put the image in 
// and add a line to the right board below (width/height just set its shape).
// On ART pins a 7th entry shows the title with that line under the picture.
const ART = [
  ["photos/grading-before.jpg", 1550, 801, "Colorgrading", "Photos + colorgrading", "", "DaVinci · before"],
  ["photos/grading-after.jpg", 1800, 931, "Colorgrading", "Photos + colorgrading", "", "DaVinci · after"],
  ["photos/behind-the-camera.jpg", 1600, 1200, "Behind the camera", "Photos + colorgrading"],
  ["photos/art-studio.jpg", 780, 566, "Late sun in the art studio", "Photos + colorgrading"],
  ["photos/evening-walk.jpg", 972, 763, "Evening walk on campus", "Photos + colorgrading"],
  ["design/drop-no-4.jpg", 1084, 1644, "Matcha and Dubai chewy chocolate drop", "Graphic design · poster"],
  ["design/zebra-film.jpg", 1320, 1660, "Zebra film poster", "Graphic design · student film"],
  ["design/stephen-curry.jpg", 1320, 1741, "Stephen Curry", "Graphic design · poster"],
  ["fine/three-friends.jpg", 1320, 1179, "Three friends under the trees", "Fine art · digital"],
  ["fine/bike-ride.jpg", 1320, 1040, "Bike ride under a blue sky", "Fine art · digital"],
  ["fine/night-portrait.jpg", 986, 1078, "Portrait on the street at night", "Fine art · digital"],
  ["friends/f1.jpg", 974, 1000, "Phoebe", "Portraits for my friends"],
  ["design/d10.jpg", 946, 1200, "Zebra screening poster", "Graphic design · student film"],
  ["hs/h1.jpg", 1400, 1108, "Leaping fish", "High school art"],
  ["photos/p1.jpg", 1320, 1063, "Oh baby!", "Photos + colorgrading"],
  ["friends/f2.jpg", 1000, 941, "Noah", "Portraits for my friends"],
  ["hs/h3.jpg", 1355, 1400, "Crushed cans", "High school art"],
  ["design/d6.jpg", 900, 1200, "Inertia film poster", "Graphic design · student film"],
  ["photos/p2.jpg", 1320, 898, "Dandelions under the cherry tree", "Photos + colorgrading"],
  ["hs/h4.jpg", 1326, 1400, "Sunset window", "High school art"],
  ["friends/f3.jpg", 1000, 988, "Ryan", "Portraits for my friends"],
  ["design/d4.jpg", 807, 1200, "It's never too late", "Graphic design · for friends"],
  ["photos/p3.jpg", 1320, 968, "Warm window light", "Photos + colorgrading"],
  ["hs/h2.jpg", 1400, 933, "Two dolls from below", "High school art"],
  ["hs/h5.jpg", 1400, 1055, "Still life with a plaster bust", "High school art"],
  ["friends/f4.jpg", 906, 1000, "Micah", "Portraits for my friends"],
  ["photos/p4.jpg", 1320, 865, "Hugs in white dresses", "Photos + colorgrading"],
  ["design/d9.jpg", 900, 1200, "New York Knicks", "Graphic design · for friends"],
  ["hs/h9.jpg", 1400, 926, "Tangled", "High school art"],
  ["hs/h8.jpg", 1013, 1400, "Wave-patterned fabric on a bridge", "High school art · collage"],
  ["photos/p5.jpg", 1320, 868, "Peace sign at the party", "Photos + colorgrading"],
  ["hs/h10.jpg", 1013, 867, "Cap by the car", "High school art · digital"],
  ["hs/h6.jpg", 1400, 1197, "Plastic bag", "High school art · collage"],
  ["photos/p6.jpg", 1297, 824, "Birthday sparklers", "Photos + colorgrading"],
  ["photos/p7.jpg", 1170, 1330, "Water fight in the river", "Photos + colorgrading"],
  ["photos/p8.jpg", 1320, 879, "Late-night study session", "Photos + colorgrading"],
  ["hs/h7.jpg", 1400, 1005, "By the pond", "High school art · digital"],
];

const ME = ["about/headshot.jpg", 900, 900];

const photo = (p, board) => ({ src: "" + p[0], w: p[1], h: p[2], title: p[3], sub: p[6] || p[5] || p[4], cap: p[5], section: p[4], named: !!p[6], board });
const art = ART.map((p) => photo(p, "Art work"));

// ---------- Case studies (the Work board) ----------
// Each one is a pin that opens its own page. To add a case study: copy case-template.html,
// rename it (case2.html), then add a line here. cover: an image in work/, or leave it
// out to get a coloured cover with the title on it. The order here is the order on the page (01, 02).
// shots: the windows on the Work tab, big one first (three, or just one). Put phone screens in [ ] to show them side by side (.mp4 plays, with the .jpg of the same name as its first picture).
const CASES = [
  { link: "case1.html", title: "Braindump", sub: "Pinterest concept · save now, sort later", tag: "case study", cover: "work/braindump/v2/cover.jpg", w: 1368, h: 1012,
    meta: "2026 · product design · user research", shots: [["braindump/v2/save.mp4", "braindump/v2/sort.mp4"]] },
  { link: "case2.html", title: "CampusCares", sub: "Volunteer platform redesign · in progress", tag: "case study", cover: "work/covers/campuscares-home.jpg", w: 1400, h: 875, wip: true,
    meta: "2026 · product design · web", shots: ["covers/campuscares-home.jpg", "covers/campuscares-team.jpg", "covers/campuscares-color.jpg"] },
];
const SOON = { link: "", title: "Coming soon", sub: "More case studies on the way", tag: "case study", color: "#fbe3e8", soon: true };
const work = CASES.map((c) => ({ ...c, board: "Work" }));

// ---------- Art work: Pinterest-style boards ----------
// part: a second section under the board's other pictures. "pins" is how its picture files start.
// Each board collects the art pins whose section starts with "from" (or "also"). The first three are the cover, unless "cover" says which.
const ART_BOARDS = [
  { key: "design", name: "Graphic design", from: "Graphic design" },
  { key: "fine", name: "Fine art", from: "Fine art", also: ["High school art", "Portraits"],
    part: { name: "Drawings for my community", pins: "friends/" } },
  { key: "photo", name: "Photography", from: "Photos", cover: [1, 2, 3],
    part: { name: "Colorgrading", line: "Same photo, before and after DaVinci", pins: "photos/grading-" } },
].map((b) => ({ ...b, pins: art.filter((p) => p.section.startsWith(b.from) || (b.also || []).some((x) => p.section.startsWith(x))) }));

const BOARDS = {
  work: [...work],
  art,
  about: [],
};
ART_BOARDS.forEach((b) => { BOARDS["art/" + b.key] = b.pins; });

// Boards inside a tab: title, where the back button goes
const SUBS = {};
ART_BOARDS.forEach((b) => { SUBS["art/" + b.key] = { name: b.name, back: ["art", "Art works"], n: b.pins.length, part: b.part }; });
const esc = (t) => t.replace(/</g, "&lt;");
const pinCount = (n) => n + (n === 1 ? " Pin" : " Pins");

// ---------- Grace + bear ----------
// Grace hugging her bear: her own drawing and the real photo take turns (see .duo in theme.css)
const DUO = `<span class="stk s-girl duo" role="img" aria-label="Grace hugging a big teddy bear, as her own drawing and as a photo"><img class="duo-draw" src="stickers/me-draw.webp" alt=""><img class="duo-real" src="stickers/me-real.webp" alt=""></span>`;

// ---------- Board: masonry columns, each pin goes in the shortest column ----------
const board = document.getElementById("board");
const head = document.createElement("div"); // title over an art board
head.className = "board-head";
board.before(head);
const part = document.createElement("section"); // a second section on the same page, like Colorgrading
part.className = "part";
part.hidden = true;
board.after(part);
let current = "work";
let shown = []; // photo pins on screen, for the viewer's arrows

function pinEl(p) {
  const el = document.createElement("article");
  if (p.tag) { // case study: a cover that opens the case study page
    el.className = "pin case" + (p.soon ? " soon" : "");
    const cover = p.cover
      ? `<img src="${p.cover}" width="${p.w}" height="${p.h}" alt="" loading="lazy">`
      : `<div class="case-cover" style="--c:${p.color}"><span>${p.tag}</span><h3>${p.title}</h3></div>`;
    el.innerHTML = `
      <${p.soon ? "div" : `a href="${p.link}"`} class="pin-img">${cover}${p.wip ? `<span class="wip">● In progress</span>` : ""}${p.soon ? "" : `<span class="pin-hover"><b>read ↗</b></span>`}</${p.soon ? "div" : "a"}>
      <div class="pin-cap"><b>${p.title}</b><span>${p.sub}</span></div>`;
  } else if (p.html) {
    el.className = "pin text " + p.kind;
    el.innerHTML = p.html;
  } else {
    const cap = p.cap;
    el.className = "pin" + (cap ? " capd" : "");
    el.innerHTML = `
      <button class="pin-img" aria-label="Open ${p.title}">
        <img src="${p.src}" width="${p.w}" height="${p.h}" alt="${p.title}" loading="lazy">
        ${cap ? `<span class="pin-over"><b>${cap}</b></span>` : ""}
        <span class="pin-hover"><b>open ↗</b></span>
      </button>
      ${p.bare || p.cap || (p.board === "Art work" && !p.named) ? "" : `<div class="pin-cap"><b>${p.title}</b><span>${p.sub}</span></div>`}`;
    el.querySelector("button").addEventListener("click", () => openViewer(p));
  }
  return el;
}

// ---------- Art works: four frosted folders under the projects ----------
// Each folder: [link, name, folder color, text color, pictures]. The pictures take turns on the front. Change the colors here.
const FOLDERS = () => {
  const b = Object.fromEntries(ART_BOARDS.map((x) => [x.key, x]));
  const graded = (p) => p.src.startsWith(b.photo.part.pins);
  return [
    ["art/photo", "Photography", "#E3BF4B", "#3A0A0A", b.photo.pins.filter((p) => !graded(p))],
    ["art/design", "Graphic design", "#D292A0", "#3A0A0A", b.design.pins],
    ["art/fine", "Fine art", "#232327", "#FFF9EE", b.fine.pins],
    ["art/photo/colorgrading", "Film / Colorgrading", "#A3091F", "#FFF9EE", b.photo.pins.filter(graded)],
  ];
};
const artWorks = () => `<section class="aw" aria-label="Art works">
    <p class="label">art works</p>
    <div class="folders">${FOLDERS().map(([to, name, tint, ink, pins]) => `
      <a class="folder" href="#${to}" style="--tint:${tint};--ink2:${ink}">
        <span class="fo-back"></span>
        ${pins.slice(0, 2).map((p) => `<span class="fo-stamp"><img src="${p.src}" alt="" loading="lazy"></span>`).join("")}
        <span class="fo-cover"><span class="art-show">${pins.slice(0, 6).map((p, n) => `<img src="${p.src}" alt=""${n ? "" : ` class="on"`}>`).join("")}</span><b>${name}</b><small>${pinCount(pins.length)}</small></span>
      </a>`).join("")}</div>
  </section>`;

// Experience, under the art works
const experience = () => `<section class="exp">
        <h3><span class="crumb">Home / <b>Experience</b></span>experience</h3>
        <div class="exp-cols">
          <div>
            <h4>Professional</h4>
            ${expRow("cc", "♡", "CampusCares", "Product Designer", "Oct 2026 - Present")}
            ${expRow("sm", "M", "SureM Co., Ltd", "Marketing Intern", "Jun - Aug 2026", "Seoul, South Korea")}
          </div>
          <div>
            <h4>On Campus</h4>
            ${expRow("cs", "C", "CSalt Project Team at Cornell", "Community Connections", "Sep 2026 - Present", "Ithaca, NY")}
          </div>
        </div>
      </section>`;

// The last card on Work
const closing = () => `<section class="collab bye">${DUO}<h3>Let's make something<br>for good and pretty</h3></section>`;

function renderWork() {
  shown = [];
  const img = (s) => s.endsWith(".mp4")
    ? `<video src="work/${s}" poster="work/${s.replace(".mp4", ".jpg")}" muted loop playsinline preload="none" aria-hidden="true"></video>`
    : `<img src="work/${s}" alt="">`;
  const win = (s, cls) => `<span class="pwin ${cls}"><span class="pwin-bar"><i></i><i></i><i></i></span>${
    Array.isArray(s) ? `<span class="pwin-phones">${s.map(img).join("")}</span>` : img(s)}</span>`;
  const text = (p, i) => `<span class="proj-text">
        <span class="proj-n">${String(i + 1).padStart(2, "0")}${p.wip ? `<em>● In progress</em>` : ""}</span>
        <b>${p.title}</b>
        <span>${p.sub.replace(" · in progress", "")}</span>
        <small>${p.meta}</small>
        <span class="proj-go">View case study <i aria-hidden="true">→</i></span>
      </span>`;
  board.innerHTML = `<div class="work-page">
    <p class="label">projects</p>
    <div class="projects">${work.map((p, i) =>
    `<a class="proj" href="${p.link}"><span class="proj-vis${p.shots.length > 1 ? " stack" : ""}">${p.shots.map((x, n) => win(x, n ? "back" : "front")).join("")}</span>${text(p, i)}</a>`).join("")}</div>
    ${artWorks()}
    ${experience()}
    ${closing()}
  </div>`;
  playShows(700);
  // Phone recordings only play while they are on screen, and stay still for people who turned motion off
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const seen = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .3 });
    board.querySelectorAll(".pwin-phones video").forEach((v) => seen.observe(v));
  }
}

let artTimer;
// The pictures inside each .art-show take turns
function playShows(pace) {
  clearInterval(artTimer);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const shows = [...board.querySelectorAll(".art-show")];
  let turn = 0;
  artTimer = setInterval(() => { // one window changes at a time, so the page stays calm
    if (!shows[0].isConnected) return clearInterval(artTimer);
    const pics = [...shows[turn++ % shows.length].children];
    const now = pics.findIndex((x) => x.classList.contains("on"));
    const next = pics[(now + 1) % pics.length];
    if (!next.complete) return;
    pics[now].classList.remove("on");
    next.classList.add("on");
  }, pace);
}
// The globe on About me (drawn by globe.js): places I've lived, west to east. at: latitude, longitude. tall: how high the little buildings are. north: no buildings above this latitude. label: name above or below the heart. pics: [image, caption, description], as many as you like. No caption: leave it "" and describe the photo in the third spot. No picture yet: ["", ""] shows an empty polaroid.
const LIVED = [
  { name: "Shanghai", at: [31.2, 121.4], tall: 1.25, label: "down", line: "when I was really young", pics: [["", ""]] },
  { name: "South Korea", at: [37.4, 127.2], north: 37.9, tall: 1, label: "up", line: "grew up here", pics: [["japan/j17.jpg", "manga cafe"], ["japan/j34.jpg", "karaoke"], ["japan/j9.jpg", "photobooth"], ["japan/j30.jpg", "pink cream soda"]] },
  { name: "Bay Area", at: [37.6, -122.1], tall: .8, label: "down", line: "and here", pics: [["japan/j26.jpg", "", "Boba at night"], ["photos/california-murals.jpg", "", "Standing by painted murals on a sidewalk"], ["photos/bay-area-friends.jpg", "", "Brunch outside with friends"], ["photos/california-sunset.jpg", "", "Orange sunset over trees and a green hill"]] },
  { name: "Ithaca", at: [42.44, -76.5], tall: .5, label: "up", line: "here now, at Cornell", pics: [["japan/j21.jpg", "heart tea cup"], ["photos/evening-walk.jpg", "evening walk"], ["photos/ithaca-camera.jpg", "", "Taking a photo back at the camera, in a Cornell cap and red top"]] },
];
const livedMap = () => `<section class="lived">
        <h3>Places I've lived</h3>
        <div class="lived-map"></div>
      </section>`;

// The About me tab: one centered page (photo card, title, a few paragraphs)
function expRow(cls, mark, org, role, when, where) {
  return `<div class="exp-row">
    <span class="exp-logo ${cls}">${mark}</span>
    <div class="exp-text"><b>${org}</b><span>${role}</span>${where ? `<small>${where}</small>` : ""}</div>
    <time>${when}</time>
  </div>`;
}

// ---------- Social links: monochrome icon + lowercase mono label ----------
// Shown under the About intro. The same three links are in the footer of index.html.
const ICON_GITHUB = `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`;
const ICON_LINKEDIN = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`;
const ICON_EMAIL = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M3.3 7.8 12 13.6l8.7-5.8"/></svg>`;
const SOCIAL = `<nav class="social" aria-label="Social links">
            <a href="https://github.com/soyoung1412" target="_blank" rel="noopener">${ICON_GITHUB}github</a>
            <a href="https://www.linkedin.com/in/seoyeong-beck-3600ab377/" target="_blank" rel="noopener">${ICON_LINKEDIN}linkedin</a>
            <a href="mailto:sb2764@cornell.edu">${ICON_EMAIL}email</a>
          </nav>`;

function renderAbout() {
  shown = [];
  board.innerHTML = `
    <article class="about-page">
      <div class="hello">
        <aside class="idcard perch on-corner">
          <div class="id-photo"><img src="${ME[0]}" width="${ME[1]}" height="${ME[2]}" alt="Grace smiling in a black blazer"></div>
          <b class="id-name">Grace</b>
          <ul>
            <li><i>♡</i>Information Science</li>
            <li><i>☆</i>UX</li>
            <li><i>♪</i>Fine Arts</li>
            <li><i>✿</i>Cornell</li>
          </ul>
        </aside>
        <div class="hello-text">
          <span class="crumb">Home / <b>About me</b></span>
          <h2>hi, I'm <span class="title-script">Grace</span></h2>
          <p>I'm currently a sophomore at Cornell studying Information Science with a UX concentration and a minor in Fine Arts. <b>I come from fine arts, and now I want to turn those inspirations into things I can build for others to actually use.</b></p>
          ${SOCIAL}
        </div>
      </div>
      ${livedMap()}
      <div class="about-btns">
        <a class="about-btn" href="#work">See my work</a>
      </div>
    </article>`;
  livedGlobe(board.querySelector(".lived-map"), LIVED);
}

function render() {
  draw();
}

function draw() {
  document.body.classList.toggle("on-about", current === "about");
  const sub = SUBS[current];
  const extra = sub && sub.part;
  part.hidden = !extra;
  if (current === "about") { head.hidden = true; return renderAbout(); }
  head.hidden = !sub;
  if (sub) head.innerHTML = `<a href="#${sub.back[0]}">← ${esc(sub.back[1])}</a><h2>${esc(sub.name)}</h2><span>${pinCount(sub.n)}</span>`;
  if (current === "work") return renderWork();
  const pins = BOARDS[current];
  const inPart = (p) => extra && p.src && p.src.startsWith(extra.pins);
  if (extra) {
    part.innerHTML = `<h2>${esc(extra.name)}</h2>${extra.line ? `<p>${esc(extra.line)}</p>` : ""}<div class="part-pins"></div>`;
    part.classList.toggle("wide", extra.name === "Colorgrading");
    part.lastChild.append(...pins.filter(inPart).map(pinEl));
  }
  const main = pins.filter((p) => !inPart(p));
  shown = [...main, ...pins.filter(inPart)].filter((p) => p.src);

  board.classList.toggle("big", current === "work");
  const gap = parseFloat(getComputedStyle(board).getPropertyValue("--gap"));
  const min = parseFloat(getComputedStyle(board).getPropertyValue("--pin"));
  const count = Math.max(2, Math.floor((board.clientWidth + gap) / (min + gap)) || 0);
  board.innerHTML = "";
  const cols = Array.from({ length: count }, () => {
    const c = document.createElement("div");
    c.className = "col";
    board.append(c);
    return c;
  });
  main.forEach((p, i) => {
    const el = pinEl(p);
    el.style.setProperty("--i", Math.min(i, 20));
    cols.reduce((a, b) => (b.offsetHeight < a.offsetHeight ? b : a)).append(el);
  });
}

function setBoard() {
  const key = decodeURIComponent(location.hash.slice(1));
  const toPart = key === "art/photo/colorgrading";
  current = toPart ? "art/photo" : BOARDS[key] && key !== "art" ? key : "work";
  document.querySelectorAll("[data-board]").forEach((a) =>
    a.classList.toggle("active", a.dataset.board === (current === "about" ? "about" : "work")));
  render();
}
window.addEventListener("hashchange", () => {
  setBoard();
  toPage(); // below the opening (index.html)
  seePart();
});
// Links to a spot inside a page: #art is the folders on Work, #art/photo/colorgrading is that section of Photography
function seePart(e, smooth) {
  const spot = { "#art": board.querySelector(".aw"), "#art/photo/colorgrading": part }[location.hash];
  if (spot) spot.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "instant" });
  return !!spot;
}
addEventListener("load", seePart);
let lastW = 0;
new ResizeObserver(() => {
  if (Math.abs(board.clientWidth - lastW) < 20) return;
  lastW = board.clientWidth;
  render();
}).observe(board);
setBoard();

// ---------- Pin viewer ----------
const viewer = document.getElementById("viewer");
const vImg = document.getElementById("vImg");
let vAt = 0;
function showPin(i) {
  vAt = (i + shown.length) % shown.length;
  const p = shown[vAt];
  vImg.src = p.src;
  vImg.alt = p.title;
  vImg.style.aspectRatio = p.w + " / " + p.h;
  document.getElementById("vTitle").textContent = p.title;
  document.getElementById("vSub").textContent = p.sub;
  document.getElementById("vBoard").textContent = p.board;
  document.getElementById("vCount").textContent = `${vAt + 1} / ${shown.length}`;
}
function openViewer(p) {
  showPin(shown.indexOf(p));
  viewer.showModal();
}
document.getElementById("vPrev").addEventListener("click", () => showPin(vAt - 1));
document.getElementById("vNext").addEventListener("click", () => showPin(vAt + 1));
document.getElementById("vClose").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") showPin(vAt - 1);
  if (e.key === "ArrowRight") showPin(vAt + 1);
});
let touchX = null; // swipe on phones
viewer.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
viewer.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) showPin(vAt + (dx < 0 ? 1 : -1));
});


document.getElementById("year").textContent = new Date().getFullYear();


// "Let's work together" on About me: draw the heart line when it scrolls into view
const collabIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); collabIO.unobserve(e.target); }
}), { threshold: 0.2 });
const watchCollab = () => document.querySelectorAll(".collab:not(.in), .spot:not(.in)").forEach((el) => collabIO.observe(el));
new MutationObserver(watchCollab).observe(document.body, { childList: true, subtree: true });
watchCollab();
