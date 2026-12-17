// LindoFlex — live 3D locket. One scene for the hero film and the configurator.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const METALS = {
  yellow:   { color: 0xE9C27A, rough: 0.16, name: '18k Yellow gold' },
  rose:     { color: 0xEBB29B, rough: 0.18, name: '18k Rose gold' },
  white:    { color: 0xE4E4E8, rough: 0.14, name: '18k White gold' },
  platinum: { color: 0xC8CCD4, rough: 0.22, name: 'Platinum 950' },
};

export function createLocket(canvas, opt = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: !!opt.alpha, preserveDrawingBuffer: !!opt.film });
  r.setPixelRatio(opt.dpr || Math.min(devicePixelRatio, 2));
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = opt.exposure || 1.05;
  r.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(r);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.035).texture;
  if (opt.bg) scene.background = new THREE.Color(opt.bg);

  const cam = new THREE.PerspectiveCamera(opt.fov || 28, 1, 0.1, 100);
  cam.position.set(0, 0.35, opt.z || 11);

  // key + rim lights for long champagne highlights
  const key = new THREE.SpotLight(0xfff1dc, 90, 30, 0.45, 0.8);
  key.position.set(4, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xc9d6ff, 2.2); rim.position.set(-5, 2, -4); scene.add(rim);
  scene.add(new THREE.AmbientLight(0xffffff, 0.08));

  const metal = new THREE.MeshPhysicalMaterial({ color: METALS.yellow.color, metalness: 1, roughness: 0.16, clearcoat: 0.6, clearcoatRoughness: 0.08, envMapIntensity: 1.35 });

  const group = new THREE.Group(); scene.add(group);

  // oval locket body: extruded ellipse with a soft bevel
  const shape = new THREE.Shape(); shape.absellipse(0, 0, 1.05, 1.36, 0, Math.PI * 2);
  const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.26, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.12, bevelSegments: 10, curveSegments: 96 });
  bodyGeo.center();
  const body = new THREE.Mesh(bodyGeo, metal); group.add(body);

  // hinge seam ring
  const seam = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 8, 160), new THREE.MeshStandardMaterial({ color: 0x2a2119, metalness: 0.6, roughness: 0.6 }));
  seam.scale.set(1.17, 1.48, 1); group.add(seam);

  // bail + jump ring
  const bail = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.065, 24, 64), metal); bail.position.set(0, 1.62, 0); group.add(bail);
  const jump = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 20, 48), metal); jump.position.set(0, 1.86, 0); jump.rotation.y = Math.PI / 2; group.add(jump);

  // chain: alternating links rising along a gentle curve out of frame
  const linkGeo = new THREE.TorusGeometry(0.095, 0.028, 12, 28);
  const chain = new THREE.Group(); group.add(chain);
  const pts = (side) => new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.95, 0), new THREE.Vector3(side * 0.7, 3.2, -0.3), new THREE.Vector3(side * 1.7, 5.4, -0.9)]);
  for (const side of [-1, 1]) {
    const c = pts(side), n = 34;
    for (let i = 0; i < n; i++) {
      const p = c.getPoint(i / n), t = c.getTangent(i / n);
      const m = new THREE.Mesh(linkGeo, metal); m.position.copy(p);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), t);
      m.scale.set(1, 1.5, 1);
      m.rotateY(i % 2 ? Math.PI / 2 : 0); chain.add(m);
    }
  }

  // engraving: canvas text drawn as a darker, rougher inset layer on the front face
  const ec = document.createElement('canvas'); ec.width = ec.height = 1024;
  const etex = new THREE.CanvasTexture(ec); etex.anisotropy = 8;
  const engr = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.1), new THREE.MeshPhysicalMaterial({ color: 0x7a5626, metalness: 0.85, roughness: 0.6, transparent: true, alphaMap: etex, depthWrite: false }));
  engr.position.z = 0.271; group.add(engr);
  const glint = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.1), new THREE.MeshPhysicalMaterial({ metalness: 1, roughness: 0.25, transparent: true, alphaMap: etex, depthWrite: false, opacity: 0.55 }));
  glint.position.set(0.006, 0.008, 0.272); group.add(glint);

  const st = { text: opt.text ?? 'A·H', font: opt.font ?? 'script', reveal: 1, metal: 'yellow', size: 1 };
  const FONTS = { script: 'italic 400 330px "Instrument Serif", Georgia, serif', serif: '400 300px "Instrument Serif", Georgia, serif', block: '600 220px "Geist", Helvetica, sans-serif' };

  function drawEngraving() {
    const g = ec.getContext('2d');
    g.clearRect(0, 0, 1024, 1024);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let txt = st.text.trim();
    let px = txt.length > 4 ? Math.max(90, 330 - (txt.length - 6) * 30) : 0;
    g.font = px ? FONTS[st.font].replace(/\d+px/, px + 'px') : FONTS[st.font];
    g.save();
    // reveal as a left-to-right wipe (used by the film)
    g.beginPath(); g.rect(0, 0, 1024 * st.reveal, 1024); g.clip();
    g.fillText(txt, 512, 530);
    // fine ornamental line
    g.lineWidth = 10; g.strokeStyle = '#fff';
    g.beginPath(); g.ellipse(512, 512, 410, 455, 0, 0, Math.PI * 2); g.globalAlpha = 0.4; g.stroke();
    g.restore();
    etex.needsUpdate = true;
  }

  function setMetal(k) {
    const m = METALS[k] || METALS.yellow; st.metal = k;
    metal.color.setHex(m.color); metal.roughness = m.rough;
  }
  function setText(t) { st.text = t || ''; drawEngraving(); }
  function setFont(f) { st.font = f; drawEngraving(); }
  function setSize(s) { st.size = s; }
  function setReveal(v) { st.reveal = v; drawEngraving(); }

  function resize() {
    const w = canvas.clientWidth || canvas.width, h = canvas.clientHeight || canvas.height;
    r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  }

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let curScale = 1, spin = 0;
  function pose(t) {
    pointer.x += (pointer.tx - pointer.x) * 0.06; pointer.y += (pointer.ty - pointer.y) * 0.06;
    curScale += (st.size - curScale) * 0.08;
    group.scale.setScalar(curScale);
    group.rotation.y = 0.45 * Math.sin(t * Math.PI * 2 / 8) + pointer.x * 0.5 + spin;
    group.rotation.x = 0.06 * Math.sin(t * Math.PI * 2 / 8 + 1) - pointer.y * 0.25;
    group.position.y = (opt.yOff || 0) + 0.05 * Math.sin(t * Math.PI * 2 / 4);
    // light sweep across the face — loops every 8s
    const a = t * Math.PI * 2 / 8;
    key.position.set(5 * Math.cos(a), 4 + Math.sin(a), 6);
  }
  function renderAt(t) { pose(t); r.render(scene, cam); }

  let raf = 0, t0 = performance.now(), running = false;
  function loop() { if (!running) return; renderAt((performance.now() - t0) / 1000); raf = requestAnimationFrame(loop); }
  function start() { if (running) return; running = true; loop(); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  if (!opt.film) {
    new ResizeObserver(resize).observe(canvas);
    canvas.addEventListener('pointermove', e => { const b = canvas.getBoundingClientRect(); pointer.tx = (e.clientX - b.left) / b.width - 0.5; pointer.ty = (e.clientY - b.top) / b.height - 0.5; });
    canvas.addEventListener('pointerleave', () => { pointer.tx = pointer.ty = 0; });
  }
  resize(); drawEngraving();
  if (document.fonts) document.fonts.ready.then(drawEngraving);

  return { scene, setMetal, setText, setFont, setSize, setReveal, renderAt, start, stop, resize, spinBy: v => { spin = v; }, cam, group };
}
