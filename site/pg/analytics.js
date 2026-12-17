// /analytics — the product is the decoration: chart cards drift under a centred headline. Rows, dark cards,
// testimonials, an interactive mini dashboard, a dark panel with the live day/night globe, close.
import { boot, $, $$, pv, chartCard, vid, mq, closing, related, money } from '../kit.js';
import { createGlobe, visitor } from '../globe.js';

const CARDS = [['line', 'Total sales', '$12,480', '+18%'], ['bars', 'Top options', 'Engraving', ''], ['funnel', 'Preview to order', '4.6%', '+0.8'], ['ring', 'Personalised share', '78%', ''], ['list', 'Top names engraved', 'James', ''], ['cols', 'Orders by week', '286', '+12%'], ['line2', 'Average order', '$52.40', '+6%'], ['bars', 'Sales by product', 'Bottle', '']];
const RANGES = { '7 days': [[31, 28, 36, 40, 38, 44, 49], 2210, 41], '30 days': [[22, 26, 24, 30, 28, 33, 36, 34, 41, 39, 44, 48, 46, 52], 9480, 178], '12 months': [[38, 52, 49, 71, 88, 84, 112, 139, 131, 168, 204, 247], 98400, 1630] };

const html = `<style>
.an0{background:var(--g3);text-align:center;padding:calc(var(--pad) + 110px) 0 0;overflow:hidden}
.an0 .tx2{padding:0 var(--pad)}
.an0 h1{font-size:clamp(40px,5.4vw,84px);line-height:1;letter-spacing:-.03em;max-width:13em;margin:0 auto}
.an0 .lead{margin:18px auto 0;color:#555}
.an0 .btns{justify-content:center}
.an0 .mqw{margin-top:clamp(50px,6vw,80px);padding-bottom:70px;text-align:left}
.an0 .chc:nth-child(even){margin-top:48px}
.an0 .chc{box-shadow:0 20px 40px -24px rgba(0,0,0,.3)}
.dash{border:1px solid var(--g2);padding:clamp(16px,2.4vw,30px);background:#fff}
.dash .rg{display:inline-flex;border:1px solid #000}
.dash .rg button{border:0;background:#fff;padding:8px 14px;cursor:pointer;font:500 10px var(--mono);text-transform:uppercase;min-height:36px}
.dash .rg button[aria-pressed=true]{background:#000;color:#fff}
.dash .kp{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:18px 0}
.dash .kp b{display:block;font-size:clamp(22px,2.2vw,32px);font-weight:500;font-variant-numeric:tabular-nums}
.dash svg{width:100%;height:auto;display:block}
.dash svg path.l{transition:d .6s var(--e2)}
.gp{background:#000;color:#fff;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);align-items:center;overflow:hidden;min-height:clamp(420px,46vw,620px);position:relative}
.gp .tx3{padding:clamp(24px,4vw,60px);position:relative;z-index:2}
.gp canvas{width:100%;height:100%;position:absolute;inset:0}
.gp .gw{position:relative;height:100%;min-height:420px}
.tst2{display:grid;grid-template-columns:1fr 1fr;gap:var(--pad)}
.tst2>div{background:#fff;padding:clamp(20px,3vw,36px);display:flex;flex-direction:column;gap:20px}
.tst2 .av{width:80px;height:80px;border-radius:50%;background:#f2f2f0;overflow:hidden;padding:8px}
@media(max-width:900px){.gp,.tst2{grid-template-columns:minmax(0,1fr)}.gp .gw{min-height:360px}}
</style>
<section class="an0"><div class="tx2"><nav class="gsw" aria-label="Marketing or analytics" style="margin-bottom:30px"><a href="marketing.html">▸ Marketing</a><a href="analytics.html" aria-current="page">Analytics</a></nav><span class="eb">Analytics</span><h1>See what sells, down to the option.</h1><p class="lead">Sales, previews and repeat buyers for every product, plus the names, fonts and colours people actually choose.</p><div class="btns"><a class="pill" href="start.html">Start for free <span>→</span></a></div></div>
  <div class="mqw">${mq(CARDS.map(c => chartCard(...c)), { d: 45 })}</div></section>

<section class="sec bw"><div class="hdc"><h2 class="d2">Reports made for made-to-order.</h2></div><div class="rows">${[['m/store.mp4', 'Know which options earn the most', 'See how much each option adds: back prints, engravings, gift boxes, faster making.'], ['m/ai.mp4', 'Follow the preview to the order', 'How many shoppers opened the preview, typed a name, and bought.'], ['m/chat.mp4', 'Spot the names and colours that trend', 'The most engraved names and most chosen colours, by store and season.']].map(([s, h, p], i) => `<div class="row ${i % 2 ? 'rev' : ''}">${vid(s, { ar: '530/398' })}<div data-rv><h3 class="d3">${h}</h3><p class="tx dim">${p}</p></div></div>`).join('')}</div></section>

<section class="sec bk line-t"><div class="hdc"><h2 class="d2">Every number in one place.</h2></div><div class="cards">${[['Live view', 'Orders and previews as they happen, on a map.', chartCard('line', 'Sessions now', '64', '')], ['Product reports', 'Sales, returns and remakes per product and option.', chartCard('bars', 'Sales by option', '$4,120', '')], ['Custom reports', 'Build a report from any field, including the personalisation.', chartCard('cols', 'Engravings by month', '1,204', '+9%')]].map(([h, p, c], i) => `<div class="cd" data-rv style="--i:${i}"><div class="mw" style="--ar:282/157;background:#1a1a1a;display:grid;place-items:center;padding:6%">${c.replace('class="chc"', 'class="chc" style="width:100%;transform:scale(.86)"')}</div><div class="bd"><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div><div class="btns" style="justify-content:center"><a class="pill ln" href="marketing.html"><span>Pair it with marketing</span></a></div></section>

<section class="sec bg"><div class="tst2">${[['Engraving adds more to our average order than anything else. We only knew because the report showed it.', 'James & Co', 'bottle', { text: 'J' }], ['We saw “KEV” and “MJ” trending and made a drop around initials.', "Kevin's Kicks", 'sneaker', { text: 'JA' }]].map(([q, n, k, o]) => `<div data-rv><span class="av pv">${pv(k, o)}</span><p class="d4">“${q}”</p><span class="mono grey">${n} · sample quote</span></div>`).join('')}</div></section>

<section class="sec bw"><div class="row"><div class="dash"><div class="row1" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><b style="font-weight:500">Alex Prints · overview</b><div class="rg" id="rg">${Object.keys(RANGES).map((r, i) => `<button type="button" data-r="${r}" aria-pressed="${i === 1}">${r}</button>`).join('')}</div></div>
  <div class="kp"><div><span class="mono grey">Sales</span><b id="kS"></b></div><div><span class="mono grey">Orders</span><b id="kO"></b></div><div><span class="mono grey">With a custom option</span><b>78%</b></div></div><svg viewBox="0 0 600 180" id="dS" role="img" aria-label="Sales chart"></svg><p class="sample">Demo data</p></div>
  <div><span class="eb">Dashboard</span><h2 class="d3">Your store at a glance, any range you like.</h2><p class="tx dim">Switch between a week, a month or a year. The chart, sales and orders update together.</p></div></div></section>

<section class="sec bw" style="padding-top:0"><div class="gp"><div class="tx3"><span class="eb grey">Live view</span><h2 class="d3">Watch orders arrive from wherever it’s daytime.</h2><p class="tx dim" style="margin-top:14px">The globe follows the real sun. Your pin shows your local time. Drag to turn it.</p><p class="sample" style="color:#8c8c8c">Demo orders</p></div><div class="gw"><canvas id="gc" aria-label="Globe showing day and night from the real sun position"></canvas></div></div></section>

<section class="sec bw" style="padding-top:0"><div class="hdc"><h2 class="d2">Decide what to make next.</h2></div><div class="row"><div class="mw lt" style="--ar:438/329;display:grid;place-items:center;padding:4%"><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%">${chartCard('list', 'Top names', 'James', '').replace('class="chc"', 'class="chc" style="width:100%"')}${chartCard('ring', 'Personalised share', '78%', '').replace('class="chc"', 'class="chc" style="width:100%"')}</div></div>
  <ul class="items" style="margin:0">${[['Restock the right blanks', 'See which sizes and colours sell before they run out.'], ['Price the options that matter', 'Know what each option adds before you change its price.'], ['Plan for gift season', 'Compare this year’s engraving rush with last year’s.']].map(([b, t]) => `<li><b>${b}</b>${t}</li>`).join('')}</ul></div></section>

${closing('Know what', 'they love’', { signup: false, second: ['See marketing', 'marketing.html'] })}
${related(['marketing', 'orders', 'payments'])}`;

boot('analytics', html, () => {
  const draw = r => { const [pts, s, o] = RANGES[r]; const mx = Math.max(...pts) * 1.1; const P = pts.map((v, i) => [i / (pts.length - 1) * 600, 170 - v / mx * 160]); const d = P.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    $('#dS').innerHTML = [45, 90, 135].map(y => `<line x1="0" x2="600" y1="${y}" y2="${y}" stroke="#e5e5e5"/>`).join('') + `<path d="${d} L600 180 L0 180Z" fill="#000" opacity=".06"/><path class="l" d="${d}" fill="none" stroke="#000" stroke-width="2"/>`;
    $('#kS').textContent = money(s); $('#kO').textContent = o.toLocaleString(); };
  $('#rg').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('#rg button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(b.dataset.r); };
  draw('30 days');
  try { const g = createGlobe($('#gc'), { day: 'm/earth_day.jpg', night: 'm/earth_night.jpg', spec: 'm/earth_spec.jpg', me: visitor() }); new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? g.start() : g.stop())).observe($('#gc')); } catch (e) { $('#gc').replaceWith(Object.assign(document.createElement('p'), { textContent: 'Globe unavailable on this device', className: 'mono grey' })); }
});
