// LindoFlex platform pages: shared chrome, behaviours and interface drawings.
// Pages call boot(key, html, setup). Behaviours are wired from data attributes, so page modules stay declarative.
import { PRODUCTS, ORDER, render } from './products.js';
import { REF } from './refs.js';
import { mountNav } from './nav.js';
export { REF };
export { PRODUCTS, ORDER };

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const money = (n, cur = 'USD') => new Intl.NumberFormat('en-US', { style: 'currency', currency: cur }).format(n);
export const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const D = k => structuredClone(PRODUCTS[k].defaults);
let uid = 0;
export const pv = (k, o = {}) => render(k, { ...D(k), ...o }, { id: 'k' + (uid++) });
export const clamp = t => Math.min(1, Math.max(0, t));
export const lerp = (a, b, t) => a + (b - a) * t;

/* ---------- site map ---------- */
export const PAGES = [
  ['Build your store', [['start', 'Start', 'From idea to open store'], ['online', 'Online store', 'Your store, your options'], ['themes', 'Themes', 'Three complete stores'], ['product', 'Product pages', 'A live preview for every option']]],
  ['Sell anywhere', [['sell', 'Switch to LindoFlex', 'Bring products, options and orders'], ['checkout', 'Checkout', 'Converts, and keeps every detail'], ['accounts', 'Customer accounts', 'Saved designs and reorders']]],
  ['Run your business', [['orders', 'Orders', 'Every order, ready to make'], ['shipping', 'Shipping', 'Labels and lead times'], ['tax', 'Tax', 'Sales tax, sorted']]],
  ['Marketing & analytics', [['marketing', 'Marketing', 'Bring them back'], ['analytics', 'Analytics', 'What sells, and why']]],
  ['Get paid', [['payments', 'Payments', 'Get paid, everywhere'], ['pricing', 'Pricing', 'Plans for every stage']]],
  ['LindoFlex', [['showcase', 'Showcase', 'Stores made on LindoFlex'], ['how', 'How it works', 'Options, preview, price, order']]],
];
export const FLAT = PAGES.flatMap(([g, ps]) => ps.map(p => ({ k: p[0], n: p[1], d: p[2], g })));
export const href = k => k === 'home' ? 'index.html' : (k === 'accounts' ? 'customer-accounts' : k) + '.html';
const name = k => (FLAT.find(p => p.k === k) || { n: 'Home' }).n;

function chrome(key) {
  let n = 0;
  return `<header class="top"><div class="l"><a class="mk" href="index.html" aria-label="LindoFlex home">L’</a><span class="crumb mono"><a href="index.html">LindoFlex</a> / ${esc(name(key))}</span></div>
  <div class="tr mono"><a href="start.html" class="hs">Start for free</a><button id="menuBtn" aria-expanded="false" aria-controls="menu">Menu ⁝</button></div></header>
  <div class="menu" id="menu" aria-hidden="true"><div class="mono" style="display:flex;justify-content:space-between"><a href="index.html">LindoFlex’ — Home</a><button id="menuX" class="mono" style="background:none;border:0;color:#fff;cursor:pointer">Close ✕</button></div>
  <div class="grp3">${PAGES.map(([g, ps]) => `<div><h5>${g}</h5>${ps.map(p => `<a href="${href(p[0])}" ${p[0] === key ? 'aria-current="page"' : ''}><span>${String(++n).padStart(2, '0')}</span>${p[1]}</a>`).join('')}</div>`).join('')}</div>
  <div class="ft mono"><span>The storefront builder for made-to-order</span><a href="product.html#configure">Try the configurator</a><a href="start.html">Start for free →</a></div></div>`;
}
function footer(key) {
  return `<footer class="foot"><div class="cols"><div><div class="mk2">LindoFlex’</div><p class="mono grey" style="margin-top:14px;max-width:22em;line-height:1.5">Any product. Any customisation. Sold end to end.</p></div>
  ${PAGES.map(([g, ps]) => `<div><h4>${g}</h4><ul>${ps.map(p => `<li><a href="${href(p[0])}" ${p[0] === key ? 'aria-current="page"' : ''}>${p[1]}</a></li>`).join('')}</ul></div>`).join('')}
  <div hidden><h4>LindoFlex</h4><ul><li><a href="index.html">Home</a></li><li><a href="showcase.html">Sample stores</a></li><li><a href="product.html#configure">Configurator</a></li><li><a href="product.html#builder">Option builder</a></li><li><a href="pricing.html#faq">FAQs</a></li></ul></div></div>
  <div class="lg mono"><span>©2026 LindoFlex — Prototype v6 · sample content and demo data</span><span>Made for one. Sold to millions.</span></div></footer>`;
}

/* ---------- shared blocks ---------- */
export const vid = (src, o = {}) => `<div class="mw ${o.lt ? 'lt' : ''}" style="--ar:${o.ar || '1'}${o.style ? ';' + o.style : ''}"><video muted loop playsinline preload="none" data-src="${src}" ${o.label ? `aria-label="${esc(o.label)}"` : 'aria-hidden="true"'}></video>${o.cap ? `<span class="cap mono" style="color:#fff">${o.cap}</span>` : ''}<button class="vtog" type="button" aria-label="Pause video">❚❚</button></div>`;
export const img = (src, alt, o = {}) => `<div class="mw ${o.lt ? 'lt' : ''}" style="--ar:${o.ar || '1'}${o.style ? ';' + o.style : ''}"><img src="${src}" alt="${esc(alt)}" loading="lazy" style="${o.pos ? 'object-position:' + o.pos : ''}"></div>`;
export const well = (html, o = {}) => `<div class="mw lt" style="--ar:${o.ar || '1'};display:grid;place-items:center;padding:${o.pad || '6%'}${o.style ? ';' + o.style : ''}">${html}</div>`;
export const btns = (a, b) => `<div class="btns">${a ? `<a class="pill ${a[2] || ''}" href="${a[1]}">${a[0]} <span>→</span></a>` : ''}${b ? `<a class="pill ln" href="${b[1]}"><span>${b[0]}</span></a>` : ''}</div>`;
export const mq = (items, o = {}) => `<div class="mqr ${o.rev ? 'rev' : ''}" style="--d:${o.d || 45}s">${[0, 1].map(i => `<div class="mqg" ${i ? 'aria-hidden="true"' : ''}>${items.join('')}</div>`).join('')}</div>`;
export const faq = (qs, title = 'Questions') => `<div class="faq2"><div><h2 class="d2">${title}</h2></div><div>${qs.map(([q, a], i) => `<details ${i ? '' : 'open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div>`;
export const related = (keys, title = 'More from LindoFlex', dark = true) => `<section class="sec ${dark ? 'bk line-t' : 'bw line-t'}"><h2 class="d2" style="margin-bottom:clamp(30px,4vw,56px)">${title}</h2><div class="cards">${keys.map((k, i) => { const p = FLAT.find(x => x.k === k); return `<a class="cd" href="${href(k)}" data-rv style="--i:${i}">${well(mini(k), { ar: '16/10', pad: '5%' })}<div class="bd"><span class="mono grey">${p.g}</span><h3>${p.n}</h3><p>${p.d}.</p><span class="arr">Explore ${p.n.toLowerCase()}</span></div></a>`; }).join('')}</div></section>`;
export const closing = (a, b, o = {}) => `<section class="cl"><h2 data-rv>${a}<br><span class="g">${b}</span></h2>
  ${o.signup !== false ? `<form class="signup" data-signup novalidate><input type="email" placeholder="Enter your email address" aria-label="Email address" autocomplete="email"><button class="pill inv" type="submit">Start for free</button></form><p class="msg" aria-live="polite"></p>
  <div class="offer"><b>Start free</b>→<span>Build your store</span>→<span>Pick a plan when you sell</span></div>` : btns(['Start for free', 'start.html', 'inv'], o.second || ['Try the configurator', 'product.html#configure'])}</section>`;
export const bars = (n = 120) => `<div class="barsw" data-bars>${Array.from({ length: n }, (_, i) => { const h = 18 + Math.abs(Math.sin(i * 0.37) * 50 + Math.sin(i * 0.11) * 30) ; return `<i style="left:${(i / n * 100).toFixed(2)}%;height:${Math.min(100, h).toFixed(0)}%"></i>`; }).join('')}</div>`;

/* ---------- interface drawings ---------- */
const VAR = {
  tee: [{}, { color: 'black', text: 'KEVIN' }, { color: 'sage', text: 'JAMES' }, { color: 'cobalt', text: 'HALEY', font: 'serif' }],
  bottle: [{}, { finish: 'steel', text: 'Alex', icon: 'wave' }, { finish: 'snow', text: 'Alex', icon: 'star' }, { finish: 'sage', text: 'Kevin', icon: 'none' }],
  sneaker: [{}, { way: 'midnight', text: 'JA' }, { way: 'sand', text: 'AH' }, { way: 'forest', text: 'HK' }],
  mug: [{}, { glaze: 'ink', text: 'Alex' }, { glaze: 'clay', text: 'James', font: 'script' }, { glaze: 'moss', text: 'Kevin' }],
  locket: [{}, { metal: 'rose', text: 'Mum' }, { metal: 'white', text: 'Kev' }, { metal: 'platinum', text: 'A·H' }],
};
export const THEMES = {
  atelier: { n: 'Atelier', cls: 'serif', bg: '#f6f3ee', fg: '#1b1a17', ac: '#1b1a17', tile: '#ece7df', line: 'Hand-finished, made for one.' },
  mono: { n: 'Mono', cls: 'mono', bg: '#ffffff', fg: '#000000', ac: '#000000', tile: '#f2f2f0', line: 'Your name. Our craft.' },
  workshop: { n: 'Workshop', cls: 'mark', bg: '#111111', fg: '#f4f1ea', ac: '#f4f1ea', tile: '#222222', line: 'Built to order.' },
  studio: { n: 'Studio', cls: '', bg: '#e9e9e6', fg: '#111111', ac: '#111111', tile: '#ffffff', line: 'Make it personal.' },
  gallery: { n: 'Gallery', cls: 'serif', bg: '#1c1c1c', fg: '#efefef', ac: '#efefef', tile: '#2a2a2a', line: 'One of one.' },
  plain: { n: 'Plain', cls: '', bg: '#ffffff', fg: '#111111', ac: '#111111', tile: '#f6f6f6', line: 'Personalised in minutes.' },
  // Signature themes — added in v7, each built from a reference-site MD file (md/theme-1/2/3-*.md), each with a full demo store.
  saddle: { n: 'Saddle', sig: 1, no: 1, cls: 'saddle', bg: '#f0efeb', fg: '#141414', ac: '#141414', tile: '#f0efeb', line: 'Made slowly. Made for one.', desc: 'Quiet and editorial. Mono type, a wide serif name and warm full-bleed photos. For leather, jewellery and gifts.', demo: 't/saddle/index.html' },
  meridian: { n: 'Meridian', sig: 1, no: 2, cls: 'meridian', bg: '#ededed', fg: '#000000', ac: '#000000', tile: '#ffffff', line: 'Purpose-built for things made to order.', desc: 'A precise Swiss grid. One clean sans, grey canvas, pill buttons and calm interiors. For print shops and design-led brands.', demo: 't/meridian/index.html' },
  cuvee: { n: 'Cuvée', sig: 1, no: 3, cls: 'cuvee', bg: '#cfc6bd', fg: '#191714', ac: '#191714', tile: '#f3f0eb', line: 'Where craft meets a name.', desc: 'Cinematic and slow. A thin display serif, taupe and sand, one product at a time. For drinkware, homeware and drops.', demo: 't/cuvee/index.html' },
};
export const SIG = ['saddle', 'meridian', 'cuvee'];
export function store(k, th = 'mono', o = {}) {
  const T = THEMES[th], P = PRODUCTS[k], v = VAR[k];
  if (T.sig) return sigStore(k, th, o);
  return `<div class="st5 ${T.cls}" style="--bgc:${T.bg};--fg:${T.fg};--ac:${T.ac};--tile:${T.tile}">
  <div class="ann">Made to order · ships in 3–5 days</div><div class="nv"><b>${esc(P.store)}</b><span>Shop · About · Bag (0)</span></div>
  <div class="hr5"><div><h4>${esc(o.h || T.line)}</h4><p>${esc(P.blurb)}</p><span class="btn5">Personalise yours</span></div><div class="pv">${pv(k, v[o.hero || 0])}</div></div>
  ${o.grid === false ? '' : `<div class="gr5">${v.map(x => `<div><div class="pv">${pv(k, x)}</div><small>${P.name.split(' ').pop()} · from $${P.base}</small></div>`).join('')}</div>`}</div>`;
}

const shortName = P => P.name.split(' ').pop();
function sigStore(k, key, o = {}) {
  const T = THEMES[key], P = PRODUCTS[k], v = VAR[k], R = REF[key], hero = v[o.hero || 0];
  const vars = `--bgc:${T.bg};--fg:${T.fg};--ac:${T.ac};--tile:${T.tile}`;
  const grid = o.grid === false ? '' : null;
  if (key === 'saddle') return `<div class="st5 sig saddle" style="${vars}">
  <div class="ann">Made to order · ships in 3–5 days</div><div class="nv"><b>${esc(P.store)}</b><span>Shop&nbsp;&nbsp;Gifts&nbsp;&nbsp;About</span><span>Search&nbsp;&nbsp;Bag (0)</span></div>
  <div class="hr5"><div class="ph" style="background-image:url('${R.hero}')"><u>${esc(o.h || T.line)}</u></div><div class="pp"><div class="pv">${pv(k, hero)}</div><u class="dk">Personalise yours</u></div></div>
  ${grid ?? `<div class="gr5">${v.map(x => `<div><small>${esc(shortName(P))} · $${P.base}</small><div class="pv">${pv(k, x)}</div></div>`).join('')}</div>`}<div class="ft5"><span>Customer care · Our story · Journal</span><b>${esc(P.store)}</b></div></div>`;
  if (key === 'meridian') return `<div class="st5 sig meridian" style="${vars}">
  <div class="nv"><b>${esc(P.store)}</b><span class="pill5">Shop · Make · Journal · About</span><span class="sq5">Bag</span></div>
  <div class="hr5"><div><span class="eb5">Made to order</span><h4>${esc(o.h || T.line)}</h4><div class="chips5"><span>3–5 day making</span><span>Live preview</span></div><span class="btn5">Personalise yours ↗</span></div><div class="card5"><div class="pv">${pv(k, hero)}</div><span>${esc(P.name)} · from $${P.base}</span></div></div>
  ${grid ?? `<div class="gr5">${v.map((x, i) => `<div><div class="pv">${pv(k, x)}</div><small><span>${esc(shortName(P))} 0${i + 1}</span><span>$${P.base} ↗</span></small></div>`).join('')}</div>`}<div class="ft5"><b>Made for one, made to order.</b><span>Let’s make yours ↗</span></div></div>`;
  return `<div class="st5 sig cuvee" style="${vars}">
  <div class="nv"><span>Story&nbsp;&nbsp;Region</span><b>${esc(P.store)}</b><span class="btn6">Shop</span></div>
  <div class="hr5"><h4><i>01</i>${esc(o.h || shortName(P))}</h4><div class="pv">${pv(k, hero)}</div><div class="meta5"><span class="dot5"></span><span>Made to order</span><span>From $${P.base}</span><span>${esc(P.blurb)}</span></div></div>
  ${grid ?? `<div class="gr5">${v.map((x, i) => `<div><div class="pv">${pv(k, x)}</div><small><i>0${i + 1}</i> ${esc(shortName(P))}</small></div>`).join('')}</div>`}<div class="ft5"><b>Taste the art of a name</b><span>Where to buy · Contacts</span></div></div>`;
}
export function mini(k) { // small picture for related-page cards
  const m = {
    start: () => store('tee', 'mono', { grid: false }), sell: () => statMini(), themes: () => `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;width:100%">${['atelier', 'mono', 'workshop'].map((t, i) => store(ORDER[i], t, { grid: false })).join('')}</div>`,
    online: () => store('bottle', 'studio', { grid: false }), checkout: () => ckMini(), payments: () => payMini(), accounts: () => acctMini(),
    orders: () => orderMini(), shipping: () => labelMini(), tax: () => taxMini(), analytics: () => chartCard('line', 'Total sales', '$12,480', '+18%'), marketing: () => mailMini(),
  };
  return (m[k] || m.start)();
}
const spark = (pts, w = 270, h = 70, fill = true) => { const mx = Math.max(...pts), mn = Math.min(...pts); const P = pts.map((v, i) => [i / (pts.length - 1) * w, h - 4 - (v - mn) / (mx - mn || 1) * (h - 10)]); const d = P.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' '); return `<svg viewBox="0 0 ${w} ${h}">${fill ? `<path d="${d} L${w} ${h} L0 ${h}Z" fill="#000" opacity=".06"/>` : ''}<path d="${d}" fill="none" stroke="#000" stroke-width="1.6"/></svg>`; };
export function chartCard(kind, t, v, dl) {
  let body = '';
  if (kind === 'line') body = spark([12, 18, 15, 22, 28, 26, 34, 41, 38, 49, 57, 66]);
  if (kind === 'line2') body = spark([30, 28, 33, 31, 38, 36, 44, 47, 45, 52, 50, 58], 270, 70, false);
  if (kind === 'bars') body = `<svg viewBox="0 0 270 80">${[62, 48, 40, 31, 22].map((h, i) => `<rect x="0" y="${i * 16}" width="${h * 4}" height="10" fill="#000" opacity="${1 - i * .15}"/>`).join('')}</svg>`;
  if (kind === 'cols') body = `<svg viewBox="0 0 270 80">${[20, 34, 28, 46, 40, 58, 52, 66, 61, 74, 70, 78].map((h, i) => `<rect x="${i * 22.5}" y="${80 - h}" width="14" height="${h}" fill="#000" opacity="${.25 + i * .06}"/>`).join('')}</svg>`;
  if (kind === 'funnel') body = `<svg viewBox="0 0 270 80">${[100, 64, 38, 21].map((w, i) => `<rect x="${(100 - w) * 1.35}" y="${i * 20}" width="${w * 2.7}" height="16" fill="#000" opacity="${.85 - i * .18}"/>`).join('')}</svg>`;
  if (kind === 'ring') body = `<svg viewBox="0 0 270 80"><circle cx="40" cy="40" r="30" fill="none" stroke="#e5e5e5" stroke-width="10"/><circle cx="40" cy="40" r="30" fill="none" stroke="#000" stroke-width="10" stroke-dasharray="${(.78 * 188.5).toFixed(1)} 188.5" transform="rotate(-90 40 40)"/><text x="90" y="36" font-family="IBM Plex Mono" font-size="10" fill="#555">WITH A CUSTOM OPTION</text><text x="90" y="56" font-family="IBM Plex Mono" font-size="10" fill="#555">78% OF ORDERS</text></svg>`;
  if (kind === 'list') body = `<div style="display:flex;flex-direction:column;gap:6px;font-size:12px">${[['James', 214], ['Alex', 188], ['Kevin', 161], ['Haley', 120]].map(([n, c]) => `<div class="row1"><span>“${n}”</span><span class="mono">${c} orders</span></div>`).join('')}</div>`;
  return `<div class="chc"><span class="mono">${t}</span><b>${v}${dl ? `<span class="up">↗ ${dl}</span>` : ''}</b>${body}</div>`;
}
export const statMini = () => `<div class="ui" style="width:100%;padding:14px"><span class="mono grey">Orders with a custom option</span><div style="font-size:44px;letter-spacing:-.04em;margin:6px 0">78%</div>${spark([20, 26, 24, 33, 41, 39, 52, 60], 270, 50)}</div>`;
export const ckMini = () => `<div class="ui" style="width:100%;padding:12px;display:grid;grid-template-columns:1.2fr 1fr;gap:10px"><div><span class="mono grey">Contact</span><div class="hr"></div><div style="border:1px solid #d6d6d6;padding:6px">james@example.com</div><div class="hr"></div><span class="mono grey">Delivery</span><div style="border:1px solid #000;padding:6px;margin-top:4px">● Ship · Free</div><div style="border:1px solid #d6d6d6;padding:6px;margin-top:4px">○ Pick up in store</div></div><div style="background:#f2f2f0;padding:8px"><div class="pv" style="width:46px;height:46px;background:#fff">${pv('bottle')}</div><div class="hr"></div><div class="row1"><span>Total</span><b>$52.00</b></div><div class="btn" style="margin-top:8px">Pay now</div></div></div>`;
export const payMini = () => `<div class="ui" style="width:100%;padding:14px"><div class="row1"><span class="mono grey">Payout · Friday</span><span><span class="dot"></span>Paid</span></div><div style="font-size:36px;letter-spacing:-.03em;margin:8px 0">$2,184.60</div><div class="hr"></div><div class="row1"><span>Card</span><span>$1,512.40</span></div><div class="row1"><span>Wallet</span><span>$486.20</span></div><div class="row1"><span>Pay later</span><span>$186.00</span></div></div>`;
export const acctMini = () => `<div class="ui" style="width:100%;padding:14px"><span class="mono grey">Hi James · Orders</span><div class="hr"></div>${['bottle', 'mug'].map((k, i) => `<div class="row1" style="margin:6px 0"><span style="display:flex;gap:8px;align-items:center"><span class="pv" style="width:34px;height:34px;background:#f2f2f0">${pv(k)}</span>${PRODUCTS[k].name}</span><span class="chip ${i ? '' : 'on'}">${i ? 'Delivered' : 'Making'}</span></div>`).join('')}<div class="btn" style="margin-top:6px">Reorder</div></div>`;
export const orderMini = () => `<div class="ui" style="width:100%;padding:14px"><div class="row1"><b>#LF-24817</b><span class="chip on">To make</span></div><div class="hr"></div><div style="display:flex;gap:10px"><span class="pv" style="width:60px;height:60px;background:#f2f2f0;flex:none">${pv('tee')}</span><div style="font-size:11px;line-height:1.5">Heavyweight Tee · Bone · M<br>Print “ALEX” · Block · Front chest<br><span class="grey">Frozen at checkout · $34.00</span></div></div></div>`;
export const labelMini = () => `<div class="ui" style="width:76%;padding:14px;transform:rotate(-3deg)"><div class="row1"><b style="font-family:var(--mark);font-stretch:112%;font-weight:900">GROUND</b><span class="mono">2 lb · 1 of 1</span></div><div class="hr"></div><div style="font-size:11px;line-height:1.4">TO: JAMES REYES<br>21 BLEECKER ST<br>NEW YORK NY 10012</div><div class="hr"></div><div style="height:34px;background:repeating-linear-gradient(90deg,#000 0 2px,#fff 2px 4px,#000 4px 5px,#fff 5px 8px)"></div><div class="mono" style="margin-top:4px">1LF 248 17 0042</div></div>`;
export const taxMini = () => `<div class="ui" style="width:100%;padding:14px"><span class="mono grey">Sales tax · this quarter</span><div style="font-size:34px;letter-spacing:-.03em;margin:6px 0">$4,912.30</div><div class="hr"></div>${[['New York', '8.875%'], ['California', '7.25%'], ['Texas', '6.25%']].map(([s, r]) => `<div class="row1"><span>${s}</span><span class="mono">${r}</span></div>`).join('')}</div>`;
export const mailMini = () => `<div class="ui" style="width:100%;padding:14px"><span class="mono grey">To: James · Subject</span><div style="font-size:15px;margin:6px 0 8px">Your bottle is engraved ✦</div><div style="display:flex;gap:10px;align-items:center"><span class="pv" style="width:56px;height:56px;background:#f2f2f0;flex:none">${pv('bottle')}</span><span style="font-size:11px;color:#555">Here's a photo before it ships. Add a matching mug?</span></div><div class="btn" style="margin-top:10px">See your order</div></div>`;

/* ---------- toast ---------- */
let tt; export function toast(msg) { let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); } t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3800); }

/* ---------- scroll progress registry (for scroll-linked showpieces) ---------- */
const prog = [];
export function onProgress(el, fn, o = {}) { prog.push({ el, fn, s: 0, sm: o.smooth ?? .14, mode: o.mode || 'pin' }); }
function progLoop() {
  for (const p of prog) {
    const r = p.el.getBoundingClientRect();
    const t = p.mode === 'pin' ? clamp(-r.top / Math.max(1, r.height - innerHeight)) : clamp((innerHeight - r.top) / (innerHeight + r.height));
    p.s = RM ? 1 : p.s + (t - p.s) * p.sm;
    if (Math.abs(t - p.s) > .0004 || p.last !== p.s) { p.fn(p.s); p.last = p.s; }
  }
  requestAnimationFrame(progLoop);
}

/* ---------- behaviours ---------- */
function wire() {
  // menu
  const menu = $('#menu'), set = on => { menu.classList.toggle('on', on); menu.setAttribute('aria-hidden', !on); $('#menuBtn').setAttribute('aria-expanded', on); };
  $('#menuBtn').onclick = () => set(true); $('#menuX').onclick = () => set(false);
  addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  // in-view
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.dataset.in = 'true'; io.unobserve(e.target); } }), { threshold: .2 });
  $$('[data-rv],[data-words],[data-draw]').forEach(el => { if (RM) { el.dataset.in = 'true'; return; } el.dataset.in = 'false'; io.observe(el); });
  $$('[data-words]').forEach(el => { let i = 0; const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w) return; if (/^\s+$/.test(w)) f.append(w); else { const s = document.createElement('span'); s.className = 'wd'; s.innerHTML = `<i style="--i:${i++}">${esc(w)}</i>`; f.append(s); } }); c.replaceWith(f); } else if (c.nodeType === 1 && !c.classList.contains('wd')) walk(c); }); walk(el); });
  // lazy videos (not timer-controlled)
  const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; if (!RM && !v.dataset.user) v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '150px' });
  $$('video[data-src]').forEach(v => { if (!v.closest('[data-timer]')) vio.observe(v); });
  $$('.vtog').forEach(b => { const v = b.parentNode.querySelector('video'); b.onclick = () => { if (!v.src) v.src = v.dataset.src; if (v.paused) { v.dataset.user = ''; delete v.dataset.user; v.play().catch(() => {}); b.textContent = '❚❚'; b.setAttribute('aria-label', 'Pause video'); } else { v.pause(); v.dataset.user = '1'; b.textContent = '▶'; b.setAttribute('aria-label', 'Play video'); } }; if (RM) { b.textContent = '▶'; b.setAttribute('aria-label', 'Play video'); } });
  // counters
  const cio = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; cio.unobserve(e.target); const el = e.target, to = +el.dataset.count, dec = +(el.dataset.dec || 0), pre = el.dataset.pre || '', suf = el.dataset.suf || ''; const f = v => pre + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (suf ? `<small>${suf}</small>` : ''); if (RM) { el.innerHTML = f(to); return; } const t0 = performance.now(); (function s(t) { const k = clamp((t - t0) / 1600), e = 1 - Math.pow(1 - k, 3); el.innerHTML = f(to * e); if (k < 1) requestAnimationFrame(s); })(t0); }), { threshold: .4 });
  $$('[data-count]').forEach(el => cio.observe(el));
  // bar pattern
  const bio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); bio.unobserve(e.target); } }), { threshold: .3 });
  $$('[data-bars]').forEach(el => bio.observe(el));
  // timers (feature list, tabs carousel)
  $$('[data-timer]').forEach(box => {
    const items = $$('[data-ti]', box), panes = $$('[data-tp]', box), dur = +(box.dataset.timer || 7000); let i = 0, t = 0, vis = false, last = 0;
    const show = n => { i = n; t = 0; items.forEach((el, j) => { el.setAttribute('aria-current', j === n); el.style.setProperty('--p', j < n ? 1 : 0); }); panes.forEach((p, j) => { p.classList.toggle('on', j === n); const v = p.tagName === 'VIDEO' ? p : $('video', p); if (v) { if (j === n) { if (!v.src) v.src = v.dataset.src; v.currentTime = 0; if (vis && !RM) v.play().catch(() => {}); } else v.pause(); } }); box.dispatchEvent(new CustomEvent('timer', { detail: n })); };
    items.forEach((el, j) => { el.addEventListener('click', () => show(j)); el.tabIndex = 0; el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(j); } }); });
    new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; const p = panes[i], v = p && (p.tagName === 'VIDEO' ? p : $('video', p)); if (v) { if (vis) { if (!v.src) v.src = v.dataset.src; if (!RM) v.play().catch(() => {}); } else v.pause(); } }), { threshold: .25 }).observe(box);
    (function loop(now) { const dt = Math.min(100, now - last); last = now; if (vis && !RM) { t += dt; items[i].style.setProperty('--p', Math.min(1, t / dur)); if (t >= dur) show((i + 1) % items.length); } requestAnimationFrame(loop); })(0);
    show(0);
  });
  // tabs (no timer)
  $$('[data-tabs]').forEach(box => { const bs = $$('[data-tb]', box), ps = $$('[data-tpn]', box); const show = n => { bs.forEach((b, j) => b.setAttribute('aria-selected', j === n)); ps.forEach((p, j) => { p.hidden = j !== n; }); box.dispatchEvent(new CustomEvent('tab', { detail: n })); }; bs.forEach((b, j) => b.addEventListener('click', () => show(j))); show(0); });
  // section spy
  $$('[data-spy]').forEach(box => { const links = new Map($$('nav a', box).map(a => [a.hash.slice(1), a])); const spy = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; links.forEach(a => a.removeAttribute('aria-current')); links.get(e.target.id)?.setAttribute('aria-current', 'true'); }), { rootMargin: '-20% 0px -70% 0px' }); links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); }); links.values().next().value?.setAttribute('aria-current', 'true'); });
  // testimonial sliders
  $$('[data-slider]').forEach(box => { const qs = $$('[data-q]', box), ph = $$('[data-ph]', box), cnt = $('[data-cnt]', box); let i = 0, auto = !RM, tm; const show = n => { i = (n + qs.length) % qs.length; qs.forEach((q, j) => { q.hidden = j !== i; }); ph.forEach((p, j) => p.classList.toggle('on', j === i)); if (cnt) cnt.textContent = `${i + 1} / ${qs.length}`; }; const sched = () => { clearInterval(tm); if (auto) tm = setInterval(() => show(i + 1), 8000); }; $('[data-prev]', box)?.addEventListener('click', () => { show(i - 1); sched(); }); $('[data-next]', box)?.addEventListener('click', () => { show(i + 1); sched(); }); const pb = $('[data-pause]', box); if (pb) { pb.textContent = auto ? '❚❚' : '▶'; pb.onclick = () => { auto = !auto; pb.textContent = auto ? '❚❚' : '▶'; pb.setAttribute('aria-label', auto ? 'Pause' : 'Play'); sched(); }; } show(0); sched(); });
  // demo toggles
  $$('[data-tg]').forEach(b => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); const s = document.getElementById(b.getAttribute('aria-controls')); if (s) { s.classList.toggle('open', on); if (on) { s.classList.add('glow'); setTimeout(() => s.classList.remove('glow'), 1200); } } b.dispatchEvent(new CustomEvent('tg', { bubbles: true, detail: on })); }));
  // flip cards
  $$('[data-flip]').forEach(c => { c.addEventListener('click', () => c.classList.toggle('fl')); c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); c.classList.toggle('fl'); } }); });
  // sign-up forms (prototype: no account is created)
  $$('[data-signup]').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const v = $('input', f).value.trim(), m = f.nextElementSibling; if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { m.className = 'msg err'; m.textContent = v ? 'Enter a valid email, like name@example.com.' : 'Enter your email to start.'; $('input', f).focus(); return; } m.className = 'msg ok'; m.textContent = `Prototype: in the real product, ${v} would get a link to open their store. Nothing was sent.`; }));
  // scene backgrounds
  $$('[data-scenes]').forEach(box => { const sc = $$('[data-bg]', box); const o = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; box.style.backgroundColor = e.target.dataset.bg; box.dispatchEvent(new CustomEvent('scene', { detail: sc.indexOf(e.target) })); }), { rootMargin: '-50% 0px -50% 0px' }); sc.forEach(s => o.observe(s)); });
  // stacking panels: pin each when its bottom reaches the window bottom
  const fit = () => $$('[data-stack]').forEach(p => { p.style.position = 'sticky'; p.style.top = Math.min(0, innerHeight - p.offsetHeight) + 'px'; });
  if (!RM) { new ResizeObserver(fit).observe(document.body); fit(); }
  // smooth scroll (same feel as home)
  if (window.Lenis && !RM) { const l = new Lenis({ lerp: .085 }); (function raf(t) { l.raf(t); requestAnimationFrame(raf); })(0); window.__lenis = l; $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h.length > 1 && $(h)) { e.preventDefault(); l.scrollTo($(h), { offset: -70 }); } })); }
  progLoop();
}

export function boot(key, html, setup) {
  document.body.insertAdjacentHTML('afterbegin', chrome(key));
  mountNav(key);
  const main = document.createElement('main'); main.id = 'main'; main.innerHTML = html; document.body.append(main);
  document.body.insertAdjacentHTML('beforeend', footer(key));
  if (setup) setup();
  wire();
}
