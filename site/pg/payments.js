// /payments — one glass product card stays pinned on the right while eight scenes scroll on the left; the page
// background shifts shade per scene and the card changes with the story (methods, one-tap, currencies, risk,
// payouts, chat, orbit). Below 900px the pin goes away and each scene shows its own small visual.
import { boot, $, $$, pv, payMini, closing, related, RM } from '../kit.js';

const CUR = [['USD', '$46.00'], ['EUR', '€42.50'], ['GBP', '£36.90'], ['INR', '₹3,840'], ['JPY', '¥6,900'], ['CAD', 'CA$63.00']];
const SC = [
  ['#000000', 'Payments', 'Get paid for every one-of-one.', 'Cards, wallets and pay-later on every personalised product, with payouts straight to your bank.', null, 1],
  ['#141418', 'Payment methods', 'Every way they want to pay.', 'Cards, wallets, bank transfers and pay-later, turned on with one switch.', ['8+', 'payment methods ready to switch on']],
  ['#1c1c1c', 'One-tap checkout', 'Saved details, one tap, paid.', 'Returning shoppers pay in a tap, and their design comes with them.', ['1 tap', 'for returning shoppers to pay']],
  ['#0e0e10', 'Local currencies', 'Their price, in their money.', 'Show prices and charge in the shopper’s currency, and get paid in yours.', ['130+', 'currencies supported']],
  ['#18181b', 'Fraud protection', 'Risk checked before you start making.', 'Every order is scored before it reaches the desk, so you never engrave a fraudulent order.', ['0', 'orders made before a risk check']],
  ['#060606', 'Payouts and insights', 'See money in, the day it lands.', 'Payouts, fees and refunds in one view, matched to the orders they came from.', ['2 days', 'typical time to payout']],
  ['#111111', 'Selling with AI', 'Paid for inside the conversation.', 'Shoppers design and pay in chat or with an AI assistant, using the same checkout.', null],
  ['#000000', 'All in one', 'One place for every payment.', 'Methods, currencies, risk, payouts and chat, already connected to your store.', null, 0, 1],
];

const html = `<style>
.pay{position:relative;color:#fff;background:#000;transition:background-color 1s ease;overflow:clip}
.pay .pin{position:sticky;top:0;height:100svh;margin-bottom:-100svh;pointer-events:none;z-index:1;overflow:hidden}
.pay .lay{position:absolute;inset:0;opacity:0;transition:opacity .6s var(--e2)}
.pay[data-s="0"] .l0,.pay[data-s="1"] .l1,.pay[data-s="2"] .l2,.pay[data-s="3"] .l3,.pay[data-s="4"] .l4,.pay[data-s="5"] .l5,.pay[data-s="6"] .l6,.pay[data-s="7"] .l7{opacity:1}
.l0{font:400 12px/1.4 var(--mono);color:#fff;word-break:break-all;padding:20px;opacity:0;mask-image:radial-gradient(60% 60% at 70% 50%,#000,transparent);animation:bn 6s ease-in-out infinite}
@keyframes bn{50%{filter:brightness(.4)}}
.l1 .mk4{position:absolute;left:52%;top:12%;width:40%;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;mask-image:linear-gradient(90deg,transparent var(--m),#000 calc(var(--m) + 10%),transparent calc(var(--m) + 30%));animation:gm 5s linear infinite}
@property --m{syntax:'<percentage>';inherits:false;initial-value:-30%}
@keyframes gm{to{--m:110%}}
.l1 .mk4 span{border:1px solid rgba(255,255,255,.4);padding:14px 6px;text-align:center;font:500 10px var(--mono);text-transform:uppercase;border-radius:8px}
.l2 svg{position:absolute;left:40%;top:30%;width:60%;height:40%;overflow:visible}
.l2 .cv1{animation:sl 2s var(--e2) .6s both}.l2 .cv2{animation:sl 1.8s var(--e2) .4s both;filter:blur(6px)}
@keyframes sl{from{transform:translateX(30%);opacity:0}}
.l3 .cy{position:absolute;font:500 clamp(18px,2vw,28px) var(--mono);color:rgba(255,255,255,.25)}
.l4 .orb{position:absolute;left:58%;top:-30%;width:46vw;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 40% 35%,#3a3a3a,#0a0a0a 70%);box-shadow:0 0 120px rgba(255,255,255,.08);clip-path:ellipse(0% 0% at 50% 0);transition:clip-path 1.8s var(--e2)}
.pay[data-s="4"] .l4 .orb{clip-path:ellipse(150% 150% at 50% 0)}
.l4 svg,.l5 svg{position:absolute;inset:0;width:100%;height:100%}
.l4 path,.l5 path{stroke-dasharray:6 8;stroke:#fff;fill:none;opacity:.6}
.l4 .mskp,.l5 .mskp{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.8s ease-in-out}
.pay[data-s="4"] .l4 .mskp{stroke-dashoffset:0;transition-duration:1.8s}.pay[data-s="5"] .l5 .mskp{stroke-dashoffset:0;transition-duration:3.8s}
.l6 .glw{position:absolute;left:55%;top:20%;width:40vw;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.18),transparent 65%);animation:pl 3s ease-in-out infinite}
@keyframes pl{50%{transform:scale(1.1);opacity:.6}}
.l7 .rgs{position:absolute;left:70%;top:50%;width:0;height:0}
.l7 .rgs i{position:absolute;left:-40vw;top:-40vw;width:80vw;height:80vw;border-radius:50%;border:1px solid #fff;opacity:0;animation:rp 8s linear infinite;animation-delay:calc(var(--i)*.8s)}
@keyframes rp{0%{opacity:0;transform:scale(.1)}5%{opacity:.3}100%{opacity:0;transform:scale(1)}}
.l7 .ob2{position:absolute;left:70%;top:50%;translate:-50% -50%;width:min(520px,40vw);aspect-ratio:1}
.l7 .ob2 span{position:absolute;left:50%;top:50%;translate:-50% -50%;transform:rotate(var(--a)) translateY(calc(min(520px,40vw)*-.42)) rotate(calc(var(--a)*-1));border:1px solid rgba(255,255,255,.35);background:rgba(0,0,0,.6);border-radius:999px;padding:8px 14px;font-size:13px;white-space:nowrap}
.l7 .ob2 b{position:absolute;left:50%;top:50%;translate:-50% -50%;font:900 34px var(--mark);font-stretch:112%;letter-spacing:-.04em;background:#fff;color:#000;width:84px;height:84px;border-radius:22px;display:grid;place-items:center}
.gcd{position:absolute;left:70%;top:50%;width:clamp(300px,25vw,440px);aspect-ratio:230/340;transform:translate(-50%,-50%) scale(var(--sc,.82)) translateY(var(--ty,0));transition:transform 1s var(--e2),opacity .6s,border-radius .8s var(--e2);background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.7);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border-radius:29px;padding:18px 24px 24px;display:flex;flex-direction:column;gap:10px;animation:gin .4s var(--e2) .6s both}
@keyframes gin{from{transform:translate(-50%,-50%) scale(.5);opacity:0}}
.gcd .wl{flex:1;border-radius:18px;background:linear-gradient(153deg,rgba(255,255,255,.18) 20%,transparent 97%);position:relative;overflow:visible;min-height:0}
.gcd .wl .pv{position:absolute;left:50%;bottom:4%;width:92%;translate:-50% 0;height:128%}
.gcd .nm{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:15px}
.gcd .nm b{font-weight:500;font-size:20px;font-variant-numeric:tabular-nums}
.gcd .mth{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-height:0;opacity:0;overflow:hidden;transition:max-height .4s var(--eo),opacity .4s,transform .4s;transform:translateY(24px)}
.gcd .mth span{border:1px solid rgba(255,255,255,.5);border-radius:6px;font:500 9px var(--mono);text-transform:uppercase;text-align:center;padding:7px 2px}
.gcd .ins{font-size:12px;color:#d4d4d4;max-height:0;opacity:0;overflow:hidden;transition:.4s var(--eo)}
.gcd .bt{position:relative;overflow:hidden;border-radius:999px;background:#fff;color:#000;text-align:center;padding:13px;font:500 11px var(--mono);text-transform:uppercase;transition:background .3s}
.gcd .bt::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 30%,rgba(0,0,0,.12) 50%,transparent 70%)}
.gcd .rk{position:absolute;top:14px;right:14px;font:500 10px var(--mono);text-transform:uppercase;background:#000;border:1px solid #333;border-radius:999px;padding:6px 10px;opacity:0;transition:opacity .4s}
.pay[data-s="1"] .mth,.pay[data-s="2"] .mth,.pay[data-s="3"] .mth{max-height:60px;opacity:1;transform:none}
.pay[data-s="2"] .ins,.pay[data-s="3"] .ins{max-height:30px;opacity:1}
.pay[data-s="1"] .gcd{--sc:1;--ty:-4vh}
.pay[data-s="2"] .gcd{--sc:.74;border-radius:60px}
.pay[data-s="2"] .gcd .bt{background:#000;color:#fff;border:1px solid #fff}
.pay[data-s="3"] .gcd{--sc:.86}
.pay[data-s="4"] .gcd,.pay[data-s="5"] .gcd{--sc:.66}
.pay[data-s="4"] .rk{opacity:1}
.pay[data-s="5"] .gcd{--ty:10vh}
.pay[data-s="6"] .gcd{--sc:.6;opacity:.4}
.pay[data-s="7"] .gcd{--sc:.4;opacity:0}
.pay .po{position:absolute;left:46%;bottom:10%;width:min(320px,26vw);opacity:0;transition:opacity .6s .8s}
.pay[data-s="5"] .po{opacity:1}
.pay .chat{position:absolute;left:48%;top:24%;display:flex;flex-direction:column;gap:8px;width:min(300px,24vw)}
.pay .chat p{background:#fff;color:#000;padding:10px 12px;border-radius:14px 14px 14px 4px;font-size:13px;line-height:1.3;opacity:0;transform:translateY(10px);transition:.5s var(--e2)}
.pay .chat p.me{align-self:flex-end;background:#222;color:#fff;border-radius:14px 14px 4px 14px}
.pay[data-s="6"] .chat p{opacity:1;transform:none}.pay[data-s="6"] .chat p:nth-child(2){transition-delay:.4s}.pay[data-s="6"] .chat p:nth-child(3){transition-delay:.8s}
.scn{min-height:100svh;display:grid;align-items:center;padding:110px var(--pad) 60px;position:relative;z-index:2}
.scn>div{max-width:min(520px,44%)}
.scn h2{font-weight:300;font-size:clamp(34px,4.4vw,64px);line-height:1;letter-spacing:-.03em}
.scn h1{font-weight:300;font-size:clamp(44px,5.4vw,84px);line-height:.98;letter-spacing:-.035em}
.scn p.lead{color:#d4d4d4;font-weight:300;margin-top:18px}
.scn .stc{margin-top:30px;display:inline-block;border:1px solid rgba(255,255,255,.2);border-radius:14px;padding:16px 20px;opacity:0;transform:scale(.94);transform-origin:top left;transition:opacity .7s var(--eo),transform 1.2s var(--e2) .2s}
.scn.in .stc{opacity:1;transform:none}
.scn .stc b{display:block;font-size:34px;font-weight:400;letter-spacing:-.02em}
.scn .stc span{font-size:12px;color:#a3a3a3}
.mvis{display:none}
@media(max-width:899px){.pay .pin{display:none}.scn>div{max-width:none}.scn{min-height:0;padding:80px var(--pad)}.mvis{display:block;margin-top:30px;max-width:360px}.mvis .gcd{position:relative;left:auto;top:auto;transform:none;animation:none;width:100%}}
@media(prefers-reduced-motion:reduce){.gcd{animation:none}}
</style>
<section class="pay" data-scenes data-s="0" id="pay"><div class="pin" aria-hidden="true">
  <div class="lay l0">${'01001100 01001001 01001110 01000100 01001111 '.repeat(140)}</div>
  <div class="lay l1"><div class="mk4">${['Card', 'Wallet', 'Pay later', 'Bank', 'Local', 'Gift card', 'Debit', 'Store credit', 'Cash on pickup', 'Invoice', 'Transfer', 'Points'].map(m => `<span>${m}</span>`).join('')}</div></div>
  <div class="lay l2"><svg viewBox="0 0 600 200"><path class="cv2" d="M0 170 C100 160 160 120 240 110 S380 70 600 20" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/><path class="cv1" d="M0 170 C100 160 160 120 240 110 S380 70 600 20" stroke="#fff" stroke-width="3" fill="none"/></svg></div>
  <div class="lay l3">${CUR.map(([c, v], i) => `<span class="cy" style="left:${44 + (i % 3) * 18}%;top:${14 + Math.floor(i / 3) * 66}%">${c} ${v}</span>`).join('')}</div>
  <div class="lay l4"><div class="orb"></div><svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><path class="mskp" pathLength="1" d="M420 900 C520 700 600 500 700 160"/></svg></div>
  <div class="lay l5"><svg viewBox="0 0 1000 1000" preserveAspectRatio="none"><path class="mskp" pathLength="1" d="M300 120 C500 200 380 500 600 560 S520 820 560 880"/></svg></div>
  <div class="lay l6"><div class="glw"></div></div>
  <div class="lay l7"><div class="rgs">${Array.from({ length: 10 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div><div class="ob2">${['Cards', 'Wallets', 'Pay later', 'Currencies', 'Risk checks', 'Payouts', 'Chat checkout', 'Refunds'].map((t, i) => `<span style="--a:${i * 45}deg">${t}</span>`).join('')}<b>L’</b></div></div>
  <div class="po">${payMini()}</div>
  <div class="chat"><p>Can I get a bottle with “Haley” on it, in sage?</p><p class="me">Here’s your preview. Sage, “Haley”, script. $46.00 — pay now?</p><p>Yes ✓ Paid</p></div>
  <div class="gcd" id="gcd"><span class="rk"><span class="dot"></span>Risk: low</span><div class="wl"><div class="pv">${pv('bottle', { text: 'James', finish: 'steel', icon: 'peak' })}</div></div><div class="nm"><span>Insulated Bottle<br><span class="mono grey">“James” · James & Co</span></span><b id="gP">$46.00</b></div><div class="mth">${['Card', 'Wallet', 'Pay later', 'Bank'].map(m => `<span>${m}</span>`).join('')}</div><div class="ins">or 4 payments of $11.50 · sample</div><div class="bt" id="gB">Buy now</div></div></div>
  ${SC.map(([bg, eb, h, p, st, hero, last], i) => `<div class="scn" data-bg="${bg}"><div><span class="eb grey">${eb}</span>${hero ? `<h1>${h}</h1>` : `<h2>${h}</h2>`}<p class="lead">${p}</p>${hero ? `<div class="btns"><a class="pill inv" href="start.html">Start for free <span>→</span></a><a class="pill ln" href="checkout.html"><span>See checkout</span></a></div>` : ''}${last ? `<div class="btns"><a class="pill inv" href="start.html">Start for free <span>→</span></a></div>` : ''}${st ? `<div class="stc"><b>${st[0]}</b><span>${st[1]} · demo data</span></div>` : ''}<div class="mvis">${i === 0 || i === 3 ? '<div class="gcd" style="animation:none"><div class="wl" style="min-height:200px"><div class="pv" style="height:110%">' + pv('bottle', { text: 'James', finish: 'steel', icon: 'peak' }) + '</div></div><div class="nm"><span>Insulated Bottle</span><b>' + (i ? '€42.50' : '$46.00') + '</b></div><div class="bt">Buy now</div></div>' : i === 5 ? payMini() : ''}</div></div></div>`).join('')}
</section>
${closing('Get paid for', 'what you make’', { signup: false, second: ['See checkout', 'checkout.html'] })}
${related(['checkout', 'tax', 'analytics'], 'More from LindoFlex', false)}`;

boot('payments', html, () => {
  const pay = $('#pay'), scn = $$('.scn', pay);
  pay.addEventListener('scene', e => { pay.dataset.s = e.detail; scn.forEach((s, i) => s.classList.toggle('in', i === e.detail)); $('#gB').textContent = e.detail === 2 ? 'Pay in one tap' : e.detail >= 1 && e.detail <= 3 ? 'Buy now · 4 ways to pay' : 'Buy now'; });
  scn[0].classList.add('in');
  let ci = 0; setInterval(() => { if (pay.dataset.s !== '3' || RM) { if (pay.dataset.s !== '3') $('#gP').textContent = '$46.00'; return; } ci = (ci + 1) % CUR.length; $('#gP').textContent = CUR[ci][1]; }, 1200);
});
