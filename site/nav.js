// nav.js — LindoFlex categorised mega menu (desktop) shared by every page.
// Desktop: PRODUCTS ▾ opens a five-column panel (Build your store / Sell anywhere / Run your business /
// Marketing & analytics / Get paid) with a featured tile; THEMES, SHOWCASE, PRICING are direct links.
// Mobile keeps the full-screen Menu, rebuilt here from the same groups on pages that carry a static menu.
export const MEGA = [
  ['Build your store', [['online', 'Online store', 'Your store, built around your product'], ['themes', 'Themes', 'Three complete stores to start from'], ['product', 'Product pages', 'A live preview for every option'], ['product#builder', 'Option builder', 'Any option, priced right']]],
  ['Sell anywhere', [['sell', 'Switch to LindoFlex', 'Bring products, options and orders'], ['checkout', 'Checkout', 'Converts, and keeps every detail'], ['accounts', 'Customer accounts', 'Saved designs and reorders']]],
  ['Run your business', [['orders', 'Orders', 'Every order, ready to make'], ['shipping', 'Shipping', 'Labels and lead times'], ['tax', 'Tax', 'Sales tax, sorted']]],
  ['Marketing & analytics', [['marketing', 'Marketing', 'Bring customers back'], ['analytics', 'Analytics', 'What sells, and why']]],
  ['Get paid', [['payments', 'Payments', 'Get paid, everywhere'], ['pricing', 'Pricing', 'Plans for every stage']]],
];
export const MORE = [['start', 'Start', 'From idea to open store'], ['how', 'How it works', 'Options, preview, price, order'], ['showcase', 'Showcase', 'Stores made on LindoFlex']];
const url = k => { const [p, h] = k.split('#'); const f = (p === 'home' ? 'index' : p === 'accounts' ? 'customer-accounts' : p) + '.html'; return h ? f + '#' + h : f; };

const CSS = `
.lfn{position:absolute;left:50%;top:var(--pad);transform:translateX(-50%);display:flex;gap:4px;pointer-events:auto}
.lfn a,.lfn button{background:none;border:0;color:inherit;cursor:pointer;font:500 11px/1 var(--mono);letter-spacing:.05em;text-transform:uppercase;padding:6px 10px;border-radius:999px;display:inline-flex;gap:6px;align-items:center}
.lfn a:hover,.lfn button:hover,.lfn button[aria-expanded=true]{background:#fff;color:#000}
.lfn button i{font-style:normal;transition:transform .3s}.lfn button[aria-expanded=true] i{transform:rotate(180deg)}
.lfp{position:fixed;left:var(--pad);right:var(--pad);top:calc(var(--pad) + 34px);z-index:70;background:#fff;color:#000;border-radius:16px;box-shadow:0 0 0 1px rgba(0,0,0,.08),0 30px 70px -20px rgba(0,0,0,.35);display:grid;grid-template-columns:minmax(0,4fr) minmax(0,1.15fr);overflow:hidden;opacity:0;transform:translateY(-8px);pointer-events:none;transition:opacity .25s,transform .35s cubic-bezier(.22,1,.36,1)}
.lfp.on{opacity:1;transform:none;pointer-events:auto}
.lfp .g{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(14px,1.6vw,26px);padding:clamp(20px,2.2vw,32px)}
.lfp h6{margin:0 0 12px;font:500 10px var(--mono);letter-spacing:.06em;text-transform:uppercase;color:#8c8c8c}
.lfp .g a{display:block;padding:9px 10px;margin:0 -10px;border-radius:10px;color:#000}
.lfp .g a:hover,.lfp .g a:focus-visible{background:#f2f2f0}
.lfp .g a b{display:block;font:500 15px/1.15 var(--sans);letter-spacing:-.01em}
.lfp .g a span{display:block;font:400 13px/1.25 var(--sans);color:#6b6b6b;margin-top:3px}
.lfp .mo{grid-column:1/-1;display:flex;gap:clamp(14px,2vw,30px);border-top:1px solid #ececea;padding:14px clamp(20px,2.2vw,32px);flex-wrap:wrap}
.lfp .mo a{font:500 13px var(--sans);color:#000;display:flex;gap:8px;align-items:baseline}.lfp .mo a span{color:#8c8c8c;font-size:12px}
.lfp .mo a:hover{text-decoration:underline}
.lfp .ft{position:relative;background:#000;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;padding:20px;min-height:100%;overflow:hidden}
.lfp .ft video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.85}
.lfp .ft::after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 40%,rgba(0,0,0,.75))}
.lfp .ft>*:not(video){position:relative;z-index:1}
.lfp .ft b{font:500 20px/1.1 var(--sans);letter-spacing:-.015em}.lfp .ft span{font:500 10px var(--mono);text-transform:uppercase;letter-spacing:.06em;opacity:.8;margin-top:8px}
.lfs{position:fixed;inset:0;z-index:55;background:rgba(0,0,0,.18);opacity:0;pointer-events:none;transition:opacity .25s}.lfs.on{opacity:1;pointer-events:auto}
@media(max-width:1100px){.lfp .g{grid-template-columns:repeat(3,minmax(0,1fr))}.lfp{grid-template-columns:minmax(0,1fr)}.lfp .ft{display:none}}
@media(max-width:900px){.lfn,.lfp,.lfs{display:none}}
`;

export function mountNav(cur = '') {
  const top = document.querySelector('header.top'); if (!top || top.querySelector('.lfn')) return;
  const st = document.createElement('style'); st.textContent = CSS; document.head.append(st);
  const is = k => (cur === k ? 'aria-current="page"' : '');
  top.insertAdjacentHTML('beforeend', `<nav class="lfn" aria-label="Main"><button type="button" id="lfnP" aria-expanded="false" aria-controls="lfp">Products <i>▾</i></button><a href="themes.html" ${is('themes')}>Themes</a><a href="showcase.html" ${is('showcase')}>Showcase</a><a href="how.html" ${is('how')}>How it works</a><a href="pricing.html" ${is('pricing')}>Pricing</a></nav>`);
  document.body.insertAdjacentHTML('beforeend', `<div class="lfs" id="lfs"></div><div class="lfp" id="lfp" role="region" aria-label="Products"><div class="g">${MEGA.map(([g, items]) => `<div><h6>${g}</h6>${items.map(([k, n, d]) => `<a href="${url(k)}" ${is(k)}><b>${n}</b><span>${d}</span></a>`).join('')}</div>`).join('')}</div>
    <a class="ft" href="themes.html"><video muted loop playsinline preload="none" data-src="m/themes/cuvee.mp4" poster="m/themes/cuvee.jpg" aria-hidden="true"></video><b>Three themes.<br>Each one a complete store.</b><span>Explore themes →</span></a>
    <div class="mo">${MORE.map(([k, n, d]) => `<a href="${url(k)}"><b>${n}</b><span>${d}</span></a>`).join('')}</div></div>`);
  const btn = document.getElementById('lfnP'), p = document.getElementById('lfp'), s = document.getElementById('lfs'), v = p.querySelector('video');
  let t = 0;
  const set = on => { clearTimeout(t); p.classList.toggle('on', on); s.classList.toggle('on', on); btn.setAttribute('aria-expanded', on); if (on && v) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else if (v) v.pause(); };
  btn.addEventListener('click', () => set(!p.classList.contains('on')));
  btn.addEventListener('mouseenter', () => set(true));
  [btn, p].forEach(el => el.addEventListener('mouseleave', () => { t = setTimeout(() => set(false), 220); }));
  p.addEventListener('mouseenter', () => clearTimeout(t));
  s.addEventListener('click', () => set(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && p.classList.contains('on')) { set(false); btn.focus(); } });
  // static full-screen menu (home-style pages): rebuild from the same groups
  const plat = document.querySelector('#menu .plat');
  if (plat) {
    plat.style.gridTemplateColumns = 'repeat(auto-fit,minmax(150px,1fr))';
    plat.innerHTML = MEGA.map(([g, items]) => `<div><span>${g}</span>${items.map(([k, n]) => `<a href="${url(k)}">${n}</a>`).join('')}</div>`).join('');
    const nv = document.querySelector('#menu nav');
    if (nv) nv.innerHTML = [['product', 'Product pages'], ['themes', 'Themes'], ['showcase', 'Showcase'], ['how', 'How it works'], ['pricing', 'Pricing'], ['start', 'Start']].map(([k, n], i) => `<a href="${url(k)}"><span>0${i + 1}</span>${n}</a>`).join('');
  }
}
