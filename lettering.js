// Redraws headings in the Braindump lettering style (looks are in lettering.css).
(function () {
  // Names and page titles get the full tilted look. Sentence headings get the calmer one.
  const BIG = ".title-card h2, .hello-text h2, .id-name, .hero-word b, .intro-title, .pj > h1, .pj h1, .exp h3, .board-head > h2";
  const LINE = "main h1, main h2, .collab h3, .life > h3, .lived > h3";
  const SKIP = ".sr, .lt *, dialog *";
  const TILT = [-5, 3, -2, 5, -4, 2, 4, -3], DROP = [2, -3, 1, -2, 3, -1, -3, 2];

  function letter(h, big) {
    if (h.querySelector(".lt")) return;
    const copy = h.cloneNode(true);
    const crumb = copy.querySelector(".crumb"); // keep the small "Home / ..." line as it is
    if (crumb) crumb.remove();
    copy.querySelectorAll("br").forEach((b) => b.replaceWith(" \n "));
    const breaks = copy.textContent.includes(" \n ") && !!h.querySelector("br");
    const lines = (breaks ? copy.textContent.split(" \n ") : [copy.textContent]).map((t) => t.replace(/\s+/g, " ").trim()).filter(Boolean);
    const text = lines.join(" ");
    if (!text) return;
    let n = 0;
    const words = lines.map((line) => line.split(" ").map((w) => "<i>" + [...w].map((c) => {
      const k = n++, t = big ? 1 : 0.3;
      const safe = c.replace(/&/g, "&amp;").replace(/</g, "&lt;");
      return `<u style="--r:${TILT[k % 8] * t}deg;--y:${DROP[k % 8] * t / 100}em">${safe}</u>`;
    }).join("") + "</i>").join(" ")).join("<br>");
    const keep = crumb ? h.querySelector(".crumb") : null;
    h.innerHTML = `<span class="lt-sr"></span><span class="lt ${big ? "big" : "line"}" aria-hidden="true">` +
      ["red", "dark", "fill", "glow", "shine"].map((l) => `<span class="lt-l lt-${l}">${words}</span>`).join("") + "</span>";
    h.firstChild.textContent = text;
    if (keep) h.prepend(keep);
  }
  function run() {
    document.querySelectorAll(BIG).forEach((h) => { if (!h.matches(SKIP)) letter(h, true); });
    document.querySelectorAll(LINE).forEach((h) => { if (!h.matches(SKIP)) letter(h, false); });
  }
  run();
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true }); // boards are drawn by script.js
})();
