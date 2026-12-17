// /start — campaign landing page for beginners. Black stage, giant split words, converge → grow → wipe store demo,
// a scroll-driven row of seller "trading cards", and a sign-up close. One sample seller (Alex Prints) runs through it.
import { boot, $, $$, pv, store, closing, related, vid, onProgress, clamp, lerp, RM, ckMini, PRODUCTS } from '../kit.js';

const SELLERS = [['Alex Prints', 'tee', { text: 'ALEX' }, '2025', 'Started with one tee design. Now every order has a name on it.'], ['James & Co', 'bottle', { finish: 'steel', text: 'James' }, '2024', 'Engraving used to mean emails back and forth. Now the preview does the talking.'],
  ["Kevin's Kicks", 'sneaker', { way: 'midnight', text: 'KEV' }, '2026', 'Three initials on a heel, and customers come back for a second pair.'], ['Haley Makes', 'mug', { glaze: 'clay', text: 'Haley', font: 'script' }, '2025', 'Pairs with two names became our best seller overnight.'],
  ['Paris Lockets', 'locket', { metal: 'rose', text: 'Mum' }, '2023', 'The price follows every choice, so nobody is surprised at checkout.'], ['Haley Botanics', 'bottle', { finish: 'sage', text: 'Haley', icon: 'wave' }, '2026', 'I described my shop in one sentence and edited from there.'],
  ['James & Sons', 'mug', { glaze: 'ink', text: 'James', set: 'two' }, '2025', 'Every order lands with the exact spec. No guessing in the workshop.']];
const SIDE = [['bottle', 'atelier'], ['sneaker', 'workshop'], ['mug', 'gallery'], ['locket', 'plain']];
const HEADS = [['Pick a look.', 'Start from a theme built for made-to-order.'], ['Make it yours.', 'Flex AI swaps the photos, words and colours to fit your shop.'], ['Then make it sell.', 'Every product gets a live preview and its own options.']];

const html = `<style>
.s0{background:#000;color:#fff;padding:calc(var(--pad) + 90px) var(--pad) clamp(50px,6vw,90px);position:relative;overflow:hidden}
.s0 .stg{position:relative;max-width:1180px;margin:0 auto}
.s0 .w1,.s0 .w2{position:relative;z-index:2;display:block;font:900 clamp(64px,15vw,250px)/.82 var(--mark);font-stretch:112%;letter-spacing:-.05em;text-transform:uppercase;animation:in1 .9s var(--eo) both}
.s0 .w2{text-align:right;animation-name:in2}
@keyframes in1{from{transform:translate(-40px,-30px);opacity:0}}@keyframes in2{from{transform:translate(40px,30px);opacity:0}}
.s0 .col{width:min(78%,900px);margin:-4vw auto -4vw;position:relative;z-index:1}
.s0 .col .mw{--ar:16/9;filter:grayscale(1) contrast(1.05)}
.s0 .tg{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-top:clamp(40px,5vw,70px)}
.s0 .tg>p{font-size:clamp(22px,2.8vw,42px);line-height:1.05;letter-spacing:-.02em;max-width:16em}
.cv{height:420vh;background:#000;color:#fff;position:relative}
.cv .pin{position:sticky;top:0;height:100svh;overflow:clip}
.cv .hh{position:absolute;left:0;right:0;top:calc(var(--pad) + 70px);text-align:center;z-index:5}
.cv .hh>div{position:absolute;left:0;right:0;transition:opacity .5s var(--e2),transform .5s var(--e2)}
.cv .hh>div:not(.on){opacity:0;transform:translateY(14px)}
.cv .hh h2{font-size:clamp(34px,5vw,76px);letter-spacing:-.03em;line-height:1}
.cv .hh p{color:#a3a3a3;font-size:15px;margin-top:12px}
.cv .ar{position:absolute;left:0;right:0;top:clamp(230px,30vh,300px);bottom:0}
.cv .sd,.cv .cn{position:absolute;left:50%;top:0;width:var(--cw)}
.cv .sd{transform:translate3d(var(--x),var(--y),0) scale(.92);opacity:var(--o,1)}
.cv .cn{transform:translateX(-50%);width:var(--w)}
.cv .cn .af{position:absolute;inset:0;clip-path:polygon(0 0,var(--p) 0,calc(var(--p) - 6%) 100%,0 100%)}
.cv .cn .streak{position:absolute;top:0;bottom:0;width:6%;left:calc(var(--p) - 6%);background:linear-gradient(95deg,transparent,rgba(255,255,255,.7),transparent);pointer-events:none;opacity:var(--so,0);mix-blend-mode:overlay}
.cv .ed{position:absolute;left:3%;top:15%;width:48%;height:var(--eh,0%);border:2px solid #fff;outline:1px solid #000;pointer-events:none;transition:height .5s var(--e2);mix-blend-mode:difference}
.cv .ed span{position:absolute;left:-2px;top:-22px;background:#fff;color:#000;font:500 9px var(--mono);text-transform:uppercase;padding:4px 6px;white-space:nowrap}
.dm{background:#000;color:#fff}
.dm .bx{max-width:1085px;margin:0 auto;border:1px solid #262626;background:#0b0b0b;padding:clamp(18px,3vw,40px);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:clamp(20px,3vw,50px);align-items:center}
.typ{font-size:clamp(18px,1.6vw,24px);border-bottom:1px solid #fff;padding:10px 0;min-height:2.4em}
.typ::after{content:"";display:inline-block;width:2px;height:1em;background:#fff;margin-left:2px;vertical-align:-2px;animation:bl 1s steps(1) infinite}
@keyframes bl{50%{opacity:0}}
.gen{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.gen>div{background:#f2f2f0;color:#000;padding:10px;transform:scale(0) rotate(-8deg);transition:transform .6s var(--e2)}
.gen>div:nth-child(2){transform:scale(0) rotate(-30deg)}
.gen.on>div{transform:none}.gen.on>div:nth-child(2){transition-delay:.15s}.gen.on>div:nth-child(3){transition-delay:.3s}
.gen .pv{aspect-ratio:1}.gen small{display:block;font:400 9px var(--mono);text-transform:uppercase;margin-top:6px}
.flow3{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.flow3 .st{flex:1;min-width:130px;border:1px solid #333;padding:12px;opacity:.35;transition:opacity .4s,background .4s,color .4s}
.flow3 .st.on{opacity:1;background:#fff;color:#000}
.fan{height:300vh;background:#000;color:#fff;position:relative}
.fan .pin{position:sticky;top:0;height:100svh;overflow:hidden;display:flex;flex-direction:column;justify-content:center}
.fan .hd{padding:0 var(--pad);display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:clamp(24px,3vw,40px)}
.fan .rw{display:flex;padding-left:var(--pad);will-change:transform}
.tc{flex:none;width:clamp(230px,24vw,330px);aspect-ratio:330/470;margin-right:calc(clamp(230px,24vw,330px)*-.36);perspective:800px;cursor:pointer;outline-offset:6px}
.tc .in{position:relative;width:100%;height:100%;transition:transform .7s var(--e2);transform-style:preserve-3d}
.tc.fl .in{transform:rotateY(180deg)}
.tc .fr,.tc .bk5{position:absolute;inset:0;backface-visibility:hidden;border:6px solid #fff;border-radius:30px;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;padding:18px;transition:box-shadow .5s}
.tc .fr{background:#f2f2f0;color:#000;box-shadow:inset -1px -100px 100px rgba(3,3,3,.15)}
.tc .bk5{background:#111;color:#fff;transform:rotateY(180deg)}
.tc .yr{position:absolute;top:0;left:50%;translate:-50% 0;background:#000;color:#fff;font:500 10px var(--mono);padding:6px 12px;border-radius:0 0 10px 10px}
.tc h3{font-size:clamp(24px,2.4vw,34px);font-weight:600;letter-spacing:-.04em;line-height:.95;margin-top:14px}
.tc .pv{flex:1;margin:10px 0}
.tc .bk5 p{font-size:clamp(17px,1.5vw,22px);line-height:1.15;letter-spacing:-.01em}
.inc .cards>div{background:var(--g3);padding:clamp(18px,2.4vw,34px);display:flex;flex-direction:column;gap:22px}
.inc h3{font-size:clamp(22px,2.2vw,34px);line-height:1.04;letter-spacing:-.02em}
.tall{border-top:1px solid #000}
.tall>div{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:var(--pad);align-items:center;padding:clamp(30px,4vw,60px) 0;border-bottom:1px solid var(--g2)}
.tall p{font-size:clamp(28px,3.2vw,48px);line-height:1.04;letter-spacing:-.025em}
.tall .pv{width:min(220px,100%);aspect-ratio:1;justify-self:end;background:var(--g3);padding:4%}
.vp{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:var(--pad);align-items:end}
.vp .thumbs{display:flex;gap:10px;margin-top:16px}
.vp .thumbs button{flex:1;aspect-ratio:16/9;border:1px solid #333;background:#111 center/cover;cursor:pointer;padding:0;position:relative;overflow:hidden;color:#fff}
.vp .thumbs button[aria-pressed=true]{border-color:#fff}
.vp .thumbs span{position:absolute;left:6px;bottom:6px;font:500 9px var(--mono);text-transform:uppercase}
@media(max-width:900px){.dm .bx,.vp,.tall>div{grid-template-columns:minmax(0,1fr)}.tall .pv{justify-self:start;width:140px}.cv{height:360vh}}
@media(prefers-reduced-motion:reduce){.cv,.fan{height:auto}.cv .pin,.fan .pin{position:relative;height:auto;min-height:100svh}.fan .rw{flex-wrap:wrap;gap:20px}.tc{margin-right:0}}
</style>
<section class="s0"><div class="stg"><span class="w1">Make it</span><div class="col">${vid('m/maker.mp4', { ar: '16/9', label: 'A maker at work in a studio' })}</div><span class="w2">Sell it’</span></div>
  <div class="tg"><p>Turn one idea into a store that personalises anything.</p><div><a class="pill inv" href="#join">Start for free <span>→</span></a><p class="fine" style="color:#8c8c8c">No card needed · sample prototype</p></div></div></section>

<section class="cv" id="cv"><div class="pin">
  <div class="hh">${HEADS.map(([h, p], i) => `<div class="${i ? '' : 'on'}"><h2>${h}</h2><p>${p}</p></div>`).join('')}</div>
  <div class="ar" id="cvA">${SIDE.map(([k, t]) => `<div class="sd">${store(k, t, { grid: false })}</div>`).join('')}
    <div class="cn"><div class="bf">${store('tee', 'mono')}</div><div class="af">${store('tee', 'workshop', { hero: 1, h: 'Names on everything.' })}</div><span class="streak"></span><span class="ed"><span>Hero · rewritten by Flex AI</span></span></div></div>
</div></section>

<section class="sec dm"><div class="hdc"><span class="eb grey">( Flex AI )</span><h2 class="d2" data-words>Describe it. We draft it.</h2><p class="lead dim">Write one sentence about your shop. Flex AI drafts the products, options and prices for you to approve.</p></div>
  <div class="bx" data-rv><div><span class="mono grey">Your sentence</span><div class="typ" id="typ"></div><p class="fine">Prototype animation · nothing is generated</p></div><div class="gen" id="gen">${[['tee', { text: 'TRAIL' }, 'Tee · name print · $28'], ['bottle', { text: 'Summit', icon: 'peak' }, 'Bottle · engraving · $34'], ['mug', { glaze: 'moss', text: 'Camp' }, 'Mug · name glaze · $18']].map(([k, o, l]) => `<div><div class="pv">${pv(k, o)}</div><small>${l}</small></div>`).join('')}</div></div>
  <div class="hdc" style="margin-top:clamp(70px,9vw,130px)"><h2 class="d2" data-words>Options become a checkout.</h2><p class="lead dim">The shopper picks, the price follows, and the order arrives with every detail frozen.</p></div>
  <div class="bx" data-rv style="grid-template-columns:minmax(0,1fr)"><div class="flow3" id="flow3">${['Pick a colour', 'Type a name', 'Preview it live', 'Add to bag', 'Pay', 'Order desk gets the spec'].map((s, i) => `<div class="st"><span class="mono grey">0${i + 1}</span><div style="margin-top:6px">${s}</div></div>`).join('')}</div></div></section>

<section class="fan" id="fan"><div class="pin"><div class="hd"><div><span class="eb grey">( Seller stories )</span><h2 class="d2">Started on LindoFlex.</h2></div><p class="mono grey">Sample sellers · tap a card to flip</p></div>
  <div class="rw" id="fanRow">${SELLERS.map(([n, k, o, y, q], i) => `<div class="tc" data-flip tabindex="0" role="button" aria-label="${n}: flip for their story" style="margin-top:${[52, 58, 48, 56, 60, 50, 54][i]}px"><div class="in"><div class="fr"><span class="yr">Since ${y}</span><h3>${n}</h3><div class="pv">${pv(k, o)}</div><span class="mono">${PRODUCTS[k].cat} · tap to flip</span></div><div class="bk5"><span class="mono grey">${n}</span><p>“${q}”</p><span class="mono grey">Sample quote</span></div></div></div>`).join('')}</div></div></section>

<section class="sec bw inc"><div class="hdc"><h2 class="d2">Everything to start, included.</h2></div><div class="cards c2">
  <div data-rv><div style="display:grid;grid-template-columns:1.3fr 1fr;gap:10px;align-items:center">${store('bottle', 'atelier', { grid: false })}${ckMini()}</div><h3>A store, a domain and a checkout, ready on day one.</h3><a class="arr" href="online.html">See the online store</a></div>
  <div data-rv style="--i:1"><div class="ui" style="padding:16px"><div class="row1"><b>Heavyweight Tee</b><span class="mono">$34.00</span></div><div class="hr"></div><span class="mono grey">Colour</span><div style="margin:6px 0 10px;display:flex;gap:6px"><span class="chip on">Bone</span><span class="chip">Black</span><span class="chip">Sage</span><span class="chip">Cobalt +$2</span></div><span class="mono grey">Print text · max 14 · +$6</span><div style="font:900 22px var(--mark);font-stretch:112%;border-bottom:1px solid #000;padding:6px 0;margin-bottom:10px">ALEX</div><span class="mono grey">Placement</span><div style="margin-top:6px;display:flex;gap:6px"><span class="chip on">Front chest</span><span class="chip">Full back +$8</span></div></div><h3>Options, previews and pricing for any product you make.</h3><a class="arr" href="product.html#configure">Try the configurator</a></div></div></section>

<section class="sec bw" style="padding-top:0"><div style="max-width:1180px;margin:0 auto;border-radius:0;overflow:hidden;position:relative">${vid('m/store.mp4', { ar: '1180/520', label: 'A storefront being edited', cap: 'Your store, edited in plain words' })}</div></section>

<section class="sec bw" style="padding-top:0"><div class="tall">${[['Start free. Pick a plan when you sell.', 'tee', { color: 'black', text: 'FREE' }], ['Your first personalised product, live in minutes.', 'mug', { text: '1st', glaze: 'cream' }], ['Help at every step, from real people and Flex AI.', 'bottle', { finish: 'snow', text: 'Help', icon: 'star' }]].map(([t, k, o], i) => `<div data-rv style="--i:${i}"><p>${t}</p><div class="pv">${pv(k, o)}</div></div>`).join('')}</div></section>

<section class="sec bk"><div class="vp"><div><div id="vpMain">${vid('m/ai.mp4', { ar: '16/9', label: 'Checkout inside a chat' })}</div><div class="thumbs" id="vpT">${[['m/ai.mp4', 'Sell in chat'], ['m/chat.mp4', 'Shoppers ask'], ['m/hero.mp4', 'Orders flow']].map(([s, l], i) => `<button type="button" data-v="${s}" aria-pressed="${!i}"><span>${l}</span></button>`).join('')}</div></div>
  <div><span class="eb grey">( Watch )</span><h2 class="d3">From a sentence to a sale, in three short clips.</h2><p class="tx dim" style="margin-top:14px">Pick a clip. Each one loops quietly while it's on screen.</p></div></div></section>

<div id="join">${closing('Start your', 'store today’')}</div>
${related(['sell', 'themes', 'online'])}`;

boot('start', html, () => {
  // converge → grow → wipe
  const cv = $('#cv'), A = $('#cvA'), sds = $$('.sd', A), cn = $('.cn', A), heads = $$('.hh>div', cv);
  const SX = [[-400, 18], [300, 18], [-200, 12], [100, 12]];
  const mob = () => innerWidth < 700;
  onProgress(cv, s => {
    const w = innerWidth, cw = mob() ? w * .46 : Math.min(450, w * .32), full = mob() ? w * .94 : Math.min(1000, w * .74);
    A.style.setProperty('--cw', cw + 'px');
    const a = clamp(s / .28) ** 3, b = clamp((s - .28) / .2), c = clamp((s - .52) / .4);
    sds.forEach((el, i) => { const [x0, y] = SX[i]; el.style.setProperty('--x', lerp(x0, -50, a) + '%'); el.style.setProperty('--y', y + '%'); el.style.setProperty('--o', String(1 - clamp((s - .26) / .06))); });
    cn.style.setProperty('--w', lerp(cw, full, b) + 'px'); cn.style.opacity = clamp(s / .05 + .2);
    cn.style.setProperty('--p', lerp(0, 106, c) + '%'); cn.style.setProperty('--so', c > 0 && c < 1 ? 1 : 0);
    cn.style.setProperty('--eh', s > .93 ? '62%' : '0%');
    const hi = s < .28 ? 0 : s < .55 ? 1 : 2; heads.forEach((h, i) => h.classList.toggle('on', i === hi));
  });
  // typing demo + generated products
  const typ = $('#typ'), gen = $('#gen'), SENT = 'Custom name gear for hikers and camp lovers';
  let started = false;
  new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting || started) return; started = true; if (RM) { typ.textContent = SENT; gen.classList.add('on'); return; } let i = 0; const t = setInterval(() => { typ.textContent = SENT.slice(0, ++i); if (i >= SENT.length) { clearInterval(t); setTimeout(() => gen.classList.add('on'), 300); } }, 45); }), { threshold: .4 }).observe(gen);
  // option → checkout steps loop
  const st = $$('#flow3 .st'); let si = 0; setInterval(() => { st.forEach((x, j) => x.classList.toggle('on', j <= si)); si = (si + 1) % (st.length + 1); }, RM ? 1e9 : 900); if (RM) st.forEach(x => x.classList.add('on'));
  // seller card row slides with scroll
  const fan = $('#fan'), row = $('#fanRow');
  onProgress(fan, s => { const max = Math.max(0, row.scrollWidth - innerWidth + 60); row.style.transform = `translateX(${-s * max}px)`; });
  // video picker
  $('#vpT').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#vpT button').forEach(x => x.setAttribute('aria-pressed', x === b)); const v = $('#vpMain video'); v.src = b.dataset.v; if (!RM) v.play().catch(() => {}); });
});
