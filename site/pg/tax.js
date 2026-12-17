// /tax — the clearest stacked-panel page. Hero with a photo and overlapping state tax cards, three reassurances,
// a bento with a self-drawing line and a working sample calculator, quote, pricing statement, resources,
// related tools and an FAQ.
import { boot, $, $$, pv, img, faq, closing, money, PRODUCTS, href, FLAT } from '../kit.js';

const STATES = [['New York', 8.875], ['California', 7.25], ['Texas', 6.25], ['Illinois', 6.25], ['Washington', 6.5], ['Florida', 6.0], ['Oregon', 0], ['Delaware', 0]];
const ITEMS = [['tee', { text: 'ALEX' }, 34], ['bottle', { text: 'James' }, 46], ['sneaker', { text: 'KEV' }, 132], ['mug', { text: 'Haley' }, 22], ['locket', { text: 'Alex' }, 467]];

const html = `<style>
.tx0{background:var(--g3)}
.tx0 h1{font-size:clamp(40px,5.4vw,84px);line-height:1;letter-spacing:-.03em}
.ph3{position:relative;max-width:438px;justify-self:end;width:100%}
.ph3 .tc2{position:absolute;left:-26%;width:62%;background:#fff;padding:12px 14px;box-shadow:0 20px 40px -20px rgba(0,0,0,.35);font-size:13px}
.ph3 .tc2 b{display:block;font-size:20px;font-weight:500;margin-top:4px}
.re3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--pad);border-top:1px solid #000;padding-top:24px}
.re3 i{font-style:normal;display:inline-grid;place-items:center;width:34px;height:34px;border:1px solid #000;border-radius:50%;margin-bottom:14px}
.re3 p{font-size:15px;line-height:1.3;color:#555}.re3 b{display:block;color:#000;font-weight:500;font-size:18px;margin-bottom:4px}
.bt5{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--pad)}
.bt5 .tile{background:var(--g3)}
.bt5 .wd{grid-column:span 2;background:#111;color:#fff}
.bt5 .tile:hover img{transform:scale(1.1)}
.bt5 img{transition:transform .5s cubic-bezier(.4,0,.2,1)}
.lc2{position:relative}
.lc2 svg{width:100%;height:auto;display:block;overflow:visible}
.lc2 .dr{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .9s cubic-bezier(.4,0,.2,1) .5s}
.lc2[data-in=true] .dr{stroke-dashoffset:0}
.lc2 .dt{opacity:0;transition:opacity .5s .9s}.lc2 .dt2{transition-delay:1.1s}.lc2[data-in=true] .dt{opacity:1}
.lc2 .tg2{position:absolute;right:0;top:-6px;background:#fff;color:#000;padding:8px 10px;font:500 11px var(--mono);text-transform:uppercase;opacity:0;transition:opacity .5s 1.4s}
.lc2[data-in=true] .tg2{opacity:1}
.calc2 select,.calc2 input{width:100%;border:0;border-bottom:1px solid #000;background:transparent;min-height:42px;font-size:16px;outline:0}
.calc2 label{display:block;font:500 10px var(--mono);text-transform:uppercase;color:var(--g);margin:12px 0 2px}
.calc2 .out{margin-top:16px;border-top:1px solid #000;padding-top:10px;font-variant-numeric:tabular-nums}
.calc2 .out div{display:flex;justify-content:space-between;padding:4px 0;font-size:14px}
.calc2 .out .t{font-size:20px;border-top:1px solid var(--g2);margin-top:6px;padding-top:8px}
.qp{background:#141414;color:#fff}
.res a{display:flex;justify-content:space-between;align-items:center;gap:20px;padding:22px 0;border-top:1px solid #000}
.res a:last-child{border-bottom:1px solid #000}
.res a h3{font-size:clamp(20px,1.9vw,28px)}
.rel3 a{display:flex;flex-direction:column;gap:14px;border-top:1px solid #000;padding-top:18px}
@media(max-width:900px){.re3,.bt5{grid-template-columns:minmax(0,1fr)}.bt5 .wd{grid-column:auto}.ph3{justify-self:start}.ph3 .tc2{left:4%}}
</style>
<section class="hero tx0" data-stack><div class="hsplit"><div><span class="eb">Tax</span><h1>Sales tax,<br>sorted for every<br>personalised order.</h1><p class="lead dim" style="margin-top:22px">The right rate on every order, including the options, shipping and discounts, with reports ready when you file.</p><div class="btns"><a class="pill" href="start.html">Start for free <span>→</span></a></div><p class="fine">Rates on this page are sample figures, not tax advice</p></div>
  <div class="ph3">${img('m/print.webp', 'Printed tee being folded', { ar: '1' })}${[['New York', '8.875%', 18], ['California', '7.25%', 46], ['Texas', '6.25%', 72]].map(([s, r, t], i) => `<div class="tc2" data-rv="x" style="top:${t}%;--i:${i * 3}"><span class="mono grey">${s}</span><b>${r}</b></div>`).join('')}</div></div>
  <div class="re3" style="margin-top:clamp(50px,6vw,90px)">${[['✓', 'Calculated at checkout', 'Shoppers see tax before they pay, on the full price of their design.'], ['⌂', 'Knows where you owe', 'Alerts when sales in a state get close to a registration threshold.'], ['▤', 'Reports when you file', 'Tax collected by state and month, ready to export.']].map(([i, b, p]) => `<div><i>${i}</i><p><b>${b}</b>${p}</p></div>`).join('')}</div></section>

<section class="sec bw" data-stack><div class="hdc"><h2 class="d1" style="font-size:clamp(36px,4.6vw,72px)">One less thing to work out by hand.</h2></div>
  <div class="bt5"><div class="tile wd"><div><span class="mono grey">Tax collected · this year</span><h3 style="margin-top:8px">Every order, every state, tracked as you sell.</h3></div><div class="lc2" data-draw><span class="tg2">$4,912 collected</span><svg viewBox="0 0 450 200" fill="none"><path class="dr" pathLength="1" d="M10 180 C120 170 160 110 240 100 S380 60 440 20" stroke="#fff" stroke-width="4"/><circle class="dt" cx="10" cy="180" r="6" fill="#fff"/><circle class="dt dt2" cx="440" cy="20" r="6" fill="#fff"/></svg></div></div>
    <div class="tile calc2" id="calc"><div><span class="mono grey">Try it · sample rates</span><h3 style="margin-top:8px">What would the tax be?</h3></div><div><label for="tS">Ship to</label><select id="tS">${STATES.map(([s, r]) => `<option value="${r}">${s} · ${r}%</option>`).join('')}</select><label for="tI">Item</label><select id="tI">${ITEMS.map(([k, o, p], i) => `<option value="${i}">${PRODUCTS[k].name} “${o.text}” · ${money(p)}</option>`).join('')}</select><label for="tQ">Quantity</label><input id="tQ" type="number" min="1" max="50" value="1" inputmode="numeric"><div class="out" aria-live="polite" id="tO"></div></div></div>
    <div class="tile" style="padding:0;min-height:260px">${img('m/laptop.webp', 'Seller at a laptop', { ar: '4/3', style: 'height:100%' })}</div>
    <div class="tile"><h3>Options are taxed with the product</h3><div class="vis"><div class="ui" style="width:100%;padding:12px">${[['Heavyweight Tee', 28], ['Print “ALEX”', 6], ['Full back', 8]].map(([a, b]) => `<div class="row1" style="padding:5px 0"><span>${a}</span><span>${money(b)}</span></div>`).join('')}<div class="hr"></div><div class="row1"><span>Tax · 8.875%</span><b>${money(42 * .08875)}</b></div></div></div></div>
    <div class="tile"><h3>Thresholds watched for you</h3><div class="vis"><div class="ui" style="width:100%;padding:12px"><span class="mono grey">California · sales this year</span><div style="height:8px;background:#eee;margin:10px 0 6px"><div style="width:82%;height:100%;background:#000"></div></div><div class="row1"><span>$82,000 of $100,000</span><span class="bad">Close</span></div></div></div></div></div></section>

<section class="sec qp" data-stack><p class="qt">“Tax used to be a spreadsheet at the end of every quarter. Now it’s a report I download.”</p><span class="mono grey">Haley Makes · sample quote</span></section>

<section class="sec bk" data-stack><div class="hd2" style="margin:0"><h2 class="d2">Calculation is included while you build.</h2><div><p class="dim">Pricing for filing on your behalf is still being set for this prototype.</p><div class="btns"><a class="pill inv" href="start.html">Start for free <span>→</span></a></div><p class="fine">LindoFlex is not a tax adviser. Check obligations with a professional.</p></div></div></section>

<section class="sec bg res" data-stack><h2 class="d2" style="margin-bottom:clamp(30px,4vw,56px)">Learn the basics.</h2>${[['When do I need to collect sales tax?', 'A plain-language guide to thresholds and registration.'], ['Are personalised items taxed differently?', 'Why options and customisation usually follow the product.'], ['How do I file my first return?', 'What to export from LindoFlex and where it goes.']].map(([h, p]) => `<a href="#faq"><div><h3>${h}</h3><p class="tx dim" style="margin-top:6px">${p}</p></div><span class="rnd">→</span></a>`).join('')}</section>

<section class="sec bw rel3" data-stack><h2 class="d2" style="margin-bottom:clamp(30px,4vw,56px)">Works with the rest of LindoFlex.</h2><div class="cards">${['checkout', 'payments', 'orders'].map(k => { const p = FLAT.find(x => x.k === k); return `<a href="${href(k)}"><span class="mono grey">${p.g}</span><h3 class="d4">${p.n}</h3><p class="tx dim">${p.d}.</p><span class="rnd" style="align-self:flex-start">→</span></a>`; }).join('')}</div></section>

<section class="sec bg" id="faq">${faq([
  ['Does LindoFlex calculate sales tax automatically?', 'Yes. Tax is calculated at checkout from the shopper’s address and the full price of the item, including its options. Rates on this page are sample figures.'],
  ['Is the customisation taxed?', 'In most places, options such as engraving or printing are part of the product’s price and are taxed with it. Check local rules for your products.'],
  ['What about shipping?', 'Some states tax shipping and some do not. LindoFlex applies the rule for the destination.'],
  ['How do I know where I need to register?', 'LindoFlex tracks your sales by state and warns you as you approach a threshold.'],
  ['Can I export my tax reports?', 'Yes, by state and by month, as a spreadsheet.'],
  ['Do you file returns for me?', 'Filing on your behalf is planned. Pricing is still being set.'],
  ['Is this tax advice?', 'No. LindoFlex calculates and reports. Speak to a tax professional about your obligations.'],
])}</section>
${closing('Sell anywhere,', 'stay square’', { signup: false, second: ['See checkout', 'checkout.html'] })}`;

boot('tax', html, () => {
  const run = () => { const r = +$('#tS').value, [k, o, p] = ITEMS[+$('#tI').value], q = Math.min(50, Math.max(1, +$('#tQ').value || 1)); const sub = p * q, t = Math.round(sub * r) / 100;
    $('#tO').innerHTML = `<div><span>Subtotal</span><span>${money(sub)}</span></div><div><span>Tax · ${r}%</span><span>${money(t)}</span></div><div class="t"><span>Total</span><b style="font-weight:500">${money(sub + t)}</b></div>${r === 0 ? '<div><span class="grey">No state sales tax in this sample</span></div>' : ''}`; };
  ['#tS', '#tI', '#tQ'].forEach(id => $(id).addEventListener('input', run)); run();
});
