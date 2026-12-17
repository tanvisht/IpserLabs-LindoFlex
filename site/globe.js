// LindoFlex — live day/night globe. Sun position from the real clock; visitor located from their time zone.
import * as THREE from 'three';

const D = Math.PI / 180;
// Rough city for common time zones (no geolocation prompt). Fallback: offset → longitude.
const TZ = {
  'America/New_York': [40.71, -74.0, 'New York'], 'America/Toronto': [43.65, -79.38, 'Toronto'], 'America/Chicago': [41.88, -87.63, 'Chicago'],
  'America/Denver': [39.74, -104.99, 'Denver'], 'America/Phoenix': [33.45, -112.07, 'Phoenix'], 'America/Los_Angeles': [34.05, -118.24, 'Los Angeles'],
  'America/Vancouver': [49.28, -123.12, 'Vancouver'], 'America/Mexico_City': [19.43, -99.13, 'Mexico City'], 'America/Sao_Paulo': [-23.55, -46.63, 'São Paulo'],
  'America/Bogota': [4.71, -74.07, 'Bogotá'], 'America/Argentina/Buenos_Aires': [-34.6, -58.38, 'Buenos Aires'], 'Europe/London': [51.51, -0.13, 'London'],
  'Europe/Paris': [48.86, 2.35, 'Paris'], 'Europe/Berlin': [52.52, 13.4, 'Berlin'], 'Europe/Madrid': [40.42, -3.7, 'Madrid'], 'Europe/Rome': [41.9, 12.5, 'Rome'],
  'Europe/Amsterdam': [52.37, 4.9, 'Amsterdam'], 'Europe/Stockholm': [59.33, 18.07, 'Stockholm'], 'Europe/Istanbul': [41.01, 28.98, 'Istanbul'],
  'Europe/Moscow': [55.76, 37.62, 'Moscow'], 'Africa/Lagos': [6.52, 3.38, 'Lagos'], 'Africa/Cairo': [30.04, 31.24, 'Cairo'], 'Africa/Johannesburg': [-26.2, 28.05, 'Johannesburg'],
  'Africa/Nairobi': [-1.29, 36.82, 'Nairobi'], 'Asia/Dubai': [25.2, 55.27, 'Dubai'], 'Asia/Kolkata': [19.08, 72.88, 'Mumbai'], 'Asia/Calcutta': [19.08, 72.88, 'Mumbai'],
  'Asia/Singapore': [1.35, 103.82, 'Singapore'], 'Asia/Shanghai': [31.23, 121.47, 'Shanghai'], 'Asia/Hong_Kong': [22.32, 114.17, 'Hong Kong'], 'Asia/Tokyo': [35.68, 139.69, 'Tokyo'],
  'Asia/Seoul': [37.57, 126.98, 'Seoul'], 'Asia/Jakarta': [-6.2, 106.85, 'Jakarta'], 'Australia/Sydney': [-33.87, 151.21, 'Sydney'], 'Australia/Melbourne': [-37.81, 144.96, 'Melbourne'],
  'Pacific/Auckland': [-36.85, 174.76, 'Auckland'], 'Pacific/Honolulu': [21.31, -157.86, 'Honolulu'],
};
export function visitor() {
  let tz = 'UTC'; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) {}
  if (TZ[tz]) { const [lat, lon, city] = TZ[tz]; return { lat, lon, city, tz }; }
  const off = -new Date().getTimezoneOffset() / 60;
  return { lat: 30, lon: Math.max(-180, Math.min(180, off * 15)), city: tz.split('/').pop().replace(/_/g, ' '), tz };
}
// Subsolar point from the real date/time (declination + equation of time, good to ~1°).
export function subsolar(date = new Date()) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0), day = (date - start) / 864e5;
  const g = 2 * Math.PI / 365 * (day - 1);
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const eot = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const mins = date.getUTCHours() * 60 + date.getUTCMinutes() + date.getUTCSeconds() / 60;
  return { lat: decl / D, lon: -((mins + eot) / 4 - 180) };
}
export const ll2v = (lat, lon, r = 1) => { const p = (90 - lat) * D, t = (lon + 180) * D; return new THREE.Vector3(-r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t)); };

export function createGlobe(canvas, opt = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 100); cam.position.set(0, 0, 5.3);
  const tl = new THREE.TextureLoader(), load = u => { const t = tl.load(u, () => (api.onload && api.onload())); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const day = load(opt.day), night = load(opt.night), spec = tl.load(opt.spec);
  const sun = { v: new THREE.Vector3(1, 0, 0) };
  const mat = new THREE.ShaderMaterial({
    uniforms: { day: { value: day }, night: { value: night }, spec: { value: spec }, sunDir: { value: new THREE.Vector3(1, 0, 0) } },
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vW; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform sampler2D day,night,spec; uniform vec3 sunDir; varying vec2 vUv; varying vec3 vN; varying vec3 vW;
      void main(){ vec3 n=normalize(vN); float d=dot(n,normalize(sunDir)); float k=smoothstep(-.18,.22,d);
        vec3 dc=texture2D(day,vUv).rgb; vec3 nc=texture2D(night,vUv).rgb; float s=texture2D(spec,vUv).r;
        vec3 V=normalize(cameraPosition-vW); vec3 H=normalize(normalize(sunDir)+V); float sp=pow(max(dot(n,H),0.),90.)*s*.35;
        vec3 dayCol=dc*(.38+1.3*max(d,0.))+vec3(sp)*vec3(1.,.95,.85);
        vec3 nightCol=nc*vec3(1.35,1.1,.75)*1.6+dc*.03;
        float rim=pow(1.-max(dot(n,V),0.),3.);
        vec3 c=mix(nightCol,dayCol,k)+rim*vec3(.25,.45,1.)*(.25+.6*k);
        gl_FragColor=vec4(c,1.); }`,
  });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), mat);
  const world = new THREE.Group(); world.add(earth); scene.add(world);
  // atmosphere glow
  const atm = new THREE.Mesh(new THREE.SphereGeometry(1.09, 64, 48), new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { sunDir: mat.uniforms.sunDir },
    vertexShader: `varying vec3 vN; varying vec3 vW; void main(){ vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: `uniform vec3 sunDir; varying vec3 vN; varying vec3 vW; void main(){ vec3 V=normalize(cameraPosition-vW); float f=pow(.72-dot(normalize(vN),V),3.); float lit=.35+.65*smoothstep(-.4,.5,dot(normalize(vN),normalize(sunDir))); gl_FragColor=vec4(vec3(.35,.6,1.)*f*1.8*lit,f*lit); }`,
  })); scene.add(atm);

  // visitor pin + order arcs
  const me = opt.me;
  const pinPos = ll2v(me.lat, me.lon, 1.002);
  const pin = new THREE.Mesh(new THREE.SphereGeometry(.014, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffd34d })); pin.position.copy(pinPos); world.add(pin);
  const ring = new THREE.Mesh(new THREE.RingGeometry(.02, .028, 48), new THREE.MeshBasicMaterial({ color: 0xffd34d, transparent: true, side: THREE.DoubleSide }));
  ring.position.copy(pinPos); ring.lookAt(pinPos.clone().multiplyScalar(2)); world.add(ring);
  const DEST = [[51.51, -0.13], [35.68, 139.69], [-33.87, 151.21], [40.71, -74.0], [19.08, 72.88], [-23.55, -46.63], [48.86, 2.35], [25.2, 55.27]]
    .filter(([a, b]) => Math.abs(a - me.lat) + Math.abs(b - me.lon) > 8).slice(0, 5);
  const arcs = DEST.map((d, i) => {
    const a = pinPos.clone(), b = ll2v(d[0], d[1], 1.002), mid = a.clone().add(b).multiplyScalar(.5);
    const lift = 1 + a.distanceTo(b) * .32; mid.normalize().multiplyScalar(lift);
    const curve = new THREE.QuadraticBezierCurve3(a, mid, b), pts = curve.getPoints(80);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: .35 }));
    const dot = new THREE.Mesh(new THREE.SphereGeometry(.009, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    const end = new THREE.Mesh(new THREE.SphereGeometry(.008, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffffff })); end.position.copy(b);
    world.add(line, dot, end); return { curve, dot, off: i / DEST.length };
  });

  // orientation: face the visitor
  const pn = pinPos.clone().normalize(), ya = Math.atan2(-pn.x, pn.z), tb = (me.lat - 12) * Math.PI / 180;
  const face = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), tb).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ya));
  world.quaternion.copy(face);
  let mode = 'auto', drag = null, yaw = 0, pitch = 0, vyaw = 0, zoom = 5.3, tz = 5.3, auto = true;
  function sunVec() {
    let v; if (mode === 'auto') { const s = subsolar(); v = ll2v(s.lat, s.lon); }
    else { const base = pinPos.clone().normalize(); v = mode === 'day' ? base.clone().add(new THREE.Vector3(.3, .5, .4)).normalize() : base.clone().negate(); }
    return v.applyQuaternion(world.quaternion);
  }
  function isDayAt() { const s = subsolar(); return ll2v(s.lat, s.lon).dot(pinPos.clone().normalize()) > 0; }
  function resize() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  new ResizeObserver(resize).observe(canvas); resize();
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, yaw, pitch }; auto = false; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!drag) return; const ny = drag.yaw + (e.clientX - drag.x) / 180; vyaw = ny - yaw; yaw = ny; pitch = Math.max(-.8, Math.min(.8, drag.pitch + (e.clientY - drag.y) / 220)); });
  canvas.addEventListener('pointerup', () => { drag = null; });
  canvas.addEventListener('wheel', e => { if (!e.ctrlKey) return; e.preventDefault(); tz = Math.max(2.4, Math.min(6, tz + e.deltaY * .004)); }, { passive: false });

  let raf = 0, run = false, t0 = performance.now(), pinScreen = { x: 0, y: 0, vis: false };
  function frame() {
    if (!run) return;
    const t = (performance.now() - t0) / 1000;
    if (!drag) { if (auto) yaw += .0009; else { yaw += vyaw; vyaw *= .94; } }
    world.quaternion.copy(new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, 0, 'YXZ')).multiply(face));
    zoom += (tz - zoom) * .08; cam.position.z = zoom;
    mat.uniforms.sunDir.value.copy(sunVec());
    const pulse = (t % 1.8) / 1.8; ring.scale.setScalar(1 + pulse * 2.2); ring.material.opacity = 1 - pulse;
    arcs.forEach(a => { const p = ((t * .18) + a.off) % 1; a.dot.position.copy(a.curve.getPoint(p)); a.dot.visible = p < .98; });
    r.render(scene, cam);
    const w = pin.getWorldPosition(new THREE.Vector3()); const facing = w.clone().normalize().dot(cam.position.clone().sub(w).normalize()) > 0.05;
    const p = w.project(cam); pinScreen = { x: (p.x + 1) / 2 * canvas.clientWidth, y: (1 - p.y) / 2 * canvas.clientHeight, vis: facing };
    api.onframe && api.onframe(pinScreen);
    raf = requestAnimationFrame(frame);
  }
  const api = {
    start() { if (run) return; run = true; frame(); }, stop() { run = false; cancelAnimationFrame(raf); },
    setMode(m) { mode = m; }, zoomBy(d) { tz = Math.max(2.4, Math.min(7.5, tz + d)); }, reset() { yaw = 0; pitch = 0; tz = 5.3; auto = true; },
    isDayAt, onframe: null, onload: null,
  };
  return api;
}
