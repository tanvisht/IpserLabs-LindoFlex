// LindoFlex — sample catalog (one store per product type) and live SVG renders.
// Every product is described by a schema, which is the point: the same configurator, pricing engine,
// bag and order desk work for a tee, a bottle, a sneaker or a locket.

export const FONTS = {
  block: { n: 'Block', css: '800 1em "Archivo", "Inter Tight", Helvetica, sans-serif', stretch: '112%' },
  serif: { n: 'Serif', css: '500 1em Georgia, "Times New Roman", serif' },
  script: { n: 'Script', css: 'italic 500 1em Georgia, "Times New Roman", serif' },
  mono: { n: 'Mono', css: '500 1em "IBM Plex Mono", ui-monospace, monospace' },
};

export const PRODUCTS = {
  tee: {
    name: 'Heavyweight Tee', store: 'Alex Prints', cat: 'Apparel', base: 28, tag: 'New',
    blurb: 'Screen-printed to order on 240 gsm cotton.',
    options: [
      { k: 'color', t: 'swatch', label: 'Colour', kind: 'Attribute · swatch', values: [['bone', 'Bone', '#ece6da', 0], ['black', 'Black', '#1c1c1e', 0], ['sage', 'Sage', '#9fae96', 0], ['cobalt', 'Cobalt', '#2f4da0', 2]] },
      { k: 'size', t: 'choice', label: 'Size', kind: 'Attribute · choice', values: [['S', 'S', 0], ['M', 'M', 0], ['L', 'L', 0], ['XL', 'XL', 0], ['XXL', 'XXL', 3]] },
      { k: 'text', t: 'text', label: 'Print text', kind: 'Text · max 14', max: 14, price: 6, fonts: ['block', 'serif', 'script', 'mono'] },
      { k: 'place', t: 'choice', label: 'Placement', kind: 'Choice', values: [['front', 'Front chest', 0], ['back', 'Full back', 8]] },
      { k: 'file', t: 'file', label: 'Artwork', kind: 'File · JPG/PNG · 5 MB', price: 10 },
    ],
    defaults: { color: 'bone', size: 'M', text: 'ALEX', font: 'block', place: 'front', file: null, qty: 1 },
  },
  bottle: {
    name: 'Insulated Bottle', store: 'James & Co', cat: 'Drinkware', base: 34, tag: 'New',
    blurb: 'Laser-engraved stainless steel, 24 h cold.',
    options: [
      { k: 'finish', t: 'swatch', label: 'Finish', kind: 'Attribute · swatch', values: [['matte', 'Matte black', '#232325', 0], ['steel', 'Brushed steel', '#b9bcc0', 4], ['snow', 'Snow', '#f1f0ec', 0], ['sage', 'Sage', '#93a38c', 0]] },
      { k: 'cap', t: 'choice', label: 'Capacity', kind: 'Attribute · choice', values: [['500', '500 ml', 0], ['750', '750 ml', 6], ['1000', '1 L', 10]] },
      { k: 'text', t: 'text', label: 'Engraving', kind: 'Text · max 12 · +$8', max: 12, price: 8, fonts: ['serif', 'script', 'block'] },
      { k: 'icon', t: 'choice', label: 'Icon', kind: 'Choice', values: [['none', 'None', 0], ['peak', 'Mountain', 4], ['wave', 'Wave', 4], ['star', 'Star', 4]] },
      { k: 'box', t: 'choice', label: 'Gift box', kind: 'Choice', values: [['no', 'No box', 0], ['yes', 'Kraft gift box', 5]] },
    ],
    defaults: { finish: 'matte', cap: '750', text: 'James', font: 'script', icon: 'peak', box: 'no', qty: 1 },
  },
  sneaker: {
    name: 'Court Sneaker', store: "Kevin's Kicks", cat: 'Footwear', base: 120, tag: '',
    blurb: 'Leather low-top, initials stitched on the heel.',
    options: [
      { k: 'way', t: 'swatch', label: 'Colourway', kind: 'Attribute · swatch', values: [['chalk', 'Chalk', '#f3f1ec', 0], ['midnight', 'Midnight', '#1d2026', 0], ['sand', 'Sand', '#d9c7a6', 0], ['forest', 'Forest', '#2f4a3a', 10]] },
      { k: 'size', t: 'number', label: 'Size (US)', kind: 'Number · 5–13', min: 5, max: 13, step: 0.5, unit: '', perUnit: 0, included: 13, fmt: v => 'US ' + v },
      { k: 'text', t: 'text', label: 'Heel initials', kind: 'Text · max 3 · +$12', max: 3, price: 12, fonts: ['block', 'serif'] },
      { k: 'lace', t: 'choice', label: 'Laces', kind: 'Choice', values: [['white', 'White', 0], ['black', 'Black', 0], ['red', 'Red', 3]] },
      { k: 'file', t: 'file', label: 'Insole print', kind: 'File · JPG/PNG · 5 MB · +$15', price: 15 },
    ],
    defaults: { way: 'chalk', size: 9, text: 'KEV', font: 'block', lace: 'white', file: null, qty: 1 },
  },
  mug: {
    name: 'Stoneware Mug', store: 'Haley Makes', cat: 'Home', base: 18, tag: '',
    blurb: 'Hand-glazed, name fired into the glaze.',
    options: [
      { k: 'glaze', t: 'swatch', label: 'Glaze', kind: 'Attribute · swatch', values: [['cream', 'Cream', '#efe8da', 0], ['ink', 'Ink', '#22252b', 0], ['clay', 'Clay', '#c7835e', 2], ['moss', 'Moss', '#6f7d5c', 2]] },
      { k: 'text', t: 'text', label: 'Name', kind: 'Text · max 16 · +$4', max: 16, price: 4, fonts: ['serif', 'script', 'block', 'mono'] },
      { k: 'file', t: 'file', label: 'Photo', kind: 'File · JPG/PNG · 5 MB · +$5', price: 5 },
      { k: 'set', t: 'choice', label: 'Set', kind: 'Choice', values: [['one', 'Single', 0], ['two', 'Pair', 16]] },
    ],
    defaults: { glaze: 'cream', text: 'Haley', font: 'serif', file: null, set: 'one', qty: 1 },
  },
  locket: {
    name: 'Classic Locket', store: 'Paris Lockets', cat: 'Jewellery', base: 420, tag: '',
    blurb: 'Solid gold, engraved by hand in Paris.', three: true,
    options: [
      { k: 'metal', t: 'swatch', label: 'Metal', kind: 'Attribute · swatch', values: [['yellow', 'Yellow gold', '#e3bd6a', 0], ['rose', 'Rose gold', '#e2a48e', 0], ['white', 'White gold', '#dcdde1', 40], ['platinum', 'Platinum', '#c1c5cc', 180]] },
      { k: 'lsize', t: 'choice', label: 'Size', kind: 'Attribute · choice', values: [['petite', 'Petite · 18 mm', -40], ['classic', 'Classic · 24 mm', 0], ['grand', 'Grand · 30 mm', 120]] },
      { k: 'chain', t: 'number', label: 'Chain length', kind: 'Number · $6 per inch over 16', min: 16, max: 24, step: 1, perUnit: 6, included: 16, fmt: v => v + ' in' },
      { k: 'text', t: 'text', label: 'Engraving', kind: 'Text · max 12 · +$35', max: 12, price: 35, fonts: ['script', 'serif', 'block'] },
      { k: 'file', t: 'file', label: 'Photo insert', kind: 'File · JPG/PNG · 5 MB · +$25', price: 25 },
    ],
    defaults: { metal: 'yellow', lsize: 'classic', chain: 18, text: 'Alex', font: 'script', file: null, qty: 1 },
  },
};
export const ORDER = ['tee', 'bottle', 'sneaker', 'mug', 'locket'];

// Sold-out rules (inventory): forest sneakers above US 11, platinum Grand lockets.
export const soldOut = (pid, c) => (pid === 'sneaker' && c.way === 'forest' && c.size > 11) || (pid === 'locket' && c.metal === 'platinum' && c.lsize === 'grand');
export const soldOutMsg = pid => pid === 'sneaker' ? 'Forest is sold out above US 11. Pick another colourway or a smaller size.' : 'Platinum Grand is sold out. Choose Classic or another metal.';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const val = (pid, k, c) => (PRODUCTS[pid].options.find(o => o.k === k).values || []).find(v => v[0] === c[k]) || [];
const lum = hex => { const n = parseInt(hex.slice(1), 16); return (0.2126 * (n >> 16) + 0.7152 * (n >> 8 & 255) + 0.0722 * (n & 255)) / 255; };
const FA = { block: "font-family='Archivo, Inter Tight, Helvetica, sans-serif' font-weight='900' font-stretch='112%'", serif: "font-family='Georgia, Times New Roman, serif' font-weight='500'", script: "font-family='Georgia, Times New Roman, serif' font-weight='500' font-style='italic'", mono: "font-family='IBM Plex Mono, ui-monospace, monospace' font-weight='500'" };
const fontAttr = (f, size) => `${FA[f] || FA.block} font-size='${size.toFixed(1)}'`;
const fit = (txt, base, maxW, k = 0.62) => Math.max(12, Math.min(base, maxW / Math.max(1, [...txt].length * k)));

// Photo products: real studio photographs, one per colourway (m/p/<product>-<colour>.webp, 900px, transparent).
// The shopper's text is drawn on top in SVG, placed and inked to match the material (print, glaze, engraving, stitching).
const IMG = (pid, k) => `m/p/${pid}-${k}.webp`;
const PHOTO = { tee: 'color', bottle: 'finish', sneaker: 'way', mug: 'glaze' };
export const photoURL = (pid, c) => PHOTO[pid] ? IMG(pid, c[PHOTO[pid]] || PRODUCTS[pid].defaults[PHOTO[pid]]) : null;
const chip = (txt, y = 584) => `<g><rect x='${300 - txt.length * 4.1 - 14}' y='${y - 17}' width='${txt.length * 8.2 + 28}' height='24' rx='12' fill='#fff' fill-opacity='.92' stroke='#000' stroke-opacity='.1'/><text x='300' y='${y}' text-anchor='middle' ${fontAttr('mono', 11)} fill='#222' letter-spacing='.6'>${esc(txt)}</text></g>`;
const photoIcon = (x, y, w, ink, op = .9) => `<g opacity='${op}'><rect x='${x}' y='${y}' width='${w}' height='${w}' rx='${w * .06}' fill='${ink}'/><circle cx='${x + w * .3}' cy='${y + w * .32}' r='${w * .09}' fill='#fff' fill-opacity='.55'/><path d='M${x + w * .1} ${y + w * .86} L${x + w * .4} ${y + w * .5} L${x + w * .58} ${y + w * .7} L${x + w * .72} ${y + w * .56} L${x + w * .9} ${y + w * .86}Z' fill='#fff' fill-opacity='.55'/></g>`;

export function render(pid, c, opt = {}) {
  const t = (c.text || '').trim(), id = opt.id || pid;
  let s = '';
  if (pid === 'tee') {
    const col = val(pid, 'color', c)[2] || '#ece6da', dark = lum(col) < 0.45, ink = dark ? '#f3efe6' : '#161616';
    const back = c.place === 'back';
    s = `<image href='${photoURL(pid, c)}' x='0' y='0' width='600' height='600' preserveAspectRatio='xMidYMid meet'/>`;
    const blend = dark ? '' : ` style='mix-blend-mode:multiply'`;
    if (back) s += `<text x='300' y='150' text-anchor='middle' ${fontAttr('mono', 11)} fill='${ink}' opacity='.45' letter-spacing='3'>BACK PRINT</text>`;
    if (t) { const fs = back ? fit(t, 70, 250, 0.64) : fit(t, 28, 104, 0.64); s += `<text x='${back ? 300 : 372}' y='${back ? 300 : 218}' text-anchor='middle' ${fontAttr(c.font, fs)} fill='${ink}' opacity='.9'${blend} letter-spacing='${c.font === 'block' ? -0.5 : 0}'>${esc(t)}</text>`; }
    if (c.file) s += photoIcon(back ? 250 : 350, back ? 326 : 236, back ? 100 : 44, ink, .85);
  } else if (pid === 'bottle') {
    const col = val(pid, 'finish', c)[2] || '#232325', dark = lum(col) < 0.45;
    const etch = dark ? '#d4d5d1' : c.finish === 'steel' ? '#55595e' : c.finish === 'snow' ? '#9a9c99' : '#eef0ea';
    const sc = c.cap === '500' ? .84 : c.cap === '1000' ? 1 : .92, ty = 566 * (1 - sc);
    s = `<g transform='translate(${300 * (1 - sc)} ${ty}) scale(${sc})'><image href='${photoURL(pid, c)}' x='0' y='0' width='600' height='600'/>`;
    const my = 372;
    const ic = { peak: `<path d='M281 ${my - 58} l12 -17 l7 8 l5 -5 l15 14' fill='none' stroke='${etch}' stroke-width='2.4' stroke-linejoin='round'/>`, wave: `<path d='M278 ${my - 62} q5.5 -7 11 0 t11 0 t11 0 t11 0' fill='none' stroke='${etch}' stroke-width='2.4'/>`, star: `<path d='M300 ${my - 80} l4.5 10 l11 1 l-8.5 7 l3 11 l-10 -6 l-10 6 l3 -11 l-8.5 -7 l11 -1z' fill='${etch}'/>`, none: '' };
    s += ic[c.icon] || '';
    if (t) s += `<text x='300' y='${my}' text-anchor='middle' ${fontAttr(c.font, fit(t, 34, 118, 0.6))} fill='${etch}' opacity='.95'>${esc(t)}</text>`;
    s += '</g>';
    if (c.box === 'yes') s += chip('+ KRAFT GIFT BOX');
  } else if (pid === 'sneaker') {
    const col = val(pid, 'way', c)[2] || '#f3f1ec', dark = lum(col) < 0.45;
    s = `<image href='${photoURL(pid, c)}' x='0' y='0' width='600' height='600'/>`;
    if (t) s += `<g transform='translate(512 322) rotate(-6)'><text text-anchor='middle' ${fontAttr(c.font, fit(t, 22, 52, 0.7))} fill='${dark ? '#efe9de' : '#2a2a2a'}' opacity='.88' letter-spacing='1'>${esc(t)}</text></g>`;
    const extra = [c.lace && c.lace !== 'white' ? `${c.lace.toUpperCase()} LACES` : '', c.file ? 'CUSTOM INSOLE PRINT' : ''].filter(Boolean).join(' · ');
    if (extra) s += chip('+ ' + extra, 470);
  } else if (pid === 'mug') {
    const col = val(pid, 'glaze', c)[2] || '#efe8da', dark = lum(col) < 0.45, ink = dark ? '#efe9dd' : '#23262c';
    const blend = dark ? '' : ` style='mix-blend-mode:multiply'`;
    const mug = (dx, sc, name) => `<g transform='translate(${dx} ${600 * (1 - sc) / 2 + (sc < 1 ? 30 : 0)}) scale(${sc})'><image href='${photoURL(pid, c)}' x='0' y='0' width='600' height='600'/>${name ? `<text x='224' y='${c.file ? 250 : 318}' text-anchor='middle' ${fontAttr(c.font, fit(name, 46, 250, 0.6))} fill='${ink}' opacity='.9'${blend}>${esc(name)}</text>` : ''}${c.file ? photoIcon(176, 280, 96, ink, .85) : ''}</g>`;
    s = c.set === 'two' ? mug(-12, .56, t) + mug(270, .56, t) : mug(0, 1, t);
  } else if (pid === 'locket') {
    const P = { yellow: ['#fff6cf', '#f0cd6a', '#c8962f', '#7a5514'], rose: ['#ffe9df', '#eeb39f', '#c47b64', '#74402f'], white: ['#ffffff', '#e3e6ea', '#aab0b7', '#5c6168'], platinum: ['#fbfcfd', '#d3d7dc', '#979da4', '#4d5258'] }[c.metal] || ['#fff6cf', '#f0cd6a', '#c8962f', '#7a5514'];
    const sc = c.lsize === 'petite' ? .86 : c.lsize === 'grand' ? 1.12 : 1, g = `<stop stop-color='${P[0]}'/><stop offset='.35' stop-color='${P[1]}'/><stop offset='.7' stop-color='${P[2]}'/><stop offset='1' stop-color='${P[3]}'/>`;
    s = `<defs><linearGradient id='${id}a' x2='1' y2='1'>${g}</linearGradient><linearGradient id='${id}b' x1='1' y1='1' x2='0' y2='0'>${g}</linearGradient><radialGradient id='${id}h' cx='.3' cy='.25' r='.85'><stop stop-color='#fff' stop-opacity='.55'/><stop offset='.4' stop-color='#fff' stop-opacity='.08'/><stop offset='1' stop-opacity='.25'/></radialGradient></defs>
    <path d='M60 40Q240 150 300 196M540 40Q360 150 300 196' fill='none' stroke='url(#${id}a)' stroke-width='7' stroke-dasharray='11 3' stroke-linecap='round'/>
    <g transform='translate(300 360) scale(${sc}) translate(-300 -360)'><ellipse cx='300' cy='206' rx='14' ry='20' fill='none' stroke='url(#${id}a)' stroke-width='7'/><ellipse cx='300' cy='370' rx='128' ry='150' fill='url(#${id}a)'/><ellipse cx='300' cy='370' rx='128' ry='150' fill='url(#${id}h)'/><ellipse cx='300' cy='370' rx='110' ry='132' fill='url(#${id}b)' opacity='.55' stroke='#fff' stroke-opacity='.6' stroke-width='2'/>
    ${t ? `<text x='300' y='388' text-anchor='middle' ${fontAttr(c.font, fit(t, 54, 170, 0.6))} fill='${P[3]}' fill-opacity='.85'>${esc(t)}</text>` : ''}</g>`;
  }
  return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600' role='img' aria-label='${esc(PRODUCTS[pid].name)} preview'>${s}</svg>`;
}
export const svgURL = (pid, c, id) => photoURL(pid, c) || svgData(pid, c, id);
const svgData = (pid, c, id) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(render(pid, c, { id: id || pid + 'x' })).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29');
