/* Added to every winery design shown on /fr/vignerons. Copied to public/demos/ by build-vignerons-demos.py. */
(() => {
  // The designs are only for the frames on our page. Opened on their own they could pass for the winery's official site.
  if (self === top) return location.replace("/fr/vignerons");
  const all = (q, r = document) => [...r.querySelectorAll(q)];
  addEventListener("click", (e) => {
    const link = e.target.closest?.("a[href]");
    if (!link) return;
    const url = new URL(link.href);
    if (url.hostname === "creativecommons.org") { link.target = "_blank"; link.rel = "noopener"; }
    else if (url.origin !== location.origin) e.preventDefault();
  }, true);
  // Photos open up, bottles rise and headings slide in as they arrive.
  let met = new WeakSet();
  const glide = "cubic-bezier(.2,.7,.1,1)";
  const arrive = (el, order) => {
    const wait = Math.min(order, 5) * 110, set = (frames, duration) => el.animate(frames, { duration, delay: wait, easing: glide, fill: "backwards" });
    if (el.tagName !== "IMG") return set([{ opacity: 0, translate: "0 44px" }, { opacity: 1, translate: "0 0" }], 1000);
    if (el.closest(".wine")) return set([{ opacity: 0, translate: "0 90px", rotate: "-7deg" }, { opacity: 1, translate: "0 0", rotate: "0deg" }], 1200);
    set([{ clipPath: "inset(16% 12% 16% 12%)", opacity: 0.2 }, { clipPath: "inset(0 0 0 0)", opacity: 1 }], 1500);
  };
  const greet = new IntersectionObserver((list) => {
    let order = 0;
    list.forEach((e) => { if (e.isIntersecting && !met.has(e.target)) { met.add(e.target); arrive(e.target, order++); } });
  }, { rootMargin: "0px 0px -4% 0px" });
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) addEventListener("DOMContentLoaded", () => {
    all("main h2, main h3, main blockquote, main img").filter((e) => !e.closest(".hero, .opening, .turner, .spin, .run") && (e.tagName === "IMG" || !e.closest(".rv"))).forEach((e) => greet.observe(e));
  });

  if (!new URLSearchParams(location.search).has("tour")) return;

  // Tour: the page browses itself. Our page tells it when to run.
  const root = document.documentElement;
  let on = false, y = 0, from = 0, to = 0, start = 0, rest = 0, last = 0, tick = 0;
  const GLIDE = 1700, REST = 1300;
  const seen = (el) => { const b = el.getBoundingClientRect(); return b.top < innerHeight * 0.75 && b.bottom > innerHeight * 0.25; };
  const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
  // Sections fade in again on every round, so later rounds are as lively as the first.
  const watch = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }), { rootMargin: "0px 0px -8% 0px" });
  const rewind = () => {
    met = new WeakSet();
    all(".rv").forEach((e) => { if (e.getBoundingClientRect().top > innerHeight) e.classList.remove("in"); });
  };
  const next = (now) => {
    const end = root.scrollHeight - innerHeight;
    from = y;
    to = y >= end - 4 ? 0 : Math.min(end, y + innerHeight * (innerWidth < 700 ? 0.86 : 0.72));
    start = now;
    rest = 0;
  };
  // Parts that normally wait for a click: turning tiles, the big bottles, the score, short films.
  const nudge = () => {
    all(".pager, .dots").filter(seen).forEach((p) => {
      const b = all("button", p), i = b.findIndex((x) => x.getAttribute("aria-pressed") === "true");
      if (b.length) b[(i + 1) % b.length].click();
    });
    all(".film video").forEach((v) => { if (on && seen(v)) v.play().catch(() => {}); else v.pause(); });
    all(".sc").filter(seen).forEach((s) => {
      if (s.dataset.running) return;
      s.dataset.running = "1";
      const notes = all(".nt", s);
      notes.forEach((n, i) => { setTimeout(() => n.classList.add("hit"), i * 170); setTimeout(() => n.classList.remove("hit"), i * 170 + 420); });
      setTimeout(() => delete s.dataset.running, notes.length * 170 + 900);
    });
  };
  const frame = (now) => {
    if (!on) return;
    if (now - last > 400) { start += last ? now - last : 0; rest += last && rest ? now - last : 0; }
    last = now;
    if (rest) { if (now > rest) next(now); }
    else {
      const long = to < from ? 1400 : GLIDE, t = Math.min(1, (now - start) / long);
      y = from + (to - from) * ease(t);
      scrollTo({ top: y, behavior: "instant" });
      if (t === 1) { rest = now + REST; if (to === 0) rewind(); }
    }
    if (now - tick > 1500) { tick = now; nudge(); }
    requestAnimationFrame(frame);
  };
  const run = (value) => {
    if (value === on) return;
    on = value;
    all(".hero video").forEach((v) => (on ? v.play().catch(() => {}) : v.pause()));
    if (!on) return all(".film video").forEach((v) => v.pause());
    last = 0;
    if (!start) rest = performance.now() + 1600;
    requestAnimationFrame(frame);
  };
  addEventListener("message", (e) => { if (e.origin === location.origin && typeof e.data?.tour === "boolean") run(e.data.tour); });
  addEventListener("DOMContentLoaded", () => { root.classList.add("touring"); all(".rv").forEach((e) => watch.observe(e)); });
  addEventListener("load", () => parent.postMessage({ demo: "ready" }, location.origin));
})();
