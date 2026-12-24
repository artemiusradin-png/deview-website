const D = JSON.parse(document.getElementById('data').textContent), $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const key = 'box-' + D.slug; let box = {};
try { box = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
for (const id in box) if (!D.prices[id]) delete box[id];
const money = v => { const c = D.currency; let n = v.toLocaleString('en-US', { minimumFractionDigits: c.decimals, maximumFractionDigits: c.decimals }); if (c.comma) n = n.replace(/,/g, ' ').replace('.', ','); return c.format.replace('#', n); };
const drawer = $('.drawer');
function draw() {
  const ids = Object.keys(box), n = ids.reduce((a, i) => a + box[i], 0), rest = (D.box - n % D.box) % D.box;
  $('[data-count]').textContent = n;
  $('ul', drawer).replaceChildren(...ids.map(id => {
    const li = document.createElement('li'), name = document.createElement('span'), q = document.createElement('div');
    name.textContent = D.prices[id].n;
    const mk = (s, d, l) => { const b = document.createElement('button'); b.textContent = s; b.ariaLabel = `${l}: ${D.prices[id].n}`; b.onclick = () => change(id, d); return b; };
    const c = document.createElement('b'); c.textContent = box[id];
    q.append(mk('−', -1, D.t.less), c, mk('+', 1, D.t.moreb)); const p = document.createElement('em'); p.textContent = money(box[id] * D.prices[id].p);
    li.append(name, q, p); return li;
  }));
  $('.boxbar i').style.width = (n ? (rest ? (D.box - rest) / D.box * 100 : 100) : 0) + '%';
  $('.boxmsg').textContent = !n ? D.t.empty : rest ? D.t.left.replace('#', rest) : D.t.full;
  $('.total').textContent = n ? `${D.t.total}: ${money(ids.reduce((a, i) => a + box[i] * D.prices[i].p, 0))}` : '';
  if (D.ship) { const sum = ids.reduce((a, i) => a + box[i] * D.prices[i].p, 0), tier = D.ship.tiers.find(x => n <= x[0]); $('.ship').textContent = n ? tier ? D.ship.text.replace('#', money(tier[1])) : D.ship.ask : ''; if (n && tier) $('.total').textContent = `${D.t.total}: ${money(sum + tier[1])}`; }
  $('[data-order]').disabled = !n;
}
function change(id, d) { box[id] = (box[id] || 0) + d; if (box[id] < 1) delete box[id]; try { localStorage.setItem(key, JSON.stringify(box)); } catch {} draw(); }
const send = (subject, body, out) => { if (D.demo || !D.email) { out.textContent = D.t.demo; return; } out.textContent = D.t.sent; location.href = `mailto:${D.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; };
$$('[data-add]').forEach(b => b.onclick = () => { change(b.dataset.add, 1); drawer.showModal(); });
$('[data-cart]').onclick = () => drawer.showModal();
drawer.onclick = e => { if (e.target === drawer) drawer.close(); };
$('[data-order]').onclick = () => send(document.title, Object.keys(box).map(i => `${box[i]} × ${D.prices[i].n}`).join('\n') + '\n\n' + $('.total').textContent, $('.form-msg', drawer));
$$('form[data-mail]').forEach(f => f.onsubmit = e => { e.preventDefault(); send(document.title, [...new FormData(f)].map(([k, v]) => `${k}: ${v}`).join('\n'), $('.form-msg', f)); });
$$('.tabs').forEach(t => t.onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('button', t).forEach(x => x.ariaPressed = x === b); $$('.wine', t.closest('section')).forEach(w => w.hidden = b.dataset.cat !== '*' && w.dataset.cat !== b.dataset.cat); });
const burger = $('.burger'); burger.onclick = () => burger.ariaExpanded = document.body.classList.toggle('open');
// header turns solid once the hero is passed
const bar = $('.top'), solid = () => bar.classList.toggle('solid', scrollY > 40); addEventListener('scroll', solid, { passive: true }); solid();
// rows with arrows
$$('.arrows').forEach(a => { const row = $('.row', a.closest('section')), [p, n] = $$('button', a);
  const st = () => { p.disabled = row.scrollLeft < 4; n.disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - 4; a.hidden = p.disabled && n.disabled; };
  a.onclick = e => { const b = e.target.closest('button'); if (b) row.scrollBy({ left: b.dataset.dir * [...row.children].find(c => !c.hidden).getBoundingClientRect().width * 1.05, behavior: 'smooth' }); };
  row.addEventListener('scroll', st, { passive: true }); addEventListener('resize', st); $$('.tabs button', a.closest('section')).forEach(b => b.addEventListener('click', () => requestAnimationFrame(st))); st(); });
// moving heroes, with a pause button and respect for reduced motion
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, hero = $('.hero'), film = hero && $('video', hero), slides = hero ? $$('.slides img', hero) : [], stop = hero && $('.pause', hero);
let timer, at = 0; const play = on => { if (film) on ? film.play().catch(() => {}) : film.pause(); clearInterval(timer); if (on && slides.length > 1) timer = setInterval(() => { slides[at].classList.remove('on'); at = (at + 1) % slides.length; slides[at].classList.add('on'); }, 6000); if (stop) stop.ariaPressed = !on; };
if (film) film.addEventListener('playing', () => film.classList.add('on'), { once: true });
if (stop) { stop.onclick = () => play(stop.ariaPressed === 'true'); play(!calm); }
// content fades in as it arrives
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('.rv').forEach(e => io.observe(e));
// wine list as type: the pointed-at name brings up its bottle
const vb = $('.vb'); let vt; if (vb) $$('.index .wine').forEach(w => ['pointerenter', 'focusin'].forEach(ev => w.addEventListener(ev, () => { const src = $('.thumb', w).getAttribute('src'); if (vb.getAttribute('src') === src) return; vb.classList.add('swap'); clearTimeout(vt); vt = setTimeout(() => { vb.src = src; vb.classList.remove('swap'); }, 180); })));
// altimeter beside the climb
const meter = $('.meter'), stops = $$('.stop'), climb = $('.climb'); if (meter && climb) { const pts = stops.map(e => +e.dataset.from), top = +stops.at(-1).dataset.to; pts.push(top);
  const move = () => { const r = climb.getBoundingClientRect(), y0 = climb.offsetHeight - stops.reduce((h, e) => h + e.offsetHeight, 0), p = Math.min(stops.length, Math.max(0, (-r.top - y0) / innerHeight)), i = Math.min(stops.length - 1, Math.floor(p)), m = pts[i] + (pts[i + 1] - pts[i]) * Math.min(1, p - i); meter.classList.toggle('on', r.top < innerHeight * .5 && r.bottom > innerHeight * .3); $('b', meter).textContent = Math.round(m) + ' m'; meter.style.setProperty('--m', 88 - (m - pts[0]) / (top - pts[0]) * 76 + '%'); };
  addEventListener('scroll', move, { passive: true }); addEventListener('resize', move); move(); }
// one giant bottle at a time
const sp = $$('.spin .sp'), dt = $$('.dots button'); if (sp.length) { let cur = 0; const go = i => { i = (i + sp.length) % sp.length; if (i === cur) return; sp[cur].classList.remove('on'); sp[cur].inert = true; dt[cur].ariaPressed = false; cur = i; sp[cur].classList.add('on'); sp[cur].inert = false; dt[cur].ariaPressed = true; };
  dt.forEach((b, i) => b.onclick = () => go(i)); const st = $('.spin'); let x0; st.addEventListener('pointerdown', e => x0 = e.clientX); st.addEventListener('pointerup', e => { if (Math.abs(e.clientX - x0) > 50) go(cur + (e.clientX < x0 ? 1 : -1)); }); $('.dots').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { go(cur + d); dt[cur].focus(); } }); }
// opening hours, live, in the winery's own time zone
if (D.open) { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: D.open.zone, weekday: 'short', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date()).map(x => [x.type, x.value])), days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], d = days.indexOf(p.weekday), now = p.hour + ':' + p.minute, T = D.openText;
  let msg = '', open = (D.open.days[d] || []).find(([a, b]) => now >= a && now < b); if (open) msg = T.open.replace('#', open[1]); else for (let i = 0; i < 8 && !msg; i++) { const n = (D.open.days[(d + i) % 7] || []).find(([a]) => i || a > now); if (n) msg = T.next.replace('@', i ? T.days[(d + i) % 7] : T.today).replace('#', n[0]); }
  $$('[data-open]').forEach(e => { e.textContent = msg; e.classList.toggle('yes', !!open); }); }
// wine finder
const fd = $('.finder form'); if (fd) { const items = $$('.finder li'), out = $('.count', fd), upd = () => { const v = Object.fromEntries(new FormData(fd)); let n = 0; items.forEach(l => { const ok = (v.farbe === '*' || l.dataset.farbe === v.farbe) && (v.geschmack === '*' || l.dataset.geschmack === v.geschmack) && (v.preis === '*' || +l.dataset.preis <= +v.preis); l.hidden = !ok; n += ok; }); out.textContent = !n ? out.dataset.none : n === 1 ? out.dataset.one : out.dataset.many.replace('#', n); $('.finder ul').scrollLeft = 0; }; fd.onchange = upd; fd.onsubmit = e => e.preventDefault(); upd(); }
// the score plays: soft synthesised notes, only when asked
let ac, playing; const halt = () => { if (!playing) return; playing.ids.forEach(clearTimeout); playing.gain.gain.setTargetAtTime(0, ac.currentTime, .05); $$('.nt.hit', playing.el).forEach(n => n.classList.remove('hit')); $('.play', playing.el).ariaPressed = false; playing = null; };
$$('.sc').forEach(el => $('.play', el).onclick = () => { const same = playing && playing.el === el; halt(); if (same) return; ac ||= new AudioContext(); ac.resume(); const gain = ac.createGain(); gain.gain.value = .22; gain.connect(ac.destination); playing = { el, ids: [], gain }; $('.play', el).ariaPressed = true;
  const beat = 60 / el.dataset.tempo, scale = [0, 2, 4, 5, 7, 9, 11]; let t = .08; $$('.nt', el).forEach(n => { const p = +n.dataset.p + 2, b = +n.dataset.b * beat, f = 261.63 * 2 ** ((Math.floor(p / 7) * 12 + scale[((p % 7) + 7) % 7]) / 12), at = ac.currentTime + t;
    [[1, 1], [2, .3], [3, .1]].forEach(([h, v]) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * h; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .012); g.gain.exponentialRampToValueAtTime(.001, at + b + .5); o.connect(g).connect(gain); o.start(at); o.stop(at + b + .6); });
    playing.ids.push(setTimeout(() => n.classList.add('hit'), t * 1000), setTimeout(() => n.classList.remove('hit'), (t + b) * 1000)); t += b; }); playing.ids.push(setTimeout(halt, t * 1000 + 500)); });
// opening picture grows to full width while scrolling
const grow = $('.grow'); if (grow && !calm) { const g = () => grow.style.setProperty('--in', Math.max(0, Math.min(1, (grow.getBoundingClientRect().top - innerHeight * .1) / (innerHeight * .5)))); addEventListener('scroll', g, { passive: true }); addEventListener('resize', g); g(); } else if (grow) grow.style.setProperty('--in', 0);
// large tile that turns between offers
$$('.turner').forEach(t => { const s = $$('.turn', t), b = $$('.pager button', t); b.forEach((x, i) => x.onclick = () => { s.forEach((e, n) => { e.classList.toggle('on', n === i); e.inert = n !== i; }); b.forEach((e, n) => e.ariaPressed = n === i); }); });
// film that starts on request
$$('.film').forEach(f => { const v = $('video', f), b = $('button', f); b.onclick = () => v.paused ? v.play().catch(() => {}) : v.pause(); v.onplay = () => f.classList.add('on'); v.onpause = () => f.classList.remove('on'); });
draw();
