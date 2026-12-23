/* who-animals.js — the 15 animals pupils can be, as 3D models. The SAME file in every game and in the menu (see who.js). Change it only in _shared/game-kit. */
import * as THREE from 'three';
import { PAL, G, Builder, softEdge } from './who-art.js';

const PI = Math.PI, V = (a) => new THREE.Vector3(...a), UP = new THREE.Vector3(0, 1, 0);
const INK = 0x1d1512;

/* ---- helpers, the same as in objects.js ---- */
function done(b, ry = 0, rx = 0) {
  const g = b.geometry();
  g.rotateY(ry); g.rotateX(rx);
  g.computeBoundingBox();
  const s = g.boundingBox.getSize(new THREE.Vector3()), k = 1 / Math.max(s.x, s.y, s.z);
  g.scale(k, k, k);
  const o = new Builder(); o.parts = [g];
  return o.build({ outline: 0.018 });
}
const sph = (r, size = r) => { const n = size < 0.07 ? 8 : size < 0.15 ? 11 : size < 0.3 ? 14 : 18; return new THREE.SphereGeometry(r, n, Math.round(n * 0.65)); };
const oval = (b, color, p, s, r) => b.add(sph(1, Math.max(...s)), color, { p, s, r });
function bar(b, a, c, r, color, r2 = r, seg = r < 0.03 ? 5 : 8) {
  const d = V(c).sub(V(a)), len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(UP, d.normalize());
  const m = new THREE.Matrix4().compose(V(a).add(V(c)).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1));
  b.add(G.cyl(r2, r, len, seg), color, { m });
}
function limb(b, a, c, r, color, r2 = r) {
  bar(b, a, c, r, color, r2, r < 0.06 ? 7 : 12);
  b.add(sph(r), color, { p: a }); b.add(sph(r2), color, { p: c });
}
function eye(b, x, y, z, r = 0.09, yaw = 0) {
  const m = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
  b.add(new THREE.SphereGeometry(r, 12, 8), INK, { s: [0.92, 1.1, 0.6], m });
  b.add(new THREE.SphereGeometry(r * 0.36, 6, 4), 0xffffff, { p: [r * 0.3, r * 0.42, r * 0.58], m });
}
function place(b, p, r, fn) {
  const sub = new Builder(); fn(sub);
  const m = new THREE.Matrix4().compose(V(p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(1, 1, 1));
  for (const g of sub.parts) { g.applyMatrix4(m); b.parts.push(g); }
}
/* ---- helpers for this file ---- */
/* limb with only its far end round, for toes and shins */
function stick(b, a, c, r, color, r2 = r) { bar(b, a, c, r, color, r2, 7); b.add(sph(r2), color, { p: c }); }
/* smooth closed outline through a few [x,y] points; sx = -1 mirrors it */
const smoothPts = (pts, n = 28, sx = 1) => new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(q[0] * sx, q[1], 0)), true).getPoints(n).slice(0, -1).map(q => [q.x, q.y]);
/* curved sheet from f(u,v) -> [x,y,z], u and v from 0 to 1, seen from its front */
function sheet(f, nu, nv) {
  const pos = [], idx = [], w = nu + 1;
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) pos.push(...f(i / nu, j / nv));
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * w + i; idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
/* a point on the front of an ellipsoid */
const onOval = (c, s, x, y, out = 0) => [x, y, c[2] + out + s[2] * Math.sqrt(Math.max(0, 1 - ((x - c[0]) / s[0]) ** 2 - ((y - c[1]) / s[1]) ** 2))];

const ring = (R, r, seg = 24, arc = PI * 2) => new THREE.TorusGeometry(R, r, r < 0.04 ? 5 : 8, seg, arc);
const tri = (w, h, d = 0.1) => G.slab([[-w / 2, 0], [w / 2, 0], [0, h]], d, 0.035);
function frog() {
  const b = new Builder(), gr = 0x62b03c, dk = 0x3f8a2c, belly = 0xe6efad;
  const hc = [0, 0.7, 0.12], hs = [0.5, 0.3, 0.38];
  oval(b, gr, [0, 0.42, -0.08], [0.43, 0.38, 0.42]);
  oval(b, belly, [0, 0.36, 0.13], [0.33, 0.3, 0.27]);
  oval(b, gr, hc, hs);
  b.add(G.tube([-1, -0.75, -0.4, 0, 0.4, 0.75, 1].map(t => onOval(hc, hs, t * 0.36, 0.585 + 0.1 * t * t, 0.004)), 0.017, 20, false, 5), 0x2c5a20);
  for (const x of [-1, 1]) {
    oval(b, gr, [x * 0.26, 0.96, 0.14], [0.17, 0.17, 0.16]);
    oval(b, 0xfff6d0, [x * 0.265, 0.975, 0.215], [0.125, 0.125, 0.1]);
    eye(b, x * 0.265, 0.975, 0.295, 0.078, x * 0.1);
    oval(b, dk, onOval(hc, hs, x * 0.06, 0.8), [0.02, 0.018, 0.014]);
    oval(b, gr, [x * 0.47, 0.29, -0.08], [0.21, 0.28, 0.36], [0.25, 0, x * 0.25]);
    for (const [y, z] of [[0.42, 0.14], [0.28, 0.24]]) oval(b, dk, [x * 0.57, y, z - 0.03], [0.06, 0.05, 0.04], [0, x * 0.6, 0]);
    for (const a of [-0.35, 0.2, 0.75]) stick(b, [x * 0.52, 0.055, 0.15], [x * (0.52 + Math.sin(a) * 0.3), 0.045, 0.15 + Math.cos(a) * 0.3], 0.05, dk, 0.06);
    limb(b, [x * 0.29, 0.45, 0.2], [x * 0.25, 0.09, 0.4], 0.09, gr, 0.07);
    for (const a of [-0.7, 0, 0.7]) stick(b, [x * 0.25, 0.05, 0.4], [x * 0.25 + Math.sin(a) * 0.15, 0.04, 0.42 + Math.cos(a) * 0.14], 0.036, dk, 0.045);
  }
  return done(b, -0.2, 0.08);
}

function crab() {
  const b = new Builder(), red = 0xe8562f, dk = 0xb93a1e, pale = 0xffd9a8;
  const bc = [0, 0.5, 0], bs = [0.6, 0.36, 0.42];
  oval(b, red, bc, bs);
  oval(b, pale, [0, 0.38, 0.06], [0.48, 0.24, 0.37]);
  b.add(G.tube([-1, -0.5, 0, 0.5, 1].map(t => onOval(bc, bs, t * 0.13, 0.53 + 0.05 * t * t, 0.01)), 0.017, 12, false, 5), 0x6b1e10);
  for (const [x, y] of [[-0.3, 0.72], [0.3, 0.72], [0, 0.79]]) oval(b, 0xf58a5c, onOval(bc, bs, x, y, -0.005), [0.05, 0.035, 0.03], [-0.6, 0, 0]);
  /* claw: a fat hand with a V cut in the top */
  const claw = smoothPts([[-0.06, -0.2], [0.1, -0.19], [0.23, -0.02], [0.24, 0.2], [0.13, 0.42], [0.08, 0.27], [0.01, 0.17], [-0.06, 0.26], [-0.12, 0.36], [-0.2, 0.16], [-0.18, -0.06]], 34);
  for (const x of [-1, 1]) {
    bar(b, [x * 0.17, 0.75, 0.2], [x * 0.19, 1.02, 0.26], 0.035, red);
    oval(b, 0xffffff, [x * 0.19, 1.07, 0.27], [0.115, 0.12, 0.1]);
    eye(b, x * 0.185, 1.07, 0.345, 0.07, 0);
    limb(b, [x * 0.45, 0.6, 0.2], [x * 0.82, 0.68, 0.3], 0.075, dk);
    limb(b, [x * 0.82, 0.68, 0.3], [x * 0.86, 0.88, 0.32], 0.075, dk, 0.065);
    place(b, [x * 0.86, 1.08, 0.33], [0, 0, x * 0.12], (s) => s.add(G.slab(claw.map(q => [q[0] * x * -1.15, q[1] * 1.15]), 0.18, 0.012), red));
    /* four legs, fanned from front to back */
    [[0.24, 0.62, 0.3, 0.5, 0.6, 0.02, 0.62], [0.1, 0.8, 0.4, 0.3, 0.86, 0.02, 0.4], [-0.05, 0.9, 0.52, 0.02, 1.07, 0.06, 0.06], [-0.18, 0.92, 0.66, -0.25, 1.2, 0.24, -0.3]].forEach(([z, kx, ky, kz, tx, ty, tz]) => {
      stick(b, [x * 0.4, 0.4, z], [x * kx, ky, kz], 0.058, red, 0.055);
      stick(b, [x * kx, ky, kz], [x * tx, ty, tz], 0.055, dk, 0.018);
    });
  }
  return done(b, 0, 0.12);
}

function duck() {
  const b = new Builder(), w = 0xfffaf0, sh = 0xd9dfe2, or = 0xf59322;
  oval(b, w, [-0.05, 0.52, 0], [0.56, 0.34, 0.36], [0, 0, 0.06]);
  oval(b, w, [0.26, 0.62, 0], [0.27, 0.3, 0.27]);
  b.add(G.tube([[0.28, 0.6, 0], [0.42, 0.88, 0], [0.38, 1.1, 0], [0.42, 1.3, 0]], 0.145, 14, false, 12), w);
  oval(b, w, [0.45, 1.36, 0], [0.24, 0.22, 0.21]);
  /* flat wide bill */
  oval(b, or, [0.74, 1.33, 0], [0.24, 0.05, 0.145], [0, 0, -0.06]);
  oval(b, or, [0.64, 1.37, 0], [0.13, 0.085, 0.115], [0, 0, -0.3]);
  oval(b, 0xd97415, [0.7, 1.285, 0], [0.18, 0.035, 0.11], [0, 0, -0.1]);
  /* tail, with a curl on top */
  oval(b, w, [-0.55, 0.68, 0], [0.28, 0.14, 0.19], [0, 0, -0.55]);
  b.add(G.tube([[-0.5, 0.74, 0], [-0.72, 0.94, 0], [-0.66, 1.1, 0], [-0.5, 1.07, 0], [-0.5, 0.95, 0]], 0.04, 18, false, 6), sh); b.add(sph(0.04), sh, { p: [-0.5, 0.95, 0] });
  for (const z of [-1, 1]) {
    oval(b, sh, [-0.1, 0.6, z * 0.3], [0.36, 0.2, 0.1], [0, 0, -0.16]);
    for (const [x, y, l] of [[-0.36, 0.7, 0.2], [-0.34, 0.6, 0.19], [-0.29, 0.51, 0.16]]) oval(b, sh, [x, y, z * 0.3], [l, 0.055, 0.07], [0, 0, -0.35]);
    eye(b, 0.54, 1.42, z * 0.175, 0.062, z > 0 ? 0.35 : PI - 0.35);
    bar(b, [0.02, 0.28, z * 0.15], [0.04, 0.05, z * 0.15], 0.042, or);
    b.add(G.slab([[-0.08, -0.05], [0.24, -0.14], [0.21, -0.05], [0.27, 0], [0.21, 0.05], [0.24, 0.14], [-0.08, 0.05]], 0.03, 0.015), or, { p: [0.04, 0.03, z * 0.15], r: [-PI / 2, 0, 0] });
  }
  return done(b, -0.4);
}

function chick() {
  const b = new Builder(), y = 0xffd43a, dk = 0xf2b41c, or = 0xf08426;
  oval(b, y, [0, 0.52, -0.04], [0.42, 0.36, 0.4]);
  oval(b, 0xffe680, [0, 0.47, 0.16], [0.28, 0.25, 0.23]);
  oval(b, y, [0, 0.98, 0.05], [0.36, 0.34, 0.34]);
  b.add(G.cone(0.085, 0.19, 10), or, { p: [0, 0.94, 0.45], r: [PI / 2 + 0.12, 0, 0] });
  for (const [x, a] of [[-0.05, 0.45], [0, 0], [0.05, -0.45]]) oval(b, dk, [x * 1.5, 1.36, 0.04], [0.03, 0.1, 0.03], [0, 0, a]);
  b.add(G.cone(0.12, 0.26, 10), dk, { p: [0, 0.66, -0.44], r: [-0.9, 0, 0] });
  for (const x of [-1, 1]) {
    eye(b, x * 0.17, 1.03, 0.345, 0.065, x * 0.35);
    oval(b, 0xffb055, onOval([0, 0.98, 0.05], [0.36, 0.34, 0.34], x * 0.235, 0.91, -0.01), [0.055, 0.04, 0.02], [0, x * 0.7, 0]);
    oval(b, dk, [x * 0.42, 0.54, 0], [0.085, 0.22, 0.2], [0.35, 0, x * 0.42]);
    bar(b, [x * 0.15, 0.24, 0], [x * 0.15, 0.04, 0.03], 0.03, or);
    for (const a of [-0.6, 0, 0.6]) limb(b, [x * 0.15, 0.03, 0.03], [x * 0.15 + Math.sin(a) * 0.17, 0.028, 0.03 + Math.cos(a) * 0.18], 0.028, or, 0.022);
  }
  return done(b, -0.24, 0.05);
}

function moth() {
  const b = new Builder(), wing = 0xb08a5e, dk = 0x6f4e33, pale = 0xe2cba0, fur = 0xcdb08a;
  /* long front wings that sweep down, short back wings under them */
  const fore = [[0.06, 0.4], [0.42, 0.52], [0.86, 0.42], [1.2, 0.12], [1.16, -0.1], [0.8, -0.16], [0.4, -0.14], [0.06, 0.02]];
  const hind = [[0.06, 0.1], [0.45, 0.0], [0.82, -0.18], [0.84, -0.46], [0.56, -0.66], [0.26, -0.5], [0.08, -0.2]];
  const shrink = (pts, k, cx, cy) => pts.map(q => [cx + (q[0] - cx) * k, cy + (q[1] - cy) * k]);
  for (const x of [-1, 1]) {
    b.add(G.slab(smoothPts(hind, 20, x), 0.05, 0.015), dk, { p: [0, 0, -0.08] });
    b.add(G.slab(smoothPts(shrink(hind, 0.84, 0.35, -0.25), 20, x), 0.05, 0.012), pale, { p: [0, 0, -0.06] });
    b.add(G.slab(smoothPts(fore, 22, x), 0.05, 0.015), dk);
    b.add(G.slab(smoothPts(shrink(fore, 0.87, 0.5, 0.15), 22, x), 0.05, 0.012), wing, { p: [0, 0, 0.02] });
    /* bent bands and a spot on each wing */
    const band = (pts, r, c, z) => b.add(G.tube(pts.map(q => [q[0] * x, q[1], z]), r, 7, false, 5), c);
    band([[0.87, 0.3], [0.94, 0.12], [0.86, -0.06]], 0.036, pale, 0.048); band([[0.36, 0.4], [0.43, 0.18], [0.36, -0.04]], 0.036, dk, 0.048);
    band([[0.3, -0.4], [0.54, -0.46], [0.71, -0.3]], 0.036, wing, -0.033);
    for (const [r, c, z] of [[0.11, dk, 0.05], [0.075, pale, 0.065], [0.04, INK, 0.08]]) b.add(G.cyl(r, r, 0.03, 11), c, { p: [x * 0.64, 0.17, z], r: [PI / 2, 0, 0] });
    /* feathery feelers */
    const st = [[0.07, 0.66, 0.1], [0.2, 0.88, 0.12], [0.4, 1.02, 0.12], [0.6, 1.04, 0.12]], cv = new THREE.CatmullRomCurve3(st.map(q => V([q[0] * x, q[1], q[2]])));
    b.add(new THREE.TubeGeometry(cv, 12, 0.02, 5), dk);
    for (let i = 1; i <= 8; i++) {
      const t = 0.1 + i * 0.105, p = cv.getPoint(t), d = cv.getTangent(t), l = 0.13 * Math.sin(PI * Math.min(1, 0.2 + t * 0.78));
      for (const s of [-1, 1]) bar(b, [p.x, p.y, p.z], [p.x + (d.x * 0.5 - d.y * s) * l, p.y + (d.y * 0.5 + d.x * s) * l, p.z], 0.013, dk, 0.009, 3);
    }
    eye(b, x * 0.1, 0.59, 0.21, 0.058, x * 0.4);
  }
  /* fat furry body */
  for (let i = 0; i < 5; i++) oval(b, i % 2 ? 0x9a744c : fur, [0, 0.02 - i * 0.125, 0.06], [0.165 - i * 0.02, 0.1, 0.15 - i * 0.018]);
  oval(b, fur, [0, 0.26, 0.08], [0.21, 0.24, 0.18]);
  oval(b, 0xe9d6b4, [0, 0.56, 0.1], [0.16, 0.14, 0.14]);
  for (let i = 0; i < 9; i++) { const a = PI * (i / 8); oval(b, 0xf0dfc0, [Math.cos(a) * 0.17, 0.44 - Math.sin(a) * 0.07, 0.1 + Math.sin(a) * 0.12], [0.04, 0.09, 0.045], [0.3 * Math.sin(a), 0, Math.cos(a) * 0.5]); }
  return done(b, 0, -0.12);
}

function bee() {
  const b = new Builder(), y = 0xffc928, blk = 0x33251c, wing = 0xd3ecf7;
  /* striped tail end: rings of one egg shape, lying along x */
  const n = 6;
  for (let i = 0; i < n; i++) b.add(new THREE.SphereGeometry(1, 20, 3, 0, PI * 2, PI * i / n, PI / n), i % 2 ? y : blk, { p: [-0.32, 0.5, 0], s: [0.33, 0.56, 0.33], r: [0, 0, PI / 2 + 0.12] });
  b.add(G.cone(0.045, 0.16, 8), blk, { p: [-0.92, 0.43, 0], r: [0, 0, PI / 2 + 0.12] });
  oval(b, 0xf0b01e, [0.24, 0.6, 0], [0.29, 0.29, 0.29]);
  oval(b, y, [0.6, 0.62, 0], [0.27, 0.28, 0.28]);
  for (const z of [-1, 1]) {
    eye(b, 0.74, 0.68, z * 0.2, 0.085, z > 0 ? 0.75 : PI - 0.75);
    b.add(G.tube([[0.68, 0.85, z * 0.09], [0.76, 1.05, z * 0.13], [0.92, 1.12, z * 0.16]], 0.022, 10, false, 5), blk);
    oval(b, blk, [0.92, 1.12, z * 0.16], [0.045, 0.045, 0.045]);
    [[0.4, 0.5], [0.24, 0.24], [0.08, -0.08]].forEach(([x, tx]) => {
      limb(b, [x, 0.4, z * 0.15], [(x + tx) / 2 + 0.03, 0.22, z * 0.27], 0.03, blk);
      limb(b, [(x + tx) / 2 + 0.03, 0.22, z * 0.27], [tx, 0.07, z * 0.25], 0.03, blk, 0.024);
    });
    /* two wings on each side */
    place(b, [0.22, 0.84, z * 0.1], [z * 0.5, 0, 0], (s) => {
      s.add(sph(1, 0.3), wing, { p: [-0.16, 0.36, 0], s: [0.21, 0.42, 0.025], r: [0, 0, 0.42] });
      s.add(sph(1, 0.3), 0xb9dcee, { p: [-0.38, 0.17, -z * 0.03], s: [0.14, 0.31, 0.022], r: [0, 0, 1.05] });
    });
  }
  return done(b, -0.5);
}

function goat() {
  const b = new Builder(), br = 0xa9683a, w = 0xfff4e2, hoof = 0x4a382c, horn = 0x8b7b68;
  oval(b, br, [-0.05, 0.86, 0], [0.55, 0.32, 0.28]);
  oval(b, w, [-0.12, 0.8, 0], [0.24, 0.335, 0.295]);
  oval(b, br, [0.32, 0.92, 0], [0.24, 0.29, 0.25]);
  limb(b, [0.36, 0.98, 0], [0.62, 1.32, 0], 0.18, br, 0.13);
  for (const z of [-1, 1]) {
    for (const x of [-0.42, 0.32]) {
      limb(b, [x, 0.72, z * 0.16], [x + (x < 0 ? -0.03 : 0.01), 0.36, z * 0.16], 0.115, br, 0.07);
      bar(b, [x + (x < 0 ? -0.03 : 0.01), 0.38, z * 0.16], [x + 0.01, 0.08, z * 0.16], 0.066, w, 0.058);
      b.add(G.cyl(0.062, 0.08, 0.12, 10), hoof, { p: [x + 0.02, 0.06, z * 0.16] });
    }
    b.add(G.tube([[0.64, 1.5, z * 0.07], [0.6, 1.72, z * 0.1], [0.46, 1.86, z * 0.15], [0.3, 1.87, z * 0.19]], 0.05, 14, false, 8), horn);
    limb(b, [0.3, 1.87, z * 0.19], [0.2, 1.82, z * 0.21], 0.05, horn, 0.038);
    stick(b, [0.2, 1.82, z * 0.21], [0.12, 1.74, z * 0.225], 0.038, horn, 0.018);
    place(b, [0.6, 1.43, z * 0.13], [z * 0.35, 0, 0], (s) => {
      oval(s, br, [-0.04, 0, z * 0.15], [0.085, 0.055, 0.18]);
      oval(s, 0xf0b9a0, [-0.015, 0.012, z * 0.16], [0.07, 0.035, 0.13]);
    });
    eye(b, 0.82, 1.47, z * 0.125, 0.058, z > 0 ? 0.5 : PI - 0.5);
    oval(b, hoof, [1.045, 1.31, z * 0.055], [0.022, 0.018, 0.02]);
  }
  oval(b, br, [0.76, 1.43, 0], [0.25, 0.165, 0.155], [0, 0, -0.38]);
  oval(b, w, [0.94, 1.31, 0], [0.13, 0.11, 0.115], [0, 0, -0.38]);
  stick(b, [0.89, 1.24, 0], [0.86, 1.02, 0], 0.08, w, 0.028);
  oval(b, br, [-0.62, 1.1, 0], [0.07, 0.17, 0.075], [0, 0, 0.5]);
  oval(b, w, [-0.68, 1.2, 0], [0.05, 0.09, 0.055], [0, 0, 0.5]);
  return done(b, -0.5);
}

function fish() { /* a river fish */
  const b = new Builder(), c = 0x5fa3b8, lo = 0xf4e3b8, fin = 0xef8a3c, dk = 0x3d7a90;
  b.add(sph(1, 1), lo, { p: [0, 0.5, 0], s: [0.72, 0.4, 0.2], top: c });
  b.add(G.slab([[0, -0.05], [-0.34, -0.36], [-0.27, 0], [-0.34, 0.36], [0, 0.05]], 0.06, 0.025), fin, { p: [-0.62, 0.5, 0] });
  b.add(G.slab([[-0.3, 0], [0.26, 0], [0.02, 0.2], [-0.32, 0.22]], 0.045, 0.02), fin, { p: [0, 0.85, 0] });
  b.add(G.slab([[-0.14, 0], [0.12, 0], [-0.12, -0.17]], 0.045, 0.02), fin, { p: [-0.12, 0.13, 0] });
  for (const z of [-1, 1]) {
    oval(b, 0xffffff, [0.46, 0.58, z * 0.145], [0.085, 0.085, 0.045]); oval(b, INK, [0.475, 0.58, z * 0.185], [0.05, 0.055, 0.02]); oval(b, 0xffffff, [0.492, 0.602, z * 0.2], [0.018, 0.018, 0.01]);
    b.add(G.slab([[0, 0.06], [-0.24, 0.12], [-0.2, -0.1]], 0.03, 0.015), fin, { p: [0.17, 0.44, z * 0.205], r: [0, z * 0.3, 0] });
    for (const [x, y] of [[0.12, 0.62], [-0.06, 0.66], [-0.24, 0.62], [0.02, 0.5], [-0.17, 0.5], [-0.36, 0.52]]) b.add(ring(0.062, 0.011, 10, PI), dk, { p: [x, y, z * 0.2 * Math.sqrt(Math.max(0.1, 1 - (x / 0.72) ** 2 - ((y - 0.5) / 0.4) ** 2)) + z * 0.004], r: [0, z > 0 ? 0 : PI, PI / 2 * (z > 0 ? 1 : 1)] });
    b.add(G.tube([[0.3, 0.72, z * 0.155], [0.255, 0.55, z * 0.188], [0.3, 0.36, z * 0.165]], 0.012, 10, false, 5), dk);
  }
  b.add(ring(0.06, 0.014, 10, PI * 0.8), INK, { p: [0.655, 0.46, 0.06], r: [0, 0.9, PI * 1.05] });
  return done(b, -0.18);
}

function cub() { /* a sun bear cub, from our own forest */
  const b = new Builder(), f = 0x3a2c28, m = 0xd9a469, p = 0xf5b84a;
  oval(b, f, [0, 0.45, -0.04], [0.42, 0.46, 0.38]); b.add(ring(0.17, 0.05, 18, PI), p, { p: [0, 0.64, 0.33], r: [-0.25, 0, PI] });
  for (const s of [-1, 1]) { limb(b, [s * 0.28, 0.18, 0.12], [s * 0.36, 0.1, 0.42], 0.14, f, 0.13); oval(b, m, [s * 0.37, 0.12, 0.54], [0.09, 0.1, 0.03]); limb(b, [s * 0.36, 0.66, 0.06], [s * 0.46, 0.36, 0.28], 0.115, f, 0.1); }
  oval(b, f, [0, 1.1, 0.04], [0.42, 0.37, 0.36]); oval(b, m, [0, 1.0, 0.33], [0.23, 0.17, 0.17]); oval(b, INK, [0, 1.07, 0.49], [0.085, 0.06, 0.05]); b.add(G.tube([[-0.08, 0.94, 0.47], [0, 0.91, 0.49], [0.08, 0.94, 0.47]], 0.014, 8, false, 5), INK);
  for (const s of [-1, 1]) { oval(b, f, [s * 0.33, 1.38, 0], [0.13, 0.13, 0.07]); oval(b, m, [s * 0.33, 1.38, 0.05], [0.075, 0.075, 0.04]); oval(b, PAL.white, [s * 0.17, 1.16, 0.335], [0.085, 0.095, 0.05]); eye(b, s * 0.165, 1.16, 0.375, 0.062, s * 0.25); oval(b, 0xe88a72, [s * 0.29, 1.01, 0.27], [0.05, 0.032, 0.03]); }
  return done(b);
}

function cat() {
  const b = new Builder(), fur = 0xf2a93b, dk = 0xb8661d, w = PAL.white;
  oval(b, fur, [0, 0.42, -0.05], [0.36, 0.45, 0.34]);
  oval(b, w, [0, 0.4, 0.2], [0.2, 0.3, 0.12]);
  for (const x of [-1, 1]) {
    limb(b, [x * 0.13, 0.4, 0.24], [x * 0.14, 0.07, 0.34], 0.085, fur);
    oval(b, w, [x * 0.14, 0.06, 0.38], [0.11, 0.07, 0.12]);
    oval(b, fur, [x * 0.3, 0.2, 0], [0.17, 0.2, 0.25]);
    place(b, [x * 0.27, 1.27, 0.02], [0, 0, -x * 0.3], (s) => {
      s.add(tri(0.32, 0.34), fur);
      s.add(tri(0.17, 0.2, 0.04), PAL.pink, { p: [0, 0.04, 0.085] });
    });
    eye(b, x * 0.18, 1.04, 0.43, 0.105, x * 0.25);
    for (const k of [-1, 1]) bar(b, [x * 0.2, 0.89 + k * 0.025, 0.49], [x * 0.53, 0.9 + k * 0.075, 0.45], 0.008, 0x8a5a32);
    oval(b, w, [x * 0.085, 0.86, 0.43], [0.12, 0.095, 0.09]);
  }
  oval(b, fur, [0, 1.02, 0.08], [0.48, 0.4, 0.4]);
  oval(b, PAL.pink, [0, 0.915, 0.525], [0.055, 0.04, 0.035]);
  for (const x of [-0.14, 0, 0.14]) oval(b, dk, [x * 0.9, 1.33, 0.355], [0.028, 0.1, 0.045], [-0.7, 0, 0]);
  const tail = [[0.1, 0.15, -0.35], [0.55, 0.18, -0.3], [0.68, 0.55, -0.2], [0.58, 0.86, -0.15], [0.72, 1.02, -0.12]];
  b.add(G.tube(tail, 0.095, 24), fur); oval(b, dk, tail[4], [0.11, 0.11, 0.11]);
  for (const y of [0.45, 0.62]) b.add(ring(0.335, 0.028, 24, PI * 0.5), dk, { p: [0, y, -0.05], r: [PI / 2, 0, -PI * 0.25 - PI / 2] });
  return done(b, -0.22);
}

function bat() {
  const b = new Builder(), fur = 0x6b4a8e, wing = 0x4a3168, bone = 0x8a62b5;
  for (const x of [-1, 1]) {
    const pts = [[0.18, 0.2], [0.5, 0.55], [1.08, 0.5], [0.96, 0.2], [0.93, -0.15], [0.76, 0.02], [0.62, -0.28], [0.46, -0.04], [0.24, -0.22]];
    b.add(G.slab(pts.map(q => [q[0] * x, q[1]]), 0.07, 0.015), wing, { p: [0, 0.75, -0.05] });
    bar(b, [x * 0.2, 0.95, 0], [x * 0.52, 1.3, 0], 0.04, bone);
    bar(b, [x * 0.52, 1.3, 0], [x * 1.07, 1.25, 0], 0.04, bone, 0.022);
    bar(b, [x * 0.52, 1.3, 0.01], [x * 0.62, 0.49, 0.01], 0.022, bone);
    bar(b, [x * 0.52, 1.3, 0.01], [x * 0.93, 0.62, 0.01], 0.022, bone);
    place(b, [x * 0.24, 1.12, 0.05], [0, 0, -x * 0.38], (s) => {
      s.add(tri(0.28, 0.45), fur);
      s.add(tri(0.14, 0.27, 0.04), PAL.pink, { p: [0, 0.05, 0.085] });
    });
    eye(b, x * 0.14, 1.0, 0.33, 0.1, x * 0.2);
    b.add(G.cone(0.035, 0.09, 8), PAL.white, { p: [x * 0.065, 0.79, 0.355], r: [PI, 0, 0] });
    limb(b, [x * 0.13, 0.45, 0.02], [x * 0.14, 0.28, 0.06], 0.055, wing);
  }
  oval(b, fur, [0, 0.66, 0], [0.27, 0.32, 0.24]);
  oval(b, 0xb596d3, [0, 0.62, 0.18], [0.16, 0.2, 0.09]);
  oval(b, fur, [0, 0.98, 0.05], [0.38, 0.32, 0.31]);
  oval(b, PAL.pink, [0, 0.89, 0.36], [0.06, 0.045, 0.04]);
  b.add(ring(0.085, 0.018, 12, PI), INK, { p: [0, 0.855, 0.34], r: [0, 0, PI] });
  return done(b);
}

function bug() {
  const b = new Builder(), red = 0xe23b2e;
  b.add(new THREE.SphereGeometry(0.6, 26, 10, 0, PI * 2, 0, PI / 2), red, { p: [0, 0.25, -0.1], s: [1, 0.85, 1.1] });
  oval(b, INK, [0, 0.26, -0.1], [0.56, 0.09, 0.62]);
  const top = (x, z) => 0.25 + 0.51 * Math.sqrt(Math.max(0, 1 - (x / 0.6) ** 2 - ((z + 0.1) / 0.66) ** 2));
  const seam = []; for (let i = 0; i <= 10; i++) { const z = -0.76 + i * 0.13; seam.push([0, top(0, z) + 0.005, z]); }
  b.add(G.tube(seam, 0.022, 18, false, 6), INK);
  for (const x of [-1, 1]) for (const [px, pz, r] of [[0.26, 0.2, 0.11], [0.4, -0.18, 0.12], [0.2, -0.46, 0.11]]) {
    const n = new THREE.Vector3(px / 0.36, (top(px, pz) - 0.25) / (0.51 * 0.51), (pz + 0.1) / 0.4356).normalize();
    n.x *= x;
    const q = new THREE.Quaternion().setFromUnitVectors(UP, n);
    const m = new THREE.Matrix4().compose(V([x * px, top(px, pz), pz]), q, V([1, 1, 1]));
    b.add(sph(r), INK, { s: [1, 0.22, 1], m });
  }
  oval(b, INK, [0, 0.42, 0.55], [0.34, 0.28, 0.24]);
  for (const x of [-1, 1]) {
    oval(b, PAL.white, [x * 0.14, 0.49, 0.755], [0.11, 0.125, 0.05], [0, x * 0.3, 0]);
    eye(b, x * 0.135, 0.48, 0.8, 0.075, x * 0.3);
    b.add(G.tube([[x * 0.12, 0.65, 0.57], [x * 0.2, 0.92, 0.62], [x * 0.36, 1.0, 0.68]], 0.025, 14), INK);
    b.add(sph(0.06), INK, { p: [x * 0.36, 1.0, 0.68] });
    for (const [z, dz] of [[0.25, 0.25], [-0.1, 0], [-0.45, -0.22]]) {
      limb(b, [x * 0.45, 0.25, z], [x * 0.73, 0.2, z + dz * 0.6], 0.045, INK);
      limb(b, [x * 0.73, 0.2, z + dz * 0.6], [x * 0.84, 0.035, z + dz], 0.04, INK);
    }
  }
  b.add(ring(0.09, 0.018, 12, PI), PAL.white, { p: [0, 0.35, 0.79], r: [0, 0, PI] });
  return done(b, -0.3, 0.3);
}
/* ---- rabbit, monkey and cow: made for the players ---- */
function rabbit() {
  const b = new Builder(), fur = 0xfff6ea, sh = 0xe9d9c6, pk = 0xf3a9ae;
  oval(b, fur, [0, 0.4, -0.06], [0.37, 0.42, 0.35]); oval(b, 0xffffff, [0, 0.38, 0.17], [0.23, 0.29, 0.14]);
  oval(b, 0xffffff, [0.05, 0.22, -0.43], [0.16, 0.16, 0.15]);
  for (const x of [-1, 1]) {
    place(b, [x * 0.18, 1.3, 0], [-0.1, 0, -x * 0.16], (s) => { oval(s, fur, [0, 0.33, 0], [0.13, 0.42, 0.085]); oval(s, pk, [0, 0.33, 0.055], [0.07, 0.32, 0.045]); });
    limb(b, [x * 0.15, 0.46, 0.24], [x * 0.12, 0.2, 0.4], 0.08, fur, 0.075);
    oval(b, fur, [x * 0.28, 0.2, 0.04], [0.17, 0.2, 0.25]); oval(b, sh, [x * 0.24, 0.07, 0.33], [0.13, 0.075, 0.2]);
    eye(b, x * 0.18, 1.04, 0.41, 0.1, x * 0.28); oval(b, pk, [x * 0.31, 0.9, 0.345], [0.075, 0.05, 0.03], [0, x * 0.75, 0]);
    oval(b, 0xffffff, [x * 0.08, 0.88, 0.43], [0.11, 0.09, 0.08]);
  }
  oval(b, fur, [0, 1.0, 0.07], [0.43, 0.38, 0.38]); oval(b, 0xe0757c, [0, 0.95, 0.515], [0.055, 0.04, 0.035]);
  b.add(G.rbox(0.11, 0.12, 0.04, 0.015), 0xffffff, { p: [0, 0.8, 0.47] }); bar(b, [0, 0.855, 0.495], [0, 0.745, 0.495], 0.008, 0xb9a48c);
  return done(b, -0.18);
}
function monkey() {
  const b = new Builder(), fur = 0x9a633c, dk = 0x7a4a2a, sk = 0xf3cfa0;
  oval(b, fur, [0, 0.42, -0.05], [0.33, 0.42, 0.31]); oval(b, sk, [0, 0.4, 0.16], [0.21, 0.29, 0.13]);
  for (const x of [-1, 1]) {
    oval(b, fur, [x * 0.46, 1.04, 0.02], [0.15, 0.17, 0.08]); oval(b, sk, [x * 0.47, 1.04, 0.065], [0.09, 0.11, 0.05]);
    limb(b, [x * 0.28, 0.62, 0.02], [x * 0.5, 0.4, 0.14], 0.085, fur, 0.075); limb(b, [x * 0.5, 0.4, 0.14], [x * 0.36, 0.24, 0.36], 0.075, fur, 0.06); oval(b, sk, [x * 0.34, 0.22, 0.39], [0.08, 0.075, 0.08]);
    limb(b, [x * 0.18, 0.2, 0.05], [x * 0.38, 0.2, 0.3], 0.11, fur, 0.09); oval(b, sk, [x * 0.38, 0.08, 0.4], [0.11, 0.075, 0.17]);
    oval(b, sk, [x * 0.13, 1.09, 0.3], [0.2, 0.2, 0.15]); eye(b, x * 0.145, 1.09, 0.425, 0.088, x * 0.2);
    oval(b, dk, [x * 0.15, 1.24, 0.395], [0.08, 0.02, 0.03], [0, 0, -x * 0.12]); oval(b, dk, [x * 0.035, 0.955, 0.52], [0.018, 0.013, 0.012]);
  }
  oval(b, fur, [0, 1.05, 0.04], [0.42, 0.39, 0.37]); oval(b, sk, [0, 0.88, 0.32], [0.24, 0.16, 0.18]);
  b.add(G.tube([-1, -0.5, 0, 0.5, 1].map(t => onOval([0, 0.88, 0.32], [0.24, 0.16, 0.18], t * 0.13, 0.835 + 0.045 * t * t, 0.004)), 0.014, 14, false, 5), 0x6b2f1c);
  for (const [x, a] of [[-0.06, 0.4], [0, 0], [0.06, -0.4]]) oval(b, dk, [x, 1.44, 0.06], [0.03, 0.09, 0.04], [0, 0, a]);
  b.add(G.tube([[0.1, 0.14, -0.3], [0.5, 0.12, -0.34], [0.74, 0.42, -0.26], [0.66, 0.74, -0.2], [0.48, 0.72, -0.18], [0.5, 0.56, -0.18]], 0.05, 30), fur);
  return done(b, -0.2);
}
function cow() {
  const b = new Builder(), w = 0xfffaf0, bl = 0x453a33, pk = 0xf2ae9f, hoof = 0x5b4636, horn = 0xeedcae;
  const bc = [0, 0.5, -0.12], bs = [0.42, 0.42, 0.42]; oval(b, w, bc, bs); oval(b, bl, [0.27, 0.6, -0.1], [0.19, 0.23, 0.29]); oval(b, bl, [-0.28, 0.42, -0.2], [0.17, 0.17, 0.24]);
  for (const x of [-1, 1]) {
    limb(b, [x * 0.2, 0.42, 0.18], [x * 0.21, 0.13, 0.3], 0.115, w, 0.095); b.add(G.cyl(0.1, 0.115, 0.12, 12), hoof, { p: [x * 0.21, 0.06, 0.31] });
    oval(b, x > 0 ? w : bl, [x * 0.36, 0.2, 0.05], [0.16, 0.19, 0.25]); b.add(G.cyl(0.1, 0.12, 0.12, 12), hoof, { p: [x * 0.4, 0.06, 0.24] });
    b.add(G.tube([[x * 0.2, 1.33, 0], [x * 0.31, 1.44, 0], [x * 0.32, 1.6, 0.03]], 0.055, 10, false, 8), horn); oval(b, horn, [x * 0.32, 1.61, 0.03], [0.04, 0.06, 0.04]);
    place(b, [x * 0.4, 1.17, 0], [0, 0, -x * 0.22], (s) => { oval(s, x > 0 ? bl : w, [x * 0.14, 0, 0], [0.2, 0.1, 0.07]); oval(s, pk, [x * 0.14, 0, 0.045], [0.13, 0.055, 0.035]); });
    eye(b, x * 0.18, 1.13, 0.395, 0.09, x * 0.25); oval(b, 0xb9685e, [x * 0.1, 0.87, 0.605], [0.034, 0.042, 0.02]);
  }
  oval(b, w, [0, 1.08, 0.05], [0.39, 0.38, 0.36]); oval(b, bl, [0.2, 1.2, 0.12], [0.2, 0.25, 0.27], [0, 0, -0.2]); oval(b, pk, [0, 0.85, 0.33], [0.3, 0.2, 0.28]);
  b.add(G.tube([-1, -0.5, 0, 0.5, 1].map(t => onOval([0, 0.85, 0.33], [0.3, 0.2, 0.28], t * 0.13, 0.765 + 0.03 * t * t, 0.004)), 0.014, 12, false, 5), 0x9c4c44);
  oval(b, PAL.red, [0, 0.72, 0.06], [0.3, 0.06, 0.28]); b.add(G.cyl(0.05, 0.095, 0.15, 12), PAL.yellow, { p: [0, 0.6, 0.35] }); oval(b, 0x8a5a20, [0, 0.52, 0.35], [0.035, 0.035, 0.035]);
  b.add(G.tube([[0.1, 0.45, -0.52], [0.42, 0.36, -0.52], [0.6, 0.6, -0.42]], 0.035, 16, false, 6), w); oval(b, bl, [0.62, 0.66, -0.4], [0.07, 0.12, 0.07]);
  return done(b, -0.2);
}

export const MAKERS = { cat, frog, cub, duck, chick, goat, fish, crab, bee, bug, bat, moth, rabbit, monkey, cow };
/* sitting on y = 0, in the middle, largest side 1. A new copy each time; the shape is made once */
const made = {};
export function animal(k) {
  if (!made[k]) { const m = softEdge(MAKERS[k]()), box = new THREE.Box3().setFromObject(m, true), c = box.getCenter(new THREE.Vector3()); m.position.set(-c.x, -box.min.y, -c.z); const g = new THREE.Group(); g.add(m); made[k] = g; }
  return made[k].clone();
}
