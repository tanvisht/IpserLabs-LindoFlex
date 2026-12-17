// /customer-accounts — the calmest page: warm-gray hero with a tilted storefront and a cycling account panel,
// alternating rows, spec rows on black with a developer card, close.
import { boot, $, $$, pv, store, closing, related, RM, PRODUCTS, money } from '../kit.js';

const panel = [
  `<span class="mono grey">Sign in to James & Co</span><div style="font-size:14px;margin:8px 0">Enter the code we sent to james@example.com</div><div class="code">${[4, 8, 1, 9, 0, 6].map(n => `<b>${n}</b>`).join('')}</div><div class="btn" style="margin-top:12px">Continue</div><span class="mono grey" style="display:block;margin-top:10px">No password to remember</span>`,
  `<span class="mono grey">Orders</span>${[['bottle', { text: 'James' }, 'Making', 1], ['mug', { text: 'Alex', glaze: 'ink' }, 'Shipped', 0], ['tee', { text: 'JAMES', color: 'sage' }, 'Delivered', 0]].map(([k, o, s, on]) => `<div class="row1" style="margin:8px 0"><span style="display:flex;gap:8px;align-items:center"><span class="pv" style="width:36px;height:36px;background:#f2f2f0">${pv(k, o)}</span><span>${PRODUCTS[k].name}<br><span class="grey" style="font-size:10px">“${o.text}”</span></span></span><span class="chip ${on ? 'on' : ''}">${s}</span></div>`).join('')}`,
  `<span class="mono grey">Saved designs</span><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">${[['bottle', { text: 'James', finish: 'steel' }], ['locket', { text: 'Mum', metal: 'rose' }]].map(([k, o]) => `<div style="background:#f2f2f0;padding:6px"><div class="pv" style="aspect-ratio:1">${pv(k, o)}</div><div style="font-size:10px;margin-top:4px">“${o.text}”</div></div>`).join('')}</div><div class="btn" style="margin-top:10px">Reorder · ${money(50)}</div>`,
];
const ROWS = [
  ['Sign in with a code, not a password', 'Shoppers type their email and get a one-time code. Fewer forgotten passwords, fewer abandoned reorders.', 0],
  ['Track every order, down to the personalisation', 'Each order shows what was written, in which font and colour, and where it is: making, personalising or shipped.', 1],
  ['Saved designs, reordered in one tap', 'A name on a bottle this year becomes a gift for someone else next year. Designs stay saved, ready to edit or reorder.', 2],
];
const SPEC = [
  ['One-time code sign-in', 'Email codes replace passwords. Accounts are created on first order, so there is nothing to set up.'],
  ['Order status by stage', 'Placed, making, personalising, shipped. Each stage can carry a proof photo from the maker.'],
  ['Saved designs', 'Every personalised item is saved with its options, ready to edit, gift or reorder.'],
  ['Edit before it is made', 'Shoppers can fix a typo in a name until the maker starts, inside a window you set.'],
  ['Returns and remakes', 'Request a remake or a return from the order page. You decide what is eligible.'],
  ['Addresses and gifting', 'Several saved addresses, and gift orders shipped straight to the recipient.'],
  ['Store credit and offers', 'Credit and offers appear in the account and apply at checkout automatically.'],
];

const html = `<style>
.ha{background:#eeeeec}
.tilt{perspective:1400px;position:relative;aspect-ratio:1;display:grid;place-items:center}
.tilt .st5{transform:rotateY(-18deg) rotateX(6deg) scale(.86);transform-origin:center;box-shadow:40px 40px 80px -30px rgba(0,0,0,.35)}
.tilt .acc{position:absolute;right:2%;top:14%;width:min(270px,58%);padding:16px;box-shadow:0 30px 60px -20px rgba(0,0,0,.35)}
.acc .p{display:none}.acc .p.on{display:block;animation:fi .5s var(--ec)}
@keyframes fi{from{opacity:0;transform:translateY(8px)}}
.code{display:grid;grid-template-columns:repeat(6,1fr);gap:4px}.code b{border:1px solid #000;text-align:center;padding:7px 0;font-weight:500}
.shot{box-shadow:0 20px 50px -20px rgba(0,0,0,.25);border-radius:8px;overflow:hidden;background:linear-gradient(135deg,#e9e9e6,#f7f7f5);padding:8%;aspect-ratio:530/340;display:grid;place-items:center}
.shot .ui{width:min(320px,100%);padding:16px}
.dev{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:var(--pad);border:1px solid #333;border-radius:16px;padding:clamp(18px,3vw,40px);margin-top:clamp(40px,5vw,70px);align-items:center}
.dev pre{margin:0;background:#0b0b0b;border:1px solid #262626;padding:16px;font:400 12px/1.6 var(--mono);color:#d4d4d4;overflow:auto}
.dev pre i{font-style:normal;color:#8c8c8c}
@media(max-width:900px){.dev{grid-template-columns:minmax(0,1fr)}}
</style>
<section class="hero ha"><div class="hsplit"><div><span class="eb">Customer accounts</span><h1 class="d1">Accounts that remember what they made.</h1><p class="lead dim">Sign-in without passwords, order tracking down to the engraving, and saved designs shoppers can reorder in one tap.</p><div class="btns"><a class="pill" href="start.html">Start for free <span>→</span></a></div><p class="fine">Included on every plan · prototype</p></div>
  <div class="tilt">${store('bottle', 'atelier')}<div class="ui acc" id="acc">${panel.map((p, i) => `<div class="p ${i ? '' : 'on'}">${p}</div>`).join('')}</div></div></div></section>

<section class="sec bw"><div class="rows">${ROWS.map(([h, p, k], i) => `<div class="row ${i % 2 ? 'rev' : ''}"><div class="shot" data-rv><div class="ui">${panel[k]}</div></div><div data-rv style="--i:1"><h2 class="d3">${h}</h2><p class="tx dim">${p}</p></div></div>`).join('')}</div></section>

<section class="sec bk"><h2 class="d2" style="max-width:14em;margin-bottom:clamp(36px,5vw,60px)">Everything a shopper expects after they press pay.</h2>
  <div class="spec">${SPEC.map(([h, p], i) => `<div data-rv><h3>${h}</h3><p>${p}</p><span class="mono">0${i + 1}</span></div>`).join('')}</div>
  <div class="dev"><div><span class="eb" style="color:#9ae6b4">For developers</span><h3 class="d3">Build on top of accounts.</h3><p class="tx dim" style="margin-top:12px">Read a shopper’s saved designs and order stages from your own apps, and add pages of your own to the account area.</p><p class="sample">Illustrative example, not a published API</p></div>
  <pre aria-label="Example code"><i>// fetch a shopper's saved designs</i>
const designs = await lindoflex.account
  .savedDesigns({ customer: "c_james" });

designs[0];
<i>// { product: "Insulated Bottle",</i>
<i>//   text: "James", font: "script",</i>
<i>//   finish: "steel", price: 46.00 }</i></pre></div></section>

<section class="sec bk3" style="text-align:center"><h2 class="d2">Give shoppers a reason to come back.</h2><div class="btns" style="justify-content:center"><a class="pill inv" href="start.html">Start for free <span>→</span></a></div></section>
${related(['checkout', 'orders', 'marketing'], 'More from LindoFlex', false)}`;

boot('accounts', html, () => {
  const ps = $$('#acc .p'); let i = 0;
  if (!RM) setInterval(() => { ps[i].classList.remove('on'); i = (i + 1) % ps.length; ps[i].classList.add('on'); }, 3200);
});
