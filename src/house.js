/* house.js — one long kampung house with a window for every game. x runs along the house, z comes towards us. */
import * as THREE from 'three';
import { PAL, G, Builder, toon, toonVC, toonVC2, RAMP, rng, canvasTex, clamp, lerp } from './art.js';
import { windy, strip, plantGeo, crownGeo, leafTex, scatter, clouds, basket } from './props.js';
import { clock } from './land.js';
import { SUBJECTS } from './games.js';
export const GAP = 7, WIN = { w: 4, h: 3.7, y: 2.45 }, WALL = 4.62, DEEP = 0.9;
const LOGO_Y = 4.5, LOGO_Z = 1.0;

const load = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => { const t = new THREE.Texture(i); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.needsUpdate = true; ok(t); }; i.onerror = () => ok(null); i.src = src; });

/* the flat logo drawing becomes a thick wooden sign: many slices of its own shape behind the front */
function thickLogo(tex, size = 0) {
  const g = new THREE.Group(), k = tex.image.height / tex.image.width, w = size || Math.min(4.1, 2.35 / k), h = w * k, geo = new THREE.PlaneGeometry(w, h), N = 18, T = size > 2 ? 0.42 : size ? 0.16 : 0.34;
  for (let i = 0; i < N; i++) {
    const c = new THREE.Color(0x5a3216).lerp(new THREE.Color(0xb9783a), i / N);
    const m = new THREE.ShaderMaterial({ uniforms: { t: { value: tex }, c: { value: c } }, vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'uniform sampler2D t; uniform vec3 c; varying vec2 u; void main(){ if(texture2D(t,u).a<.5) discard; gl_FragColor=vec4(c,1.); \n#include <colorspace_fragment>\n }' });
    const s = new THREE.Mesh(geo, m); s.position.set(0, h / 2, -T + T * i / N); g.add(s);
  }
  const f = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.02 })); f.position.set(0, h / 2, 0.004); f.renderOrder = 2; g.add(f);
  return g;
}

/* a few things from each game, under its window. A game that is not here shows its icon */
const letterTile = (ch, bg) => new THREE.MeshToonMaterial({ gradientMap: RAMP, map: canvasTex(128, 128, (x) => { x.fillStyle = bg; x.fillRect(0, 0, 128, 128); x.fillStyle = '#fff3d6'; x.beginPath(); x.roundRect(13, 13, 102, 102, 16); x.fill(); x.fillStyle = '#3a2413'; x.font = '700 92px Readable'; x.textAlign = 'center'; x.fillText(ch, 64, 92); }) });
const cube = (ch, bg, s) => { const m = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), letterTile(ch, bg)); m.castShadow = true; return m; };
const THINGS = {
  bubuphonemes: (g) => { /* a bubu */ const b = new Builder(); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; b.add(G.tube([[-0.75, Math.sin(a) * 0.3, Math.cos(a) * 0.3], [0, Math.sin(a) * 0.38, Math.cos(a) * 0.38], [0.7, Math.sin(a) * 0.12, Math.cos(a) * 0.12]], 0.024, 10), i % 2 ? PAL.bamboo : PAL.bambooLight); } for (const [x, r] of [[-0.74, 0.31], [-0.4, 0.37], [0, 0.39], [0.4, 0.28], [0.68, 0.13]]) b.add(G.torus(r, 0.035), PAL.bambooDark, { p: [x, 0, 0], r: [0, Math.PI / 2, 0] }); const m = b.build({ outline: 0.01 }); m.position.y = 0.4; m.rotation.y = 0.35; g.add(m); },
  kampungwordexplorer: (g) => { const k = basket(0.36, 0.42); g.add(k); const b = new Builder(); for (const [x, y, z, c] of [[-0.12, 0.45, 0.05, 0x8a4a7a], [0.13, 0.46, 0.08, 0xa05a8a], [0, 0.5, -0.12, 0x7a3f6c]]) b.add(G.ball(0.17), c, { p: [x, y, z], s: [1.2, 0.8, 0.9], r: [0, x * 5, 0.3] }); g.add(b.build({ outline: 0.008 })); },
  traceinthesand: (g) => { const b = new Builder(); b.add(G.ball(1, 20), PAL.sand, { p: [0, -0.1, 0], s: [0.85, 0.26, 0.5], top: 0xf0dcae }); /* a shell */ for (let i = -3; i <= 3; i++) b.add(G.capsule(0.055, 0.26), i % 2 ? 0xf7b9a0 : 0xffdcc4, { p: [-0.2 + i * 0.075, 0.38 - Math.abs(i) * 0.025, 0.12], r: [-0.3, 0, -i * 0.26] }); b.add(G.ball(0.09), 0xf0a58a, { p: [-0.2, 0.2, 0.17] }); /* a crab */ b.add(G.ball(1), 0xe2563c, { p: [0.36, 0.3, 0.2], s: [0.2, 0.13, 0.14] }); for (const s of [-1, 1]) { b.add(G.ball(0.045), 0xffffff, { p: [0.36 + s * 0.07, 0.45, 0.26] }); b.add(G.ball(0.025), 0x2a1810, { p: [0.36 + s * 0.07, 0.455, 0.3] }); b.add(G.ball(0.075), 0xe2563c, { p: [0.36 + s * 0.27, 0.35, 0.27], s: [1, 0.8, 0.7] }); for (let i = 0; i < 3; i++) b.add(G.capsule(0.02, 0.13), 0xc9462f, { p: [0.36 + s * 0.22, 0.22, 0.12 + i * 0.07], r: [0, 0, s * 0.8] }); } g.add(b.build({ outline: 0.008 })); },
  writeme: (g) => { [['a', '#d9503c', -0.42, 0.24, 0.2], ['b', '#3f88c5', 0.1, 0.24, -0.15], ['c', '#5aa748', -0.14, 0.7, 0.1]].forEach(([c, k, x, y, r]) => { const m = cube(c, k, 0.46); m.position.set(x, y, 0); m.rotation.y = r; g.add(m); }); },
  myitd: (g) => { const b = new Builder(); [[0x5aa748, 0, 0.05], [0xe0a83c, 0.2, -0.15], [0xc9574a, 0.4, 0.12]].forEach(([c, y, r]) => { const o = { r: [0, r, 0] }; b.add(G.rbox(0.95, 0.19, 0.66, 0.03), c, { ...o, p: [0, y + 0.1, 0] }); b.add(G.box(0.9, 0.12, 0.66), 0xfff3d6, { ...o, p: [0.04, y + 0.1, 0.02] }); }); g.add(b.build({ outline: 0.01 })); },
  numberflicker: (g) => { [[0x3f9a5a, -0.4, 0.2], [0xd9503c, 0.36, -0.2], [0xe9b63f, 0, 0]].forEach(([c, x, r], i) => { const b = new Builder(), pts = []; for (let a = 0; a < 84; a++) { const t = a / 84 * 6.283, q = 0.36 + 0.025 * Math.cos(t * 21); pts.push([Math.cos(t) * q, Math.sin(t) * q]); } b.add(G.slab(pts, 0.12, 0.03), c); b.add(G.cyl(0.27, 0.27, 0.03, 28), 0xfff3d6, { p: [0, 0, 0.1], r: [Math.PI / 2, 0, 0] }); const m = b.build({ outline: 0.008 }), f = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(96, 96, (x2) => { x2.fillStyle = '#3a2413'; x2.font = '700 78px Readable'; x2.textAlign = 'center'; x2.fillText('123'[i === 2 ? 1 : i * 2], 48, 76); }) })); f.position.z = 0.125; m.add(f); m.position.set(x, 0.38, i === 2 ? 0.28 : 0); m.rotation.set(-0.22, r, 0); g.add(m); }); },
};

/* logos and pictures are read once and used again */
const store = {}, kept = new Set(), keep = (id, k) => store[id + k] ??= load(window.PICTURES[id][k]).then(t => { kept.add(t); return t; });

/* a little wooden sign on the grass with the subject. A game with more subjects has smaller boards, one above the other */
function subjectSign(names) {
  const g = new THREE.Group(), b = new Builder(), many = names.length > 1, h = many ? 0.37 : 0.56, w = many ? 1.86 : 1.62, y0 = many ? 0.32 : 0.6, top = y0 + (names.length - 1) * (h + 0.03);
  for (const s of [-1, 1]) b.add(G.cyl(0.05, 0.06, top + 0.15, 8), 0x8c6038, { p: [s * 0.55, (top + 0.15) / 2, -0.04] }); names.forEach((n, i) => b.add(G.rbox(w, h, 0.12, 0.05), SUBJECTS[n] || 0x6fa544, { p: [0, top - i * (h + 0.03), 0] })); g.add(b.build({ outline: 0.012 }));
  names.forEach((name, i) => { const pw = w - 0.12, ph = h - (many ? 0.08 : 0.11), W = Math.round(pw * 320), H = Math.round(ph * 320), f = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(W, H, (x) => { x.fillStyle = '#fff3d6'; x.beginPath(); x.roundRect(4, 4, W - 8, H - 8, H * 0.18); x.fill(); x.fillStyle = '#' + new THREE.Color(SUBJECTS[name] || 0x6fa544).getHexString(); let z = H * (many ? 0.76 : 0.68); x.font = `700 ${z}px Readable`; z *= Math.min(1, (W - 40) / x.measureText(name).width); x.font = `700 ${z}px Readable`; x.textAlign = 'center'; x.fillText(name, W / 2, H / 2 + z * 0.345); }) })); f.position.set(0, top - i * (h + 0.03), 0.066); g.add(f); });
  g.position.set(0.05, 0, 1.45); g.rotation.x = -0.08; return g;
}

export const menuLogo = () => keep('menu', 'logo').then(t => t && thickLogo(t, 5)); /* 5 wide */

export async function buildHouse(scene, games) {
  const hs = new THREE.Group(), ticks = [], n = games.length, x0 = -GAP * 0.62, x1 = GAP * (n - 1 + 0.62), len = x1 - x0, mid = (x0 + x1) / 2, R = rng(12);
  scene.fog = new THREE.Fog(0xf8dfb6, 24, 95);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, vertexShader: 'varying float h; void main(){ h=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: 'varying float h; void main(){ vec3 c=mix(vec3(1.,.9,.72),vec3(.99,.84,.66),smoothstep(-.02,.1,h)); c=mix(c,vec3(.52,.79,.9),smoothstep(.06,.36,h)); gl_FragColor=vec4(c,1.); }' })); hs.add(sky);
  hs.add(new THREE.HemisphereLight(0xfff0dc, 0xb08a50, 1.8)); const sun = new THREE.DirectionalLight(0xffdca8, 2.5); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 10, bottom: -8, near: 1, far: 50 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05; hs.add(sun, sun.target);

  /* ground, with a sandy path in front */
  const gt = canvasTex(256, 256, (x) => { x.fillStyle = '#93b04a'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 420; i++) { x.fillStyle = ['rgba(120,152,58,.5)', 'rgba(166,190,88,.5)', 'rgba(140,172,70,.5)'][i % 3]; x.beginPath(); x.ellipse(R() * 256, R() * 256, 4 + i % 9, 2 + i % 4, i, 0, 7); x.fill(); } }, { repeat: [40, 30] });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 170).rotateX(-Math.PI / 2), toon(0xffffff, { map: gt })); ground.position.set(mid, 0, -30); ground.receiveShadow = true; hs.add(ground);
  const pts = []; for (let i = 0; i <= 80; i++) pts.push([x0 - 30 + i * (len + 60) / 80, -1.05 + 0.16 * Math.sin(i * 1.3)]); for (let i = 80; i >= 0; i--) pts.push([x0 - 30 + i * (len + 60) / 80, 1.05 + 0.18 * Math.sin(i * 0.9)]);
  const path = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts.map(p => new THREE.Vector2(...p)))).rotateX(-Math.PI / 2), toon(0xe6c48a)); path.position.set(0, 0.012, 2.9); path.receiveShadow = true; hs.add(path);

  /* plank wall with holes for the windows */
  const wall = new Builder(), hw = WIN.w / 2, lo = WIN.y - WIN.h / 2, hi = WIN.y + WIN.h / 2, tones = [0xc08a52, 0xb98249, 0xc9955c, 0xb47c45, 0xc48f58], step = 0.5; let k = 0;
  const plank = (x, w, a, b) => { if (b - a > 0.02 && w > 0.02) wall.add(G.box(w - 0.025, b - a, 0.14), tones[(k * 7 + (a > 1 ? 2 : 0)) % 5], { p: [x + w / 2, (a + b) / 2, 0] }); };
  for (let x = x0; x < x1 - 0.01;) { const inside = games.some((_, i) => x > i * GAP - hw - 0.01 && x < i * GAP + hw - 0.01); let e = Math.min(x + step, x1); for (let i = 0; i < n; i++) for (const c of [i * GAP - hw, i * GAP + hw]) if (c > x + 0.01 && c < e) e = c; if (inside) { plank(x, e - x, 0.1, lo); plank(x, e - x, hi, WALL); } else plank(x, e - x, 0.1, WALL); x = e; k++; }
  wall.add(G.box(len + 0.3, 0.3, 0.34), 0x8f6238, { p: [mid, 0.15, 0.02] });
  for (let i = 0; i <= n; i++) { const x = clamp(-GAP / 2 + i * GAP, x0 + 0.12, x1 - 0.12); wall.add(G.cyl(0.15, 0.17, WALL + 0.1, 10), 0x8c6038, { p: [x, WALL / 2, 0.2], top: 0xa87848 }); }
  const wm = wall.build({ outline: 0, material: toonVC }); hs.add(wm);

  /* leaf roof: rows of thatch, each over the one below */
  const thatch = canvasTex(512, 128, (x) => { x.clearRect(0, 0, 512, 128); for (let i = 0; i < 1500; i++) { const px = i / 1500 * 512, l = 104 + R() * 22; x.strokeStyle = ['#c79a58', '#b5864a', '#d6ad6c', '#a67840', '#caa062'][R() * 5 | 0]; x.lineWidth = 1.6; x.beginPath(); x.moveTo(px, 0); x.lineTo(px + R() * 6 - 3, l); x.stroke(); } const s = x.createLinearGradient(0, 0, 0, 128); s.addColorStop(0, 'rgba(70,40,15,.55)'); s.addColorStop(0.5, 'rgba(70,40,15,0)'); x.globalCompositeOperation = 'source-atop'; x.fillStyle = s; x.fillRect(0, 0, 512, 128); }, { repeat: [len / 4, 1] }); thatch.wrapT = THREE.ClampToEdgeWrapping;
  const rows = 6, tilt = 0.86; for (let i = 0; i < rows; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(len + 1.1, 0.92).translate(0, -0.46, 0), toon(0xffffff, { map: thatch, alphaTest: 0.4, side: THREE.DoubleSide })); const d = (rows - i) * 0.62; m.position.set(mid + (i % 2) * 0.03, WALL - 0.05 + d * Math.sin(tilt), 0.62 - d * Math.cos(tilt) + 0.02 * (rows - i)); m.rotation.x = -(Math.PI / 2 - tilt); m.castShadow = i === 0; m.receiveShadow = true; hs.add(m); }
  const ridge = new Builder(); ridge.add(G.cyl(0.17, 0.17, len + 1.2, 10), 0xa87c44, { p: [mid, WALL + rows * 0.62 * Math.sin(tilt), 0.62 - rows * 0.62 * Math.cos(tilt)], r: [0, 0, Math.PI / 2] }); hs.add(ridge.build({ outline: 0 }));

  /* the windows */
  const wins = await Promise.all(games.map(async (g, i) => {
    const [logoT, inT] = await Promise.all([keep(g.id, 'logo'), keep(g.id, 'inside')]), root = new THREE.Group(); root.position.x = i * GAP; hs.add(root);
    const f = new Builder(), c = g.paint, light = new THREE.Color(c).lerp(new THREE.Color(0xffffff), 0.28).getHex(), dark = new THREE.Color(c).multiplyScalar(0.72).getHex();
    for (const s of [-1, 1]) { f.add(G.rbox(0.3, WIN.h + 0.5, 0.42, 0.05), c, { p: [s * (hw + 0.1), WIN.y, 0.12] }); f.add(G.box(0.05, WIN.h, DEEP), 0x9a6c40, { p: [s * (hw + 0.02), WIN.y, -DEEP / 2] }); }
    f.add(G.rbox(WIN.w + 0.7, 0.32, 0.5, 0.05), c, { p: [0, hi + 0.12, 0.14] }); f.add(G.rbox(WIN.w + 0.95, 0.24, 0.86, 0.06), light, { p: [0, lo - 0.1, 0.28] }); /* sill */
    f.add(G.box(WIN.w, 0.05, DEEP), 0xc9965c, { p: [0, lo - 0.02, -DEEP / 2] }); f.add(G.box(WIN.w, 0.05, DEEP), 0x7a5230, { p: [0, hi + 0.02, -DEEP / 2] });
    f.add(G.rbox(4.3, 0.16, 0.62, 0.05), 0x9a6a3c, { p: [0, LOGO_Y - 0.1, LOGO_Z - 0.16] }); for (const s of [-1, 1]) f.add(G.box(0.13, 0.13, 1.0), 0x85582f, { p: [s * 1.7, LOGO_Y - 0.24, 0.55] }); /* shelf for the logo */
    /* open shutters */
    for (const s of [-1, 1]) { const m = new THREE.Matrix4().makeRotationY(-s * 0.62).setPosition(s * (hw + 0.27), WIN.y, 0.3), w = 1.02; f.add(G.rbox(w, WIN.h - 0.1, 0.1, 0.03), c, { p: [s * w / 2, 0, 0], m }); for (const y of [-1, 1]) { f.add(G.rbox(w - 0.3, WIN.h / 2 - 0.35, 0.05, 0.02), dark, { p: [s * w / 2, y * (WIN.h / 4 - 0.02), 0.045], m }); for (let j = 0; j < 5; j++) f.add(G.rbox(w - 0.36, 0.13, 0.05, 0.02), light, { p: [s * w / 2, y * (WIN.h / 4 - 0.02) + (j - 2) * 0.26, 0.075], r: [0.35, 0, 0], m }); } }
    const fm = f.build({ outline: 0.012 }); root.add(fm);
    /* inside the game: the picture stands behind the window, so it moves differently from the frame */
    const pw = WIN.w * 1.09, pic = new THREE.Mesh(new THREE.PlaneGeometry(pw, pw * inT.image.height / inT.image.width), new THREE.MeshBasicMaterial({ map: inT, fog: false })); pic.position.set(0, WIN.y, -DEEP); root.add(pic);
    const mov = new THREE.Mesh(pic.geometry, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, fog: false })); mov.position.z = 0.01; mov.visible = false; pic.add(mov); /* the film lies on the picture */
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(WIN.w, WIN.h), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(128, 128, (x) => { const e = (a, b, cc, d, o) => { const q = x.createLinearGradient(a, b, cc, d); q.addColorStop(0, `rgba(50,26,8,${o})`); q.addColorStop(1, 'rgba(50,26,8,0)'); x.fillStyle = q; x.fillRect(0, 0, 128, 128); }; e(0, 0, 0, 26, 0.5); e(0, 0, 14, 0, 0.32); e(128, 0, 114, 0, 0.32); }) })); shade.position.set(0, WIN.y, -DEEP + 0.03); shade.renderOrder = 3; root.add(shade);
    /* soft glow round the window you can open */
    const gl = new Builder(); for (const s of [-1, 1]) { gl.add(G.box(0.07, WIN.h, 0.03), 0xffffff, { p: [s * (hw - 0.035), WIN.y, 0.2] }); gl.add(G.box(WIN.w, 0.07, 0.03), 0xffffff, { p: [0, WIN.y + s * (WIN.h / 2 - 0.035), 0.2] }); } const glow = new THREE.Mesh(gl.geometry(), new THREE.MeshBasicMaterial({ color: 0xfff27a, transparent: true, opacity: 0, depthWrite: false })); root.add(glow);
    const logo = thickLogo(logoT); logo.position.set(0, LOGO_Y - 0.03, LOGO_Z); root.add(logo);
    const th = new THREE.Group(); if (THINGS[g.id]) THINGS[g.id](th); else { const t = await keep(g.id, 'icon'); if (t) { const c = thickLogo(t, 1.05); c.rotation.y = 0.25; th.add(c); } } /* a new game shows its app icon as a wooden cut-out */ th.position.set(-1.5, 0, 1.3); th.scale.setScalar(0.82); root.add(th);
    root.add(subjectSign(g.subjects)); 
    return { id: g.id, root, pic, mov, logo, glow, pw, ph: pic.geometry.parameters.height };
  }));

  /* plants: by the posts, and the forest behind */
  const leaf = (o, a) => windy(new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: RAMP, side: THREE.DoubleSide, ...o }), a), soft = leaf({}, 0.05), stiff = leaf({}, 0.012), crownM = leaf({ map: leafTex(), alphaTest: 0.45 }, 0.012);
  const crown = crownGeo(1, [[0, 0, 0, 1.6], [1.4, -0.5, 0.3, 1.1], [-1.3, -0.4, -0.3, 1.2], [0.2, 0.2, 1.2, 1.0], [0.1, 0.9, -0.3, 1.0]], 22), tb = new Builder(); tb.add(G.cyl(0.14, 0.28, 5, 8), 0x9a8060, { p: [0, 2.5, 0], top: 0xc0a478 });
  const trees = []; for (let i = 0; i < 64; i++) trees.push([x0 - 22 + R() * (len + 44), -7 - R() * 20, 1.25 + R() * 0.8]); for (const [x, z, s] of [[x0 - 5, -5, 1.2], [x1 + 5, -5, 1.2]]) trees.push([x, z, s]);
  hs.add(scatter(strip(tb), toonVC, trees.map(([x, z, s], i) => [x, z, s, i])), scatter(crown, crownM, trees.map(([x, z, s], i) => [x, z, s * 1.15, i * 1.7, 5 * s, 0.9]), { tint: 0.18 }));
  const fern = [], broad = [], tuft = []; for (let i = 0; i <= n; i++) { const x = -GAP / 2 + i * GAP; if (i > 0 && i < n) (i % 2 ? fern : broad).push([x, 0.95, 0.85]); }
  for (let i = 0; i < 170; i++) { const x = x0 - 14 + R() * (len + 28), z = i % 3 ? 4.3 + R() * 3.4 : 0.7 + R() * 0.9; if (z < 2 && games.some((_, j) => Math.abs(x - j * GAP + 1.5) < 1.1)) continue; tuft.push([x, z, 0.6 + R() * 0.6]); }
  hs.add(scatter(plantGeo.fern(), soft, [...fern, [x0 - 1.2, 0.4, 1.1], [x1 + 1.2, 0.4, 1.1]], { shadow: true }), scatter(plantGeo.broad(), soft, broad, { shadow: true }), scatter(plantGeo.grass(), soft, tuft, { tint: 0.14 }));
  hs.add(scatter(plantGeo.banana(), soft, [[x0 - 2.6, -0.8, 1.35], [x1 + 2.6, -0.8, 1.35]], { shadow: true }), scatter(plantGeo.palm(), stiff, [[x0 - 4.4, -2.4, 1.5], [x1 + 4.4, -2.4, 1.5]], { shadow: true }));
  const cl = clouds(); cl.position.set(mid, -6, 10); hs.add(cl); ticks.push(cl.userData.tick);

  scene.add(hs);
  return { wins, sun, gone() { scene.remove(hs); sun.shadow.dispose(); hs.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (!m || m === toonVC || m === toonVC2) return; const t = m.map || (m.uniforms && m.uniforms.t && m.uniforms.t.value); if (t && !kept.has(t) && !t.isVideoTexture) t.dispose(); m.dispose(); }); }, tick(t, dt, cam) {
    clock.value = t; ticks.forEach(f => f(t, dt)); sky.position.copy(cam.position); sun.target.position.set(cam.position.x, 2, 0); sun.position.set(cam.position.x - 7, 13, 13);
    wins.forEach((w, i) => { /* keep the picture filling its window from every side */
      const d = cam.position.z, s = DEEP / Math.max(0.2, d), dx = w.root.position.x - cam.position.x, dy = WIN.y - cam.position.y, mx = Math.max(0, (w.pw - WIN.w * (1 + s)) / 2 - 0.02), my = Math.max(0, (w.ph - WIN.h * (1 + s)) / 2 - 0.02), sx = dx * s, sy = dy * s;
      w.pic.position.x = sx - clamp(sx * 0.4, -mx, mx); w.pic.position.y = WIN.y + sy - clamp(sy * 0.4, -my, my); });
  } };
}
