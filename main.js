// OBJECTS OF ME. — homepage
// hero: 1440×900 stage (Figma「A 微调版」) · hover lifts + renames · click: object flies to its
// landing spot and the next page opens with the object in exactly that spot.
// below the hero: about card · featured works · category directory · footer

const HOVER_TITLE = { laptop: "DIGITAL WORKS", ticket: "ARTWISE", earphones: "INTERACTIVE", sketch: "BY HAND", camera: "THROUGH MY LENS", id: "ABOUT ME" };
const DEFAULT_TITLE = "OBJECTS OF ME.";

const $ = (s, r = document) => r.querySelector(s);
const stage = $("#stage"), bag = $("#bag"), bigTitle = $("#bigTitle");
const state = { busy: false };

/* ---------------- fit the 1440×900 stage into the hero ---------------- */
let S = 1;
function fit() {
  S = Math.min(innerWidth / 1440, innerHeight / 900);
  const x = (innerWidth - 1440 * S) / 2, y = (innerHeight - 900 * S) / 2;
  stage.style.setProperty("--s", S);
  stage.style.transform = `translate(${x}px, ${y}px) scale(${S})`;
}
fit();
addEventListener("resize", fit);

/* ---------------- scramble text ---------------- */
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#/*+=";
let scrRaf = 0;
function scramble(el, to, dur = 520) {
  cancelAnimationFrame(scrRaf);
  const from = el.textContent, len = Math.max(from.length, to.length), t0 = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    let out = "";
    for (let i = 0; i < len; i++) {
      const ch = to[i];
      if (p >= 0.25 + (i / len) * 0.75) out += ch ?? "";
      else if (p > (i / len) * 0.4) out += ch === " " || ch === undefined ? (ch ?? "") : CHARS[(Math.random() * CHARS.length) | 0];
      else out += from[i] ?? "";
    }
    el.textContent = p < 1 ? out : to;
    if (p < 1) scrRaf = requestAnimationFrame(step);
  };
  scrRaf = requestAnimationFrame(step);
}
function setTitle(t) {
  if (bigTitle.dataset.cur === t) return;
  bigTitle.dataset.cur = t;
  scramble(bigTitle, t);
}

/* ---------------- objects ---------------- */
const layers = [...document.querySelectorAll(".obj")].map((o) => {
  const move = $(".obj-move", o), inner = $(".obj-inner", o);
  o.dataset.z = o.style.zIndex;
  gsap.set(move, { rotation: +o.dataset.rot || 0 });
  gsap.set(inner, { transformPerspective: 700 });
  return {
    o, move, inner, key: o.dataset.key, depth: +o.dataset.depth || 1,
    px: gsap.quickTo(o, "x", { duration: 0.9, ease: "power3" }),
    py: gsap.quickTo(o, "y", { duration: 0.9, ease: "power3" }),
  };
});
const others = (l) => [...layers.filter((x) => x !== l).map((x) => x.o), bag];

// where an object sits when it "becomes" the page (same rect the next page uses)
function landing(l) {
  const r = l.move.getBoundingClientRect();
  const ox = gsap.getProperty(l.o, "x") * S, oy = gsap.getProperty(l.o, "y") * S;
  const cx = r.left + r.width / 2 - ox - gsap.getProperty(l.move, "x") * S;
  const cy = r.top + r.height / 2 - oy - gsap.getProperty(l.move, "y") * S;
  const w = l.move.offsetWidth, h = l.move.offsetHeight;
  const t = objTarget(w / h);
  return { x: (t.cx - cx) / S, y: (t.cy - cy) / S, scale: t.w / (w * S) };
}

/* ---------------- intro (or return from a page) ---------------- */
const backKey = (location.hash.match(/back=(\w+)/) || [])[1];
if (backKey && layers.find((l) => l.key === backKey)) {
  // coming back: start with the object on its landing spot, then fly it home
  history.replaceState(null, "", location.pathname);
  scrollTo(0, 0);
  const l = layers.find((x) => x.key === backKey);
  const L = landing(l);
  l.o.classList.add("is-active");
  gsap.set(l.move, { x: L.x, y: L.y, rotation: 0, scale: L.scale });
  gsap.set(l.inner, { "--lift": 1 });
  gsap.set(others(l), { opacity: 0 });
  const tl = gsap.timeline({ defaults: { ease: "power3.inOut" }, onComplete: () => { l.o.classList.remove("is-active"); l.o.style.zIndex = l.o.dataset.z; } });
  tl.to(l.move, { x: 0, y: 0, rotation: +l.o.dataset.rot || 0, scale: 1, duration: 1.0 }, 0.1)
    .to(l.inner, { "--lift": 0, duration: 0.6 }, 0.6)
    .to(others(l), { opacity: 1, duration: 0.6, stagger: 0.04 }, 0.6);
} else {
  const mouth = { x: 330, y: 250 };               // bag opening, in stage px
  gsap.from(bag, { x: -120, y: -120, duration: 0.8, ease: "power3.out" });
  [...layers].sort((a, b) => +a.o.dataset.z - +b.o.dataset.z).forEach((l, i) => {
    const cx = l.o.offsetLeft + l.o.offsetWidth / 2, cy = l.o.offsetTop + l.o.offsetHeight / 2;
    gsap.from(l.inner, {
      x: mouth.x - cx, y: mouth.y - cy, scale: 0.3, rotation: gsap.utils.random(-90, 90), opacity: 0,
      duration: 1.1, delay: 0.35 + i * 0.1, ease: "power4.out",
    });
  });
  gsap.from([bigTitle, ".scroll-hint"], { opacity: 0, y: 20, duration: 0.8, delay: 1.1, ease: "power3.out" });
}

/* ---------------- parallax (only while the hero is on screen) ---------------- */
addEventListener("pointermove", (e) => {
  if (state.busy || scrollY > innerHeight * 0.8) return;
  const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
  layers.forEach((l) => { l.px(-nx * 22 * l.depth); l.py(-ny * 14 * l.depth); });
});

/* ---------------- hover ---------------- */
layers.forEach((l) => {
  l.inner.addEventListener("pointerenter", () => {
    if (state.busy) return;
    gsap.to(l.inner, { y: -10, scale: 1.04, "--lift": 1, duration: 0.45, ease: "power3.out" });
    gsap.to(others(l), { opacity: 0.45, duration: 0.45 });
    l.o.style.zIndex = 30;
    setTitle(HOVER_TITLE[l.key]);
  });
  l.inner.addEventListener("pointerleave", () => {
    if (state.busy) return;
    gsap.to(l.inner, { y: 0, scale: 1, rotationX: 0, rotationY: 0, "--lift": 0, duration: 0.55, ease: "power3.out" });
    gsap.to([...layers.map((x) => x.o), bag], { opacity: 1, duration: 0.45 });
    l.o.style.zIndex = l.o.dataset.z;
    setTitle(DEFAULT_TITLE);
  });
  l.inner.addEventListener("pointermove", (e) => {
    if (state.busy) return;
    const r = l.inner.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(l.inner, { rotationY: nx * 12, rotationX: -ny * 12, duration: 0.4, ease: "power2.out" });
  });
  l.inner.addEventListener("click", () => openObj(l));
});

/* ---------------- click: fly to the landing spot, then open the page ---------------- */
function openObj(l) {
  if (state.busy) return;
  state.busy = true;
  const url = OBJ_LINK[l.key];
  const L = landing(l);
  l.o.classList.add("is-active");
  const tl = gsap.timeline({ defaults: { ease: "power3.inOut" }, onComplete: () => (location.href = url) });
  tl.to(others(l), { opacity: 0, duration: 0.45 }, 0)
    .to([bigTitle, ".scroll-hint"], { opacity: 0, duration: 0.35 }, 0)
    .to(l.o, { x: 0, y: 0, duration: 0.5 }, 0)
    .to(l.inner, { y: 0, scale: 1, rotationX: 0, rotationY: 0, "--lift": 1, duration: 0.45 }, 0)
    .to(l.move, { x: L.x, y: L.y, rotation: 0, scale: L.scale, duration: 0.95 }, 0.1);
  // ARTWISE / ABOUT pages don't show the object, so fade the page out on top of the flight
  if (!url.startsWith("category")) tl.to(".fade", { opacity: 1, duration: 0.3 }, 0.85);
}
addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); }); // bfcache: reset the desk

/* ================= below the hero ================= */

// "Zhou Wentong does <…>" rotating word
const DOES = ["creative coding", "interactive art", "web design", "visual storytelling", "analog collage"];
let di = 0;
setInterval(() => {
  di = (di + 1) % DOES.length;
  const w = $("#doesWord");
  gsap.to(w, { opacity: 0, y: -8, duration: 0.25, onComplete: () => { w.textContent = DOES[di]; gsap.fromTo(w, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35 }); } });
}, 2200);

// featured works: four one-screen folders. Each sticks under the nav and the next slides up over it;
// the tabs sit in slots 1-4 (of 5), so all of them stay readable once stacked.
const firstSentences = (t, n = 2) => t.split("。").filter(Boolean).slice(0, n).join("。") + "。";
const ARROW = `<svg class="arw" viewBox="0 0 22 12" aria-hidden="true"><path d="M0 6h20.5M15 .8 20.6 6 15 11.2"/></svg>`;
const featured = $("#featured");
featured.innerHTML = FEATURED.map((id, i) => {
  const w = WORKS[id], href = `work.html?w=${id}`;
  const pic = (src, cls, pos = "center") => `<a class="${cls}" href="${href}" tabindex="-1" aria-hidden="true"><img src="${src}" alt="" loading="lazy" style="object-position:${pos}"></a>`;
  return `<article class="fold fold-${i + 1}" style="--i:${i}">
    <button class="fold-tab mono" data-i="${i}">FEATURED WORK 0${i + 1}</button>
    ${i === 0 ? `<a class="fold-tab fold-all mono" href="#works">SEE ALL WORKS ${ARROW}</a>` : ""}
    <div class="fold-body">
      <header class="fold-head">
        <h3><a href="${href}">${w.title}<small>${w.en}</small></a></h3>
        <div class="fold-tags mono"><span>${w.year}</span><span>${w.type}</span></div>
      </header>
      <div class="fold-main">
        <div class="fold-text"><p>${firstSentences(w.lead || w.stage.lead)}</p><a class="view mono" href="${href}">VIEW PROJECT ${ARROW}</a></div>
        ${pic(w.hero, "big")}${pic(w.strip[0], "s1", w.crop?.[0])}${pic(w.strip[1], "s2", w.crop?.[1])}
      </div>
    </div>
  </article>`;
}).join("");
featured.addEventListener("click", (e) => {
  const tab = e.target.closest("button.fold-tab");
  if (!tab) return;
  // sticky folders report their stuck position, so work out the resting one from the section itself
  const f = featured.querySelector(".fold"), gap = parseFloat(getComputedStyle(featured).rowGap) || 0;
  const y = getComputedStyle(f).position === "sticky"
    ? featured.offsetTop + tab.dataset.i * (f.offsetHeight + gap) - homeTop.offsetHeight
    : tab.getBoundingClientRect().top + scrollY - homeTop.offsetHeight;
  scrollTo({ top: y, behavior: "smooth" });
});

// category directory with an object that follows the cursor
$("#dirList").innerHTML = Object.entries(CATS).map(([k, c]) =>
  `<a class="dir-row" href="category.html?c=${k}" data-obj="${c.obj}"><span class="no">${c.no}</span><span class="t">${c.title}</span><span class="lab mono">${c.label}</span></a>`
).join("");
const peek = $("#peek"), dir = $("#works");
const peekX = gsap.quickTo(peek, "x", { duration: 0.5, ease: "power3" }), peekY = gsap.quickTo(peek, "y", { duration: 0.5, ease: "power3" });
dir.addEventListener("pointermove", (e) => { const r = dir.getBoundingClientRect(); peekX(e.clientX - r.left + 30); peekY(e.clientY - r.top - 100); });
document.querySelectorAll(".dir-row").forEach((row) => {
  row.addEventListener("pointerenter", () => { peek.src = row.dataset.obj; gsap.to(peek, { opacity: 1, rotation: gsap.utils.random(-8, 8), duration: 0.3 }); });
  row.addEventListener("pointerleave", () => gsap.to(peek, { opacity: 0, duration: 0.25 }));
});

// nav once the hero is scrolled away (HOME jumps back up to the bag)
const homeTop = $("#homeTop");
homeTop.innerHTML = navHTML("HOME");
homeTop.querySelector(".nav a").setAttribute("href", "#top");
const navH = () => document.documentElement.style.setProperty("--nav", homeTop.offsetHeight + "px");
new ResizeObserver(navH).observe(homeTop); // also catches the web font arriving
navH();
const toggleTop = () => {
  const h = innerHeight;
  homeTop.classList.toggle("show", scrollY > h * 0.85);
  homeTop.classList.toggle("dark", dir.getBoundingClientRect().top > homeTop.offsetHeight); // light again over the directory
  const k = gsap.utils.clamp(0, 1, (scrollY / h - 0.3) / 0.4);
  document.documentElement.style.setProperty("--k", k.toFixed(3));
  $("#top").classList.toggle("dark", k > 0.45);
};
addEventListener("scroll", toggleTop, { passive: true });
addEventListener("resize", toggleTop);
toggleTop();

$("#foot").outerHTML = footHTML();
revealOnScroll();
