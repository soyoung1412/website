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
const JAPAN = [
  ["japan/j18.jpg", 750, 1000, "Shibuya billboard", "Japan vibes", "Shibuya"],
  ["japan/j29.jpg", 787, 1400, "Melon & cherry cream sodas", "Japan vibes", "Manga cafe"],
  ["japan/j3.jpg", 749, 1000, "Cherry blossom vending machine", "Japan vibes", "Vending machine"],
  ["japan/j5.jpg", 1000, 536, "Seaside road", "Japan vibes", "Seaside town"],
  ["japan/j20.jpg", 750, 1000, "Blue seawall", "Japan vibes", "Seaside town"],
  ["japan/j6.jpg", 750, 1000, "Doraemon shelf", "Japan vibes", "Manga cafe"],
  ["japan/j30.jpg", 1308, 1400, "Pink cream soda & cakes", "Japan vibes", "Manga cafe"],
  ["japan/j19.jpg", 750, 1000, "Figures in the window", "Japan vibes", "Manga cafe"],
  ["japan/j7.jpg", 1000, 862, "Little gyoza shop", "Japan vibes", "Tiny shops"],
  ["japan/j31.jpg", 1050, 1400, "Reading manga under spring trees", "Japan vibes", "Manga time"],
  ["japan/j23.jpg", 750, 1000, "Okonomiyaki & yakisoba", "Japan vibes", "Yakisoba"],
  ["japan/j21.jpg", 1000, 750, "Heart tea cup", "Japan vibes", "Tea time"],
  ["japan/j26.jpg", 562, 1000, "Boba at night", "Japan vibes", "Boba"],
  ["japan/j9.jpg", 644, 1000, "Giant teddy bears", "Japan vibes", "Teddy bears"],
  ["japan/j15.jpg", 750, 1000, "Pigtails in yellow flowers", "Japan vibes", "Pigtails"],
  ["japan/j34.jpg", 1050, 1400, "Karaoke night", "Japan vibes", "Karaoke"],
  ["japan/j14.jpg", 750, 1000, "Cat pose", "Japan vibes", "Neko pose"],
  ["japan/j32.jpg", 1100, 1400, "Ramen shop at night", "Japan vibes", "Ramen"],
  ["japan/j2.jpg", 1000, 1000, "Fluffy pomeranian", "Japan vibes", "Kawaii inu"],
  ["japan/j10.jpg", 682, 1000, "Stone steps at night", "Japan vibes", "Mini skirt"],
  ["japan/j33.jpg", 1400, 1210, "Sparklers by the river", "Japan vibes", "Hanabi"],
  ["japan/j17.jpg", 1000, 750, "Manga café", "Japan vibes", "Manga cafe"],
  ["japan/j36.jpg", 1320, 725, "Umeda street with neon signs at night", "Japan vibes", "Umeda nights"],
  ["japan/j37.jpg", 1000, 1333, "Beach at dusk with a fluffy pup", "Japan vibes", "Beach at dusk"],
  ["japan/j38.jpg", 999, 1333, "Two kids playing in the sand at the beach", "Japan vibes", "Playing in the sand"],
];

// Text pins (no photo). kind sets the colour.
const T = {
  hello: { kind: "pink", html: `<span class="t-kicker">hi, I'm</span><h3 class="t-big">Seoyeong Beck ♡</h3><p>With a background in fine arts and a deep desire to help others, I want to use my visual eye to design things that make people's lives better.</p>` },
  why: { kind: "grey", html: `<h3>I love art. But why not art major?</h3><p>When I made art, I was only thinking about myself.</p><p>In college, I realized that a humble mindset means wanting to learn, and wanting to use my abilities to help others. So I challenged myself to step into a world I didn't know yet. <mark>Design keeps me curious</mark>, keeps me learning, and <mark>shifts my focus from myself to the people</mark> I'm designing for.</p>` },
  aboutHi: { kind: "pink", html: `<span class="t-kicker">about me</span><h3 class="t-big">Hi, I'm Grace ♡</h3><p>I've always lived on inspiration. 5am wake-up vlogs would make me look forward to my days of studying. Pinterest is where I keep all of it: <mark>the colors, the outfits, the visions.</mark></p>` },
  aboutStudy: { kind: "white", html: `<h3>Today</h3><p>I'm currently a sophomore at <mark>Cornell</mark> studying <mark>Information Science</mark> with a <mark>UX concentration</mark> and a minor in <mark>Cognitive Science</mark>.</p><p>I come from fine arts, and now I want to turn those inspirations into <mark>things I can build for others to actually use</mark>.</p>` },
  aboutHome: { kind: "grey", html: `<h3>Between Korea &amp; California</h3><p>I grew up between Korea and California, and I've been collecting little stories from both ever since.</p><p>When I'm not designing, I'm probably <mark>filming a vlog</mark>, <mark>watching a K-drama</mark>, or <mark>daydreaming about a small seaside town in Japan</mark>.</p>` },
  today: { kind: "white", html: `<h3>Today</h3><p>I'm an <mark>Information Science major</mark> with a concentration in <mark>UX Design</mark> and a minor in <mark>Cognitive Science</mark> at Cornell University.</p><p>I also design for CampusCares, a platform that connects the Cornell community with service opportunities.</p>` },
  facts: { kind: "white", html: `<ul class="t-facts"><li><span>Studying</span>Information Science · UX Design</li><li><span>School</span>Cornell University</li><li><span>Minor</span>Cognitive Science</li><li><span>Designing for</span>CampusCares</li><li><span>Loves</span>manga cafés, ponytails, seaside towns, yakisoba ♡</li></ul>` },
  japan: { kind: "pink", html: `<span class="t-kicker">my aesthetic</span><p class="t-hand">Japan, manga cafes, pony tails, seaside town, yakisoba, and all cute things!</p>` },
  art: { kind: "grey", html: `<span class="t-kicker">art work</span><p>Portraits for my friends, posters for student films and friends, high school art, and photos I take and colorgrade for my church ministry.</p>` },
  resume: { kind: "red", html: `<span class="t-kicker">resume</span><h3 class="t-big">Skills, experience and education, all in one page.</h3><a class="t-btn" href="resume.pdf" target="_blank" rel="noopener">open my resume ↗</a>` },
  hi: { kind: "red", html: `<span class="t-kicker">say hi!</span><h3 class="t-big">I'd love to hear from you ♡</h3><a class="t-btn" href="mailto:sb2764@cornell.edu">sb2764@cornell.edu</a>` },
  playlist: { kind: "dark", html: `<span class="t-kicker">on repeat</span><h3>my playlist ♫</h3><button class="t-btn" data-play>play it here</button>` },
};
const ME = ["about/headshot.jpg", 900, 900, "Grace", "About me"];

const photo = (p, board) => ({ src: "" + p[0], w: p[1], h: p[2], title: p[3], sub: p[6] || p[5] || p[4], cap: p[5], section: p[4], named: !!p[6], board });
const text = (key, board) => ({ ...T[key], key, board });
const art = ART.map((p) => photo(p, "Art work"));
const japan = JAPAN.map((p) => photo(p, "Japan vibes"));
const me = photo(ME, "About me");

// ---------- Case studies (the Work board) ----------
// Each one is a pin that opens its own page. To add a case study: copy case-template.html,
// rename it (case2.html), then add a line here. cover: an image in work/, or leave it
// out to get a coloured cover with the title on it (used when searching).
// shots: the three windows on the Work tab, big one first. Put phone screens in [ ] to show them side by side.
const CASES = [
  { link: "case2.html", title: "CampusCares", sub: "Volunteer platform redesign · in progress", tag: "case study", cover: "work/covers/campuscares-home.jpg", w: 1400, h: 875, wip: true,
    meta: "2026 · product design · web", shots: ["covers/campuscares-home.jpg", "covers/campuscares-team.jpg", "covers/campuscares-color.jpg"] },
  { link: "case1.html", title: "Braindump", sub: "Pinterest concept · save now, sort later", tag: "case study", cover: "work/braindump/v2/cover.jpg", w: 1368, h: 1012,
    meta: "2026 · product design · user research", shots: ["braindump/v2/cover.jpg", "covers/braindump-final.jpg", "covers/braindump-midfi.jpg"] },
  // { link: "case2.html", title: "Second project", sub: "Product design", cover: "work/case2.jpg", w: 1200, h: 1500 },
];
const SOON = { link: "", title: "Coming soon", sub: "More case studies on the way", tag: "case study", color: "#fbe3e8", soon: true };
const work = CASES.map((c) => ({ ...c, board: "Work" }));

// ---------- Art work: Pinterest-style boards ----------
// Each board collects the art pins whose section starts with "from" (or "also"). The first three are the cover, unless "cover" says which.
const ART_BOARDS = [
  { key: "community", name: "Drawings for my community", from: "Portraits" },
  { key: "design", name: "Graphic design", from: "Graphic design" },
  { key: "fine", name: "Fine art", from: "Fine art", also: "High school art" },
  { key: "photo", name: "Photography", from: "Photos", cover: [1, 2, 3] },
].map((b) => ({ ...b, pins: art.filter((p) => p.section.startsWith(b.from) || (b.also && p.section.startsWith(b.also))) }));

// ---------- "When I'm not designing, I'm probably…" (About me): Pinterest-style boards ----------
// pins: loose pins, [image, width, height, what it shows]. sections: smaller boards inside a board.
// The first three pins make the cover, unless a board lists its own cover pictures.
const LIFE = [
  { key: "babysitting", name: "baby sitting<3", pins: [
    ["about/boards/baby1.jpg", 357, 482, "Polka dot raincoat in a puddle"],
    ["about/boards/baby2.jpg", 357, 459, "Chalk drawings on the street"],
    ["about/boards/baby3.jpg", 357, 358, "Running past the tram"],
    ["about/life/babysitting.jpg", 900, 1400, "Me babysitting"],
    ["about/boards/baby4.jpg", 356, 395, "Watermelon on a truck"],
    ["about/boards/baby5.jpg", 357, 273, "In front of the fan"],
  ] },
  { key: "kdramas", name: "watching kdramas", cover: ["kd0", "kdd1", "kda1"], pins: [
    ["about/boards/kd0.jpg", 240, 232, "Under a yellow umbrella"],
    ["about/life/drama.jpg", 545, 562, "What I'm watching on Netflix"],
  ], sections: [
    { name: "오늘밤 세계에서 이 사랑이 사라진다 해도", pins: [
      ["about/boards/kda1.jpg", 200, 263, "Two cups of noodles"],
      ["about/boards/kda2.jpg", 206, 273, "At the aquarium"],
      ["about/boards/kda3.jpg", 201, 263, "By the sea"],
    ] },
    { name: "만약에우리", pins: [
      ["about/boards/kdb1.jpg", 200, 263, "Sunset on the beach"],
      ["about/boards/kdb2.jpg", 206, 273, "By the harbor"],
      ["about/boards/kdb3.jpg", 200, 263, "Red evening"],
    ] },
    { name: "선재업고튀어", pins: [
      ["about/boards/kdc1.jpg", 199, 263, "After school"],
      ["about/boards/kdc2.jpg", 206, 273, "Drama poster"],
      ["about/boards/kdc3.jpg", 200, 263, "On the camcorder"],
    ] },
    { name: "별에서 온 그대", pins: [
      ["about/boards/kdd1.jpg", 199, 262, "Face to face"],
    ] },
    { name: "마이데몬", pins: [
      ["about/boards/kde2.jpg", 205, 272, "Wedding day"],
      ["about/boards/kde1.jpg", 199, 262, "In the library"],
    ] },
    { name: "스물하나 스물다섯", pins: [
      ["about/boards/kdf1.jpg", 199, 262, "Behind the camera"],
    ] },
  ] },
  { key: "routine", name: "doing my routine", cover: ["night3", "morning", "night1"], pins: [], sections: [
    { name: "morning routine", pins: [
      ["about/boards/morning.jpg", 267, 348, "Coffee, candle and makeup"],
    ] },
    { name: "night routine", pins: [
      ["about/boards/night1.jpg", 267, 348, "Desk time with headphones"],
      ["about/boards/night2.jpg", 276, 364, "Running a bath"],
      ["about/boards/night3.jpg", 267, 348, "Bubble bath and candles"],
    ] },
  ] },
].map((b) => {
  const make = (p, name) => ({ src: "" + p[0], w: p[1], h: p[2], title: p[3], sub: name, board: "About me", bare: true });
  const loose = b.pins.map((p) => make(p, b.name));
  const sections = (b.sections || []).map((s, i) => ({ key: `about/${b.key}/${i + 1}`, name: s.name, pins: s.pins.map((p) => make(p, s.name)) }));
  const all = [...loose, ...sections.flatMap((s) => s.pins)];
  const cover = b.cover ? b.cover.map((n) => all.find((p) => p.src.endsWith(`/${n}.jpg`))) : all.slice(0, 3);
  return { key: "about/" + b.key, name: b.name, loose, sections, all, cover };
});

const BOARDS = {
  work: [...work],
  art: [text("art"), ...art],
  japan: [...japan],
  about: [text("aboutHi"), me, text("aboutStudy"), text("playlist"), japan[22], text("hi")],
};
ART_BOARDS.forEach((b) => { BOARDS["art/" + b.key] = b.pins; });

// Boards inside a tab: title, where the back button goes, and the sections on top
const SUBS = {};
ART_BOARDS.forEach((b) => { SUBS["art/" + b.key] = { name: b.name, back: ["art", "Art work"], n: b.pins.length }; });
LIFE.forEach((b) => {
  BOARDS[b.key] = b.all;
  SUBS[b.key] = { name: b.name, back: ["about", "About me"], n: b.all.length, loose: b.loose, sections: b.sections };
  b.sections.forEach((s) => {
    BOARDS[s.key] = s.pins;
    SUBS[s.key] = { name: s.name, back: [b.key, b.name], n: s.pins.length };
  });
});
const esc = (t) => t.replace(/</g, "&lt;");
const pinCount = (n) => n + (n === 1 ? " Pin" : " Pins");

// ---------- Home screen widgets on top of each board: a title card and a clock ----------
const BANNERS = {
  work: { crumb: "Work", title: `my <span class="title-script">work</span>`, line: "things I'm making ʕ•ᴥ•ʔ", art: "girl", extra: ["tablet", "matcha"] },
  japan: { crumb: "Japan vibes", title: `<span lang="ja">かわいい</span>`, line: "My aesthetic is Japan ♡", art: "cat", extra: ["camera", "star"] },
  art: { crumb: "Art work", title: `art <span class="title-script">work</span>`, line: "drawings, posters, photos ꒰ᐢ. .ᐢ꒱", art: "bunny", extra: ["headphones", "bean"] },
};
// Stickers drawn by @ariebunz (credited in the footer): stickers/
// Grace hugging her bear: her own drawing and the real photo take turns (see .duo in theme.css)
const DUO = `<span class="stk s-girl duo" role="img" aria-label="Grace hugging a big teddy bear, as her own drawing and as a photo"><img class="duo-draw" src="stickers/me-draw.webp" alt=""><img class="duo-real" src="stickers/me-real.webp" alt=""></span>`;
const stk = (name) => name === "girl" ? DUO : `<img class="stk s-${name}" src="stickers/${name}.png" alt="">`;
const CLOCK = `<div class="w clock" data-clock></div>`;
const banner = (b) => `<div class="widgets"><div class="perch on-corner"><div class="w title-card"><span class="hero-stk">${stk(b.art)}</span><div class="title-text"><span class="crumb">Home / <b>${b.crumb}</b></span><h2>${b.title}</h2><p>${b.line}</p></div></div>${stk(b.extra[0])}</div><div class="perch on-top">${CLOCK}${stk(b.extra[1])}</div></div>`;

// Fills every clock on the page: time, month, and this week with today in black
function tick() {
  const now = new Date();
  const week = [..."SMTWTFS"].map((d, i) => {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() + i).getDate();
    return `<span>${d}<em${i === now.getDay() ? ' class="on"' : ""}>${day}</em></span>`;
  }).join("");
  const html = `<b>${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}</b><small>${now.toLocaleString("en", { month: "long" })}</small><div class="week">${week}</div>`;
  document.querySelectorAll("[data-clock]").forEach((el) => { if (el.innerHTML !== html) el.innerHTML = html; });
}
tick();
setInterval(tick, 5000);

// ---------- Board: masonry columns, each pin goes in the shortest column ----------
const board = document.getElementById("board");
const empty = document.getElementById("empty");
const search = document.getElementById("search");
const head = document.createElement("div"); // title over an art board
head.className = "board-head";
board.before(head);
const strips = document.createElement("div"); // sections inside a board, three pictures each
strips.className = "strips";
strips.hidden = true;
board.before(strips);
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
    const cap = p.board === "Japan vibes" ? "" : p.cap;
    el.className = "pin" + (cap ? " capd" : "");
    el.innerHTML = `
      <button class="pin-img" aria-label="Open ${p.title}">
        <img src="${p.src}" width="${p.w}" height="${p.h}" alt="${p.title}" loading="lazy">
        ${cap ? `<span class="pin-over"><b>${cap}</b></span>` : ""}
        <span class="pin-hover"><b>open ↗</b></span>
      </button>
      ${p.bare || p.cap || (p.board === "Art work" && !p.named) || p.board === "Japan vibes" ? "" : `<div class="pin-cap"><b>${p.title}</b><span>${p.sub}</span></div>`}`;
    el.querySelector("button").addEventListener("click", () => openViewer(p));
  }
  return el;
}

// The Work tab: one big row per project, three overlapping windows with the title underneath
function renderWork() {
  shown = [];
  empty.hidden = true;
  const img = (s) => `<img src="work/${s}" alt="">`;
  const win = (s, cls) => `<span class="pwin ${cls}"><span class="pwin-bar"><i></i><i></i><i></i></span>${
    Array.isArray(s) ? `<span class="pwin-phones">${s.map(img).join("")}</span>` : img(s)}</span>`;
  board.innerHTML = `<div class="projects">${work.map((p, i) => `
    <a class="proj" href="${p.link}">
      ${win(p.shots[0], "front")}
      <span class="proj-text">
        <span class="proj-n">0${i + 1}${p.wip ? `<em>● In progress</em>` : ""}</span>
        <b>${p.title}</b>
        <span>${p.sub.replace(" · in progress", "")}</span>
        <small>${p.meta}</small>
      </span>
      <span class="proj-back">${win(p.shots[1], "")}${win(p.shots[2], "")}</span>
    </a>`).join("")}</div>`;
}

// The Art work tab: a grid of board covers (one big picture, two small), like Pinterest's Boards
function renderCovers() {
  shown = [];
  empty.hidden = true;
  board.innerHTML = `<div class="covers">${ART_BOARDS.map((b) => `
    <a class="cover" href="#art/${b.key}">
      <span class="cover-imgs">${(b.cover || [0, 1, 2]).map((i) => b.pins[i]).map((p) => `<img src="${p.src}" alt="" loading="lazy">`).join("")}</span>
      <b>${b.name}</b><span>${b.pins.length} Pins</span>
    </a>`).join("")}</div>`;
}

// The About me tab: one centered page (photo card, title, a few paragraphs)
function expRow(cls, mark, org, role, when, where) {
  return `<div class="exp-row">
    <span class="exp-logo ${cls}">${mark}</span>
    <div class="exp-text"><b>${org}</b><span>${role}</span>${where ? `<small>${where}</small>` : ""}</div>
    <time>${when}</time>
  </div>`;
}

function renderAbout() {
  shown = [];
  empty.hidden = true;
  board.innerHTML = `
    <article class="about-page">
      <div class="hello">
        <aside class="idcard perch on-corner">
          ${stk("matcha")}
          <div class="id-photo"><img src="${ME[0]}" width="${ME[1]}" height="${ME[2]}" alt="Grace smiling in a black blazer"></div>
          <b class="id-name">Grace</b>
          <ul>
            <li><i>♡</i>Information Science</li>
            <li><i>☆</i>UX</li>
            <li><i>♪</i>Cognitive Science</li>
            <li><i>✿</i>Cornell</li>
          </ul>
        </aside>
        <div class="hello-text">
          <span class="crumb">Home / <b>About me</b></span>
          <h2>hi, I'm <span class="title-script">Grace</span></h2>
          <p><b>I've always lived on inspiration.</b> 5am wake-up vlogs would make me look forward to my days of studying. Pinterest is where I keep all of it: <b>the colors, the outfits, the visions.</b></p>
          <div class="widgets"><div class="perch on-top">${CLOCK}${stk("bean")}</div></div>
          <p>I'm currently a sophomore at Cornell studying Information Science with a UX concentration and a minor in Cognitive Science. <b>I come from fine arts, and now I want to turn those inspirations into things I can build for others to actually use.</b></p>
        </div>
      </div>
      <section class="life" id="life">
        <h3>When I'm not designing, I'm probably…</h3>
        <div class="life-boards">${LIFE.map((b) => `
          <a class="cover" href="#${b.key}">
            <span class="cover-imgs">${b.cover.map((p) => `<img src="${p.src}" alt="" loading="lazy">`).join("")}</span>
            <b>${esc(b.name)}</b><span>${pinCount(b.all.length)}${b.sections.length ? ` · ${b.sections.length} sections` : ""}</span>
          </a>`).join("")}</div>
      </section>
      <section class="exp">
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
      </section>
      <section class="collab perch">
        ${stk("girl")}${stk("cat")}
        <p class="collab-note">psst, one more pin ↓</p>
        <h3>Let's make something<br>worth saving.</h3>
        <p class="collab-sub">Got an idea, a team, or a messy first draft? I'd love to sketch it out with you.</p>
        <div class="collab-btns">
          <a class="about-btn" href="https://www.linkedin.com/in/seoyeong-beck-3600ab377/" target="_blank" rel="noopener">LinkedIn ↗</a>
          <a class="about-btn red" href="mailto:sb2764@cornell.edu">Email me ♡</a>
        </div>
        <p class="collab-mail">sb2764@cornell.edu</p>
      </section>
      <div class="about-btns">
        <a class="about-btn" href="#work">See my work</a>
        <button class="about-btn" data-play>My playlist ♫</button>
      </div>
    </article>`;
}

function render() {
  draw();
  tick();
}

function draw() {
  const q = search.value.trim().toLowerCase();
  document.body.classList.toggle("on-about", current === "about" && !q);
  const sub = SUBS[current];
  strips.hidden = !(sub && sub.sections && sub.sections.length && !q);
  if (current === "about" && !q) { head.hidden = true; return renderAbout(); }
  const ban = !q && BANNERS[current];
  head.hidden = !sub && !ban;
  const key = head.hidden ? "" : current;
  if (ban && head.dataset.on !== key) head.innerHTML = banner(ban); // only redrawn when the tab changes
  head.dataset.on = key;
  if (sub) head.innerHTML = `<a href="#${sub.back[0]}">← ${esc(sub.back[1])}</a><h2>${esc(sub.name)}</h2><span>${pinCount(sub.n)}${sub.sections && sub.sections.length ? ` · ${sub.sections.length} sections` : ""}</span>`;
  if (!strips.hidden) strips.innerHTML = sub.sections.map((s) => `
    <a class="cover" href="#${s.key}">
      <span class="strip-imgs">${[0, 1, 2].map((i) => s.pins[i] ? `<img src="${s.pins[i].src}" alt="" loading="lazy">` : "<i></i>").join("")}</span>
      <b>${esc(s.name)}</b><span>${pinCount(s.pins.length)}</span>
    </a>`).join("");
  if (current === "work" && !q) return renderWork();
  if (current === "art" && !q) return renderCovers();
  const pins = (sub && sub.loose && !q ? sub.loose : BOARDS[current]).filter((p) =>
    !q || (p.title + " " + p.sub + " " + p.board + " " + (p.html || "").replace(/<[^>]+>/g, " ")).toLowerCase().includes(q));
  shown = pins.filter((p) => p.src);
  empty.hidden = pins.length > 0 || !strips.hidden;

  board.classList.toggle("big", current === "work" && !q);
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
  pins.forEach((p, i) => {
    const el = pinEl(p);
    el.style.setProperty("--i", Math.min(i, 20));
    cols.reduce((a, b) => (b.offsetHeight < a.offsetHeight ? b : a)).append(el);
  });
}

function setBoard() {
  const key = decodeURIComponent(location.hash.slice(1));
  current = BOARDS[key] ? key : "work";
  document.querySelectorAll("[data-board]").forEach((a) =>
    a.classList.toggle("active", a.dataset.board === current.split("/")[0]));
  render();
}
window.addEventListener("hashchange", () => {
  const from = current;
  setBoard();
  const life = current === "about" && from.startsWith("about/") && document.getElementById("life");
  if (life) life.scrollIntoView({ block: "center" }); // back from a board: return to the boards
  else scrollTo({ top: 0 });
});
search.addEventListener("input", render);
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

// ---------- Playlist: load Spotify only when first opened; hiding keeps the music going ----------
const radioBtn = document.getElementById("radioBtn");
const player = document.getElementById("player");
const playerFrame = document.getElementById("playerFrame");
function setPlayer(show) {
  if (show && !playerFrame.src) playerFrame.src = playerFrame.dataset.src;
  player.hidden = !show;
  radioBtn.setAttribute("aria-expanded", String(show));
}
radioBtn.addEventListener("click", () => setPlayer(player.hidden));
document.getElementById("playerHide").addEventListener("click", () => setPlayer(false));
board.addEventListener("click", (e) => { if (e.target.closest("[data-play]")) setPlayer(true); });

document.getElementById("year").textContent = new Date().getFullYear();

// Replay the pins popping in once the loading intro lifts
addEventListener("introdone", () => render());

// "Let's work together" on About me: draw the heart line when it scrolls into view
const collabIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); collabIO.unobserve(e.target); }
}), { threshold: 0.35 });
const watchCollab = () => document.querySelectorAll(".collab:not(.in), .spot:not(.in)").forEach((el) => collabIO.observe(el));
new MutationObserver(watchCollab).observe(document.body, { childList: true, subtree: true });
watchCollab();
