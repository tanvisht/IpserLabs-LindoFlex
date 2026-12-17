// /sell — persuade an established seller to switch. Short and dense: hero with logo strip, timer-driven story,
// three animated cards, stats over a bar pattern, reassurance with a quote card, close.
import { boot, $, $$, pv, vid, img, mq, btns, bars, closing, related, PRODUCTS, money } from '../kit.js';

const LOGOS = [['Alex Prints', ''], ['James & Co', 's'], ["KEVIN'S KICKS", ''], ['Haley Makes', 's'], ['PARIS LOCKETS', 'm'], ['Haley Botanics', 's'], ['JAMES & SONS', ''], ['Alex Goods', 'm'], ['Haley Studio', 's'], ['KEVIN INK', '']];
const STORY = [['Bring everything with you', 'Import products, option sets and prices from a spreadsheet or your old store. Every option keeps its limits and its price.', 'm/store.mp4'],
  ['Every option, priced and previewed', 'Shoppers see their name, colour and placement before they pay. The price follows each choice, so checkout never surprises them.', 'm/maker.mp4'],
  ['Orders arrive ready to make', 'Each order carries a frozen spec: text, font, colour, files and price. Print it, engrave it, ship it.', 'm/hero.mp4']];

const html = `<style>
.s0s{background:#000;color:#fff;padding:calc(var(--pad) + 100px) 0 clamp(50px,6vw,80px);text-align:center;overflow:hidden}
.s0s .gm{display:block;padding:0 var(--pad);font-size:clamp(44px,9.4vw,168px)}
.s0s .sq{width:min(820px,84%);margin:clamp(-10px,-1vw,-6px) auto;position:relative}
.s0s .sq .mw{--ar:16/7;filter:grayscale(1) contrast(1.1);animation:sqz 6.5s var(--ec) infinite}
@keyframes sqz{0%,100%{clip-path:inset(0 0 0 0)}45%,55%{clip-path:inset(18% 0 18% 0)}}
.s0s .lead{margin:34px auto 0;font-size:clamp(20px,2.4vw,34px);letter-spacing:-.02em;max-width:22em;line-height:1.1}
.s0s .btns{justify-content:center}
.s0s .logos{margin-top:clamp(50px,6vw,80px);opacity:.9}
.c3{background:#000;color:#fff}
.c3 .cards>div{background:var(--k3);border:1px solid #262626;padding:18px;display:flex;flex-direction:column;gap:18px}
.c3 .vis{aspect-ratio:4/3;background:#0b0b0b;display:grid;place-items:center;overflow:hidden;position:relative}
.c3 h3{font-size:clamp(18px,1.5vw,22px);line-height:1.12}
.c3 p{font-size:14px;line-height:1.3;color:#a3a3a3}
.ph1 .nm::after{content:"";display:inline-block;width:1px;height:1em;background:#000;vertical-align:-2px;animation:bl2 1s steps(1) infinite}
@keyframes bl2{50%{opacity:0}}
.cart1 .ln{display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid #eee;animation:drop 4.8s var(--e2) infinite both}
.cart1 .ln:nth-child(2){animation-delay:.4s}.cart1 .ln:nth-child(3){animation-delay:.8s}
@keyframes drop{0%{opacity:0;transform:translateY(-10px)}12%,85%{opacity:1;transform:none}100%{opacity:0}}
.ch1 path.l{stroke-dasharray:1;stroke-dashoffset:1;animation:drw 4s var(--ec) infinite}
@keyframes drw{0%{stroke-dashoffset:1}60%,100%{stroke-dashoffset:0}}
.st3{background:#000;color:#fff;position:relative}
.rs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(30px,5vw,90px);align-items:center}
.rs ul{list-style:none;padding:0;margin:30px 0 0}
.rs li{padding:18px 0;border-top:1px solid #333;font-size:16px;line-height:1.3;color:#a3a3a3}
.rs li b{display:block;color:#fff;font-weight:500;font-size:20px;margin-bottom:4px}
.rs .ph{position:relative;max-width:440px;justify-self:end;width:100%}
.rs .qc{position:absolute;left:-18%;bottom:-8%;width:78%;background:rgba(20,20,20,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.2);padding:20px;color:#fff}
.rs .qc p{font-size:clamp(17px,1.5vw,21px);line-height:1.2;letter-spacing:-.01em}
@media(max-width:900px){.rs{grid-template-columns:minmax(0,1fr)}.rs .ph{justify-self:start}.rs .qc{left:6%;bottom:-14%}}
</style>
<section class="s0s"><span class="gm">Sell more</span><div class="sq">${vid('m/hero.mp4', { ar: '16/7', label: 'Orders moving through a workshop' })}</div><span class="gm">of what you make</span>
  <p class="lead">Move your personalised products to LindoFlex. Keep every option, add a live preview, and let the order desk do the rest.</p>
  ${btns(['Start for free', 'start.html', 'inv'], ['Talk to us about switching', '#switch'])}
  <div class="mqw logos" aria-label="Sample stores on LindoFlex">${mq(LOGOS.map(([n, c]) => `<span class="${c}">${n}</span>`), { d: 49 })}</div><p class="sample">Sample store names</p></section>

<section class="sec bg"><div class="tmr" data-timer="9000"><div><div class="mw" style="--ar:1">${STORY.map(([, , src], i) => `<video muted playsinline loop preload="none" data-src="${src}" data-tp ${i ? '' : 'class="on"'} aria-hidden="true"></video>`).join('')}</div></div>
  <div><span class="eb">( Why sellers switch )</span><h2 class="d2" style="margin-bottom:30px">Built for products that aren't finished until someone orders.</h2><ol>${STORY.map(([h, p], i) => `<li data-ti><span class="bar"><i></i></span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></div></div></section>

<section class="sec c3 line-t"><div class="hdc"><h2 class="d2">Sell it everywhere they shop.</h2></div><div class="cards">
  <div data-rv><div class="vis"><div class="phone" style="width:150px"><div class="in"><span class="mono grey">Alex Prints</span><div class="pv" style="aspect-ratio:1;background:#f2f2f0">${pv('tee', { text: 'KEVIN' })}</div><span class="mono grey">Print text</span><div class="ph1" style="font:900 15px var(--mark);font-stretch:112%;border-bottom:1px solid #000;padding-bottom:3px"><span class="nm">KEVIN</span></div><div class="ui" style="border:0;padding:0"><div class="btn">Add · $34.00</div></div></div></div></div><h3>A product page on every phone</h3><p>Names, colours and placements preview live, even on a small screen.</p></div>
  <div data-rv style="--i:1"><div class="vis"><div class="ui cart1" style="width:78%;padding:12px"><div class="row1"><b>Bag</b><span class="mono">3 items</span></div>${[['bottle', { text: 'James' }, 46], ['mug', { text: 'Haley' }, 22], ['sneaker', { text: 'KEV' }, 132]].map(([k, o, p]) => `<div class="ln"><span class="pv" style="width:34px;height:34px;background:#f2f2f0;flex:none">${pv(k, o)}</span><span style="flex:1">${PRODUCTS[k].name}<br><span class="grey" style="font-size:10px">“${o.text}”</span></span><b>${money(p)}</b></div>`).join('')}</div></div><h3>One bag, many personalised items</h3><p>Every line keeps its own options, and editing one never duplicates it.</p></div>
  <div data-rv style="--i:2"><div class="vis ch1"><div class="chc" style="width:82%"><span class="mono">Sales · this month</span><b>$12,480<span class="up">↗ 18%</span></b><svg viewBox="0 0 270 80"><path class="l" pathLength="1" d="M0 70 L30 62 L60 64 L90 50 L120 44 L150 46 L180 30 L210 26 L240 14 L270 8" fill="none" stroke="#000" stroke-width="2"/></svg></div></div><h3>See what sells, down to the option</h3><p>Which names, colours and placements earn the most, in one report.</p></div></div></section>

<section class="sec st3 line-t"><span class="eb grey">( By the numbers )</span><div class="stats">
  <div><b data-count="78" data-suf="%">0</b><p>of orders on the sample stores include at least one custom option.</p></div>
  <div><b data-count="2.4" data-dec="1" data-suf="×">0</b><p>higher average order when shoppers can preview their design.</p></div>
  <div><b data-count="5" data-suf="+">0</b><p>option types: text, swatch, choice, number and file, with add-ons on top.</p></div></div>${bars()}<p class="sample">Illustrative demo data, not customer results</p></section>

<section class="sec bk line-t" id="switch"><div class="rs"><div><h2 class="d2">Switching is the easy part.</h2><ul>${[['Bring your catalog', 'Import products and their option sets from a spreadsheet or your current store.'], ['Keep your domain', 'Point your domain at LindoFlex and keep your customers’ accounts and order history.'], ['Go live with a check', 'Preview every product with real options before you switch the store on.']].map(([h, p], i) => `<li data-rv="x" style="--i:${i * 3.7}"><b>${h}</b>${p}</li>`).join('')}</ul>${btns(['Start for free', 'start.html', 'inv'])}</div>
  <div class="ph">${img('m/shop.webp', 'Two shop owners at a counter', { ar: '4/5', pos: '50% 40%' })}<div class="qc" data-rv><p>“We moved every product and option in an afternoon. The previews did the rest.”</p><span class="mono grey" style="display:block;margin-top:12px">James & Co · sample quote</span></div></div></div></section>

${closing('Ready when', 'you are’', { signup: false, second: ['See themes', 'themes.html'] })}
${related(['start', 'checkout', 'orders'])}`;

boot('sell', html);
