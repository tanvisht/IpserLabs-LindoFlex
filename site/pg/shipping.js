// /shipping — warm-gray hero with floating products and ticking order tags, a black label panel, an uneven bento
// (with a working rate calculator), six items, testimonial slider, two growth cards, close, numbered fine print.
import { boot, $, $$, pv, closing, related, labelMini, money, PRODUCTS, RM } from '../kit.js';

const FLOAT = [['tee', { text: 'ALEX', color: 'black' }, '#LF-24817', 'Packed'], ['bottle', { text: 'James', finish: 'steel' }, '#LF-24818', 'Label printed'], ['sneaker', { text: 'KEV', way: 'sand' }, '#LF-24819', 'Shipped']];
const WEIGHT = { tee: .5, bottle: 1.1, sneaker: 2.4, mug: 1.3, locket: .2 };
const LEAD = { tee: '2–3 days', bottle: '1–2 days', sneaker: '5–7 days', mug: '3–4 days', locket: '5–7 days' };
const ZONES = { local: ['Same city', 0], domestic: ['Same country', 1], intl: ['International', 2.6] };
const SPEEDS = [['Ground', 4.9, 1.1, '3–5 days'], ['Express', 9.4, 2.2, '1–2 days'], ['Local courier', 6.5, 0, 'Same day']];

const html = `<style>
.sh0{background:var(--g3)}
.fl3{position:relative;aspect-ratio:1;max-width:560px;justify-self:end;width:100%}
.fl3 .it{position:absolute;width:44%;animation:flt 6s ease-in-out infinite}
.fl3 .it:nth-child(1){left:2%;top:6%}.fl3 .it:nth-child(2){left:52%;top:16%;animation-delay:-2s}.fl3 .it:nth-child(3){left:22%;top:54%;animation-delay:-4s}
@keyframes flt{50%{transform:translateY(-12px) rotate(-1.5deg)}}
.fl3 .pv{aspect-ratio:1}
.fl3 .tag{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid var(--g2);padding:7px 10px;font-size:11px;margin-top:-6px;width:max-content;box-shadow:0 10px 20px -12px rgba(0,0,0,.3)}
.fl3 .tag i{width:14px;height:14px;border:1px solid #000;display:grid;place-items:center;font-style:normal;font-size:10px}
.fl3 .tag.ck i{background:#000;color:#fff}
.lbp{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(30px,5vw,90px);align-items:center;overflow:hidden}
.lbp .lv{position:relative;aspect-ratio:1;display:grid;place-items:center;margin-left:calc(var(--pad)*-1)}
.lbp .lv .ui{width:68%}
.lbp .stk{position:absolute;border-radius:50%;width:96px;height:96px;background:#fff;color:#000;display:grid;place-items:center;font:900 12px var(--mark);font-stretch:112%;text-transform:uppercase;letter-spacing:-.02em;box-shadow:0 10px 30px -10px rgba(0,0,0,.6)}
.calc label{display:block;font:500 10px var(--mono);text-transform:uppercase;color:var(--g);margin:14px 0 6px}
.calc .seg6{display:flex;flex-wrap:wrap;gap:6px}
.calc .seg6 button{border:1px solid var(--g2);background:#fff;padding:8px 12px;cursor:pointer;font-size:13px;min-height:38px}
.calc .seg6 button[aria-pressed=true]{background:#000;color:#fff;border-color:#000}
.calc table{width:100%;border-collapse:collapse;margin-top:16px;font-size:14px;background:#fff}
.calc td,.calc th{text-align:left;padding:10px;border-bottom:1px solid var(--g2)}
.calc th{font:500 10px var(--mono);text-transform:uppercase;color:var(--g)}
.calc td:last-child,.calc th:last-child{text-align:right;font-variant-numeric:tabular-nums}
.calc tr.best td{font-weight:600}
.slip{background:#fff;width:min(320px,100%);padding:16px;font-size:12px;line-height:1.45;border:1px solid var(--g2);text-align:left}
.slip .spc{border:1px dashed #000;padding:8px;margin-top:8px;font-family:var(--mono);font-size:10px;text-transform:uppercase}
.lt5{display:flex;flex-direction:column;gap:6px;width:min(320px,100%)}
.lt5 div{display:flex;justify-content:space-between;background:#fff;padding:10px 12px;font-size:13px}
.trk{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;width:min(340px,100%);margin-top:10px}
.trk span{border-top:3px solid #000;padding-top:6px;font:500 9px var(--mono);text-transform:uppercase}.trk span.o{border-color:var(--g2);color:var(--g)}
.gc .cards>div{border:1px solid rgba(255,255,255,.2);padding:clamp(20px,3vw,36px);display:flex;flex-direction:column;gap:16px}
.gc .ic{width:64px;height:64px;background:#000;border:1px solid #333;display:grid;place-items:center;font-size:24px}
.fp{background:#000;color:#8c8c8c;padding:30px var(--pad);font-size:13px;line-height:1.5}
.fp ol{margin:0;padding-left:18px;max-width:70em}
@media(max-width:900px){.lbp{grid-template-columns:minmax(0,1fr)}.fl3{justify-self:start}}
</style>
<section class="hero sh0"><div class="hsplit"><div><span class="eb">Shipping</span><h1 class="d1">Ship every one-of-one.</h1><p class="lead dim">Labels, lead times and tracking built for products that are made after they are ordered.</p><div class="btns"><a class="pill" href="start.html">Start for free <span>→</span></a></div><p class="fine">Rates shown on this page are sample figures</p></div>
  <div class="fl3" aria-hidden="true">${FLOAT.map(([k, o, n, s], i) => `<div class="it"><div class="pv">${pv(k, o)}</div><div class="tag ${i < 2 ? 'ck' : ''}" data-tick="${i}"><i>${i < 2 ? '✓' : ''}</i><b style="font-weight:500">${n}</b><span class="grey">${s}</span></div></div>`).join('')}</div></div></section>

<section class="sec bk"><div class="lbp"><div class="lv">${labelMini()}<span class="stk" style="left:6%;top:12%;transform:rotate(-14deg)">Ground</span><span class="stk" style="right:8%;top:6%;transform:rotate(10deg)">Express</span><span class="stk" style="left:12%;bottom:8%;transform:rotate(8deg)">Local</span><span class="stk" style="right:4%;bottom:16%;transform:rotate(-6deg)">Pickup</span></div>
  <div><h2 class="d3">Labels in one click, rates side by side.</h2><p class="tx dim" style="margin-top:14px">Compare services for each order, print the label with the packing slip, and send tracking to the shopper automatically.</p><div class="btns"><a class="pill ln" href="#rates"><span>Compare sample rates</span></a></div></div></div></section>

<section class="sec bw"><div class="hd2"><h2 class="d2">Made to order, shipped on time.</h2><p>Every product has its own making time, so the promise shoppers see at checkout is one you can keep. <a class="arr" href="orders.html">See the order desk</a></p></div>
  <div class="bento">
    <div class="tile tall calc" id="rates"><div><span class="mono grey">Rate calculator · sample rates</span><h3 style="margin-top:8px">What will this order cost to ship?</h3>
      <label>Product</label><div class="seg6" id="cP">${Object.keys(WEIGHT).map((k, i) => `<button type="button" data-v="${k}" aria-pressed="${!i}">${PRODUCTS[k].name.split(' ').pop()}</button>`).join('')}</div>
      <label>Quantity</label><div class="seg6" id="cQ">${[1, 2, 3, 5].map((q, i) => `<button type="button" data-v="${q}" aria-pressed="${!i}">${q}</button>`).join('')}</div>
      <label>Destination</label><div class="seg6" id="cZ">${Object.entries(ZONES).map(([k, [n]], i) => `<button type="button" data-v="${k}" aria-pressed="${i === 1}">${n}</button>`).join('')}</div>
      <table aria-live="polite"><thead><tr><th>Service</th><th>Arrives</th><th>Rate</th></tr></thead><tbody id="cT"></tbody></table></div><p class="mono grey" id="cN"></p></div>
    <div class="tile"><h3>Packing slips that carry the personalisation</h3><div class="vis"><div class="slip"><div class="row1" style="display:flex;justify-content:space-between"><b>James & Co</b><span class="mono">#LF-24818</span></div><div style="margin-top:6px">Insulated Bottle · Brushed steel · 750 ml</div><div class="spc">Engrave: “James” · Script · Icon: mountain<br>Check before packing ☐</div></div></div></div>
    <div class="tile"><h3>Making time per product, shown at checkout</h3><div class="vis"><div class="lt5">${Object.entries(LEAD).map(([k, v]) => `<div><span>${PRODUCTS[k].name}</span><span class="mono">${v}</span></div>`).join('')}</div></div></div>
    <div class="tile wide"><h3>A tracking page with a proof photo before it ships</h3><div class="vis" style="display:flex;gap:20px;align-items:center;justify-content:center;flex-wrap:wrap"><div class="pv" style="width:150px;aspect-ratio:1;background:#fff;padding:4%">${pv('tee', { text: 'ALEX', color: 'black' })}</div><div><b style="font-weight:500;font-size:18px">“ALEX” is printed ✓</b><div class="trk"><span>Placed</span><span>Making</span><span>Personalised</span><span class="o">Shipped</span></div></div></div></div>
  </div></section>

<section class="sec bw" style="padding-top:0"><h2 class="d2" style="margin-bottom:clamp(30px,4vw,56px)">Everything between the workshop and the door.</h2>
  <div class="grid6">${[['⌁', 'Rates side by side', 'Ground, express and local couriers compared for every order.'], ['▤', 'Batch labels', 'Print a day’s labels and slips together, grouped by product.'], ['⏱', 'Making time', 'Set per product; delivery dates update automatically.'], ['⌖', 'Local delivery and pickup', 'Offer drop-off in your city or pickup at the workshop.'], ['✉', 'Tracking emails', 'Sent at every stage, with a proof photo if you add one.'], ['↺', 'Remakes and returns', 'Create a return label or a remake order from the original.']].map(([i, h, p], n) => `<div data-rv style="--i:${n % 3}"><i>${i}</i><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></section>

<section class="sec bk"><div class="sld" data-slider><div class="q">${[['Shoppers see a real date at checkout, so nobody emails asking where their engraved bottle is.', 'James & Co'], ['Batch labels with the print spec on the slip saved us an hour every morning.', 'Alex Prints'], ['Local pickup turned our workshop into a place customers visit.', 'Haley Makes']].map(([q, n]) => `<div data-q><p class="qt">“${q}”</p><span class="mono grey" style="display:block;margin-top:20px">${n} · sample quote</span></div>`).join('')}<div class="ctl"><button class="rnd" data-prev aria-label="Previous">←</button><button class="rnd" data-pause aria-label="Pause">❚❚</button><button class="rnd" data-next aria-label="Next">→</button><span class="mono" data-cnt></span></div></div>
  <div class="ph"><img data-ph src="m/maker2.webp" alt="Maker holding a finished piece"><img data-ph src="m/print.webp" alt="Printed tee being folded"><img data-ph src="m/shop.webp" alt="Two shop owners at a counter"></div></div></section>

<section class="sec bk3 gc"><h2 class="d2">Ship more as you grow.</h2><p class="tx dim" style="margin:14px 0 clamp(30px,4vw,56px)">Tools that kick in when orders pick up.</p><div class="cards c2">${[['▦', 'Production partners', 'Send orders with their spec to a print or engraving partner you choose, and track them like your own.'], ['⇄', 'Several workshops', 'Route each order to the workshop that makes that product, with its own making time.']].map(([i, h, p]) => `<div><span class="ic">${i}</span><h3 class="d4">${h}</h3><p class="tx dim">${p}</p><a class="arr" href="orders.html">Learn more</a></div>`).join('')}</div></section>

${closing('Ship it like', 'you made it’', { signup: false, second: ['See orders', 'orders.html'] })}
<div class="fp"><ol><li>All rates, delivery times and services on this page are sample figures for the prototype.</li><li>Making times are set by each seller per product.</li><li>Carrier names are generic service levels, not specific companies.</li></ol></div>
${related(['orders', 'tax', 'checkout'], 'More from LindoFlex', false)}`;

boot('shipping', html, () => {
  const st = { p: 'tee', q: 1, z: 'domestic' };
  const draw = () => {
    const w = WEIGHT[st.p] * st.q, z = ZONES[st.z][1];
    const rows = SPEEDS.map(([n, base, per, eta]) => ({ n, eta: st.z === 'intl' && n === 'Local courier' ? null : eta, r: n === 'Local courier' ? (st.z === 'local' ? base + w * .8 : null) : (base + w * per) * (1 + z * .9) })).filter(r => r.r != null && r.eta);
    const min = Math.min(...rows.map(r => r.r));
    $('#cT').innerHTML = rows.map(r => `<tr class="${r.r === min ? 'best' : ''}"><td>${r.n}${r.r === min ? ' <span class="badge">Lowest</span>' : ''}</td><td>${r.eta}</td><td>${money(r.r)}</td></tr>`).join('');
    $('#cN').textContent = `${st.q} × ${PRODUCTS[st.p].name} · ${w.toFixed(1)} lb · ships after ${LEAD[st.p]} of making`;
  };
  [['#cP', 'p', String], ['#cQ', 'q', Number], ['#cZ', 'z', String]].forEach(([id, k, f]) => $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st[k] = f(b.dataset.v); $$(`${id} button`).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); }));
  draw();
  // the third order tag ticks on a loop
  const t = $('[data-tick="2"]'); if (!RM) setInterval(() => { const on = !t.classList.contains('ck'); t.classList.toggle('ck', on); t.querySelector('i').textContent = on ? '✓' : ''; }, 2200);
});
