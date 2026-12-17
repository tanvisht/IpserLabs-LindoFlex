// LindoFlex prototype v5 — the storefront builder for made-to-order. Black/white shell, one schema-driven
// configurator for any product, seller option builder, launch steps, studio diagrams, day/night globe, full bag flow.
import { createLocket } from './scene.js';
import { createGlobe, visitor, subsolar, ll2v } from './globe.js';
import { PRODUCTS, ORDER, FONTS, render, svgURL, soldOut, soldOutMsg } from './products.js';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => (n < 0 ? '−' : '') + new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(n));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const G = window.gsap, ST = window.ScrollTrigger;
const ME = visitor();
const TAX = 0.08875;
let uid = 0; const pv = (pid, c) => render(pid, c, { id: 'r' + (uid++) });
const D = pid => structuredClone(PRODUCTS[pid].defaults);

/* ---------- pricing engine (same rule for every product) ---------- */
const optVal = (o, v) => (o.values || []).find(x => x[0] === v);
const isAttr = o => o.kind.startsWith('Attribute');
function price(pid, c) {
  const P = PRODUCTS[pid]; let attr = 0, cust = 0; const rows = [['Default price', P.base, 1]];
  for (const o of P.options) {
    const v = c[o.k];
    if (o.t === 'swatch' || o.t === 'choice') { const x = optVal(o, v); if (!x) continue; const adj = x[x.length - 1]; if (isAttr(o)) attr += adj; else cust += adj; rows.push([`${o.label} · ${x[1]}`, adj]); }
    else if (o.t === 'number') { const extra = Math.max(0, v - o.included) * o.perUnit; cust += extra; rows.push([`${o.label} · ${o.fmt(v)}`, extra]); }
    else if (o.t === 'text') { const on = !!(v || '').trim(); const a = on ? o.price : 0; cust += a; rows.push([on ? `${o.label} · “${v.trim()}”` : `${o.label} · none`, a]); }
    else if (o.t === 'file') { const a = v ? o.price : 0; cust += a; rows.push([v ? `${o.label} · added` : `${o.label} · none`, a]); }
  }
  const unit = P.base + attr + cust; rows.push(['Unit price', unit, 1]);
  return { attr, cust, unit, line: unit * c.qty, rows };
}
const textOpt = pid => PRODUCTS[pid].options.find(o => o.t === 'text');
const textValid = (pid, t) => { const o = textOpt(pid); return !o || ([...t].length <= o.max && /^[A-Za-z0-9 &·.'!\-]*$/.test(t)); };
const desc = (pid, c) => PRODUCTS[pid].options.map(o => { const v = c[o.k];
  if (o.t === 'swatch' || o.t === 'choice') { const x = optVal(o, v); return x && !(o.t === 'choice' && x[x.length - 1] === 0 && /none|no /i.test(x[1])) ? x[1] : ''; }
  if (o.t === 'number') return o.fmt(v);
  if (o.t === 'text') return (v || '').trim() ? `“${v.trim()}” in ${FONTS[c.font].n.toLowerCase()}` : 'No ' + o.label.toLowerCase();
  if (o.t === 'file') return v ? o.label + ' added' : ''; }).filter(Boolean).join(' · ');

/* ---------- state ---------- */
const CFG = Object.fromEntries(ORDER.map(k => [k, D(k)]));
let pid = 'tee', cart = [], editing = null, code = '', seq = 1;
const cfg = () => CFG[pid];
const CODES = { FIRST10: 0.10 };
const SHIP = [{ k: 'std', n: 'Standard · 5–7 days after making', adj: 0 }, { k: 'exp', n: 'Express · 2 days after making', adj: 15 }];
const by = (a, k) => a.find(x => x.k === k);

/* ---------- static content ---------- */
const split = (el, text) => { el.innerHTML = [...text].map(c => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join(''); return [...el.children]; };
const wmL = split($('#wm'), 'LINDOFLEX’');
split($('#wword'), 'MADE ON');
const PLANS = [['Free', '$0', ['Every LindoFlex feature to try', 'All option types', 'Live pricing engine']], ['Starter', 'To be set', ['Launch your store', 'Custom domain', 'Discount codes']], ['Growth', 'To be set', ['Several storefronts', 'More products', 'File upload options', 'Analytics']], ['Pro', 'To be set', ['Unlimited products', 'Priority support', 'Everything in Growth']]];
$('#pgrid').innerHTML = PLANS.map(p => `<div><h3>${p[0]}</h3><div class="p">${p[1]}</div><ul>${p[2].map(x => `<li>${x}</li>`).join('')}</ul><a class="pill ${p[0] === 'Growth' ? '' : 'ln'}" href="#builder"><span>${p[0] === 'Free' ? 'Start for free' : 'Choose ' + p[0]}</span></a></div>`).join('');
const FAQ = [
  ['What can I sell on LindoFlex?', 'Anything made or finished to order: tees and hoodies, bottles and mugs, sneakers, jewellery, prints, stationery, homeware and more. If shoppers choose options before it is made, LindoFlex can run the store for it.'],
  ['Which customisations can I offer?', 'Text (names, engraving, monograms), swatches (colours and finishes), choices (size, placement, add-ons), numbers (length or quantity with per-unit pricing) and file uploads (logos, photos), each with its own limits and validation. A product can have as many option groups as it needs.'],
  ['How is a personalised product priced?', 'You set a price on each choice once. LindoFlex calculates (Default price + Attribute adjustments + Customisations) × Quantity, then applies discounts, shipping and tax at checkout. The same rule runs in the preview, the bag, checkout and the order desk.'],
  ['Do I have to make the products myself?', 'No. Make them in your own workshop or with a production partner you choose. Every order arrives with the exact text, font, colour, placement, files and price, so whoever makes it has everything they need.'],
  ['What does Flex AI actually do?', 'Describe your store, a product or a rule in a sentence and Flex drafts it in Seller Studio for you to approve. Shoppers can describe who something is for and get a pre-filled design they can change.'],
  ['What happens if a payment fails?', 'The shopper sees why and retries. Their bag and every personalisation stay exactly as they were, so nobody re-types a name.'],
  ['Can shoppers edit an item after adding it to the bag?', 'Yes. Edit reopens the configurator with that item loaded; the preview and price update and the bag line is replaced, not duplicated.'],
  ['Are stores isolated from each other?', 'Each storefront is its own tenant. Catalog, orders and customers are scoped to the seller, and drafts never appear on the live store.'],
];
$('#faqList').innerHTML = FAQ.map(([q, a], i) => `<details ${i === 0 ? 'open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('');
$('#mq').innerHTML = Array.from({ length: 3 }, () => `<span>Made for one<i>${pv('tee', D('tee'))}</i>Sold to many<i>${pv('bottle', D('bottle'))}</i>Any product<i>${pv('sneaker', D('sneaker'))}</i>Any option<i>${pv('mug', D('mug'))}</i></span>`).join('');
$('#wkBottle').innerHTML = pv('bottle', { ...D('bottle'), finish: 'snow', text: 'James', icon: 'star' });

// menu
const menu = $('#menu');
const setMenu = on => { menu.classList.toggle('on', on); menu.setAttribute('aria-hidden', !on); $('#menuBtn').setAttribute('aria-expanded', on); };
$('#menuBtn').onclick = () => setMenu(true); $('#menuX').onclick = () => setMenu(false);
$('#menuMap').onclick = e => { e.preventDefault(); setMenu(false); setTimeout(() => $('#map').classList.add('on'), 300); };
$$('#menu nav a, #menu .ft a[href="#close"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); setMenu(false); setTimeout(() => go(a.getAttribute('href')), 350); }));
// lazy videos
const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src && v.dataset.src) v.src = v.dataset.src; if (!RM) v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '200px' });
$$('video.lazyv').forEach(v => vio.observe(v)); vio.observe($('#heroVid'));
// visitor clock
const isDay = () => { const s = subsolar(); return ll2v(s.lat, s.lon).dot(ll2v(ME.lat, ME.lon)) > 0; };
const tick = () => { const t = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); const d = isDay(); $('#clock').textContent = `${ME.city} ${t} · ${d ? 'Day' : 'Night'}`; $('#clockDot').style.background = d ? '#ffd34d' : '#9db4ff'; };
tick(); setInterval(tick, 30000);

/* ---------- any product: cards that converge into one builder ---------- */
const ANY = [['tee', -35, -20, -8, 1], ['bottle', 35, -24, 6, 1], ['sneaker', -36, 24, 5, 1], ['mug', 37, 22, -7, 1], ['locket', 0, 34, 3, .8]];
const STACK = [-7, 5, -3, 8, 0];
$('#anyCards').innerHTML = ANY.map(([k]) => `<div class="ac"><div class="pv">${pv(k, D(k))}</div><div class="mono"><span>${esc(PRODUCTS[k].store)}</span><span class="grey">${PRODUCTS[k].cat}</span></div></div>`).join('');
const CATS = ['Apparel', 'Drinkware', 'Footwear', 'Jewellery', 'Home', 'Prints', 'Stationery', 'Bags', 'Pet goods', 'Tech accessories', 'Skincare', 'Toys', 'Anything else'];
const ON5 = ['Apparel', 'Drinkware', 'Footwear', 'Jewellery', 'Home'];
$('#anyCats').innerHTML = CATS.map(c => `<span class="${ON5.includes(c) ? 'on' : ''}">${c}</span>`).join('');
const acs = $$('#anyCards .ac');

/* ---------- stores (catalog) ---------- */
const TABS = ['All', ...new Set(ORDER.map(k => PRODUCTS[k].cat))];
$('#collTabs').innerHTML = TABS.map((t, i) => `<li><button class="${i ? '' : 'on'}" data-t="${t}">${t}</button></li>`).join('');
const SHELF = [['tee', {}], ['bottle', {}], ['sneaker', {}], ['mug', {}], ['locket', {}], ['tee', { color: 'black', text: 'JAMES', font: 'serif', place: 'back' }], ['bottle', { finish: 'sage', text: 'Kevin', font: 'block', icon: 'wave' }], ['sneaker', { way: 'sand', text: 'AJ', lace: 'black' }]];
function renderProds(tab = 'All') {
  const list = SHELF.filter(([k]) => tab === 'All' || PRODUCTS[k].cat === tab);
  $('#prods').innerHTML = list.map(([k, o], i) => { const P = PRODUCTS[k], c = { ...D(k), ...o }; return `<button class="prod" data-k="${k}" data-i="${SHELF.indexOf(list[i])}"><div class="im"><i>${esc(P.store)}</i><div class="pv">${pv(k, c)}</div>${P.tag && !Object.keys(o).length ? `<em>${P.tag}</em>` : ''}</div><h3>${P.name}</h3><p>${esc(P.store)} · ${P.cat}</p><b>From ${money(P.base)}</b></button>`; }).join('');
}
renderProds();
$('#collTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#collTabs button').forEach(x => x.classList.toggle('on', x === b)); renderProds(b.dataset.t); if (G && !RM) G.from('#prods .prod', { y: 24, opacity: 0, duration: .6, ease: 'expo.out', stagger: .05 }); });
$('#prods').addEventListener('click', e => { const b = e.target.closest('.prod'); if (!b) return; const [k, o] = SHELF[+b.dataset.i]; selectProduct(k, { ...D(k), ...o }); go('#configure'); });

/* ---------- studio diagrams ---------- */
const orbit = $('#orbit'); const RINGS = [.34, .5, .68, .86];
orbit.insertAdjacentHTML('beforeend', RINGS.map(f => `<span class="rg" data-f="${f}"></span>`).join(''));
const CHIPS = [['Products', 1, 0, 1], ['Options', 2, 2.2], ['Pricing rules', 1, 3.6], ['Files', 3, 1.1], ['Orders', 2, 4.9], ['Previews', 0, 1.7], ['Discounts', 3, 3.9], ['Inventory', 0, 5.2]];
const chipEls = CHIPS.map(([t, ri, a, h]) => { const s = document.createElement('span'); s.className = 'ch' + (h ? ' hot' : ''); s.textContent = t; orbit.append(s); return { s, ri, a }; });
let orbitBoost = 0, orbitScale = 1;
function orbitFrame() {
  const w = orbit.clientWidth, h = orbit.clientHeight, R = Math.min(w, h) * orbitScale;
  $$('#orbit .rg').forEach(r => { const d = R * +r.dataset.f; r.style.width = r.style.height = d + 'px'; });
  chipEls.forEach(c => { const rr = R * RINGS[c.ri] / 2, sp = (c.ri % 2 ? -1 : 1) * (.06 + c.ri * .015) * (1 + orbitBoost); c.a += sp * .016; const x = Math.cos(c.a) * rr * (w / h > 1.2 ? 1.25 : 1), y = Math.sin(c.a) * rr * .78; c.s.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`; });
  orbitBoost *= .95;
}
const NODES = [['Chat', 18, 24], ['Email', 50, 13], ['Social', 82, 22], ['Market', 17, 76], ['POS', 83, 76], ['Agents', 50, 88]];
const chan = $('#chan'), svg = $('#chanSvg');
NODES.forEach(([t, x, y]) => chan.insertAdjacentHTML('beforeend', `<span class="nd" style="left:${x}%;top:${y}%">${t}</span>`));
chan.insertAdjacentHTML('beforeend', `<span class="nd st" style="left:50%;top:50%">Store</span>`);
let paths = [], packets = [], chanDrawn = RM;
function buildPaths() {
  const w = chan.clientWidth, h = chan.clientHeight; svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.innerHTML = NODES.map(([, x, y], i) => { const X = x / 100 * w, Y = y / 100 * h, cx = (w / 2 + X) / 2 + (i % 2 ? 40 : -40), cy = (h / 2 + Y) / 2 + (i < 3 ? 30 : -30); return `<path d="M${w / 2} ${h / 2} Q ${cx} ${cy} ${X} ${Y}" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1"/>`; }).join('') +
    NODES.map(() => `<circle r="3" fill="#fff"/><circle r="9" fill="rgba(255,255,255,.12)"/>`).join('');
  paths = [...svg.querySelectorAll('path')]; const cs = [...svg.querySelectorAll('circle')];
  packets = paths.map((p, i) => ({ p, len: p.getTotalLength(), c: cs[i * 2], g: cs[i * 2 + 1], o: i / paths.length }));
  if (!RM && G) paths.forEach(p => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = chanDrawn ? 0 : l; });
}
new ResizeObserver(buildPaths).observe(chan);
function chanFrame(t) { packets.forEach(k => { const f = ((t / 2600) + k.o) % 1, pt = k.p.getPointAtLength(f * k.len); [k.c, k.g].forEach(c => { c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); c.style.opacity = chanDrawn ? (f < .9 ? 1 : (1 - f) * 10) : 0; }); }); }
const TOASTS = [['Chat', 'Tee · “ALEX” · Alex Prints · $34'], ['Social', 'Bottle · “James” · James & Co · $46'], ['POS', 'Mug · “Haley” · Haley Makes · $22'], ['Market', "Sneaker · “KEV” · Kevin's Kicks · $132"], ['Email', 'Locket · “Alex” · Paris Lockets · $467'], ['Agents', 'Tee · “KEVIN” back print · $42']];
let ti = 0; setInterval(() => { if (RM || !chanDrawn) return; const [n, txt] = TOASTS[ti++ % TOASTS.length], node = NODES.find(x => x[0] === n), el = $('#chanToast'); el.textContent = `New order · ${txt}`; el.style.left = node[1] + '%'; el.style.top = node[2] + '%'; if (G) G.fromTo(el, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .4, yoyo: true, repeat: 1, repeatDelay: 1.6 }); }, 2600);
(function loop(t) { orbitFrame(); chanFrame(t); requestAnimationFrame(loop); })(0);

/* ---------- globe ---------- */
let globe = null;
try {
  globe = createGlobe($('#globeCanvas'), { day: 'm/earth_day.jpg', night: 'm/earth_night.jpg', spec: 'm/earth_spec.jpg', me: ME });
  new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? globe.start() : globe.stop())).observe($('#globe'));
  const pin = $('#gpin');
  globe.onframe = p => { pin.style.left = p.x + 'px'; pin.style.top = p.y + 'px'; pin.style.opacity = p.vis ? 1 : 0; };
  const lab = () => { const t = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); pin.innerHTML = `<b>You</b> · ${esc(ME.city)} · ${t} · ${isDay() ? 'Day ☀' : 'Night ☾'}`; };
  lab(); setInterval(lab, 30000);
  $('#coords').innerHTML = `X: ${ME.lon.toFixed(6)}<br>Y: ${ME.lat.toFixed(6)}<br>${esc(ME.tz)}`;
  const setMode = m => { globe.setMode(m); $$('.seg3 button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); $('#globe').classList.toggle('day', m === 'day' || (m === 'auto' && isDay())); };
  $('.seg3').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
  setMode('auto');
  $('#zIn').onclick = () => globe.zoomBy(-.5); $('#zOut').onclick = () => globe.zoomBy(.5); $('#zR').onclick = () => globe.reset();
} catch (err) { $('#gpin').textContent = 'Globe unavailable on this device'; }

/* ---------- engine formula ---------- */
const TERMS = ['(Default price', ' + ', 'Attribute adjustments', ' + ', 'Customisations)', ' × ', 'Quantity', ' − ', 'Discounts', ' + ', 'Shipping', ' + ', 'Tax', ' = ', 'the price they were promised.'];
$('#formula').innerHTML = TERMS.map(t => `<span>${t}</span>`).join('');
function renderVals() {
  const c = cfg(), p = price(pid, c), tax = Math.round(p.line * TAX * 100) / 100;
  const V = [['Default', money(PRODUCTS[pid].base)], ['Attributes', money(p.attr)], ['Customisations', money(p.cust)], ['Quantity', '× ' + c.qty], ['Discounts', money(0)], ['Shipping', 'Free'], ['Tax', money(tax)], ['Total', money(p.line + tax)]];
  $('#vals').innerHTML = V.map(([k, v]) => `<div><span class="mono grey">${k}</span><b>${v}</b></div>`).join('');
  $('#valsNote').textContent = `Values follow the ${PRODUCTS[pid].name.toLowerCase()} configured above · tax at the sample rate of 8.875%`;
}

/* ---------- 3D locket (only for the locket product) ---------- */
let L = null, stageVis = false;
try {
  L = createLocket($('#cfgCanvas'), { alpha: true, text: CFG.locket.text, yOff: 0.85, z: 16, exposure: 0.95 });
  let drag = null, spin = 0; const cv = $('#cfgCanvas');
  cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, s: spin }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (drag) { spin = drag.s + (e.clientX - drag.x) / 120; L.spinBy(spin); } });
  cv.addEventListener('pointerup', () => { drag = null; });
} catch (err) { L = null; }
const run3D = () => { if (!L) return; (stageVis && PRODUCTS[pid].three) ? L.start() : L.stop(); };
new IntersectionObserver(es => es.forEach(e => { stageVis = e.isIntersecting; run3D(); })).observe($('#stage'));

/* ---------- configurator: built from each product's option schema ---------- */
const delta = a => a ? (a > 0 ? '+' : '') + money(a) : 'Included';
function renderTabs() {
  $('#ptabs').innerHTML = ORDER.map(k => `<button type="button" data-k="${k}" aria-pressed="${k === pid}"><span class="pv">${pv(k, D(k))}</span><span>${PRODUCTS[k].name.replace(/^(Heavyweight|Insulated|Court|Stoneware|Classic) /, '')}<small>${esc(PRODUCTS[k].store)}</small></span></button>`).join('');
}
function buildOpts() {
  const P = PRODUCTS[pid];
  $('#optList').innerHTML = P.options.map(o => {
    if (o.t === 'swatch' || o.t === 'choice') return `<div class="grp"><div class="gh">${o.label}<span>${o.kind}</span></div><div class="seg" data-k="${o.k}">${o.values.map(v => `<button type="button" class="opt" data-v="${v[0]}">${o.t === 'swatch' ? `<span class="sw" style="background:${v[2]}"></span>` : ''}${v[1]}<small>${delta(v[v.length - 1])}</small></button>`).join('')}</div></div>`;
    if (o.t === 'number') return `<div class="grp row2"><div class="gh">${o.label}<span>${o.kind}</span></div><div class="stp"><button type="button" data-step="-1" data-k="${o.k}" aria-label="Less">−</button><output id="num">${o.fmt(cfg()[o.k])}</output><button type="button" data-step="1" data-k="${o.k}" aria-label="More">+</button></div></div>`;
    if (o.t === 'text') return `<div class="grp"><div class="gh">${o.label}<span>${o.kind}</span></div><label class="fld" id="txtField"><input id="txt" maxlength="${o.max + 10}" autocomplete="off" aria-label="${o.label}" aria-describedby="txtMsg"><span class="cnt" id="txtCnt"></span></label><div class="msg" id="txtMsg"></div><div class="seg" data-k="font" style="margin-top:10px">${o.fonts.map(f => `<button type="button" class="opt" data-v="${f}"><span style="font:${FONTS[f].css};font-size:16px;${FONTS[f].stretch ? 'font-stretch:112%' : ''}">Aa</span><small>${FONTS[f].n}</small></button>`).join('')}</div></div>`;
    if (o.t === 'file') return `<div class="grp"><div class="gh">${o.label}<span>${o.kind}</span></div><label class="drop" id="drop"><span class="th" id="thumb">＋</span><span><span id="dropT"></span><br><span class="mono grey" id="dropS"></span></span><input type="file" id="fileIn" accept="image/*,.pdf,.heic"><button type="button" class="x" id="fileX" hidden>Remove</button></label><div class="msg" id="fileMsg" role="status"></div></div>`;
  }).join('');
  const fi = $('#fileIn'); if (fi) {
    fi.addEventListener('change', e => setFile(e.target.files[0]));
    const dr = $('#drop');
    ['dragenter', 'dragover'].forEach(t => dr.addEventListener(t, e => { e.preventDefault(); dr.classList.add('over'); }));
    ['dragleave', 'drop'].forEach(t => dr.addEventListener(t, e => { e.preventDefault(); dr.classList.remove('over'); }));
    dr.addEventListener('drop', e => setFile(e.dataTransfer.files[0]));
    $('#fileX').onclick = e => { e.preventDefault(); cfg().file = null; fi.value = ''; $('#fileMsg').textContent = ''; update(); };
  }
  const ti = $('#txt'); if (ti) ti.addEventListener('input', e => { cfg().text = e.target.value; update(); });
}
$('#optList').addEventListener('click', e => {
  const b = e.target.closest('.opt'); if (b) { const k = b.closest('.seg').dataset.k; cfg()[k] = b.dataset.v; update(); return; }
  const s = e.target.closest('[data-step]'); if (s) { const o = PRODUCTS[pid].options.find(x => x.k === s.dataset.k); const c = cfg(); c[o.k] = Math.min(o.max, Math.max(o.min, +(c[o.k] + o.step * +s.dataset.step).toFixed(1))); update(); }
});
$('#ptabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b && b.dataset.k !== pid) selectProduct(b.dataset.k); });
$('#qMinus').onclick = () => { cfg().qty = Math.max(1, cfg().qty - 1); update(); };
$('#qPlus').onclick = () => { cfg().qty = Math.min(20, cfg().qty + 1); update(); };

function setFile(f) {
  const msg = $('#fileMsg'), o = PRODUCTS[pid].options.find(x => x.t === 'file'); if (!f || !msg || !o) return;
  const okT = /^image\/(jpeg|png)$/.test(f.type), okS = f.size <= 5 * 1024 * 1024;
  if (!okT || !okS) { const ext = (f.name.split('.').pop() || 'This').toUpperCase(); msg.className = 'msg err'; msg.textContent = !okT ? `${ext} files can't be used for the ${o.label.toLowerCase()}. Use a JPG or PNG.` : `That file is ${(f.size / 1048576).toFixed(1)} MB. The limit is 5 MB.`; return; }
  const rd = new FileReader(); rd.onload = () => { cfg().file = { name: f.name, url: rd.result }; msg.className = 'msg ok'; msg.textContent = `${o.label} added. Checked at 300 dpi before production.`; update(); }; rd.readAsDataURL(f);
}

function selectProduct(k, preset) {
  editing = null;
  pid = k; if (preset) CFG[k] = preset;
  $('#aiMsg').textContent = '';
  renderTabs(); buildOpts(); update(true);
  if (G && !RM) { G.fromTo('#stageSvg', { opacity: 0, scale: .94 }, { opacity: 1, scale: 1, duration: .7, ease: 'expo.out' }); G.from('#optList .grp', { y: 14, opacity: 0, duration: .5, ease: 'expo.out', stagger: .04 }); }
}

let shown = 0;
function update(swap) {
  const P = PRODUCTS[pid], c = cfg(), p = price(pid, c);
  // option states
  $$('#optList .seg').forEach(sg => { const k = sg.dataset.k; sg.querySelectorAll('.opt').forEach(b => { b.setAttribute('aria-pressed', c[k] === b.dataset.v); const so = k !== 'font' && soldOut(pid, { ...c, [k]: b.dataset.v }) && c[k] !== b.dataset.v; b.classList.toggle('oosx', so); b.title = so ? 'Sold out with your other choices' : ''; }); });
  const num = P.options.find(o => o.t === 'number'); if (num) $('#num').textContent = num.fmt(c[num.k]);
  $('#qOut').textContent = c.qty;
  const to = textOpt(pid);
  let tv = true;
  if (to) {
    const ti = $('#txt'); if (ti.value !== c.text) ti.value = c.text;
    tv = textValid(pid, c.text); const len = [...c.text].length;
    $('#txtCnt').textContent = `${len}/${to.max}`; $('#txtField').classList.toggle('bad', !tv);
    const m = $('#txtMsg'); m.className = 'msg' + (tv ? '' : ' err');
    m.textContent = tv ? '' : (len > to.max ? `That's ${len} characters. ${to.label} fits ${to.max} — try a shorter name or initials.` : "Use letters, numbers, spaces and & · . ' - ! only.");
  }
  const fo = P.options.find(o => o.t === 'file');
  if (fo) {
    $('#thumb').style.backgroundImage = c.file ? `url(${c.file.url})` : ''; $('#thumb').textContent = c.file ? '' : '＋';
    $('#dropT').textContent = c.file ? c.file.name : `Add ${/^[aeiou]/i.test(fo.label) ? 'an' : 'a'} ${fo.label.toLowerCase()}`;
    $('#dropS').textContent = c.file ? `Added · +${money(fo.price)}` : 'Drop a file or choose one';
    $('#fileX').hidden = !c.file;
  }
  // stage
  const three = !!(P.three && L);
  $('#stage').classList.toggle('three', three);
  $('#stageTag').textContent = three ? 'Drag to turn · live' : 'Live preview';
  $('#stageStore').textContent = P.store;
  if (three) { L.setMetal(c.metal); L.setFont(c.font); L.setText([...c.text].slice(0, to.max).join('')); L.setSize({ petite: .86, classic: 1, grand: 1.12 }[c.lsize]); }
  $('#stageSvg').innerHTML = render(pid, { ...c, text: tv ? c.text : [...c.text].slice(0, to.max).join('') }, { id: 'stg' });
  const sw = P.options.find(o => o.t === 'swatch'); $('#stageName').textContent = `${optVal(sw, c[sw.k])[1]} · ${P.name}`;
  run3D();
  const o = soldOut(pid, c); $('#oos').classList.toggle('on', o); $('#oos').textContent = o ? soldOutMsg(pid) : '';
  // summary
  $('#sumName').textContent = P.name; $('#sumBy').textContent = `Sold by ${P.store} · sample store`;
  $('#billRows').innerHTML = p.rows.map(([k, v, f]) => `<div class="row"><span>${esc(k)}</span><span>${v === 0 && !f ? 'Included' : money(v)}</span></div>`).join('');
  const add = $('#addBtn'); add.disabled = !tv || o;
  add.textContent = o ? 'Sold out in this combination' : !tv ? `Fix the ${to.label.toLowerCase()} to continue` : editing ? 'Update line in bag' : 'Add to bag — ' + money(p.line);
  tween(p.line, swap); renderVals();
}
function tween(to, now) {
  const set = v => { shown = v; $('#lineTot').textContent = money(v); $('#stagePx').textContent = money(v); };
  if (RM || !G || !shown || now) return set(to);
  const o = { v: shown }; G.to(o, { v: to, duration: .5, ease: 'power3.out', overwrite: true, onUpdate: () => set(Math.round(o.v * 100) / 100) });
}

/* ---------- AI assist (prototype heuristics) ---------- */
const PWORDS = [['tee', /\b(tee|t-?shirt|shirt|hoodie|top)\b/], ['bottle', /\b(bottle|flask|water)\b/], ['sneaker', /\b(sneakers?|shoes?|trainers?|kicks)\b/], ['mug', /\b(mugs?|cups?|coffee|tea)\b/], ['locket', /\b(locket|necklace|pendant|jewell?ery)\b/]];
const REL = [[/\b(mum|mom|mother|mama)\b/, 'Mum'], [/\b(dad|father|papa)\b/, 'Dad'], [/\b(nan|nana|grandma|granny)\b/, 'Nana'], [/\b(grandpa|grandad)\b/, 'Grandpa']];
const STOP = new Set(['I', 'A', 'An', 'The', 'My', 'For', 'Birthday', 'Christmas', 'Something', 'Gift', 'Make', 'Me', 'Her', 'His', 'Our', 'Happy', 'Anniversary', 'Wedding', 'Mothers', 'Fathers', 'Day']);
$('#aiForm').addEventListener('submit', e => {
  e.preventDefault(); const raw = $('#aiIn').value.trim(); const q = raw.toLowerCase(); if (!raw) { $('#aiIn').focus(); return; }
  const target = (PWORDS.find(([, r]) => r.test(q)) || [pid])[0];
  const names = raw.split(/[^A-Za-z']+/).filter(w => /^[A-Z][a-z']{1,}$/.test(w) && !STOP.has(w));
  let name = names[names.length - 1] || (REL.find(([r]) => r.test(q)) || [])[1] || '';
  const num = (q.match(/\b(\d{1,3})(?:st|nd|rd|th)?\b/) || [])[1];
  const c = D(target); const o = textOpt(target);
  if (target === 'tee') { c.text = (name || 'ALEX').toUpperCase(); c.font = 'block'; if (/\bback\b/.test(q)) c.place = 'back'; if (/black|dark/.test(q)) c.color = 'black'; }
  if (target === 'bottle') { c.text = name || 'James'; c.font = 'script'; c.icon = /hik|mountain|climb|outdoor|trail/.test(q) ? 'peak' : /sea|beach|surf|swim|sail/.test(q) ? 'wave' : 'star'; c.box = /gift|birthday|present/.test(q) ? 'yes' : 'no'; }
  if (target === 'sneaker') { c.text = (name || 'KEV').slice(0, 3).toUpperCase(); c.font = 'block'; }
  if (target === 'mug') { c.text = name || 'Haley'; c.font = 'serif'; if (/two|pair|couple/.test(q)) c.set = 'two'; }
  if (target === 'locket') { c.text = (name || 'Alex') + (num ? ` · ${num}` : ''); c.font = 'script'; if (/mum|mom|nan|grand/.test(q)) c.metal = 'rose'; }
  if (num && (target === 'tee' || target === 'mug') && [...`${c.text} ${num}`].length <= o.max) c.text = `${c.text} ${num}`;
  c.text = [...c.text].slice(0, o.max).join('');
  selectProduct(target, c);
  const P = PRODUCTS[target];
  $('#aiMsg').textContent = `✦ ${P.name} from ${P.store}, “${c.text}” in ${FONTS[c.font].n.toLowerCase()}${target !== pid ? '' : ''}. Change anything — the price follows. (Prototype suggestion)`;
});

/* ---------- seller option builder ---------- */
const TG = [['eng', 'Name engraving', 'Text · max 12 · +$8', 8], ['finish', 'Colour finishes', 'Swatch · 4 finishes', 0], ['cap', 'Capacity', 'Choice · priced per size', 6], ['icon', 'Icon', 'Choice · +$4', 4], ['logo', 'Logo upload', 'File · JPG/PNG · +$10', 0], ['box', 'Gift box', 'Choice · +$5', 5]];
const SLOT = {
  eng: `<div class="lb"><span>Engraving</span><span>+$8.00</span></div><div class="tx">James</div><div class="chips" style="margin-top:8px"><b class="on">Script</b><b>Serif</b><b>Block</b></div>`,
  finish: `<div class="lb"><span>Finish · Brushed steel</span><span>+$4.00</span></div><div class="dots"><i style="background:#232325"></i><i class="on" style="background:#b9bcc0"></i><i style="background:#f1f0ec"></i><i style="background:#93a38c"></i></div>`,
  cap: `<div class="lb"><span>Capacity</span><span>+$6.00</span></div><div class="chips"><b>500 ml</b><b class="on">750 ml</b><b>1 L +$10</b></div>`,
  icon: `<div class="lb"><span>Icon</span><span>+$4.00</span></div><div class="chips"><b>None</b><b class="on">Mountain</b><b>Wave</b><b>Star</b></div>`,
  logo: `<div class="lb"><span>Logo upload</span><span>+$10.00 if added</span></div><div style="border:1px dashed #8c8c8c;padding:10px;font-size:13px;color:#555">Drop a JPG or PNG · 5 MB max</div>`,
  box: `<div class="lb"><span>Gift box</span><span>+$5.00</span></div><div class="chips"><b>No box</b><b class="on">Kraft gift box</b></div>`,
};
const tgOn = new Set(); let tgTouched = false;
$('#tgl').innerHTML = TG.map(([k, n, s]) => `<li><button type="button" data-k="${k}" aria-pressed="false"><span>${n}</span><small>${s}</small><span class="sw2" aria-hidden="true"></span></button></li>`).join('');
$('#ppSlots').innerHTML = TG.map(([k]) => `<div class="slot" data-k="${k}"><div><div class="in">${SLOT[k]}</div></div></div>`).join('');
const ppCfg = () => ({ ...D('bottle'), finish: tgOn.has('finish') ? 'steel' : 'matte', cap: tgOn.has('cap') ? '750' : '500', text: tgOn.has('eng') ? 'James' : '', font: 'script', icon: tgOn.has('icon') ? 'peak' : 'none', box: tgOn.has('box') ? 'yes' : 'no', file: null });
function renderPP(k) {
  $$('#tgl button').forEach(b => b.setAttribute('aria-pressed', tgOn.has(b.dataset.k)));
  $$('#ppSlots .slot').forEach(s => s.classList.toggle('on', tgOn.has(s.dataset.k)));
  $('#ppSvg').innerHTML = pv('bottle', ppCfg());
  $('#ppPr').textContent = money(price('bottle', ppCfg()).unit);
  $('#ppCount').textContent = `${tgOn.size} option${tgOn.size === 1 ? '' : 's'} live`;
  if (k && tgOn.has(k)) { const s = $(`#ppSlots .slot[data-k="${k}"]`); s.classList.add('glow'); setTimeout(() => s.classList.remove('glow'), 1300); }
}
const toggleTg = (k, on = !tgOn.has(k)) => { on ? tgOn.add(k) : tgOn.delete(k); renderPP(k); };
$('#tgl').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; tgTouched = true; toggleTg(b.dataset.k); });
$('#ppBuy').onclick = () => { selectProduct('bottle', ppCfg()); go('#configure'); toast("James & Co's page, opened in the configurator"); };
renderPP();
const autoBuild = () => { if (tgTouched) return; ['eng', 'icon', 'box'].forEach((k, i) => setTimeout(() => { if (!tgTouched) toggleTg(k, true); }, RM ? 0 : 500 + i * 900)); };
new IntersectionObserver((es, ob) => es.forEach(e => { if (e.isIntersecting) { autoBuild(); ob.disconnect(); } }), { threshold: .35 }).observe($('#pp'));

/* ---------- launch: timer-driven steps ---------- */
const LC = [['Describe your shop', 'Write one sentence, like “custom name bottles for hikers”. Flex AI drafts the store, products and options for you to approve.', 'm/store.mp4', 'Storefront drafted from one sentence'],
  ['Shape every option', 'Add names, colours, sizes, uploads and add-ons. Set the limits and prices once; the preview and price follow every choice.', 'm/maker.mp4', 'Options, limits and prices, per product'],
  ['Sell everywhere', 'Your store, social, chat and AI agents all run the same configurator and checkout.', 'm/ai.mp4', 'Personalised and paid for in chat'],
  ['Make it and ship it', 'Every order lands on the desk with the exact spec: text, font, colour, files and the price paid.', 'm/hero.mp4', 'Orders arrive ready to make']];
$('#lcList').innerHTML = LC.map(([t, p], i) => `<li class="${i ? '' : 'on'}"><button type="button" data-i="${i}"><div class="t"><span class="mono">0${i + 1}</span><span>${t}</span></div><p>${p}</p><div class="pb"><i></i></div></button></li>`).join('');
$('#lcFr').insertAdjacentHTML('afterbegin', LC.map(([, , src], i) => `<video muted playsinline preload="none" data-src="${src}" class="${i ? '' : 'on'}"></video>`).join(''));
const lcV = $$('#lcFr video'), lcLi = $$('#lcList li'), lcBar = $$('#lcList .pb i');
let lcI = 0, lcT = 0, lcVis = false, lcLast = 0; const LCD = 6000;
function lcSet(i) {
  lcI = i; lcT = 0; lcLi.forEach((l, j) => l.classList.toggle('on', j === i)); lcBar.forEach((b, j) => b.style.transform = `scaleX(${j < i ? 1 : 0})`);
  lcV.forEach((v, j) => { v.classList.toggle('on', j === i); if (j === i) { if (!v.src) v.src = v.dataset.src; v.currentTime = 0; if (lcVis && !RM) v.play().catch(() => {}); } else v.pause(); });
  $('#lcCap').textContent = LC[i][3];
}
$('#lcList').addEventListener('click', e => { const b = e.target.closest('button'); if (b) lcSet(+b.dataset.i); });
lcSet(0);
new IntersectionObserver(es => es.forEach(e => { lcVis = e.isIntersecting; const v = lcV[lcI]; if (lcVis) { if (!v.src) v.src = v.dataset.src; if (!RM) v.play().catch(() => {}); } else v.pause(); })).observe($('#launch'));
(function lcLoop(t) { const dt = Math.min(100, t - lcLast); lcLast = t; if (lcVis && !RM) { lcT += dt; lcBar[lcI].style.transform = `scaleX(${Math.min(1, lcT / LCD)})`; if (lcT >= LCD) lcSet((lcI + 1) % LC.length); } requestAnimationFrame(lcLoop); })(0);

/* ---------- growth: chart + drifting orders ---------- */
const GD = [38, 52, 49, 71, 88, 84, 112, 139, 131, 168, 204, 247], MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
let chartLine = null, chartLen = 0, chartDot = null, chartP = RM ? 1 : 0;
function buildChart() {
  const s = $('#chartSvg'), w = s.clientWidth, h = s.clientHeight, max = 280, pad = 24;
  if (w < 4 || h < 4) return; // section not shown on this page
  const X = i => i / (GD.length - 1) * (w - 2) + 1, Y = v => h - v / max * (h - pad);
  const d = GD.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(' ');
  s.setAttribute('viewBox', `0 0 ${w} ${h}`);
  s.innerHTML = `<defs><linearGradient id="gwFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".09"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><clipPath id="gwClip"><rect id="gwRect" x="0" y="0" width="0" height="${h}"/></clipPath></defs>` +
    [.25, .5, .75].map(f => `<line class="gl" x1="0" x2="${w}" y1="${(h * f).toFixed(1)}" y2="${(h * f).toFixed(1)}"/>`).join('') +
    `<path class="ar" clip-path="url(#gwClip)" d="${d} L${X(GD.length - 1)} ${h} L${X(0)} ${h} Z"/><path class="ln" d="${d}"/>` +
    MO.map((m, i) => `<text x="${X(i)}" y="${h + 18}" text-anchor="${i === 0 ? 'start' : i === 11 ? 'end' : 'middle'}" font-family="IBM Plex Mono, monospace" font-size="10" fill="#8c8c8c">${m.toUpperCase()}</text>`).join('') +
    `<circle class="dot" r="5" cx="${X(0)}" cy="${Y(GD[0])}"/>`;
  chartLine = s.querySelector('.ln'); chartLen = chartLine.getTotalLength(); chartDot = s.querySelector('.dot');
  chartLine.style.strokeDasharray = chartLen; drawChart(chartP);
}
function drawChart(p) {
  chartP = p; if (!chartLine) return; chartLine.style.strokeDashoffset = chartLen * (1 - p);
  const pt = chartLine.getPointAtLength(chartLen * p); chartDot.setAttribute('cx', pt.x); chartDot.setAttribute('cy', pt.y);
  $('#gwRect').setAttribute('width', pt.x);
  $('#chartN').textContent = Math.round(GD[Math.min(11, Math.round(p * 11))] * (p < 1 ? .9 + p * .1 : 1));
}
new ResizeObserver(buildChart).observe($('#chart'));
const ORD = [['tee', 'Alex', {}, 'Bone · M · front', 'London'], ['bottle', 'James', {}, 'Matte · 750 ml', 'Austin'], ['sneaker', 'KEV', {}, 'Chalk · US 9', 'Toronto'], ['mug', 'Haley', {}, 'Cream glaze', 'Mumbai'], ['locket', 'Alex', {}, 'Yellow gold · 18 in', 'Paris'],
  ['tee', 'JAMES', { color: 'black', place: 'back' }, 'Black · L · back', 'Chicago'], ['bottle', 'Haley', { finish: 'sage', icon: 'wave' }, 'Sage · 1 L', 'Berlin'], ['mug', 'James', { glaze: 'ink' }, 'Ink · pair', 'Dubai'], ['sneaker', 'KH', { way: 'sand' }, 'Sand · US 7', 'Madrid'],
  ['tee', 'HALEY', { color: 'sage' }, 'Sage · S', 'Tokyo'], ['bottle', 'Kevin', { finish: 'snow' }, 'Snow · 500 ml', 'Sydney'], ['locket', 'Kevin', { metal: 'rose' }, 'Rose gold · 20 in', 'Mexico City']];
const ocard = ([k, n, o, d, city]) => { const c = { ...D(k), ...o, text: n }; return `<div class="oc"><div class="pv">${pv(k, c)}</div><div><b>${esc(n.charAt(0) + n.slice(1).toLowerCase())} · ${PRODUCTS[k].name.split(' ').pop()}</b><small>${esc(d)} · ${city}</small></div><em>${money(price(k, c).unit)}</em></div>`; };
const half = (a) => a.map(ocard).join('');
$('#drift').innerHTML = `<div class="rw">${half(ORD.slice(0, 6))}${half(ORD.slice(0, 6))}</div><div class="rw r2">${half(ORD.slice(6))}${half(ORD.slice(6))}</div>`;

/* ---------- features: sticky side menu ---------- */
const FE = [
  ['storefront', 'Storefront', 'Your store, built around what you sell.', 'Describe the store in a sentence or start from a theme. Products, collections and pages are drafted for you, on your own domain.', [['Setup', 'From one sentence, or from scratch'], ['Domain', 'yourname.lindoflex.store or your own'], ['Stores', 'Run several storefronts from one account']], 'm/laptop.webp', 'Seller setting up a store at a laptop'],
  ['configurator', 'Configurator', 'Any customisation a product needs.', 'Every product gets a live preview and an option set you control. Add as many option groups as the product needs, each with its own limits.', null, null, null, ['Text', 'Swatch', 'Choice', 'Number', 'File upload', 'Add-on', 'AI suggest']],
  ['pricing', 'Pricing', 'Prices that follow every choice.', 'Set a price on each option once. The same rule runs in the preview, the bag, checkout and the order desk, so nobody is surprised.', [['Formula', '(Default + Attributes + Customisations) × Qty'], ['Offers', 'Discount codes and automatic offers'], ['Tax', 'Calculated at checkout']]],
  ['checkout', 'Checkout', 'Checkout that keeps every detail.', 'Guests or accounts, saved designs, and payment retries that never lose a personalisation.', [['Accounts', 'Guest checkout or sign-in link'], ['Payments', 'Cards and wallets through your payment provider'], ['Failures', 'Retry without re-entering anything']]],
  ['orders', 'Order desk', 'Orders that arrive ready to make.', 'Each order carries a frozen snapshot: text, font, colour, placement, files and the price paid. Make it in your workshop or send it to a production partner you choose.', [['Snapshot', 'Locked at checkout, never edited after'], ['Proofs', 'Send a photo before it ships'], ['Status', 'Placed · Making · Personalising · Shipped']], 'm/maker2.webp', 'Maker holding a finished piece'],
  ['growth', 'Growth', 'Tools to sell the next one.', 'AI-drafted product copy, sharing to social and email, and analytics on which options sell best.', [['Copy', 'Product pages drafted by Flex AI'], ['Channels', 'Store, social, chat, email and counter'], ['Insights', 'Top options, names and colours by store']]],
];
$('#feNav').innerHTML = FE.map(([k, n], i) => `<li><a href="#fe-${k}" class="${i ? '' : 'on'}"><span class="mono">0${i + 1}</span>${n}</a></li>`).join('');
$('#feBody').innerHTML = FE.map(([k, n, h, p, dl, img, alt, types]) => `<article id="fe-${k}"><span class="mono grey">${n}</span><h3>${h}</h3><p>${p}</p>${types ? `<div class="types">${types.map(t => `<span>${t}</span>`).join('')}</div>` : ''}${dl ? `<dl>${dl.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>` : ''}${img ? `<figure><img src="${img}" alt="${alt}" loading="lazy"></figure>` : ''}</article>`).join('');
const feIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$('#feNav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
$$('#feBody article').forEach(a => feIO.observe(a));

/* ---------- bag ---------- */
const drawer = $('#drawer'), scrim = $('#scrim');
function openDrawer(on = true) { drawer.classList.toggle('on', on); drawer.setAttribute('aria-hidden', !on); scrim.classList.toggle('on', on || $('#ck').classList.contains('on')); if (on) $('#drawerX').focus(); }
$('#bagBtn').onclick = () => openDrawer(true); $('#drawerX').onclick = () => openDrawer(false);
scrim.onclick = () => { openDrawer(false); closeCk(); };
addEventListener('keydown', e => { if (e.key === 'Escape') { openDrawer(false); closeCk(); $('#map').classList.remove('on'); setMenu(false); } });
const thumb = l => `background-image:url("${svgURL(l.pid, l.cfg, 'b' + l.id)}")`;
const totals = (ship = 'std') => { const sub = cart.reduce((a, l) => a + price(l.pid, l.cfg).line, 0), disc = CODES[code] ? Math.round(sub * CODES[code] * 100) / 100 : 0, sh = cart.length ? by(SHIP, ship).adj : 0, tax = Math.round((sub - disc) * TAX * 100) / 100; return { sub, disc, sh, tax, total: sub - disc + sh + tax }; };
const lineHTML = (l, acts) => `<div class="line"><div class="th" style='${thumb(l)}'></div><div><div class="nm">${PRODUCTS[l.pid].name} × ${l.cfg.qty}</div><div class="st3">${esc(PRODUCTS[l.pid].store)}</div><div class="cf">${esc(desc(l.pid, l.cfg))}</div>${acts ? `<div class="acts"><button data-ed="${l.id}">Edit</button><button data-rm="${l.id}">Remove</button></div>` : ''}</div><div class="pr">${money(price(l.pid, l.cfg).line)}</div></div>`;
function renderBag() {
  const n = cart.reduce((a, l) => a + l.cfg.qty, 0); const b = $('#bagCount'); b.textContent = n; b.classList.toggle('on', n > 0);
  if (!cart.length) { $('#lines').innerHTML = `<div class="empty"><h4>Nothin’ here<br>yet.</h4><p>Personalised pieces wait here exactly as you designed them.</p><a class="pill" href="#configure" id="emptyCta">Design something <span>→</span></a></div>`; $('#emptyCta').onclick = e => { e.preventDefault(); openDrawer(false); go('#configure'); }; $('#dfoot').innerHTML = ''; return; }
  $('#lines').innerHTML = cart.map(l => lineHTML(l, true)).join('');
  const t = totals();
  $('#dfoot').innerHTML = `<form class="disc" id="discF"><input id="discIn" placeholder="Discount code" value="${esc(code)}" aria-label="Discount code"><button type="submit">Apply</button></form><div class="msg ${code ? 'ok' : ''}" id="discMsg">${code ? `${code} applied · 10% off` : 'Try FIRST10'}</div>
  <div class="row"><span>Subtotal</span><span>${money(t.sub)}</span></div>${t.disc ? `<div class="row"><span>Discount</span><span>${money(-t.disc)}</span></div>` : ''}<div class="row" style="color:#71717a"><span>Shipping and tax</span><span>At checkout</span></div><div class="row big"><span>Estimated total</span><span>${money(t.sub - t.disc)}</span></div><button class="pill" id="toCk">Check out</button>`;
  $('#discF').onsubmit = e => { e.preventDefault(); const v = $('#discIn').value.trim().toUpperCase(); if (CODES[v]) { code = v; renderBag(); } else { const m = $('#discMsg'); m.className = 'msg err'; m.textContent = v ? `“${v}” isn't a valid code.` : 'Enter a code.'; } };
  $('#toCk').onclick = () => { openDrawer(false); openCk(0); };
}
$('#lines').addEventListener('click', e => {
  const ed = e.target.dataset.ed, rm = e.target.dataset.rm;
  if (ed) { const l = cart.find(x => x.id == ed); openDrawer(false); selectProduct(l.pid, structuredClone(l.cfg)); editing = l.id; update(true); go('#configure'); toast('Editing this item — changes update your bag.'); }
  if (rm) { const i = cart.findIndex(x => x.id == rm), keep = { l: cart[i], i }; cart.splice(i, 1); renderBag(); toast('Removed from bag', () => { cart.splice(keep.i, 0, keep.l); renderBag(); }); }
});
$('#addBtn').onclick = () => {
  if ($('#addBtn').disabled) return;
  if (editing) { const l = cart.find(x => x.id === editing); if (l) { l.pid = pid; l.cfg = structuredClone(cfg()); } editing = null; renderBag(); update(true); toast('Item updated'); openDrawer(true); return; }
  cart.push({ id: seq++, pid, cfg: structuredClone(cfg()) }); fly(); renderBag(); setTimeout(() => openDrawer(true), RM ? 0 : 620);
};
function fly() {
  if (RM || !G) return; const a = $('#addBtn').getBoundingClientRect(), b = $('#bagBtn').getBoundingClientRect();
  const d = document.createElement('div'); d.className = 'fly'; document.body.append(d);
  G.set(d, { x: a.left + a.width / 2, y: a.top + a.height / 2 });
  G.to(d, { duration: .6, ease: 'power2.in', x: b.left + b.width / 2 - 8, y: b.top + b.height / 2 - 8, scale: .5, onComplete: () => { d.remove(); G.fromTo('#bagBtn', { scale: 1.3 }, { scale: 1, duration: .5, ease: 'elastic.out(1,.4)' }); } });
}
let tt; function toast(msg, undo) { $('#toastT').textContent = msg; const b = $('#toastB'); b.hidden = !undo; b.onclick = () => { undo && undo(); $('#toast').classList.remove('on'); }; $('#toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('#toast').classList.remove('on'), 4200); }

/* ---------- checkout ---------- */
let ck = { step: 0, mode: 'guest', email: '', name: '', addr: '', city: '', zip: '', ship: 'std', decline: false, err: '', lockedAt: null, order: null };
const STEPS = ['Contact', 'Delivery', 'Review', 'Payment'];
const validEmail = s => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
function openCk(step) { if (!cart.length && step < 4) { toast('Your bag is empty'); return; } ck.step = step; ck.err = ''; $('#ck').classList.add('on'); scrim.classList.add('on'); renderCk(); }
function closeCk() { $('#ck').classList.remove('on'); if (!drawer.classList.contains('on')) scrim.classList.remove('on'); }
function side() { const t = totals(ck.ship);
  return `<h4>Order summary</h4>${cart.map(l => `<div class="ln"><div class="th" style='${thumb(l)}'></div><span>${PRODUCTS[l.pid].name} × ${l.cfg.qty}<small>${esc(PRODUCTS[l.pid].store)} · ${esc(desc(l.pid, l.cfg))}</small></span><span>${money(price(l.pid, l.cfg).line)}</span></div>`).join('')}
  <div style="margin-top:10px"><div class="row"><span>Subtotal</span><span>${money(t.sub)}</span></div>${t.disc ? `<div class="row"><span>Discount ${esc(code)}</span><span>${money(-t.disc)}</span></div>` : ''}<div class="row"><span>Shipping</span><span>${t.sh ? money(t.sh) : 'Free'}</span></div><div class="row"><span>Estimated tax</span><span>${money(t.tax)}</span></div><div class="row tot"><span>Total</span><span>USD ${money(t.total)}</span></div></div>
  <div class="lock">${ck.lockedAt ? `Prices and personalisation locked at ${ck.lockedAt}. This snapshot is what the maker receives.` : 'Shipping and tax update as you go.'}</div>`; }
const bar = () => `<div class="steps2">${STEPS.map((s, i) => `<span class="${i === ck.step ? 'on' : i < ck.step ? 'done' : ''}">0${i + 1} ${s}</span>`).join('')}<span style="flex:1"></span><button class="xbtn" id="ckX" aria-label="Close checkout">Close ✕</button></div>`;
function renderCk() {
  const m = $('#ckMain'); $('#ckSide').innerHTML = side(); const v = id => $('#' + id).value.trim();
  if (ck.step === 0) {
    m.innerHTML = bar() + `<h3>Contact</h3><p class="sub">Check out as a guest, or sign in to keep your designs.</p><div class="tabs"><button id="tG" aria-pressed="${ck.mode === 'guest'}">Continue as guest</button><button id="tA" aria-pressed="${ck.mode === 'acct'}">Sign in or create account</button></div>
    <div class="fl ${ck.err ? 'bad' : ''}"><label for="cEmail">Email</label><input id="cEmail" type="email" inputmode="email" autocomplete="email" value="${esc(ck.email)}" placeholder="name@example.com"><p class="msg">${esc(ck.err)}</p></div>
    ${ck.mode === 'acct' ? '<p class="sub">We\'ll email a one-time sign-in link. In this prototype you continue straight away.</p>' : ''}
    <div class="nav2"><button class="ghost" id="bkBag">‹ Return to bag</button><button class="pill" id="nx">${ck.mode === 'acct' ? 'Send link and continue' : 'Continue to delivery'}</button></div>`;
    $('#tG').onclick = () => { ck.mode = 'guest'; ck.email = v('cEmail'); renderCk(); }; $('#tA').onclick = () => { ck.mode = 'acct'; ck.email = v('cEmail'); renderCk(); };
    $('#bkBag').onclick = () => { closeCk(); openDrawer(true); };
    $('#nx').onclick = () => { ck.email = v('cEmail'); if (!validEmail(ck.email)) { ck.err = ck.email ? `Enter a valid email, like name@example.com.` : 'Enter an email to continue.'; renderCk(); $('#cEmail').focus(); return; } ck.err = ''; ck.step = 1; renderCk(); };
  } else if (ck.step === 1) {
    m.innerHTML = bar() + `<h3>Delivery</h3><p class="sub">Each item is made to order. Making takes 2–5 days before it ships.</p>
    <div class="fl"><label for="dN">Full name</label><input id="dN" autocomplete="name" value="${esc(ck.name)}"></div><div class="fl"><label for="dA">Address</label><input id="dA" autocomplete="street-address" value="${esc(ck.addr)}"></div>
    <div class="two"><div class="fl"><label for="dC">City</label><input id="dC" autocomplete="address-level2" value="${esc(ck.city)}"></div><div class="fl"><label for="dZ">ZIP code</label><input id="dZ" autocomplete="postal-code" value="${esc(ck.zip)}"></div></div>
    <label class="fl" style="margin:0"><span style="font-size:12px;color:#71717a">Shipping method</span></label><div class="ship" id="shipSeg">${SHIP.map(s => `<button type="button" data-k="${s.k}" aria-pressed="${ck.ship === s.k}"><span>${s.n}</span><span>${s.adj ? money(s.adj) : 'Free'}</span></button>`).join('')}</div>
    <p class="msg" style="color:#b91c1c;font-size:12px">${esc(ck.err)}</p><div class="nav2"><button class="ghost" id="bk">‹ Return to contact</button><button class="pill" id="nx">Review order</button></div>`;
    const save = () => { ck.name = v('dN'); ck.addr = v('dA'); ck.city = v('dC'); ck.zip = v('dZ'); };
    $('#shipSeg').onclick = e => { const b = e.target.closest('button'); if (!b) return; save(); ck.ship = b.dataset.k; renderCk(); };
    $('#bk').onclick = () => { save(); ck.step = 0; renderCk(); };
    $('#nx').onclick = () => { save(); if (!ck.name || !ck.addr || !ck.city || !ck.zip) { ck.err = 'Add your name and full address so the courier can find you.'; renderCk(); return; } ck.err = ''; ck.lockedAt = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); ck.step = 2; renderCk(); };
  } else if (ck.step === 2) {
    m.innerHTML = bar() + `<h3>Review</h3><p class="sub">Names and text are made exactly as written. Change anything before you pay.</p>
    ${cart.map(l => lineHTML(l, false)).join('')}
    <p class="sub" style="margin-top:12px">Ship to ${esc(ck.name)}, ${esc(ck.addr)}, ${esc(ck.city)} ${esc(ck.zip)} · receipt to ${esc(ck.email)}</p>
    <div class="nav2"><button class="ghost" id="bk">‹ Edit bag</button><button class="pill" id="nx">Continue to payment</button></div>`;
    $('#bk').onclick = () => { closeCk(); openDrawer(true); }; $('#nx').onclick = () => { ck.step = 3; renderCk(); };
  } else if (ck.step === 3) {
    const t = totals(ck.ship);
    m.innerHTML = bar() + `<h3>Payment</h3><p class="sub">All transactions are secure and encrypted by the payment provider.</p>
    ${ck.err ? `<div class="alert" role="alert"><b>Your payment didn't go through.</b> Your bag and every personalisation are saved — try again or use another method.</div>` : ''}
    <div class="paybox"><span style="font-size:12px;color:#71717a">Payment provider element</span><div class="ph"></div><div class="two"><div class="ph"></div><div class="ph"></div></div></div>
    <label class="sim"><input type="checkbox" id="dec" ${ck.decline ? 'checked' : ''}> Simulate a declined payment</label>
    <div class="nav2"><button class="ghost" id="bk">‹ Return to review</button><button class="pill" id="pay">${ck.err ? 'Retry' : 'Pay now'} · ${money(t.total)}</button></div>`;
    $('#dec').onchange = e => { ck.decline = e.target.checked; };
    $('#bk').onclick = () => { ck.step = 2; ck.err = ''; renderCk(); };
    $('#pay').onclick = () => { const b = $('#pay'); b.disabled = true; b.textContent = 'Processing…'; setTimeout(() => { if (ck.decline) { ck.err = 'declined'; renderCk(); } else { ck.err = ''; ck.order = { id: 'LF-' + (24817 + seq), total: t.total, n: new Set(cart.map(l => PRODUCTS[l.pid].store)).size }; ck.step = 4; renderCk(); } }, 1100); };
  } else {
    m.innerHTML = `<div class="steps2"><span class="on">Paid ✓</span><span style="flex:1"></span><button class="xbtn" id="ckX" aria-label="Close">Close ✕</button></div>
    <p class="sub" style="margin:0">Order ${esc(ck.order.id)}</p><h3>Thank you.<br>It's being made.</h3><p class="sub">Confirmation sent to ${esc(ck.email)}. ${ck.order.n > 1 ? `Your items go to ${ck.order.n} makers, each with its exact spec.` : 'The maker has your exact spec.'} We'll send a proof photo before it ships.</p>
    <div class="tl"><div class="on">Order placed</div><div>Making</div><div>Personalising</div><div>Shipped</div></div>
    <div class="nav2"><span style="font-size:13px;color:#71717a">Total charged ${money(ck.order.total)}</span><button class="pill" id="fin">Continue shopping</button></div>`;
    $('#fin').onclick = () => { cart = []; code = ''; ck.lockedAt = null; renderBag(); closeCk(); go('#stores'); };
  }
  const x = $('#ckX'); if (x) x.onclick = closeCk;
  if (!RM && G) G.fromTo('#ckMain > *', { y: 10, opacity: 0 }, { y: 0, opacity: 1, stagger: .03, duration: .45, ease: 'power3.out' });
}

/* ---------- flow map ---------- */
function ensureCart() { if (!cart.length) { const c = structuredClone(cfg()); if (!textValid(pid, c.text)) c.text = D(pid).text; if (soldOut(pid, c)) Object.assign(c, D(pid)); cart.push({ id: seq++, pid, cfg: c }); renderBag(); } }
function fillDemo() { Object.assign(ck, { email: validEmail(ck.email) ? ck.email : 'james@example.com', name: ck.name || 'James Reyes', addr: ck.addr || '21 Bleecker St', city: ck.city || 'New York', zip: ck.zip || '10012', lockedAt: ck.lockedAt || new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) }); }
const FLOW = [
  ['Shopper lands on a store', 'Entry', () => go('#top')],
  ['Browse sample stores', 'Catalog', () => go('#stores')],
  ['Product page + live preview', 'Catalog', () => go('#configure')],
  ['Switch to another product', 'Catalog', () => { selectProduct(ORDER[(ORDER.indexOf(pid) + 1) % ORDER.length]); go('#configure'); }],
  ['Option sold out', 'State', () => { selectProduct('sneaker', { ...D('sneaker'), way: 'forest', size: 12 }); go('#configure'); }],
  ['Name over max length', 'Validation', () => { selectProduct('tee', { ...D('tee'), text: 'HAPPY BIRTHDAY KEVIN' }); go('#configure'); }],
  ['File rejected: wrong type', 'Validation', () => { selectProduct('tee'); setFile({ name: 'logo.heic', type: 'image/heic', size: 2e6 }); go('#configure'); }],
  ['AI suggestion from a sentence', 'Assist', () => { $('#aiIn').value = 'a bottle for my sister James, she loves hiking'; $('#aiForm').requestSubmit(); go('#configure'); }],
  ['Add to bag · snapshot saved', 'Bag', () => { if (!$('#addBtn').disabled) $('#addBtn').click(); else toast('Fix the configuration first'); }],
  ['Edit item → reopen configurator', 'Bag', () => { ensureCart(); openDrawer(true); }],
  ['Empty bag state', 'Bag', () => { const keep = cart; cart = []; renderBag(); openDrawer(true); toast('Bag emptied for preview', () => { cart = keep; renderBag(); }); }],
  ['Guest or account', 'Checkout', () => { ensureCart(); openCk(0); }],
  ['Invalid email error', 'Checkout', () => { ensureCart(); ck.email = 'james@gmail'; openCk(0); $('#nx').click(); }],
  ['Payment failed → retry', 'Checkout', () => { ensureCart(); fillDemo(); ck.decline = true; openCk(3); $('#pay').click(); }],
  ['Order confirmation', 'Checkout', () => { ensureCart(); fillDemo(); ck.decline = false; openCk(3); $('#pay').click(); }],
  ['Seller: build product options', 'Seller', () => { tgTouched = true; go('#builder'); TG.forEach(([k], i) => setTimeout(() => toggleTg(k, true), 900 + i * 450)); }],
  ['Seller: idea to first order', 'Seller', () => go('#launch')],
  ['Seller: Studio, rules, channels', 'Seller', () => go('#studio')],
];
$('#mapList').innerHTML = FLOW.map((f, i) => `<li><button data-i="${i}">${f[0]}<span>${f[1]}</span></button></li>`).join('');
$('#mapList').onclick = e => { const b = e.target.closest('button'); if (!b) return; $('#map').classList.remove('on'); openDrawer(false); closeCk(); setTimeout(() => FLOW[b.dataset.i][2](), 50); };
$('#mapBtn').onclick = () => $('#map').classList.toggle('on');
$('#mapLink').onclick = e => { e.preventDefault(); $('#map').classList.add('on'); };

/* ---------- motion ---------- */
let lenis = null;
function go(sel) { const el = $(sel); if (!el) return; if (lenis) lenis.scrollTo(el, { offset: sel === '#top' ? 0 : -10, duration: 1.4 }); else el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); }
renderTabs(); buildOpts(); update(true); renderBag();
const pre = $('#pre');
function intro() {
  if (!G || RM) return;
  G.from(wmL, { yPercent: 120, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: .045 });
  G.from('.hf', { y: 16, opacity: 0, duration: .9, ease: 'power3.out', stagger: .08, delay: .5 });
}
if (RM || !G) { pre.remove(); $('#mk').classList.add('on'); }
else {
  $('#preOb').innerHTML = ORDER.map(k => `<span class="pv">${pv(k, D(k))}</span>`).join('');
  const imgs = $$('#preOb span'); let i = 0; imgs[0].classList.add('on'); $('#preW').textContent = PRODUCTS[ORDER[0]].store;
  const cyc = setInterval(() => { imgs[i].classList.remove('on'); i = (i + 1) % imgs.length; imgs[i].classList.add('on'); $('#preW').textContent = PRODUCTS[ORDER[i]].store; }, 300);
  const n = { v: 0 };
  G.to(n, { v: 100, duration: 2.1, ease: 'power2.inOut', onUpdate: () => { $('#preN').textContent = String(Math.round(n.v)).padStart(3, '0'); }, onComplete: () => { clearInterval(cyc); pre.classList.add('out'); setTimeout(() => pre.remove(), 1100); intro(); } });
}

if (G && ST && !RM) {
  G.registerPlugin(ST);
  if (window.Lenis) { lenis = new Lenis({ lerp: 0.085 }); lenis.on('scroll', ST.update); lenis.on('scroll', e => { orbitBoost = Math.min(6, orbitBoost + Math.abs(e.velocity) * .02); }); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
  $$('a[href^="#"]').forEach(a => { if (a.closest('#menu')) return; a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h.length > 1 && $(h)) { e.preventDefault(); go(h); } }); });

  // hero: wordmark opens into the film
  const htl = G.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: 1, onLeave: () => $('#mk').classList.add('on'), onEnterBack: () => $('#mk').classList.remove('on') } });
  htl.to('#film', { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', duration: 1 }, 0)
     .to(wmL, { x: (i) => (i - (wmL.length - 1) / 2) * 60, opacity: 0, ease: 'power2.in', duration: .55, stagger: .01 }, 0)
     .to('.hf', { opacity: 0, duration: .3 }, 0)
     .to('#filmCap', { opacity: 1, duration: .25 }, .78)
     .from('#filmCap h2', { yPercent: 30, duration: .25 }, .78);

  // point of view words
  const pov = $('#pov'); const parts = [...pov.childNodes];
  pov.innerHTML = parts.map(nd => nd.nodeType === 3 ? nd.textContent.split(/(\s+)/).map(w => w.trim() ? `<span class="w">${w}</span>` : w).join('') : `<span class="grey">${nd.textContent.split(/(\s+)/).map(w => w.trim() ? `<span class="w">${w}</span>` : w).join('')}</span>`).join('');
  G.to('#pov .w', { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: pov, start: 'top 80%', end: 'bottom 40%', scrub: true } });
  G.fromTo('.pov figure video', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.pov figure', start: 'top bottom', end: 'bottom top', scrub: true } });
  G.from('.pov figure', { clipPath: 'inset(30% 0% 30% 0%)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.pov figure', start: 'top 85%' } });

  // any product: converge → grow → wipe
  const vw = () => innerWidth / 100, vh = () => innerHeight / 100;
  acs.forEach((el, i) => G.set(el, { x: () => ANY[i][1] * vw(), y: () => ANY[i][2] * vh(), rotation: ANY[i][3], scale: ANY[i][4] }));
  const atl = G.timeline({ scrollTrigger: { trigger: '#any', start: 'top top', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true } });
  atl.fromTo(acs, { x: i => ANY[i][1] * vw(), y: i => ANY[i][2] * vh(), rotation: i => ANY[i][3], scale: i => ANY[i][4] }, { x: 0, y: 0, rotation: i => STACK[i], scale: .92, ease: 'power3.inOut', duration: .42, stagger: .02 }, .04)
     .to('#anyHd', { opacity: 0, scale: .92, duration: .22, ease: 'power2.in' }, .18)
     .to('#anyCards .ac .mono', { opacity: 0, duration: .14 }, .3)
     .to(acs[acs.length - 1], { scale: 1.7, rotation: 0, duration: .22, ease: 'power2.inOut' }, .52)
     .fromTo('#anyWipe', { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)', duration: .26, ease: 'power2.inOut' }, .64)
     .fromTo('#anyWipe h3, #anyWipe .mono', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: .12, stagger: .03 }, .76)
     .fromTo('#anyCats span', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .08, stagger: .008 }, .82)
     .to({}, { duration: .06 });

  // generic reveals
  ST.batch('.rv', { start: 'top 88%', onEnter: b => G.to(b, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', stagger: .08 }) });

  // made-on: giant word letters scatter, tiles drift at different speeds
  const ww = $$('#wword span');
  G.fromTo(ww, { yPercent: (i) => [40, -30, 60, -50, 20, -40, 30][i % 7], xPercent: 0 }, { yPercent: (i) => [-260, 220, -180, 300, -240, 180, -300][i % 7], xPercent: (i) => (i - 3) * 30, rotate: (i) => [-8, 6, -4, 10, -6, 4, -10][i % 7], ease: 'none', scrollTrigger: { trigger: '#works', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('.wk').forEach((w, i) => G.fromTo(w, { y: 60 + (i % 3) * 40 }, { y: -(60 + (i % 3) * 40), ease: 'none', scrollTrigger: { trigger: w, start: 'top bottom', end: 'bottom top', scrub: true } }));
  $$('.wk .md').forEach(m => G.from(m, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: m, start: 'top 85%' } }));

  // studio diagrams
  ST.create({ trigger: '#orbit', start: 'top bottom', end: 'bottom top', onUpdate: s => { orbitScale = .75 + Math.sin(s.progress * Math.PI) * .35; } });
  ST.create({ trigger: '#chan', start: 'top 70%', once: true, onEnter: () => { G.to(paths, { strokeDashoffset: 0, duration: 1.4, ease: 'power3.inOut', stagger: .12, onComplete: () => { chanDrawn = true; } }); G.from('#chan .nd', { scale: 0, duration: .7, ease: 'back.out(2)', stagger: .08 }); } });

  // growth line draws itself
  ST.create({ trigger: '#chart', start: 'top 80%', end: 'bottom 45%', scrub: .6, onUpdate: s => drawChart(s.progress) });

  // globe
  G.from('#globeCanvas', { scale: .6, opacity: 0, ease: 'none', scrollTrigger: { trigger: '#globe', start: 'top bottom', end: 'top 20%', scrub: true } });
  ST.create({ trigger: '#globe', start: 'top 50%', once: true, onEnter: () => $$('[data-count]').forEach(el => { const o = { v: 0 }, to = +el.dataset.count; G.to(o, { v: to, duration: 2, ease: 'power3.out', onUpdate: () => { el.textContent = el.hasAttribute('data-pct') ? Math.round(o.v) + '%' : Math.round(o.v).toLocaleString(); } }); }) });
  G.from('.gx .tt, .gx .l, .gx .r', { y: 30, opacity: 0, stagger: .12, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#globe', start: 'top 40%' } });

  // formula lights up term by term
  const fs = $$('#formula span');
  ST.create({ trigger: '#formula', start: 'top 75%', end: 'bottom 35%', scrub: true, onUpdate: s => { const n = Math.round(s.progress * fs.length); fs.forEach((x, i) => x.classList.toggle('on', i < n)); } });

  // marquee driven by time + scroll direction
  const mq = G.to('#mq', { xPercent: -33.333, ease: 'none', duration: 30, repeat: -1 });
  ST.create({ trigger: '.mq', start: 'top bottom', end: 'bottom top', onUpdate: s => G.to(mq, { timeScale: s.direction * (1 + Math.min(4, Math.abs(s.getVelocity()) / 400)), duration: .4, overwrite: true }) });

  // features + close
  $$('.fe figure img').forEach(im => G.fromTo(im, { yPercent: -6, scale: 1.12 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: im.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } }));
  G.from('.faq .vt span', { xPercent: -40, opacity: 0, stagger: .08, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '.faq', start: 'top 75%' } });
  addEventListener('load', () => ST.refresh());
} else {
  $$('.rv').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; });
  $('#film').style.clipPath = 'inset(0)'; $('#filmCap').style.opacity = 1; $('#mk').classList.add('on'); $$('#formula span').forEach(s => s.classList.add('on'));
  chanDrawn = true; $('.hero').style.height = '100svh';
  // any-product scene shows its end state as a static block
  $('.any').style.height = 'auto'; $('#anySt').style.position = 'relative'; $('#anyHd').remove(); $('#anyCards').remove(); $('#anyWipe').style.cssText = 'position:relative;clip-path:none;min-height:70svh';
  drawChart(1);
}
