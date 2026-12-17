// /orders — order management for made-to-order. Hero with collage and four jump links, intro with testimonial,
// a timed video carousel with tab controls, customer story tabs, feature rows, and a full feature list whose side
// menu tracks the section in view.
import { boot, pv, store, vid, img, orderMini, labelMini, closing, related, PRODUCTS, money } from '../kit.js';

const order = (k, o, n, st, lines) => `<div class="ui" style="padding:14px;width:min(380px,84%)"><div class="row1"><b>${n}</b><span class="chip ${st === 'To make' ? 'on' : ''}">${st}</span></div><div class="hr"></div><div style="display:flex;gap:12px"><span class="pv" style="width:84px;height:84px;background:#f2f2f0;flex:none">${pv(k, o)}</span><div style="font-size:12px;line-height:1.55">${lines.join('<br>')}</div></div></div>`;
const STORIES = [
  ['Alex Prints', 'tee', { text: 'ALEX', color: 'black', place: 'back' }, ['Order desk', 'Batch labels', 'Production partner'], 'Back prints used to get mixed up with front prints. Now the slip says exactly where it goes.', '140 orders a week · 2 people'],
  ['James & Co', 'bottle', { text: 'James', finish: 'steel' }, ['Proof photos', 'Making time', 'Remakes'], 'A proof photo before shipping means we have not had a spelling complaint since.', '3 engravers · 1 workshop'],
  ["Kevin's Kicks", 'sneaker', { text: 'KEV', way: 'midnight' }, ['Inventory of blanks', 'Sold-out rules', 'Pre-orders'], 'Blank stock counts down as orders come in, so we never sell a size we cannot make.', 'Drops every Friday'],
];
const LIST = [
  ['desk', 'Order desk', [['Frozen spec', 'Text, font, colour, placement, files and price, locked at checkout.'], ['Stages', 'Placed, making, personalising, shipped. Move orders in bulk.'], ['Proof photos', 'Attach a photo before it ships; the shopper sees it on their order page.'], ['Edit window', 'Let shoppers fix a typo until you start making.'], ['Notes and tags', 'Tag rush orders, gifts and wholesale.'], ['Print the spec', 'A job sheet per order with a large preview.']]],
  ['fulfil', 'Fulfilment', [['Batch labels', 'Print labels and slips for a day’s orders together.'], ['Production partners', 'Send orders with their spec to a partner you choose.', 'Growth'], ['Several workshops', 'Route each product to the workshop that makes it.', 'Growth'], ['Local pickup', 'Let shoppers collect from the workshop.']]],
  ['inventory', 'Inventory', [['Blanks, not finished goods', 'Track the blank tees, bottles and lockets you personalise.'], ['Sold-out rules', 'Hide combinations you cannot make, like a size you are out of.'], ['Low-stock alerts', 'Know before a colour runs out.'], ['Pre-orders', 'Keep selling while new blanks are on their way.']]],
  ['returns', 'Returns and remakes', [['Remake orders', 'Create a free remake from the original order in one click.'], ['Return rules', 'Decide what can be returned; personalised items often cannot.'], ['Store credit', 'Refund to credit instead of the card.'], ['Reasons', 'See why items come back, by product and option.']]],
];

const html = `<style>
.or0{background:var(--g3)}
.cl3{position:relative;aspect-ratio:530/420}
.cl3>*{position:absolute}
.cl3 .a{left:0;top:0;width:62%}.cl3 .b{right:0;top:30%;width:52%}.cl3 .c{left:8%;bottom:0;width:46%}
.sty .pills{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:clamp(24px,3vw,40px)}
.sty .pills button{border:1px solid #333;background:none;color:#fff;border-radius:999px;padding:10px 18px;cursor:pointer;font-size:14px;transition:.25s}
.sty .pills button[aria-selected=true]{background:#fff;color:#000;border-color:#fff}
.sty{background:#000;color:#fff;position:relative;overflow:hidden}
.sty::before{content:"";position:absolute;inset:0;background:radial-gradient(50% 80% at 70% 50%,rgba(255,255,255,.09),transparent 60%);pointer-events:none}
.sty [data-tpn]{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:clamp(24px,4vw,70px);align-items:center;position:relative;animation:fi .3s}
@keyframes fi{from{opacity:0}}
.sty .tools{display:flex;gap:6px;flex-wrap:wrap;margin:18px 0}.sty .tools span{border:1px solid #333;padding:6px 10px;font-size:12px}
.sty .im{aspect-ratio:550/506;background:#f2f2f0;padding:8%;position:relative}
.sty .case{position:absolute;right:12px;bottom:12px;background:#000;color:#fff;padding:14px;width:min(240px,60%)}
.car{background:#000;color:#fff}
@media(max-width:900px){.sty [data-tpn]{grid-template-columns:minmax(0,1fr)}}
</style>
<section class="hero or0"><div class="hsplit"><div><span class="eb">Orders</span><h1 class="d1">Every order, ready to make.</h1><p class="lead dim">Personalised orders arrive with the exact spec, move through making and shipping in one place, and never lose a detail.</p><div class="btns"><a class="pill" href="start.html">Start for free <span>→</span></a></div><p class="fine">Included on every plan · prototype</p></div>
  <div class="cl3" aria-hidden="true"><div class="a" data-rv>${orderMini()}</div><div class="b" data-rv style="--i:2">${labelMini().replace('width:76%', 'width:100%')}</div><div class="c" data-rv style="--i:4"><div class="ui" style="padding:12px"><span class="mono grey">Blanks · Bone tee</span>${[['S', 42], ['M', 18], ['L', 6], ['XL', 0]].map(([s, n]) => `<div class="row1" style="margin-top:6px"><span>${s}</span><span class="${n < 10 ? 'bad' : ''}">${n} left</span></div>`).join('')}</div></div></div></div>
  <div class="jump">${[['desk', 'Order desk', 'Every spec, frozen at checkout'], ['fulfil', 'Fulfilment', 'Labels, partners and pickup'], ['inventory', 'Inventory', 'Blanks counted, combos controlled'], ['returns', 'Returns', 'Remakes and credit in a click']].map(([k, h, p]) => `<a href="#${k}"><b>${h}</b><span>${p}</span></a>`).join('')}</div></section>

<section class="sec bk"><div class="hdc"><span class="eb">The order rail</span><h2 class="d2">Every ticket, live.</h2><p class="lead dim" style="margin-top:14px;max-width:30em">On hold, rush, 62% done. Every order shows where it is, with the shopper’s exact spec attached.</p></div>${vid('m/v/orders.mp4', { ar: '1200/1080', label: 'Order tickets moving around a rail, each showing its status', style: 'max-width:1080px;margin:0 auto;border-radius:20px;overflow:hidden;background:#fff' })}</section>
<section class="sec bw"><div class="hdc"><h2 class="d2">From “add to bag” to “it’s on its way”.</h2></div><div class="row">${img('m/shop.webp', 'Two shop owners at a counter', { ar: '4/3', pos: '50% 40%' })}<div><p class="lead">Orders from your store, social and chat land on one desk. Each one shows what was ordered, how it should be made, and when it has to ship.</p><blockquote style="margin:30px 0 0;border-left:3px solid #000;padding-left:18px"><p class="d4">“We stopped copying engravings from emails into spreadsheets. It’s all on the order.”</p><span class="mono grey" style="display:block;margin-top:10px">James & Co · sample quote</span></blockquote></div></div></section>

<section class="sec car" data-timer="15000"><div class="mw">${[['m/hero.mp4', 'Orders flow in from every channel'], ['m/maker.mp4', 'Made with the spec in hand'], ['m/store.mp4', 'Updates go out automatically']].map(([s], i) => `<div class="pane ${i ? '' : 'on'}" data-tp><video muted loop playsinline preload="none" data-src="${s}" style="width:100%;height:100%;object-fit:cover" aria-hidden="true"></video></div>`).join('')}</div>
  <div class="tabs3">${[['Every channel, one desk', 'Store, social, chat and counter orders together.'], ['Made with the spec in hand', 'A job sheet with the preview, text and placement.'], ['Shoppers stay in the loop', 'Stage updates and proof photos, sent for you.']].map(([b, s]) => `<button type="button" data-ti><i></i><b>${b}</b><span>${s}</span></button>`).join('')}</div></section>

<section class="sec sty line-t" data-tabs><span class="eb grey">( Seller stories )</span><div class="pills" role="tablist">${STORIES.map(s => `<button role="tab" data-tb>${s[0]}</button>`).join('')}</div>
  ${STORIES.map(([n, k, o, tools, q, m]) => `<div data-tpn><div><h2 class="d3">“${q}”</h2><span class="mono grey" style="display:block;margin-top:16px">${n} · sample quote</span><div class="tools">${tools.map(t => `<span>${t}</span>`).join('')}</div></div><div class="im"><div class="pv" style="height:100%">${pv(k, o)}</div><div class="case"><span class="mono grey">${n}</span><div style="font-size:16px;margin-top:6px">${m}</div><span class="mono grey" style="display:block;margin-top:8px">Sample store</span></div></div></div>`).join('')}</section>

<section class="sec bw" id="desk-row"><div class="hdc"><span class="eb">Order desk</span><h2 class="d2">The spec travels with the order.</h2></div><div class="row">${vid('m/maker.mp4', { ar: '530/398', label: 'A maker at work' })}<div><h3 class="d3">Nothing to copy, nothing to retype.</h3><p class="tx dim">Every order shows the shopper’s preview next to the exact text, font, colour and placement, locked at checkout.</p><ul class="items"><li><b>Job sheets</b>Print one page per order with a large preview.</li><li><b>Proof photos</b>Snap the finished piece; the shopper sees it before it ships.</li></ul></div></div></section>

<section class="sec bg"><div class="row rev"><div class="mw" style="--ar:1;display:grid;place-items:center;background:#fff">${order('sneaker', { text: 'KEV', way: 'forest' }, '#LF-24902', 'To make', ['Court Sneaker · Forest · US 10', 'Heel initials “KEV” · Block', 'Laces: White', '<span class="grey">Blank stock after this order: 3</span>'])}</div><div><span class="eb">Inventory</span><h2 class="d3">Count blanks, not finished goods.</h2><p class="tx dim">Track the tees, bottles and sneakers you personalise. When a size or colour runs out, that combination stops selling on its own.</p><a class="arr" href="product.html#configure" style="margin-top:22px">See a sold-out rule in the configurator</a></div></div></section>

<section class="sec bw"><div class="row"><div class="mw" style="--ar:1;display:grid;place-items:center;background:var(--g3)">${order('mug', { text: 'Haley', glaze: 'clay' }, '#LF-24711', 'Remake', ['Stoneware Mug · Clay', 'Name “Haley” · Serif', 'Reason: glaze flaw', `<span class="grey">Remake cost to shopper: ${money(0)}</span>`])}</div><div><span class="eb">Returns</span><h2 class="d3">Remakes and returns, without the back and forth.</h2><p class="tx dim">Create a remake from the original order with every option copied, or issue store credit when a personalised item cannot be returned.</p></div></div></section>

<section class="sec bw line-t"><h2 class="d2" style="margin-bottom:clamp(36px,5vw,70px)">Everything in orders.</h2><div class="sl" data-spy><nav aria-label="Order features">${LIST.map(([k, n]) => `<a href="#${k}">${n}</a>`).join('')}</nav><div>${LIST.map(([k, n, its]) => `<section id="${k}"><h3 class="d3">${n}</h3><div class="it">${its.map(([h, p, b]) => `<div><h4>${h}${b ? `<span class="badge">${b}</span>` : ''}</h4><p>${p}</p></div>`).join('')}</div></section>`).join('')}</div></div></section>

${related(['shipping', 'tax', 'analytics'], 'Run the rest of the shop')}
${closing('Make every order', 'the right one’', { signup: false, second: ['See shipping', 'shipping.html'] })}`;

boot('orders', html);
