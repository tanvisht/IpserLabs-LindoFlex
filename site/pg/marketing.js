// /marketing — night-sky hero (in grey) with the glass switch to Analytics and an assembling card collage,
// then alternating light and black panels. One sample store, James & Co, appears in every visual.
import { boot, $, $$, pv, chartCard, mailMini, closing, related, RM, PRODUCTS } from '../kit.js';

const phoneFeed = `<div class="phone"><div class="in"><div class="row1" style="display:flex;justify-content:space-between"><b>marthaandco</b><span class="mono grey">Sponsored</span></div><div class="pv" style="aspect-ratio:1;background:#f2f2f0;padding:6%">${pv('bottle', { text: 'Your name', font: 'script', finish: 'snow', icon: 'star' })}</div><div style="font-size:11px">Your name, laser-cut on steel. Design yours in the preview.</div><div class="ui" style="border:0;padding:0"><div class="btn">Design yours</div></div><div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;margin-top:auto">${[{ text: 'Alex', finish: 'sage' }, { text: 'Haley', finish: 'steel' }, { text: 'James' }].map(o => `<div class="pv" style="aspect-ratio:1;background:#f2f2f0">${pv('bottle', o)}</div>`).join('')}</div></div></div>`;
const flow = `<div class="ui" style="width:min(360px,92%);padding:14px"><span class="mono grey">Automation · design left in the bag</span>${[['Trigger', 'A shopper designs a bottle and leaves'], ['Wait', '4 hours'], ['Email', '“James, your design is saved” with their preview'], ['If no order', 'Send 10% off after 2 days']].map(([a, b], i) => `<div style="display:flex;gap:10px;align-items:flex-start;margin-top:10px"><span class="chip ${i ? '' : 'on'}" style="min-width:74px;text-align:center">${a}</span><span style="font-size:12px;line-height:1.3">${b}</span></div>`).join('<div style="width:1px;height:10px;background:#000;margin-left:37px"></div>')}</div>`;

const html = `<style>
.mk0{background:#000;color:#fff;text-align:center;padding:calc(var(--pad) + 100px) var(--pad) 0;position:relative;overflow:hidden}
.mk0::before{content:"";position:absolute;inset:0;background:radial-gradient(60% 40% at 30% 70%,rgba(255,255,255,.14),transparent 70%),radial-gradient(50% 35% at 75% 55%,rgba(255,255,255,.1),transparent 70%),radial-gradient(80% 30% at 50% 100%,rgba(255,255,255,.12),transparent 70%);animation:cl 12s ease-in-out infinite alternate}
.mk0::after{content:"";position:absolute;inset:0;background:linear-gradient(#000 14%,rgba(0,0,0,.6) 40%,rgba(0,0,0,.18) 72%,transparent 90%)}
@keyframes cl{to{transform:translateX(-4%) scale(1.06)}}
.mk0>*{position:relative;z-index:1}
.mk0 h1{font-size:clamp(40px,5.4vw,84px);line-height:1;letter-spacing:-.03em;margin:30px auto 0;max-width:14em}
.mk0 .lead{margin:18px auto 0;color:#d4d4d4}
.mk0 .btns{justify-content:center}
.col4{position:relative;max-width:1000px;height:clamp(300px,34vw,440px);margin:clamp(40px,5vw,70px) auto 0}
.col4>div{position:absolute;opacity:0;transform:translateY(20px) scale(.96);animation:asm 9s var(--e2) infinite}
.col4 .a{left:34%;top:4%;width:32%;animation-delay:0s}.col4 .b{left:2%;top:18%;width:28%;animation-delay:.6s}.col4 .c{right:2%;top:12%;width:28%;animation-delay:1.2s}.col4 .d{left:26%;top:58%;width:48%;animation-delay:1.8s}
@keyframes asm{0%{opacity:0;transform:translateY(20px) scale(.96)}8%,88%{opacity:1;transform:none}100%{opacity:0}}
.col4 svg.cn{position:absolute;inset:0;width:100%;height:100%;opacity:.4}
.mp{background:#fff;padding:clamp(18px,3vw,40px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,60px);align-items:center}
.mp .sq{aspect-ratio:1;background:var(--g3);display:grid;place-items:center;padding:6%}
.mp .blk+.blk{border-top:1px solid var(--g2);margin-top:26px;padding-top:26px}
.mp .blk h3{margin-bottom:10px}
.p8{background:#f8f8f8}
.lnks a{text-decoration:underline;text-underline-offset:3px}
@media(max-width:900px){.mp{grid-template-columns:minmax(0,1fr)}.col4{height:520px}.col4 .a{left:4%;top:0;width:60%}.col4 .b{left:36%;top:24%;width:60%}.col4 .c{left:4%;top:48%;width:60%}.col4 .d{left:8%;top:72%;width:84%}}
@media(prefers-reduced-motion:reduce){.col4>div{opacity:1;transform:none}}
</style>
<section class="mk0"><nav class="gsw" aria-label="Marketing or analytics"><a href="marketing.html" aria-current="page">Marketing</a><a href="analytics.html">▸ Analytics</a></nav>
  <h1>Bring them back for the next one.</h1><p class="lead">Email, social and automations that start from the thing a shopper designed.</p><div class="btns"><a class="pill inv" href="start.html">Start for free <span>→</span></a></div>
  <div class="col4" aria-hidden="true"><svg class="cn" viewBox="0 0 1000 440" preserveAspectRatio="none"><path d="M500 90 L160 160 M500 90 L840 130 M500 90 L500 260" stroke="#fff" stroke-dasharray="4 6" fill="none"/></svg>
    <div class="a"><div class="ui" style="padding:12px;text-align:left"><span class="mono grey">Ad · James & Co</span><div class="pv" style="aspect-ratio:16/10;background:#f2f2f0;margin:8px 0">${pv('bottle', { text: 'Your name', font: 'script', icon: 'star' })}</div><div class="btn">Design yours</div></div></div>
    <div class="b"><div class="ui" style="padding:12px;text-align:left"><span class="mono grey">Automation</span><div style="margin-top:6px">Saved design reminder</div><div class="row1" style="margin-top:8px"><span class="chip on">On</span><span class="mono">412 sent</span></div></div></div>
    <div class="c">${chartCard('line', 'Campaign sales', '$3,240', '+22%').replace('class="chc"', 'class="chc" style="width:100%;text-align:left"')}</div>
    <div class="d"><div class="ui" style="padding:12px;text-align:left;display:flex;gap:12px;align-items:center"><span class="mono grey" style="flex:none">Audience</span>${['Bought a bottle', 'Engraved a name', 'Gift buyers', 'Hikers'].map((t, i) => `<span class="chip ${i === 1 ? 'on' : ''}">${t}</span>`).join('')}</div></div></div></section>

<section class="sec bg"><div class="hdc"><span class="eb">Email</span><h2 class="d2">Emails that show what they made.</h2></div>
  <div class="mp"><div class="sq">${mailMini().replace('width:100%', 'width:min(340px,100%)')}</div><div><div class="blk"><h3 class="d4">Every email can carry their preview</h3><p class="tx dim">Order updates, reminders and offers show the shopper’s own design, not a stock photo.</p><div class="btns"><a class="pill ln" href="#auto"><span>See automations</span></a></div></div><div class="blk"><h3 class="d4">Templates for made-to-order moments</h3><p class="tx dim">“It’s being made”, “Here’s your proof”, “Design saved”, “Make one for someone else”.</p></div></div></div></section>

<section class="sec bw"><div class="row"><div><span class="eb">Social</span><h2 class="d3">Ads that open the preview, pre-filled.</h2><p class="tx dim">Shoppers tap an ad and land on the product with the preview ready for their name. Fewer steps between scroll and checkout.</p><ul class="items"><li><b>Shoppable posts</b>Tag products; the configurator opens in place.</li><li><b>Catalog sync</b>Every option set stays in sync with your channels.</li></ul></div><div class="mw lt" style="--ar:1;display:grid;place-items:center">${phoneFeed}</div></div></section>

<section class="sec bw" id="auto" style="padding-top:0"><div class="mp p8"><div class="sq" style="background:#fff">${flow}</div><div><div class="blk"><h3 class="d4">Automations that start from a design</h3><p class="tx dim">Remind shoppers about a saved design, send a proof photo, or suggest a matching item with the same name.</p></div><div class="blk"><h3 class="d4">Set it once, it runs for every product</h3><p class="tx dim">The same flow works for a tee, a bottle or a locket, because it reads the order’s options.</p><div class="btns"><a class="pill ln" href="analytics.html"><span>Measure what works</span></a></div></div></div></div></section>

<section class="sec bk"><div class="hdc"><span class="eb grey">Audiences</span><h2 class="d2">Reach people by what they made.</h2></div><div class="row"><div class="lnks"><p class="lead" style="color:#d4d4d4">Group shoppers by the products, names, fonts and colours they chose. Send <a href="#auto">automations</a> to engravers, <a href="analytics.html">measure</a> what gift buyers come back for, and bring <a href="customer-accounts.html">saved designs</a> back into play.</p></div><div class="mw" style="--ar:1;background:#111;display:grid;place-items:center"><div class="ui" style="width:78%;padding:14px"><span class="mono grey">Segment</span><div style="font-size:18px;margin:6px 0 10px">Engraved a name · bought once · 60+ days</div>${['James', 'Kevin', 'Haley', 'Alex'].map((n, i) => `<div class="row1" style="padding:6px 0;border-bottom:1px solid #eee"><span>${n}</span><span class="mono grey">${['Bottle', 'Sneaker', 'Mug', 'Locket'][i]}</span></div>`).join('')}<div class="row1" style="margin-top:8px"><b>1,204 shoppers</b><span class="mono grey">sample</span></div></div></div></div></section>

<section class="sec bw line-t"><div class="hdc"><span class="eb">Reports</span><h2 class="d2">Know which campaigns pay for themselves.</h2><p class="lead dim">Sales, orders and repeat buyers by campaign, with the options people chose.</p></div><div class="row"><div class="mw lt" style="--ar:1;display:grid;place-items:center">${chartCard('cols', 'Sales by campaign', '$8,960', '+14%').replace('class="chc"', 'class="chc" style="width:80%"')}</div><div><ul class="items">${[['Sales by campaign', 'Every order credited to the email, ad or post that brought it.'], ['Repeat rate', 'Who came back for a second personalised item.'], ['Top options', 'The names, fonts and colours each campaign sold.'], ['Spend and return', 'What you spent on ads against what they sold.']].map(([b, t]) => `<li><b>${b}</b>${t}</li>`).join('')}</ul><div class="btns"><a class="pill" href="analytics.html">See analytics <span>→</span></a></div></div></div></section>

<section class="sec bk"><div class="hdc"><h2 class="d2">Grow with every channel.</h2></div><div class="cards">${[['Gift season', 'Lead times and gift notes on every product, in time for the holidays.'], ['Bulk and teams', 'Sell 50 tees with 50 different names in one order.'], ['Referrals', 'Give credit when a shopper’s gift brings in a new customer.']].map(([h, p], i) => `<div class="cd" data-rv style="--i:${i}"><div class="bd"><h3>${h}</h3><p>${p}</p><a class="arr" href="start.html">Learn more</a></div></div>`).join('')}</div></section>

<section class="sec bw"><div class="hdc"><h2 class="d2">Start with what you already have.</h2></div><div class="cards">${[['m/laptop.webp', 'Seller at a laptop', 'Write your first email', 'Templates fill in with your store’s products and previews.'], ['m/print.webp', 'Printed tee being folded', 'Post your best sellers', 'Turn a product into a shoppable post in a click.'], ['m/maker2.webp', 'Maker holding a finished piece', 'Share the making', 'Proof photos double as content shoppers love.']].map(([s, a, h, p], i) => `<div class="cd" data-rv style="--i:${i};box-shadow:0 10px 30px -18px rgba(0,0,0,.35);border:0"><div class="mw" style="--ar:282/212"><img src="${s}" alt="${a}" loading="lazy"></div><div class="bd"><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div></section>

${closing('Make the next', 'one personal’', { signup: false, second: ['See analytics', 'analytics.html'] })}
${related(['analytics', 'accounts', 'online'])}`;

boot('marketing', html);
