/* props.js — plants, huts and village things (same art as Bubu Phonemes). */
import * as THREE from 'three';
import { PAL, G, Builder, toon, toonVC2, RAMP, mergeGeometries, rng, clamp, lerp, canvasTex } from './art.js';
import { height, clock } from './land.js';

/* wind for anything leafy; normals are never flipped so foliage stays soft */
export function windy(mat, amount = 0.05, instanced = true) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uT = clock;
    s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      { ${instanced ? 'vec3 ip=instanceMatrix[3].xyz;' : 'vec3 ip=modelMatrix[3].xyz;'} float k=max(0.,position.y)*${amount.toFixed(3)};
        transformed.x+=k*sin(uT*1.5+ip.x*.7+ip.z+position.x*1.3); transformed.z+=k*.6*sin(uT*1.1+ip.z*.9+position.z*1.7); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'vec3 normal = normalize( vNormal );\nvec3 nonPerturbedNormal = normal;');
  };
  mat.customProgramCacheKey = () => 'windy' + amount + instanced;
  return mat;
}
/* one curved leaf blade: [length, width, droop] with a pale midrib */
function blade(len, wid, droop, base, tip, { seg = 5, notch = 0, yaw = 0, pitch = 0.6, y = 0, twist = 0 } = {}) {
  const pos = [], col = [], idx = [], cb = new THREE.Color(base), ct = new THREE.Color(tip), c = new THREE.Color();
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, a = pitch - droop * t * t, r = len * t;
    const px = r * Math.cos(a * 0.85), py = y + r * Math.sin(a) * 0.9;
    let w = wid * Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + t * 0.88)), 0.75) * (i === seg ? 0.05 : 1);
    if (notch && i % 2) w *= 1 - notch;
    c.copy(cb).lerp(ct, t * 0.9);
    for (const s of [-1, 0, 1]) { pos.push(px, py - Math.abs(s) * w * 0.25, s * w); const k = s ? 1 : 1.18; col.push(Math.min(1, c.r * k), Math.min(1, c.g * k), Math.min(1, c.b * k)); }
    if (i) { const q = (i - 1) * 3; idx.push(q, q + 3, q + 1, q + 1, q + 3, q + 4, q + 1, q + 4, q + 2, q + 2, q + 4, q + 5); }
  }
  let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
  if (twist) g.rotateX(twist);
  g.rotateY(yaw); g.computeVertexNormals();
  /* light them from above: keeps thin leaves bright and even */
  const n = g.attributes.normal; for (let i = 0; i < n.count; i++) { const s = n.getY(i) < 0 ? -1 : 1; n.setXYZ(i, n.getX(i) * s * 0.6, Math.abs(n.getY(i)) + 0.5, n.getZ(i) * s * 0.6 + 0.2); }
  g = g.toNonIndexed(); return g;
}
export const strip = (b) => { const g = b.geometry(); return g; };

export const plantGeo = {
  fern() { const R = rng(2), a = []; for (let i = 0; i < 11; i++) a.push(blade(1 + R() * 0.35, 0.17, 1.5 + R() * 0.5, 0x3d7a2c, 0x8cc04a, { seg: 9, notch: 0.55, yaw: i * 0.571 + R() * 0.3, pitch: 1.0 + R() * 0.25 })); return mergeGeometries(a); },
  grass() { const R = rng(3), a = []; for (let i = 0; i < 8; i++) a.push(blade(0.4 + R() * 0.3, 0.035, 0.7, 0x4f8a30, 0xa8cf5a, { seg: 3, yaw: R() * 6.28, pitch: 1.2 + R() * 0.25 })); return mergeGeometries(a); },
  broad() { const R = rng(5), a = []; for (let i = 0; i < 9; i++) a.push(blade(0.75 + R() * 0.3, 0.26, 1.2, 0x2f6b34, 0x6fae44, { seg: 5, yaw: i * 0.72, pitch: 0.85 + R() * 0.4 })); return mergeGeometries(a); },
  crop() { const R = rng(15), a = []; for (let i = 0; i < 6; i++) a.push(blade(0.7 + R() * 0.3, 0.26, 1.2, 0x3f7d34, 0x86bf4c, { seg: 2, yaw: i * 1.05, pitch: 0.95 + R() * 0.3 })); return mergeGeometries(a); },
  banana() {
    const R = rng(6), a = [], b = new Builder();
    b.add(G.cyl(0.11, 0.18, 1.7, 9), 0x8a9a4a, { p: [0, 0.85, 0], top: 0x9ab552 }); b.add(G.cyl(0.185, 0.2, 0.5, 9), 0x7a5a34, { p: [0, 0.25, 0] });
    a.push(strip(b)); for (let i = 0; i < 9; i++) a.push(blade(1.5 + R() * 0.5, 0.3, 1.5 + R() * 0.6, 0x4a9235, 0x9fd052, { seg: 8, notch: 0.12, yaw: i * 0.7 + R() * 0.3, pitch: 0.95 + R() * 0.5, y: 1.62 }));
    a.forEach(g => { delete g.attributes.uv; }); return mergeGeometries(a);
  },
  palm() {
    const R = rng(7), a = [], b = new Builder();
    for (let i = 0; i < 9; i++) b.add(G.cyl(0.115 - i * 0.004, 0.14 - i * 0.004, 0.5, 8), i % 2 ? 0x94744a : 0xa8875a, { p: [Math.sin(i * 0.16) * 0.35, 0.25 + i * 0.47, 0] });
    a.push(strip(b)); for (let i = 0; i < 13; i++) { const g = blade(1.9 + R() * 0.4, 0.27, 2.0 + R() * 0.6, 0x3f8432, 0x92c74c, { seg: 11, notch: 0.6, yaw: i * 0.483, pitch: 0.9 + R() * 0.45, y: 0 }); g.translate(0.35, 4.3, 0); a.push(g); }
    return mergeGeometries(a);
  },
  bamboo() {
    const R = rng(8), a = [], b = new Builder();
    for (let k = 0; k < 7; k++) {
      const an = R() * 6.28, rr = 0.1 + R() * 0.42, x = Math.cos(an) * rr, z = Math.sin(an) * rr, lean = [x * 0.16, z * 0.16], H = 9 + R() * 3 | 0, col = [0x86a83e, 0x9ab84a, 0x789a38][k % 3];
      for (let i = 0; i < H; i++) { const y = i * 0.55; b.add(G.cyl(0.062, 0.066, 0.53, 6), col, { p: [x + lean[0] * y, y + 0.27, z + lean[1] * y] }); b.add(G.cyl(0.076, 0.076, 0.045, 5), 0xc3cf7e, { p: [x + lean[0] * y, y + 0.54, z + lean[1] * y] });
        if (i > 4) for (let q = 0; q < 3; q++) { const g = blade(0.7 + R() * 0.35, 0.065, 1.2, 0x5a962f, 0xa9d158, { seg: 3, yaw: R() * 6.28, pitch: 0.5 + R() * 0.4 }); g.translate(x + lean[0] * y, y + 0.5, z + lean[1] * y); a.push(g); } }
    }
    a.push(strip(b)); return mergeGeometries(a);
  },
};
/* fluffy painted tree crown: leaf-cluster cards on spheres, lit as one soft ball */
export function crownGeo(seed, blobs, cards) {
  const R = rng(seed), pos = [], nor = [], uv = [], col = [], lo = new THREE.Color(0x2f6a35), hi = new THREE.Color(0xa6d054), c = new THREE.Color(), q = new THREE.Quaternion(), v = new THREE.Vector3(), n = new THREE.Vector3(), zx = new THREE.Vector3(0, 0, 1);
  let ymin = 9, ymax = -9; blobs.forEach(b => { ymin = Math.min(ymin, b[1] - b[3]); ymax = Math.max(ymax, b[1] + b[3]); });
  blobs.forEach(([bx, by, bz, br]) => { for (let i = 0; i < cards; i++) {
    const y = 1 - 2 * (i + 0.5) / cards, r = Math.sqrt(1 - y * y), th = i * 2.39996 + seed; n.set(Math.cos(th) * r, y, Math.sin(th) * r);
    q.setFromUnitVectors(zx, v.copy(n).add(new THREE.Vector3(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(0.9)).normalize());
    const s = br * (0.62 + R() * 0.25), rot = R() * 6.28, ca = Math.cos(rot) * s, sa = Math.sin(rot) * s;
    const quad = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
    for (const [a, b] of quad) { v.set(a * ca - b * sa, a * sa + b * ca, 0).applyQuaternion(q).addScaledVector(n, br * 0.72); const py = by + v.y; pos.push(bx + v.x, py, bz + v.z); nor.push(n.x, n.y * 0.9 + 0.35, n.z); uv.push((a + 1) / 2, (b + 1) / 2); c.copy(lo).lerp(hi, Math.pow(clamp((py - ymin) / (ymax - ymin)), 1.2)); col.push(c.r, c.g, c.b); }
  } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); return g;
}
export const leafTex = () => { const R = rng(21); return canvasTex(128, 128, (x) => { x.clearRect(0, 0, 128, 128); for (let i = 0; i < 46; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * 46, v = 190 + R() * 65 | 0; x.fillStyle = `rgb(${v},${v},${v})`; x.save(); x.translate(64 + Math.cos(a) * d, 64 + Math.sin(a) * d); x.rotate(a + R() * 1.4); x.beginPath(); x.moveTo(-14, 0); x.quadraticCurveTo(0, -9, 15, 0); x.quadraticCurveTo(0, 9, -14, 0); x.fill(); x.restore(); } }); };

export function scatter(geo, mat, list, { shadow = false, tint = 0.15 } = {}) {
  const m = new THREE.InstancedMesh(geo, mat, list.length), o = new THREE.Object3D(), c = new THREE.Color(), R = rng(list.length + 7);
  list.forEach(([x, z, s = 1, ry = R() * 6.28, y = null, sy = 1], i) => { o.position.set(x, y ?? height(x, z) - 0.04, z); o.rotation.set(0, ry, 0); o.scale.set(s, s * sy, s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); const k = 1 - tint + R() * tint * 2; c.setRGB(k * (0.96 + R() * 0.1), k, k * (0.9 + R() * 0.12)); m.setColorAt(i, c); });
  m.castShadow = shadow; m.receiveShadow = false; m.frustumCulled = false; m.raycast = () => {}; return m;
}

/* ---------- huts: woven bamboo walls, thatch or zinc roof, on stilts ---------- */
let hutMats;
function hutMaterials() {
  if (hutMats) return hutMats;
  const R = rng(31);
  const wall = canvasTex(512, 256, (x, w, h) => {
    x.fillStyle = '#b08d62'; x.fillRect(0, 0, w, h);
    const tones = ['#c9a573', '#b99668', '#d6bd92', '#a98458', '#cbb798', '#bfa27a'];
    for (let j = 0; j < 4; j++) for (let i = -1; i < 7; i++) { const px = i * 82 + (j % 2) * 38, py = j * 64; x.fillStyle = tones[R() * 6 | 0]; x.fillRect(px, py, 80, 62);
      for (let k = 0; k < 9; k++) { x.fillStyle = `rgba(70,42,20,${0.16 + R() * 0.16})`; x.fillRect(px, py + 5 + k * 7, 80, 1.6); x.fillStyle = 'rgba(255,240,210,.18)'; x.fillRect(px, py + 7 + k * 7, 80, 1.6); }
      x.strokeStyle = 'rgba(70,40,18,.55)'; x.lineWidth = 2; x.strokeRect(px, py, 80, 62); }
  });
  const thatch = canvasTex(256, 256, (x, w, h) => { x.fillStyle = '#b99a62'; x.fillRect(0, 0, w, h); const t = ['#d9bd84', '#a88750', '#cfae72', '#8f7040', '#e4cd98']; for (let i = 0; i < 1500; i++) { x.strokeStyle = t[R() * 5 | 0]; x.globalAlpha = 0.7; x.lineWidth = 1 + R() * 1.8; const px = R() * w, py = R() * h; x.beginPath(); x.moveTo(px, py); x.lineTo(px + (R() - 0.5) * 7, py + 24 + R() * 24); x.stroke(); } x.globalAlpha = 1; for (let j = 0; j < 4; j++) { const gr = x.createLinearGradient(0, j * 64 + 44, 0, j * 64 + 64); gr.addColorStop(0, 'rgba(70,45,15,0)'); gr.addColorStop(1, 'rgba(70,45,15,.5)'); x.fillStyle = gr; x.fillRect(0, j * 64 + 44, w, 20); } }, { repeat: [1, 1] });
  const zinc = canvasTex(256, 128, (x, w, h) => { for (let i = 0; i < 32; i++) { x.fillStyle = i % 2 ? '#a9b6b8' : '#d5dedd'; x.fillRect(i * 8, 0, 8, h); } for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(150,84,46,${0.1 + R() * 0.25})`; x.fillRect(R() * w, R() * h, 10 + R() * 40, 8 + R() * 40); } }, { repeat: [1, 1] });
  return hutMats = { wall: toon(0xffffff, { map: wall }), thatch: toon(0xffffff, { map: thatch, side: THREE.DoubleSide }), zinc: toon(0xffffff, { map: zinc, side: THREE.DoubleSide }), dark: toon(0x3a261a) };
}
export function hut({ w = 3, d = 2.4, h = 1.5, stilt = 1.1, roof = 'thatch', porch = true, ladder = true } = {}) {
  const M = hutMaterials(), g = new THREE.Group(), b = new Builder(), R = rng(w * 31 + d * 7), P = porch ? 1.0 : 0;
  const pole = (x, z, y0, y1, r = 0.075, c = 0x9a7a4c) => b.add(G.cyl(r, r * 1.1, y1 - y0, 8), c, { p: [x, (y0 + y1) / 2, z], top: 0xb7965f });
  const zF = d / 2 + P;
  for (const x of [-w / 2 + 0.1, 0, w / 2 - 0.1]) for (const z of [-d / 2 + 0.1, d / 2, ...(porch ? [zF - 0.06] : [])]) pole(x, z, -0.6, stilt);
  /* diagonal braces, like the real houses */
  b.add(G.cyl(0.05, 0.05, Math.hypot(w * 0.5, stilt), 6), 0xa8885a, { p: [-w * 0.27, stilt * 0.5, zF - 0.02], r: [0, 0, Math.atan2(w * 0.5, stilt)] });
  b.add(G.cyl(0.05, 0.05, Math.hypot(w * 0.5, stilt), 6), 0xa8885a, { p: [w / 2 - 0.1, stilt * 0.5, 0], r: [Math.atan2(d * 0.7, stilt), 0, 0] });
  /* floor of split bamboo */
  const n = Math.round((w + 0.3) / 0.16); for (let i = 0; i < n; i++) b.add(G.cyl(0.07, 0.07, d + P + 0.25, 6), i % 3 ? PAL.bamboo : PAL.bambooLight, { p: [-w / 2 - 0.1 + i * 0.16, stilt + 0.03, P / 2], r: [Math.PI / 2, 0, 0] });
  /* corner posts, rails and door frame */
  for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) pole(x, z, stilt, stilt + h + 0.1, 0.07, 0x8c6c40);
  if (porch) {
    for (const x of [-w / 2, -w * 0.12, w / 2]) pole(x, zF - 0.05, stilt, x === -w * 0.12 ? stilt + 0.55 : stilt + h * 0.9, 0.055, 0xb38d52);
    for (const y of [0.3, 0.55]) { b.add(G.cyl(0.035, 0.035, w * 0.38, 6), PAL.bamboo, { p: [-w * 0.31, stilt + y, zF - 0.05], r: [0, 0, Math.PI / 2] }); for (const s of [-1, 1]) b.add(G.cyl(0.035, 0.035, P, 6), PAL.bamboo, { p: [s * w / 2, stilt + y, d / 2 + P / 2], r: [Math.PI / 2, 0, 0] }); }
    for (let i = 0; i < 6; i++) b.add(G.cyl(0.025, 0.025, 0.55, 5), PAL.bambooLight, { p: [-w / 2 + 0.12 + i * w * 0.068, stilt + 0.28, zF - 0.05] });
  }
  if (ladder) { const lx = w * 0.17, L = stilt + 0.5, a = 0.5; for (const s of [-0.24, 0.24]) b.add(G.cyl(0.045, 0.045, L / Math.cos(a) + 0.1, 6), 0xb08a50, { p: [lx + s, stilt / 2, zF + 0.32], r: [-a, 0, 0] }); for (let i = 0; i < 5; i++) { const t = (i + 0.6) / 5; b.add(G.cyl(0.035, 0.035, 0.56, 6), PAL.bambooLight, { p: [lx, stilt * t, zF + 0.32 + (0.5 - t) * stilt * Math.tan(a)], r: [0, 0, Math.PI / 2] }); } }
  const frame = b.build({ outline: 0.014 }); g.add(frame);
  /* walls */
  const wg = new THREE.BoxGeometry(w, h, d); const uv = wg.attributes.uv; for (let i = 8; i < 0; i++) uv.setX(i, uv.getX(i));
  const walls = new THREE.Mesh(wg, M.wall); walls.position.y = stilt + h / 2 + 0.08; walls.castShadow = walls.receiveShadow = true; g.add(walls);
  const holes = new Builder();
  holes.add(G.box(0.62, h * 0.8, 0.05), 0x35231a, { p: [w * 0.17, stilt + h * 0.4 + 0.1, d / 2 + 0.01] });
  holes.add(G.box(0.6, 0.46, 0.05), 0x35231a, { p: [-w * 0.28, stilt + h * 0.62, d / 2 + 0.01] });
  holes.add(G.box(0.05, 0.46, 0.6), 0x35231a, { p: [w / 2 + 0.01, stilt + h * 0.62, 0] }); holes.add(G.box(0.05, 0.46, 0.6), 0x35231a, { p: [-w / 2 - 0.01, stilt + h * 0.62, 0] });
  for (const s of [-1, 1]) holes.add(G.box(0.07, h * 0.84, 0.09), 0x8c6c40, { p: [w * 0.17 + s * 0.34, stilt + h * 0.42 + 0.1, d / 2 + 0.03] });
  holes.add(G.box(0.75, 0.07, 0.09), 0x8c6c40, { p: [w * 0.17, stilt + h * 0.86, d / 2 + 0.03] });
  /* propped-open window shutter */
  holes.add(G.box(0.62, 0.45, 0.04), 0xc9a573, { p: [-w * 0.28, stilt + h * 0.82, d / 2 + 0.2], r: [-1.0, 0, 0] });
  g.add(holes.build({ outline: 0 }));
  /* roof */
  const rw = w + 0.9, rise = roof === 'zinc' ? 0.5 : 1.25, zB = -d / 2 - 0.45, zR = P * 0.25, zE = zF + 0.4, y0 = stilt + h - 0.05, yr = y0 + rise + (roof === 'zinc' ? 0.15 : 0.1);
  const faces = [], tiers = roof === 'thatch' ? 5 : 1;
  for (const [z1, sgn] of [[zE, 1], [zB, -1]]) for (let t = 0; t < tiers; t++) {
    const seg = roof === 'thatch' ? 22 : 1, f0 = t / tiers, f1 = (t + 1.22) / tiers, geo = new THREE.PlaneGeometry(1, 1, seg, 1), pp = geo.attributes.position, uu = geo.attributes.uv;
    for (let i = 0; i < pp.count; i++) { const bottom = pp.getY(i) < 0, jag = bottom && roof === 'thatch' ? (R() * 0.1) : 0, f = bottom ? Math.min(f1 + jag, 1.12 + jag) : f0, x = pp.getX(i) * (rw - 0.12 * (1 - f)); pp.setXYZ(i, x, lerp(yr, y0, f) + (tiers - t) * 0.008 + (bottom ? 0.05 : 0), lerp(zR, z1, f)); uu.setXY(i, x * 0.5 + t * 0.3, bottom ? 0 : 0.5); }
    if (sgn < 0) { const ix = geo.index; for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i); ix.setX(i, ix.getX(i + 1)); ix.setX(i + 1, a); } }
    geo.computeVertexNormals(); faces.push(geo);
  }
  const rf = new THREE.Mesh(mergeGeometries(faces), roof === 'zinc' ? M.zinc : M.thatch); rf.castShadow = true; g.add(rf);
  const rb = new Builder(); if (roof === 'thatch') { rb.add(G.cyl(0.13, 0.13, rw + 0.05, 8), 0xb08d54, { p: [0, yr + 0.04, zR], r: [0, 0, Math.PI / 2] }); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) rb.add(G.cyl(0.03, 0.03, 0.7, 5), 0x8f7040, { p: [-rw / 2 + 0.3 + i * (rw - 0.6) / 5, yr + 0.1, zR + s * 0.1], r: [s * 0.8, 0, 0] }); } else for (let i = 0; i < 3; i++) rb.add(G.cyl(0.05, 0.05, d + P + 0.8, 6), 0x9a7a4c, { p: [-w * 0.4 + i * w * 0.4, y0 + 0.08, P / 2], r: [Math.PI / 2, 0, 0] });
  /* gable ends */
  for (const s of [-1, 1]) rb.add(G.slab([[-d / 2, 0], [d / 2 + 0.05, 0], [-zR, (yr - y0) * 0.86]], 0.06), 0xb8945f, { p: [s * w / 2, y0 + 0.1, 0], r: [0, -Math.PI / 2, 0], s: [-1, 1, 1] });
  g.add(rb.build({ outline: roof === 'thatch' ? 0.012 : 0, material: toonVC2 }));
  return g;
}

/* ---------- things around the village ---------- */
export function basket(r = 0.3, h = 0.34, open = true) {
  const b = new Builder(), rows = 7;
  for (let j = 0; j < rows; j++) { const t = j / (rows - 1), rr = r * (0.72 + 0.28 * Math.sin(t * 1.9)), n = 16; for (let i = 0; i < n; i++) { const a = (i + (j % 2) * 0.5) / n * 6.283; b.add(G.rbox(rr * 0.43, h / rows * 1.05, 0.04, 0.012), (i + j) % 2 ? 0xc99750 : 0xe0b86f, { p: [Math.cos(a) * rr, h * (t * 0.92 + 0.05), Math.sin(a) * rr], r: [0, -a + Math.PI / 2, 0] }); } }
  b.add(G.torus(r * 0.99, 0.035, 24), 0xb58443, { p: [0, h, 0], r: [Math.PI / 2, 0, 0] }); b.add(G.torus(r * 0.73, 0.03, 20), 0xa87a3c, { p: [0, 0.02, 0], r: [Math.PI / 2, 0, 0] });
  b.add(G.cyl(r * 0.8, r * 0.72, 0.03, 16), open ? 0x8a6230 : 0xd0a55a, { p: [0, open ? 0.05 : h, 0] });
  return b.build({ outline: 0.012 });
}
export function campfire() {
  const g = new THREE.Group(), b = new Builder();
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; b.add(G.rock(0.14, i, 0), i % 2 ? PAL.stone : PAL.stoneDark, { p: [Math.cos(a) * 0.45, 0.06, Math.sin(a) * 0.45], flat: true }); }
  for (let i = 0; i < 4; i++) b.add(G.cyl(0.05, 0.06, 0.75, 7), 0x6b4526, { p: [0, 0.13, 0], r: [1.25, i * 0.8, 0] });
  for (const s of [-1, 1]) { b.add(G.cyl(0.035, 0.045, 1.4, 6), 0x7a5632, { p: [s * 0.8, 0.6, 0.18], r: [-0.28, 0, 0] }); b.add(G.cyl(0.035, 0.045, 1.4, 6), 0x7a5632, { p: [s * 0.8, 0.6, -0.18], r: [0.28, 0, 0] }); }
  b.add(G.cyl(0.03, 0.03, 1.8, 6), 0x8f6a3c, { p: [0, 1.18, 0], r: [0, 0, Math.PI / 2] });
  g.add(b.build({ outline: 0.012 }));
  const flames = [[0xff7a1e, 0.24, 0.62], [0xffb02e, 0.17, 0.46], [0xfff0a0, 0.09, 0.28]].map(([c, r, h]) => { const geo = new THREE.LatheGeometry([[0, 0], [r, h * 0.22], [r * 0.72, h * 0.5], [0, h]].map(p => new THREE.Vector2(...p)), 8); const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: c })); m.position.y = 0.1; g.add(m); return m; });
  g.userData.tick = (t) => flames.forEach((m, i) => { m.scale.set(1 + 0.12 * Math.sin(t * 9 + i * 2), 1 + 0.22 * Math.sin(t * 11 + i * 1.7), 1 + 0.12 * Math.cos(t * 8 + i)); m.rotation.y = t * (1 + i * 0.4); });
  return g;
}
export function laundry() {
  const g = new THREE.Group(), b = new Builder();
  for (const s of [-1, 1]) { b.add(G.cyl(0.04, 0.05, 1.7, 6), 0x9a7a4c, { p: [s * 1.1, 0.8, 0.22], r: [-0.27, 0, 0] }); b.add(G.cyl(0.04, 0.05, 1.7, 6), 0x9a7a4c, { p: [s * 1.1, 0.8, -0.22], r: [0.27, 0, 0] }); } b.add(G.cyl(0.03, 0.03, 2.5, 6), PAL.bamboo, { p: [0, 1.52, 0], r: [0, 0, Math.PI / 2] }); g.add(b.build({ outline: 0.01 }));
  [[-0.72, 0xc9694a], [-0.25, 0xe5c26a], [0.24, 0x6d9a8a], [0.74, 0xb65a5a]].forEach(([x, c]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.62, 3, 3).translate(0, -0.31, 0), toon(c, { side: THREE.DoubleSide })); m.position.set(x, 1.52, 0.02); m.castShadow = true; g.add(m); });
  g.userData.tick = (t) => g.children.slice(1).forEach((m, i) => { m.rotation.x = 0.12 * Math.sin(t * 1.6 + i); });
  return g;
}
export function clouds() {
  const g = new THREE.Group(), R = rng(17);
  const tex = canvasTex(256, 128, (x) => { x.clearRect(0, 0, 256, 128); for (let i = 0; i < 26; i++) { const px = 40 + R() * 176, k = 1 - Math.abs(px - 128) / 128, r = 12 + k * 30 * R() + 8; const gr = x.createRadialGradient(px, 92 - k * 40 * R(), 0, px, 92 - k * 40 * R(), r); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(0.7, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.beginPath(); x.arc(px, 90 - k * 34 * R(), r, 0, 7); x.fill(); } });
  for (let i = 0; i < 9; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, fog: false, opacity: 0.92 })); s.position.set(-70 + i * 17, 27 + R() * 20, -88 - R() * 6); const k = 20 + R() * 18; s.scale.set(k, k * 0.5, 1); s.raycast = () => {}; g.add(s); }
  g.userData.tick = (t, dt) => g.children.forEach((s) => { s.position.x += dt * 0.25; if (s.position.x > 90) s.position.x = -90; });
  return g;
}

