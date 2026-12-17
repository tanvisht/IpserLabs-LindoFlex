// themes — three themes, nothing else. Each card is a moving snapshot of a complete store;
// "Open live store" opens the full theme (its own code, motion and media) as a sample store.
import { boot, $$, RM, toast } from '../kit.js';

const T = [
  { k: 'saddle', no: '01', n: 'Saddle', store: 'James & Co', kind: 'Leather, accessories, gifts', d: 'Editorial and warm. Full-bleed photography, a quiet mono voice and a big serif name. Built for brands whose product is the story.', f: ['Mega menu with imagery', 'Collection tiles', 'Scroll-led reveals'] },
  { k: 'meridian', no: '02', n: 'Meridian', store: 'Meridian Studio', kind: 'Studios, services, design-led brands', d: 'A precise Swiss grid with film-first case studies, live time zones and calm motion on every section. Built for brands that sell craft.', f: ['Video case studies', 'Animated service index', 'Live studio clocks'] },
  { k: 'cuvee', no: '03', n: 'Cuvée', store: 'Haley Estate', kind: 'Wine, spirits, one-product brands', d: 'Cinematic and slow. A 3D product that turns as you scroll, a thin display serif and one product at a time. Age check included.', f: ['3D product on scroll', 'Range switcher', 'Age check built in'] },
];

const html = `<style>
.thz{padding:calc(var(--pad) + 120px) var(--pad) clamp(40px,6vw,96px)}
.thz h1{font-size:clamp(44px,6.2vw,100px);line-height:.98;letter-spacing:-.035em;max-width:12em}
.thz p{margin-top:22px;color:#555;max-width:520px;font-size:17px;line-height:1.4}
.thl{padding:0 var(--pad) clamp(70px,9vw,140px);display:flex;flex-direction:column;gap:clamp(70px,9vw,140px)}
.thr{display:grid;grid-template-columns:minmax(0,2.1fr) minmax(0,1fr);gap:clamp(24px,4vw,64px);align-items:end}
.thr:nth-child(even){grid-template-columns:minmax(0,1fr) minmax(0,2.1fr)}.thr:nth-child(even) .thf{order:2}
.thf{display:block;color:inherit;border-radius:14px;overflow:hidden;background:#f3f3f1;box-shadow:0 0 0 1px rgba(0,0,0,.08),0 30px 60px -30px rgba(0,0,0,.35);transform:translateY(24px);opacity:0;transition:transform 1.1s cubic-bezier(.22,1,.36,1),opacity 1.1s cubic-bezier(.22,1,.36,1),box-shadow .4s}
.thf.in{transform:none;opacity:1}
.thf:hover{box-shadow:0 0 0 1px rgba(0,0,0,.12),0 40px 80px -30px rgba(0,0,0,.45)}
.thf .thbar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#fff;border-bottom:1px solid #ececea}
.thf .thbar i{width:9px;height:9px;border-radius:50%;background:#e2e2df}
.thf .thbar span{margin-left:10px;font:500 11px var(--mono);color:#777;text-transform:lowercase}
.thf .thsc{position:relative;aspect-ratio:16/10;background:#ddd center/cover}
.thf video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.thf .thgo{position:absolute;right:14px;bottom:14px;background:#000;color:#fff;font:500 11px var(--mono);text-transform:uppercase;padding:10px 14px;border-radius:999px;opacity:0;transform:translateY(6px);transition:.35s cubic-bezier(.4,0,.2,1)}
.thf:hover .thgo,.thf:focus-visible .thgo{opacity:1;transform:none}
.thx .thno{font:500 12px var(--mono);color:#777}
.thx h2{font-size:clamp(40px,4.6vw,72px);letter-spacing:-.03em;line-height:1;margin-top:14px}
.thx .thkd{font:500 12px var(--mono);text-transform:uppercase;color:#555;margin-top:14px}
.thx p{margin-top:18px;font-size:16px;line-height:1.45;color:#333;max-width:34em}
.thx ul{list-style:none;margin:20px 0 0;padding:0;border-top:1px solid #e7e7e4}
.thx li{padding:11px 0;border-bottom:1px solid #e7e7e4;font-size:14px;display:flex;justify-content:space-between}
.thx li::after{content:'✓';color:#999}
.thx .thbt{display:flex;gap:8px;flex-wrap:wrap;margin-top:24px}
.thnote{padding:0 var(--pad) clamp(50px,6vw,90px);font:500 11px var(--mono);color:#888;text-transform:uppercase}
@media(max-width:900px){.thr,.thr:nth-child(even){grid-template-columns:minmax(0,1fr)}.thr:nth-child(even) .thf{order:0}.thf .thgo{opacity:1;transform:none}}
@media(prefers-reduced-motion:reduce){.thf{transform:none;opacity:1;transition:none}}
</style>
<section class="thz bw"><span class="eb">Themes</span><h1>Three themes. Each one a complete store.</h1><p>Open any of them to walk through a live sample store, then start with the one that fits.</p></section>
<section class="thl bw">${T.map(t => `<article class="thr" id="${t.k}">
  <a class="thf" href="t/${t.k}/index.html" aria-label="Open the ${t.n} live sample store"><div class="thbar"><i></i><i></i><i></i><span>${t.store.replace(/[^a-z]/gi, '').toLowerCase()}.lindoflex.store</span></div><div class="thsc" style="background-image:url('m/themes/${t.k}.jpg')"><video muted loop playsinline preload="none" poster="m/themes/${t.k}.jpg" data-src="m/themes/${t.k}.mp4" aria-hidden="true"></video><span class="thgo">Open live store ↗</span></div></a>
  <div class="thx"><span class="thno">Theme ${t.no}</span><h2>${t.n}</h2><div class="thkd">${t.kind}</div><p>${t.d}</p><ul>${t.f.map(x => `<li>${x}</li>`).join('')}</ul>
  <div class="thbt"><a class="pill" href="t/${t.k}/index.html">Open live store <span>→</span></a><button class="pill ln" type="button" data-use="${t.n}"><span>Use this theme</span></button></div></div>
</article>`).join('')}</section>
<p class="thnote bw">Sample stores · ${T.map(t => t.store).join(' · ')} · free on every plan</p>`;

boot('themes', html, () => {
  const io = new IntersectionObserver(es => es.forEach(e => {
    const fr = e.target, v = fr.querySelector('video');
    if (e.isIntersecting) { fr.classList.add('in'); if (!RM) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } }
    else v.pause();
  }), { threshold: .35 });
  $$('.thf').forEach(f => io.observe(f));
  document.addEventListener('click', e => { const b = e.target.closest('[data-use]'); if (b) toast(`Prototype: ${b.dataset.use} would now be applied to your store.`); });
});
