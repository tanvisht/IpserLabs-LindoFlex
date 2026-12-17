// /checkout — dark hero with a stat box and a checkout whose option pills switch on; a logo row; the interactive
// demo (toggles attached to a live checkout open features inside it and change the total); benefits with video;
// a timed product tour; a collage of eleven checkouts; a developer panel; the full feature list; sign-up close.
import { boot, $, $$, pv, vid, mq, closing, related, money, PRODUCTS, RM } from '../kit.js';

const LINES = [['bottle', { text: 'James', finish: 'steel', icon: 'peak' }, 'Insulated Bottle', '“James” · Brushed steel · 750 ml', 52], ['mug', { text: 'Alex', glaze: 'ink' }, 'Stoneware Mug', '“Alex” · Ink glaze', 22]];
const TG = [
  ['pickup', 'Local pickup', 'L', 0, `<div class="lb2">Delivery method</div><div class="opt2 on">● Pick up at the workshop · Brooklyn · Free</div><div class="opt2">○ Ship · Standard</div>`],
  ['gift', 'Gift message', 'L', 0, `<div class="lb2">Gift message</div><div class="fld2">Happy birthday, James! Love, Alex</div><div class="sm">Printed on a card in the box · free</div>`],
  ['proof', 'Proof before making', 'R', 0, `<div class="lb2">Proof</div><div class="opt2 on">☑ Email me a proof of the engraving before it’s made</div>`],
  ['rush', 'Rush making', 'R', 12, `<div class="lb2">Making time</div><div class="opt2">○ Standard · 3–5 days</div><div class="opt2 on">● Rush · next day · +$12.00</div>`],
  ['tip', 'Tip the maker', 'L', 4, `<div class="lb2">Tip the maker</div><div class="chips2"><span>$2</span><span class="on">$4</span><span>$6</span></div>`],
  ['upsell', 'Matching item', 'R', 18, `<div class="lb2">Make one more</div><div class="row1" style="display:flex;gap:8px;align-items:center"><span class="pv" style="width:40px;height:40px;background:#f2f2f0;flex:none">${pv('mug', { text: 'James', glaze: 'cream' })}</span><span style="flex:1">Mug with “James” · added</span><b>$18.00</b></div>`],
];
const REF = [['Guest checkout', 'Buy without an account; one is created after the order.'], ['One-tap for returning shoppers', 'Saved details and saved designs.'], ['Design snapshot', 'Every option frozen at the moment of payment.'], ['Live price', 'Totals update as options change; no surprises.'], ['Discount codes', 'Codes and automatic offers, shown on the line they apply to.'], ['Gift messages', 'Printed on a card in the box.'], ['Local pickup', 'Collect from the workshop.', 'Starter'], ['Rush making', 'Charge for faster making, per product.'], ['Proof before making', 'Shopper approves the engraving or print first.', 'Growth'], ['Edit window', 'Let shoppers fix a typo until making starts.'], ['Tips', 'Let shoppers tip the maker.'], ['Matching items', 'Offer the same name on another product.'], ['Payment retry', 'A failed payment keeps the bag and every option.'], ['Address checks', 'Catch typos before the label is printed.'], ['Local currencies', 'Charge in the shopper’s currency.', 'Growth'], ['Taxes and duties', 'Calculated on the full price of the design.'], ['Delivery dates', 'Making time plus shipping, shown up front.'], ['Order notes', 'Free text for the maker.'], ['Accessible by default', 'Keyboard, screen reader and contrast checked.'], ['Branding', 'Your fonts, colours and logo.'], ['Checkout in chat', 'The same checkout inside conversations.', 'Pro'], ['Checkout extensions', 'Add your own fields and steps.', 'Pro']];

const ck = (o = {}) => `<div class="ck2 ${o.cls || ''}"><div class="cm"><div class="row1" style="display:flex;justify-content:space-between"><b>James & Co</b><span class="mono grey">Secure checkout</span></div>
  <div class="lb2" style="margin-top:14px">Contact</div><div class="fld2">alex@example.com</div>
  <div class="lb2">Delivery</div><div class="fld2">Alex Ortiz · 21 Bleecker St, New York</div>
  ${o.slots ? TG.map(([k, , , , h]) => `<div class="slot2" id="sl-${k}"><div><div class="in2">${h}</div></div></div>`).join('') : ''}
  <div class="lb2">Payment</div><div class="fld2" style="display:flex;justify-content:space-between"><span>Card ···· 4242</span><span class="mono grey">sample</span></div>
  <div class="paybtn">Pay now · <span class="tot">${money(74 * 1.08875)}</span></div></div>
  <div class="cs"><span class="mono grey">Order summary</span>${LINES.map(([k, ob, n, d, p]) => `<div class="li"><span class="pv">${pv(k, ob)}</span><span>${n}<small>${d}</small></span><b>${money(p)}</b></div>`).join('')}
  <div class="ex" id="${o.slots ? 'ckExtra' : ''}"></div>
  <div class="r"><span>Subtotal</span><span class="sub">${money(74)}</span></div><div class="r"><span>Tax · sample</span><span class="tx5">${money(74 * .08875)}</span></div><div class="r t"><span>Total</span><span class="tot">${money(74 * 1.08875)}</span></div></div></div>`;

const html = `<style>
.ck0{background:#000;color:#fff;position:relative;overflow:hidden}
.ck0::before{content:"";position:absolute;inset:0;background:radial-gradient(at 109% 34%,rgba(255,255,255,.14) 5%,transparent 49%),radial-gradient(at 71% 67%,rgba(255,255,255,.09) 6%,transparent 34%);pointer-events:none}
.ck0>*{position:relative}
.ck2{background:#fff;color:#000;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);font-size:12px;box-shadow:0 30px 60px -20px rgba(0,0,0,.5);text-align:left}
.ck2 .cm{padding:18px}.ck2 .cs{background:#f2f2f0;padding:18px;display:flex;flex-direction:column;gap:4px}
.lb2{font:500 9px var(--mono);text-transform:uppercase;color:var(--g);margin:12px 0 5px}
.fld2{border:1px solid var(--g2);padding:9px 10px}
.opt2{border:1px solid var(--g2);padding:9px 10px;margin-top:4px}.opt2.on{border-color:#000}
.chips2{display:flex;gap:6px}.chips2 span{border:1px solid var(--g2);padding:6px 12px;border-radius:999px}.chips2 span.on{background:#000;color:#fff;border-color:#000}
.sm{font-size:10px;color:#777;margin-top:4px}
.paybtn{margin-top:16px;background:#000;color:#fff;text-align:center;padding:13px;border-radius:999px;font:500 10px var(--mono);text-transform:uppercase}
.cs .li{display:grid;grid-template-columns:44px 1fr auto;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid #e2e2e0}
.cs .li .pv{width:44px;height:44px;background:#fff;padding:2px}.cs .li small{display:block;color:#777;font-size:10px;margin-top:2px}
.cs .r{display:flex;justify-content:space-between;padding:3px 0;font-variant-numeric:tabular-nums}.cs .r.t{font-size:16px;border-top:1px solid #d6d6d6;margin-top:6px;padding-top:8px}
.cs .ex .r{color:#333}
.slot2{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s var(--ec)}.slot2.open{grid-template-rows:1fr}
.slot2>div{overflow:hidden}
.slot2 .in2{padding:2px 0 4px;transition:box-shadow .8s}
.slot2.glow .in2{box-shadow:0 0 0 2px #000,0 0 24px rgba(0,0,0,.25)}
.hp{position:relative}
.hp .pl{position:absolute;background:#fff;color:#000;border-radius:999px;padding:8px 14px;font-size:12px;display:flex;gap:8px;align-items:center;box-shadow:0 10px 30px -10px rgba(0,0,0,.6);transition:background .3s,color .3s}
.hp .pl i{width:26px;height:14px;border-radius:999px;background:#ccc;position:relative;transition:background .2s}.hp .pl i::after{content:"";position:absolute;left:2px;top:2px;width:10px;height:10px;border-radius:50%;background:#fff;transition:transform .2s}
.hp .pl.on{background:#000;color:#fff;box-shadow:0 0 0 1px #fff}.hp .pl.on i{background:#fff}.hp .pl.on i::after{transform:translateX(12px);background:#000}
.lr{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap;align-items:center;opacity:.85}
.lr span{font:900 clamp(16px,1.6vw,24px) var(--mark);font-stretch:112%;letter-spacing:-.03em}.lr span.s{font:italic 500 clamp(18px,1.8vw,26px) Georgia,serif}
.demo{display:grid;grid-template-columns:minmax(0,170px) minmax(0,1fr) minmax(0,170px);gap:clamp(14px,2vw,26px);align-items:start;max-width:1180px;margin:0 auto}
.demo .side{display:flex;flex-direction:column;gap:12px;position:sticky;top:110px}
.demo .tg2{position:relative;display:flex;align-items:center;gap:10px;justify-content:space-between;border:0;border-radius:999px;background:#1c1c1c;color:#fff;padding:12px 14px;cursor:pointer;font-size:14px;text-align:left;transition:background .2s}
.demo .tg2 .sw{width:32px;height:18px;border-radius:999px;background:#444;position:relative;flex:none;transition:background .2s}
.demo .tg2 .sw::after{content:"";position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:#bbb;transition:transform .2s ease,background .2s}
.demo .tg2[aria-pressed=true]{background:#fff;color:#000}.demo .tg2[aria-pressed=true] .sw{background:#000}.demo .tg2[aria-pressed=true] .sw::after{transform:translateX(14px);background:#fff}
.demo .tg2[aria-pressed=false]::before{content:"";position:absolute;inset:-18px;z-index:-1;border-radius:999px;background:radial-gradient(circle,rgba(255,255,255,.22),transparent 70%);animation:gl3 3s linear infinite}
@keyframes gl3{0%,100%{opacity:.7;transform:scale(1)}15%{opacity:1;transform:scale(1.3)}}
.demo .mk5{position:sticky;top:110px;background:rgba(255,255,255,.5);padding:12px;border-radius:30px}
.demo .mk5 .ck2{border-radius:18px;overflow:hidden}
.colg{display:flex;gap:18px;align-items:flex-start;justify-content:center;overflow:hidden;margin:0 calc(var(--pad)*-1);padding:20px 0 40px}
.colg .ck3{flex:none;border:1px solid var(--g2);border-radius:10px;overflow:hidden;box-shadow:0 30px 40px -15px rgba(0,0,0,.2);background:#fff;padding:12px;font-size:11px}
.colg .ck3 .pv{aspect-ratio:1;background:#f2f2f0;margin:8px 0}
.devp{background:#0b0b0b;color:#fff;position:relative;overflow:hidden}
.devp::before{content:"";position:absolute;left:-10%;top:20%;width:60%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.12),transparent 65%);filter:blur(30px)}
.devp .gt{background:linear-gradient(#fff,#777);-webkit-background-clip:text;background-clip:text;color:transparent}
.devp pre{margin:0;background:#000;border:1px solid #262626;padding:18px;font:400 12px/1.6 var(--mono);color:#d4d4d4;overflow:auto;position:relative}
.devp pre i{font-style:normal;color:#777}
.refl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 var(--pad);border-top:1px solid #333}
.refl>div{padding:18px 0;border-bottom:1px solid #262626}
.refl h4{font-size:19px;margin-bottom:4px}.refl p{font-size:14px;color:#a3a3a3;line-height:1.35}
@media(max-width:1000px){.demo{grid-template-columns:minmax(0,1fr)}.demo .side{position:static;flex-direction:row;flex-wrap:wrap}.demo .mk5{position:static}.hp .pl{display:none}}
@media(max-width:700px){.ck2{grid-template-columns:minmax(0,1fr)}.refl{grid-template-columns:minmax(0,1fr)}}
</style>
<section class="hero ck0"><div class="hsplit"><div><span class="eb grey">Checkout</span><h1 class="d1" style="font-size:clamp(40px,5.4vw,84px)">The checkout that keeps every detail.</h1><p class="lead dim" style="margin-top:20px">Fast for shoppers, and exact for you: every name, colour and option is frozen the moment they pay.</p>
  <div class="statbox">${[['1 tap', 'returning shoppers'], ['0', 'options lost on retry'], ['22', 'features built in']].map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
  <div class="btns"><a class="pill inv" href="start.html">Start for free <span>→</span></a></div><p class="fine">Figures describe this prototype, not customer results</p></div>
  <div class="hp" id="hp">${ck()}${[['Local pickup', '-6%', '18%'], ['Gift message', '-8%', '48%'], ['Proof first', '82%', '30%'], ['Rush making', '84%', '62%']].map(([t, l, tp], i) => `<span class="pl" style="left:${l};top:${tp}" data-p="${i}"><i></i>${t}</span>`).join('')}</div></div></section>

<section class="sec bk tight" style="border-top:1px solid #1a1a1a"><div class="lr" aria-label="Sample stores">${['Alex Prints', 'James & Co', "Kevin's Kicks", 'Haley Makes', 'Paris Lockets'].map((n, i) => `<span class="${i % 2 ? 's' : ''}">${n}</span>`).join('')}</div><p class="sample">Sample stores</p></section>

<section class="sec bk" style="overflow:clip"><div class="hdc"><span class="eb grey">( Try it )</span><h2 class="d2">Switch a feature on. Watch it appear.</h2><p class="lead dim">Each switch adds a real feature to James & Co’s checkout. The total updates with it.</p></div>
  <div class="demo" data-rv><div class="side">${TG.filter(t => t[2] === 'L').map(([k, n, , a]) => `<button type="button" class="tg2" data-tg aria-pressed="false" aria-controls="sl-${k}" data-a="${a}" data-n="${n}">${n}<span class="sw"></span></button>`).join('')}</div>
  <div class="mk5">${ck({ slots: 1, cls: 'live' })}</div>
  <div class="side">${TG.filter(t => t[2] === 'R').map(([k, n, , a]) => `<button type="button" class="tg2" data-tg aria-pressed="false" aria-controls="sl-${k}" data-a="${a}" data-n="${n}">${n}<span class="sw"></span></button>`).join('')}</div></div><p class="sample" style="text-align:center">Sample prices · nothing is charged</p></section>

<section class="sec bk2 line-t"><div class="row">${vid('m/ai.mp4', { ar: '530/400', label: 'Checkout inside a chat' })}<div><span class="eb grey">Everywhere</span><h2 class="d3">One checkout, wherever they shop.</h2><ul class="items">${[['In your store', 'Every product, any options, one bag.'], ['In social and chat', 'The same checkout opens inside conversations.'], ['At the counter', 'Take personalised orders in person with the same rules.']].map(([b, t]) => `<li><b>${b}</b>${t}</li>`).join('')}</ul><a class="arr" href="payments.html" style="margin-top:22px">See payments</a></div></div></section>

<section class="sec bw"><div class="hd2"><h2 class="d2">Built to convert.</h2><p>Three things that keep shoppers moving from preview to paid.</p></div><div class="tmr" data-timer="7000"><ol>${[['A price that never surprises', 'Every option shows its cost as it’s chosen, so the total at checkout is the one they expected.'], ['Retry without retyping', 'If a payment fails, the bag and every name, colour and file stay exactly as they were.'], ['Edit until it’s made', 'A short window to fix a typo after paying, set by you.']].map(([h, p]) => `<li data-ti><span class="bar"><i></i></span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
  <div class="mw lt" style="--ar:530/440">${[`<div class="ui" style="width:80%;padding:14px">${[['Default', 28], ['Black', 0], ['Print “KEVIN”', 6], ['Full back', 8]].map(([a, b]) => `<div class="row1" style="padding:6px 0;border-bottom:1px solid #eee"><span>${a}</span><span>${b ? money(b) : 'Included'}</span></div>`).join('')}<div class="row1" style="margin-top:8px"><b>Total</b><b>${money(42)}</b></div></div>`, `<div class="ui" style="width:80%;padding:14px"><div style="background:#000;color:#fff;padding:10px;font-size:12px">Your payment didn't go through. Your bag and every personalisation are saved.</div><div class="row1" style="margin-top:10px"><span>Tee “KEVIN” · Black · back</span><b>${money(42)}</b></div><div class="btn" style="margin-top:10px">Retry · ${money(45.73)}</div></div>`, `<div class="ui" style="width:80%;padding:14px"><span class="mono grey">Order #LF-24901 · editable for 2 h</span><div style="font:900 22px var(--mark);font-stretch:112%;border-bottom:1px solid #000;padding:6px 0;margin:8px 0"><s style="color:#999">KEVN</s> KEVIN</div><div class="btn">Save change</div></div>`].map((h, i) => `<div class="pane ${i ? '' : 'on'}" data-tp>${h}</div>`).join('')}</div></div></section>

<section class="sec bw" style="padding-top:0;overflow:hidden"><div class="hdc"><h2 class="d2">Every product, the same great checkout.</h2></div><div class="colg">${[['tee', { text: 'ALEX' }, 180], ['bottle', { text: 'Haley', finish: 'sage' }, 220], ['sneaker', { text: 'JA', way: 'midnight' }, 260], ['mug', { text: 'James', glaze: 'ink' }, 200], ['locket', { text: 'Alex' }, 240], ['tee', { text: 'HALEY', color: 'cobalt' }, 280], ['bottle', { text: 'Kevin', finish: 'snow' }, 240], ['mug', { text: 'Haley', glaze: 'clay' }, 200], ['sneaker', { text: 'KH', way: 'sand' }, 220], ['locket', { text: 'Mum', metal: 'rose' }, 180], ['tee', { text: 'KEVIN', color: 'black' }, 200]].map(([k, o, w], i) => `<div class="ck3" data-rv style="--i:${i % 6};width:${w}px;margin-top:${[40, 0, 60, 20, 0, 50, 10, 70, 30, 0, 40][i]}px"><b>${PRODUCTS[k].store}</b><div class="pv">${pv(k, o)}</div><div style="display:flex;justify-content:space-between"><span>“${o.text}”</span><b>${money(PRODUCTS[k].base + 6)}</b></div><div class="paybtn" style="margin-top:8px;padding:9px">Pay now</div></div>`).join('')}</div></section>

<section class="sec devp"><div class="hdc" style="position:relative"><span class="eb gt">For developers</span><h2 class="d2">Make the checkout yours.</h2></div><div class="row" style="position:relative"><pre aria-label="Example code"><i>// add a field to checkout for engraved items</i>
lindoflex.checkout.extend({
  when: line => line.options.text,
  field: {
    label: "Pronunciation note for the maker",
    max: 60,
  },
});</pre><ul class="items" style="margin:0">${[['Extensions', 'Add your own fields, steps and offers.'], ['Webhooks', 'Get the frozen design spec the moment an order is paid.'], ['Your branding', 'Fonts, colours and logo, without code.']].map(([b, t]) => `<li><b>${b}</b>${t}</li>`).join('')}</ul></div><p class="sample" style="position:relative;text-align:center">Illustrative code, not a published API</p></section>

<section class="sec bk"><h2 class="d2" style="margin-bottom:clamp(30px,4vw,56px)">Everything in checkout.</h2><div class="refl">${REF.map(([h, p, b]) => `<div><h4>${h}${b ? `<span class="badge">${b}</span>` : ''}</h4><p>${p}</p></div>`).join('')}</div></section>

${closing('Checkout that', 'keeps its word’')}
${related(['payments', 'accounts', 'tax'], 'More from LindoFlex', false)}`;

boot('checkout', html, () => {
  // interactive demo: total follows the switches
  const live = $('.mk5 .ck2'), base = 74;
  const sum = () => { const on = $$('.demo .tg2[aria-pressed=true]'); const add = on.reduce((a, b) => a + +b.dataset.a, 0); const sub = base + add, tx = Math.round(sub * 8.875) / 100;
    $('#ckExtra').innerHTML = on.filter(b => +b.dataset.a).map(b => `<div class="r"><span>${b.dataset.n}</span><span>${+b.dataset.a > 0 ? '+' : '−'}${money(Math.abs(+b.dataset.a))}</span></div>`).join('');
    $('.sub', live).textContent = money(sub); $('.tx5', live).textContent = money(tx); $$('.tot', live).forEach(t => t.textContent = money(sub + tx)); };
  document.addEventListener('tg', sum); sum();
  // hero pills switch on in turn
  const pls = $$('#hp .pl'); let i = 0; if (!RM) setInterval(() => { pls.forEach((p, j) => p.classList.toggle('on', j < i % (pls.length + 1))); i++; }, 1400); else pls.forEach(p => p.classList.add('on'));
});
