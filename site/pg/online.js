// /online — the online store product page. Black opening with pinned parallax store columns, three cards,
// a word-by-word "choose your path", theme gallery, a travelling text block, custom content selector, app strip,
// an "any option" panel, three headless-style steps that light up with scroll, testimonials, close.
import { boot, $, $$, pv, store, vid, mq, closing, related, onProgress, clamp, THEMES, ORDER, PRODUCTS } from '../kit.js';

const COLS = [[['tee', 'mono'], ['locket', 'atelier'], ['mug', 'studio']], [['bottle', 'workshop'], ['sneaker', 'plain'], ['tee', 'gallery']], [['mug', 'atelier'], ['bottle', 'mono'], ['locket', 'workshop']]];
const LABELS = ['Theme', 'Custom code', 'Theme', 'Custom options', 'Theme', 'Headless', 'Theme', 'Theme', 'Custom code'];
const APPS = ['Print partner', 'Laser engraving', 'Embroidery', 'Reviews', 'Email', 'Gift notes', 'Loyalty', 'Proof photos', 'Bulk orders', 'Translations', 'Live chat', 'Wholesale', 'Subscriptions', 'Pre-orders', 'Size guides', 'Returns', 'Bundles', 'Pickup', 'Local delivery', 'Upsells'];

const html = `<style>
.on0{background:#000;color:#fff}
.on0 .tp{padding:calc(var(--pad) + 110px) var(--pad) 0}
.on0 h1{font-size:clamp(46px,7.4vw,112px);line-height:1.04;letter-spacing:-.03em;max-width:12em}
.on0 h1 .mk3{font:900 .9em/1 var(--mark);font-stretch:112%;letter-spacing:-.05em;display:inline-block;background:#fff;color:#000;padding:0 .12em;margin:0 .05em}
.on0 .sub{font-size:clamp(18px,2vw,28px);color:#bdbdbd;margin-top:22px;max-width:24em;line-height:1.15;animation:fd .5s linear .3s both}
@keyframes fd{from{opacity:0}}
.gw2{height:260vh;position:relative;margin-top:clamp(40px,5vw,70px)}
.gw2 .pin{position:sticky;top:0;height:100svh;overflow:hidden;display:flex;gap:clamp(12px,2vw,28px);padding:0 var(--pad)}
.gw2 .col{flex:1;display:flex;flex-direction:column;gap:clamp(12px,2vw,28px);will-change:transform}
.gw2 .sc{position:relative}
.gw2 .sc .st5{border-color:#222}
.gw2 .sc .lb{position:absolute;left:10px;bottom:10px;background:rgba(0,0,0,.75);backdrop-filter:blur(6px);color:#fff;font:500 10px var(--mono);text-transform:uppercase;padding:6px 10px;border-radius:999px}
.on1{background:#000;color:#fff}
.on1 .cd{background:#111}.on1 .cd .mw{--ar:282/198}
.path{background:#000;color:#fff;text-align:center}
.path h2{font-size:clamp(40px,6vw,96px);letter-spacing:-.03em;line-height:1}
.path .arw{display:inline-block;transition:transform .5s var(--e2) 1.1s}
.path h2[data-in=false] .arw{transform:rotate(-90deg)}
.paths{display:grid;grid-template-columns:1fr 1fr;gap:var(--pad);max-width:1100px;margin:clamp(40px,5vw,70px) auto 0;text-align:left}
.paths a{border:1px solid #333;padding:clamp(20px,3vw,40px);display:flex;flex-direction:column;gap:18px;min-height:340px;transition:background .3s cubic-bezier(.4,0,.2,1),color .3s;position:relative;overflow:hidden}
.paths a:hover{background:#fff;color:#000}
.paths a .gl{position:absolute;right:-20%;bottom:-30%;width:70%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.22),transparent 65%);filter:blur(20px);transition:opacity .3s}
.paths a:hover .gl{opacity:0}
.paths a .pv{width:44%;aspect-ratio:1;margin-top:auto;align-self:flex-end;background:#f2f2f0;padding:4%}
.gal{display:flex;gap:var(--pad);overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:10px;scrollbar-width:thin}
.gal a{flex:none;width:clamp(240px,26vw,404px);scroll-snap-align:start}
.gal a .tv{aspect-ratio:404/510;overflow:hidden;background:var(--g3)}
.gal a .tv .st5{border:0}
.trv{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(30px,5vw,90px)}
.trv .tall{background:var(--g3);aspect-ratio:3/4.4;display:grid;place-items:center;padding:6%}
.trv .tb{will-change:transform}
.sel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(30px,5vw,90px);align-items:center}
.sel ul{list-style:none;padding:0;margin:24px 0 0}
.sel li button{width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--g2);padding:18px 0;cursor:pointer;opacity:.45;transition:opacity .3s}
.sel li button[aria-selected=true]{opacity:1;border-bottom-color:#000}
.sel li b{display:block;font-weight:500;font-size:clamp(20px,1.9vw,28px)}
.sel li span{display:block;font-size:15px;color:#555;margin-top:6px;line-height:1.3}
.apps .app{width:88px;height:88px;flex:none;border-radius:20px;background:var(--g3);display:grid;place-items:center;text-align:center;font:500 9px/1.2 var(--mono);text-transform:uppercase;padding:8px;position:relative}
.apps .app:nth-child(3n){background:#000;color:#fff}.apps .app:nth-child(4n){background:#e5e5e2}
.apps .mqg{gap:18px;padding-right:18px}
.opt5{background:#141414;color:#fff}
.opt5 .lbl{display:inline-block;border:1px solid #fff;border-radius:999px;padding:6px 12px;font:500 10px var(--mono);text-transform:uppercase;margin-bottom:20px}
.opt5 .shot{margin-top:clamp(30px,4vw,56px);background:#fff;color:#000;padding:clamp(14px,2vw,26px);display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.2fr) minmax(0,.8fr);gap:var(--pad);align-items:start}
.opt5 .shot .pv{aspect-ratio:1;background:var(--g3);padding:6%}
.opt5 .shot .ui{border:0}
.hdl{background:#0b0b0b;color:#fff}
.steps5{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--pad);margin-top:clamp(36px,5vw,60px)}
.steps5>div{border-top:1px solid #fff;padding-top:18px;opacity:.25;transition:opacity .4s}
.steps5>div.on{opacity:1}
.steps5 i{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:10px;background:linear-gradient(135deg,#fff,#777);color:#000;font:500 13px var(--mono);font-style:normal;margin-bottom:18px}
.steps5 h3{font-size:clamp(20px,1.8vw,26px);margin-bottom:8px}.steps5 p{font-size:15px;line-height:1.3;color:#a3a3a3}
.steps5 pre{margin:16px 0 0;background:#000;border:1px solid #262626;padding:12px;font:400 11px/1.5 var(--mono);color:#bdbdbd;overflow:auto}
.tst{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.4fr);gap:clamp(30px,5vw,80px);align-items:center}
.tst .ph{aspect-ratio:1;position:relative;overflow:hidden;background:#111}
.tst .ph>*{position:absolute;inset:0;opacity:0;transition:opacity .5s}.tst .ph>.on{opacity:1}
.tst .ph .pv{padding:12%;background:#f2f2f0}
.tst [data-q][hidden]{display:none}
@media(max-width:900px){.paths,.trv,.sel,.tst,.steps5{grid-template-columns:minmax(0,1fr)}.opt5 .shot{grid-template-columns:minmax(0,1fr)}.gw2{height:auto}.gw2 .pin{position:relative;height:auto;max-height:110svh}.gw2 .col:nth-child(3){display:none}}
@media(prefers-reduced-motion:reduce){.gw2{height:auto}.gw2 .pin{position:relative;height:auto}}
</style>
<section class="on0"><div class="tp"><span class="eb grey">Online store</span><h1>Your store, built around <span class="mk3">L’</span> what you sell.</h1><p class="sub">Any product, any option, one store that previews it, prices it and sells it.</p><div class="btns"><a class="pill inv" href="start.html">Start for free <span>→</span></a></div></div>
  <div class="gw2" id="gw2"><div class="pin">${COLS.map((c, ci) => `<div class="col">${c.map(([k, t], i) => `<div class="sc">${store(k, t)}<span class="lb">${LABELS[ci * 3 + i]}</span></div>`).join('')}</div>`).join('')}</div></div></section>

<section class="sec on1"><div class="hdc"><h2 class="d2">Fast, findable, and personal on every screen.</h2></div><div class="cards">${[['Previews on every phone', 'Names, colours and placements render live, even on a slow connection.', 'tee', { text: 'FAST' }], ['Search that reads names', '“Bottle with James on it” finds the right product and opens it pre-filled.', 'bottle', { text: 'James' }], ['One page per product, any options', 'Swatches, text, numbers and uploads appear in the order you set.', 'mug', { text: 'Any', glaze: 'ink' }]].map(([h, p, k, o], i) => `<div class="cd" data-rv style="--i:${i}"><div class="mw lt" style="display:grid;place-items:center;padding:6%"><div class="pv" style="width:52%;aspect-ratio:1">${pv(k, o)}</div></div><div class="bd"><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div></section>

<section class="sec path"><h2 data-words>Choose your path <span class="arw">→</span></h2>
  <div class="paths"><a href="themes.html" data-rv><span class="gl"></span><span class="mono grey">Ready-made</span><h3 class="d3">Start from a theme</h3><p class="tx dim">Pick a theme built for made-to-order, swap the words and photos, and go live today.</p><div class="pv">${pv('tee')}</div></a>
  <a href="product.html#builder" data-rv style="--i:1"><span class="gl"></span><span class="mono grey">Fully custom</span><h3 class="d3">Build it your way</h3><p class="tx dim">Design every page and every option, or bring your own developers and code.</p><div class="pv">${pv('sneaker', { way: 'midnight' })}</div></a></div></section>

<section class="sec bw"><div class="hd2"><h2 class="d2">Themes for anything you make.</h2><p>Start with a theme built for previews and options. Change it later without losing a single product or price. <a class="arr" href="themes.html">See all themes</a></p></div>
  <div class="gal">${Object.keys(THEMES).map((t, i) => `<a href="themes.html"><div class="tv">${store(ORDER[i % 5], t)}</div><div class="row1" style="display:flex;justify-content:space-between;margin-top:10px"><b style="font-weight:500">${THEMES[t].n}</b><span class="mono grey">Free</span></div></a>`).join('')}</div></section>

<section class="sec bw" style="padding-top:0"><div class="trv" id="trv"><div class="tall"><div class="phone"><div class="in" style="padding:26px 0 0">${store('bottle', 'atelier')}</div></div></div>
  <div><div class="tb" id="tb"><span class="eb">Product pages</span><h2 class="d3">Every product page is a configurator.</h2><p class="tx dim" style="margin-top:14px">The preview, the options and the price live on the page itself, so shoppers design and buy in one place.</p><ul class="items">${[['Live preview', 'Updates as they type a name or pick a colour.'], ['Rules and limits', 'Character limits, sold-out combinations and file checks.'], ['Price that follows', 'Every choice adds to the price, shown before they pay.']].map(([b, t]) => `<li><b>${b}</b>${t}</li>`).join('')}</ul><a class="arr" href="product.html#configure" style="margin-top:22px">Try it on the home page</a></div></div></div></section>

<section class="sec bw" style="padding-top:0"><div class="sel" data-tabs><div class="mw" style="--ar:530/592">${['m/store.mp4', 'm/ai.mp4'].map((s, i) => `<div data-tpn style="position:absolute;inset:0"><video muted loop playsinline preload="none" data-src="${s}" style="width:100%;height:100%;object-fit:cover" aria-hidden="true"></video></div>`).join('')}</div>
  <div><span class="eb">Custom content</span><h2 class="d3">Change the words, not the code.</h2><ul role="tablist">${[['Edit in plain words', 'Tell Flex AI “make the header about our new mugs” and review the draft.'], ['Sell in conversations', 'Your products, previews and checkout inside chat and AI assistants.']].map(([b, t]) => `<li><button data-tb role="tab"><b>${b}</b><span>${t}</span></button></li>`).join('')}</ul></div></div></section>

<section class="sec bw" style="padding:0 0 clamp(80px,10vw,150px)"><div class="hdc" style="padding:0 var(--pad)"><h2 class="d3">Add what your workshop needs.</h2><p class="lead dim">Apps for printing, engraving, reviews, delivery and more. Sample names.</p></div><div class="mqw apps">${mq(APPS.map(a => `<div class="app" title="${a}">${a}</div>`), { d: 28 })}</div></section>

<section class="sec opt5"><span class="lbl">Custom options</span><h2 class="d2" style="max-width:14em">Any option your product needs. Priced, previewed, validated.</h2>
  <div class="shot"><div class="pv">${pv('sneaker', { way: 'sand', text: 'AJ' })}</div><div class="ui"><span class="mono grey">Kevin's Kicks · option set</span><div class="hr"></div>${[['Colourway', 'Swatch', '4 values'], ['Size (US)', 'Number', '5–13'], ['Heel initials', 'Text', 'max 3 · +$12'], ['Laces', 'Choice', '3 values'], ['Insole print', 'File', 'JPG/PNG · +$15']].map(([a, b, c]) => `<div class="row1" style="padding:7px 0;border-bottom:1px solid #eee"><span>${a}</span><span class="chip">${b}</span><span class="mono grey">${c}</span></div>`).join('')}</div><div class="ui" style="background:#000;color:#fff;padding:14px"><span class="mono grey">Price</span><div style="font-size:30px;margin:6px 0">$132.00</div><div style="font-size:11px;color:#a3a3a3;line-height:1.5">Default $120<br>+ Initials $12</div></div></div>
  <a class="arr" href="product.html#builder" style="margin-top:26px">See the option builder</a></section>

<section class="sec hdl" id="hdl"><span class="eb grey">Headless</span><h2 class="d2" style="max-width:15em">Bring your own front end. Keep our configurator.</h2>
  <div class="steps5">${[['01', 'Pick your stack', 'Any framework. Your pages, your design.', 'npm i @lindoflex/sdk'], ['02', 'Load a product’s options', 'Options, rules and prices come back as data.', 'const p = await lf.product("bottle")'], ['03', 'Price and check out', 'Send the shopper’s choices; get a price and a checkout link.', 'lf.price(p, { text: "James" })']].map(([n, h, p, c]) => `<div><i>${n}</i><h3>${h}</h3><p>${p}</p><pre>${c}</pre></div>`).join('')}</div><p class="sample">Illustrative code, not a published SDK</p></section>

<section class="sec bk line-t"><div class="tst" data-slider><div class="ph">${[['tee', { text: 'ALEX' }], ['bottle', { text: 'James' }], ['sneaker', { text: 'KEV' }]].map(([k, o]) => `<div class="pv" data-ph>${pv(k, o)}</div>`).join('')}</div>
  <div>${[['Our store looked like us from day one, and every tee arrives with the right name on it.', 'Alex Prints'], ['Shoppers design the engraving themselves. Our inbox went quiet in the best way.', 'James & Co'], ['We built our own site and kept the configurator. Best of both.', "Kevin's Kicks"]].map(([q, n]) => `<div data-q><p class="qt">“${q}”</p><span class="mono grey" style="display:block;margin-top:20px">${n} · sample quote</span></div>`).join('')}<div class="ctl" style="display:flex;gap:8px;margin-top:30px;align-items:center"><button class="rnd" data-prev aria-label="Previous">←</button><button class="rnd" data-next aria-label="Next">→</button><span class="mono" data-cnt></span></div></div></div></section>

${closing('Open your', 'store today’')}
${related(['themes', 'checkout', 'accounts'], 'More from LindoFlex', false)}`;

boot('online', html, () => {
  const cols = $$('#gw2 .col'), mob = () => innerWidth < 900;
  onProgress($('#gw2'), s => { if (mob()) { cols.forEach(c => c.style.transform = ''); return; } const H = innerHeight; cols.forEach((c, i) => { const span = Math.max(0, c.scrollHeight - H * .7); const from = i % 2 ? -.15 * span : 0, to = i % 2 ? -span * 1.05 : -span * .8; c.style.transform = `translateY(${from + (to - from) * s}px)`; }); });
  const trv = $('#trv'), tb = $('#tb');
  onProgress(trv, s => { if (mob()) { tb.style.transform = ''; return; } const room = Math.max(0, trv.offsetHeight - tb.offsetHeight); const e = s < .5 ? 2 * s * s : 1 - Math.pow(-2 * s + 2, 2) / 2; tb.style.transform = `translateY(${room * clamp((e - .1) / .8)}px)`; }, { mode: 'view' });
  // selector plays the chosen clip
  const sel = $('.sel'); sel.addEventListener('tab', e => $$('video', sel).forEach((v, i) => { if (i === e.detail) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }));
  // steps light up as they cross the middle
  const st = $$('.steps5>div');
  onProgress($('#hdl'), s => st.forEach((d, i) => d.classList.toggle('on', s > .25 + i * .12)), { mode: 'view' });
});
