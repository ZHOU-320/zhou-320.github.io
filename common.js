// Shared bits: nav, footer, page fade, and the "object landing spot" used by the
// home → category transition (both pages compute the same rect, so the hand-off is seamless).

const CONTACT = [
  ["EMAIL", "mailto:shuumontou@gmail.com"],
  ["INSTAGRAM", "https://www.instagram.com/zh0u_irl/"],
];

function objTarget(aspect) {
  const h = Math.min(innerHeight * 0.34, (innerWidth * 0.36) / aspect);
  const w = h * aspect;
  return { w, h, cx: innerWidth * 0.72, cy: innerHeight * 0.3 };
}

function navHTML(on) {
  const items = [["HOME", "index.html"], ["WORKS", "index.html#works"], ["ABOUT", "about.html"], ["CONTACT", "about.html#contact"]];
  return `<nav class="nav">${items.map(([t, h]) => `<a href="${h}" aria-label="${t}" class="${t === on ? "on" : ""}"><span class="t">${t}</span><span class="hv" aria-hidden="true"><span>${t}</span></span></a>`).join("")}</nav>`;
}

function footHTML() {
  const cats = Object.entries(CATS).map(([k, c]) => `<a href="category.html?c=${k}"><small>${c.no}</small>${c.title}</a>`).join("");
  return `<footer class="foot">
    <div class="cats">${cats}</div>
    <div class="links mono">${CONTACT.map(([t, h]) => h.startsWith("http") ? `<a href="${h}" target="_blank" rel="noopener">${t} ↗</a>` : `<a href="${h}">${t}</a>`).join("")}</div>
    <div class="giant">OBJECTS OF ME.</div>
    <div class="copy mono"><span>© 2026 ZHOU WENTONG</span><span>TOKYO, JP</span></div>
  </footer>`;
}

// fade out, then go
function go(url) {
  const f = document.querySelector(".fade");
  if (!f || !window.gsap) return (location.href = url);
  gsap.to(f, { opacity: 1, duration: 0.35, ease: "power2.in", onComplete: () => (location.href = url) });
}
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || a.target || e.metaKey || e.ctrlKey || a.getAttribute("href").startsWith("#") || a.href.startsWith("mailto")) return;
  if (a.origin !== location.origin) return;
  if (a.pathname === location.pathname && a.search === location.search && a.hash) return; // same-page anchor
  e.preventDefault();
  go(a.getAttribute("href"));
});
addEventListener("pageshow", () => { const f = document.querySelector(".fade"); if (f) f.style.opacity = 0; });

// fade-in-on-scroll for anything with .rv
function revealOnScroll() {
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { gsap.to(en.target, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }); io.unobserve(en.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".rv").forEach((el) => { gsap.set(el, { opacity: 0, y: 30 }); io.observe(el); });
}

// click a picture → it flies to the centre and grows (data-upright also turns it 90° left);
// click beside it, or press Esc → it flies back to its place
function zoomable(sel) {
  let open = null;
  const close = () => {
    if (!open || open.closing) return;
    const { thumb, box, big, bg, w } = open;
    open.closing = true;
    const r = thumb.getBoundingClientRect();
    gsap.to(bg, { opacity: 0, duration: 0.45, ease: "power2.inOut" });
    gsap.to(big, { x: r.left + r.width / 2, y: r.top + r.height / 2, scale: r.width / w, rotation: 0, duration: 0.6, ease: "power3.inOut", overwrite: true,
      onComplete: () => { thumb.style.visibility = ""; box.remove(); open = null; thumb.focus({ preventScroll: true }); } });
  };
  const show = (thumb) => {
    if (open) return;
    const r = thumb.getBoundingClientRect(), a = r.width / r.height, up = "upright" in thumb.dataset;
    const mw = innerWidth * 0.9, mh = innerHeight * 0.9;
    const w = up ? Math.min(mh, mw * a) : Math.min(mw, mh * a); // the picture's own long side, before turning
    const box = document.createElement("div");
    box.className = "zoom-box";
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", thumb.alt); box.tabIndex = -1;
    box.innerHTML = `<div class="zoom-bg"></div><img src="${thumb.getAttribute("src")}" alt="${thumb.alt}">`;
    document.body.append(box);
    const [bg, big] = box.children;
    Object.assign(big.style, { width: w + "px", height: w / a + "px" });
    open = { thumb, box, big, bg, w };
    gsap.set(big, { xPercent: -50, yPercent: -50, x: r.left + r.width / 2, y: r.top + r.height / 2, scale: r.width / w });
    const start = () => {
      if (!open || open.closing) return;
      thumb.style.visibility = "hidden";
      gsap.to(bg, { opacity: 1, duration: 0.5, ease: "power2.out" });
      gsap.to(big, { x: innerWidth / 2, y: innerHeight / 2, scale: 1, rotation: up ? -90 : 0, duration: 0.8, ease: "power3.inOut" });
    };
    big.decode().then(start, start);
    box.focus({ preventScroll: true });
    bg.addEventListener("click", close);
    ["wheel", "touchmove"].forEach((t) => box.addEventListener(t, (e) => e.preventDefault(), { passive: false }));
  };
  document.querySelectorAll(sel).forEach((t) => {
    t.addEventListener("click", () => show(t));
    t.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); show(t); } });
  });
  addEventListener("keydown", (e) => {
    if (!open) return;
    if (e.key === "Escape") close();
    if (["Tab", " ", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(e.key)) e.preventDefault();
  });
  addEventListener("resize", close);
}
