/* who-art.js — the drawing tools of the players' screen: a copy of art.js, so every game has the same one (see who.js) */
/* art.js — shared look for the whole game.
   One shading model (3-step toon), one outline rule (dark warm hull), one palette.
   Models are built from plain geometry, coloured per vertex and merged,
   so a whole prop costs one draw call plus one for its outline. */
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

export const PAL = {
  outline: 0x3a2413,
  skin: 0xd6996a, skinDark: 0xb0714a, hair: 0x33241c, hairLight: 0x4a372b,
  bark: 0xb9803f, barkDark: 0x8f5d2a, barkLight: 0xd3a05c,
  leaf: 0x5f9a3a, leafDark: 0x3f7230, leafLight: 0x9cc653,
  bamboo: 0xd0a55a, bambooDark: 0xa27a38, bambooLight: 0xe9cb86,
  rope: 0xa9814b, stone: 0x9b9a90, stoneDark: 0x75756e, stoneLight: 0xbdbbae,
  soil: 0x9a6a42, soilDark: 0x7a5232, sand: 0xd9bd86,
  grass: 0x86b24a, grassDark: 0x5f9038,
  white: 0xfffaf0, cream: 0xf6e6c2, black: 0x2a211c,
  red: 0xd9503c, orange: 0xec8a34, yellow: 0xf5c63c, green: 0x5aa748,
  blue: 0x3f88c5, sky: 0x8fd0e6, purple: 0x8a62b5, pink: 0xf0a0a8,
  metal: 0xb4bcc2, metalDark: 0x7f8a92,
};

/* ---- toon ramp ---- */
const ramp = new THREE.DataTexture(new Uint8Array([150, 205, 255, 255]), 4, 1, THREE.RedFormat);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
export const RAMP = ramp;

/* One shared material for every vertex-coloured model */
export const toonVC = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp });
export const toonVC2 = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp, side: THREE.DoubleSide });
export const toon = (color, opts = {}) => new THREE.MeshToonMaterial({ color, gradientMap: ramp, ...opts });

/* ---- outline: the same mesh, pushed out along its normals, drawn inside-out ---- */
/* the teacher chose no dark outlines on the 3D things; true brings them back */
export const OUTLINE = false;
const hullCache = new Map();
export function hullMaterial(width = 0.02, color = PAL.outline, own = false) { /* own = the thing's own colours, darkened by color */
  const k = width + '_' + color + own;
  if (!hullCache.has(k)) {
    const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide, vertexColors: own });
    m.onBeforeCompile = (s) => {
      s.uniforms.uW = { value: width };
      s.vertexShader = 'uniform float uW;\nattribute vec3 hullN;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + hullN * uW;');
    };
    m.customProgramCacheKey = () => 'hull';
    hullCache.set(k, m);
  }
  return hullCache.get(k);
}
/* smooth normals for the hull, so hard-edged boxes do not crack open */
function addHullNormals(geo) {
  const p = geo.attributes.position, n = geo.attributes.normal, map = new Map();
  const key = (i) => `${Math.round(p.getX(i) * 500)},${Math.round(p.getY(i) * 500)},${Math.round(p.getZ(i) * 500)}`;
  for (let i = 0; i < p.count; i++) {
    const k = key(i), v = map.get(k) || [0, 0, 0];
    v[0] += n.getX(i); v[1] += n.getY(i); v[2] += n.getZ(i); map.set(k, v);
  }
  const out = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const v = map.get(key(i)), l = Math.hypot(...v) || 1;
    out[i * 3] = v[0] / l; out[i * 3 + 1] = v[1] / l; out[i * 3 + 2] = v[2] / l;
  }
  geo.setAttribute('hullN', new THREE.BufferAttribute(out, 3));
}

/* ---- Builder: add coloured, placed parts, then bake to one mesh ----
   const b = new Builder();
   b.add(new THREE.BoxGeometry(1,1,1), PAL.red, { p:[x,y,z], r:[rx,ry,rz], s:[sx,sy,sz] | number, top: 0xhex });
   const mesh = b.build({ outline: 0.02 });                                        */
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color(), _c2 = new THREE.Color();
export class Builder {
  constructor() { this.parts = []; }
  add(geo, color = 0xffffff, { p = [0, 0, 0], r = [0, 0, 0], s = 1, top = null, m = null, flat = false, paint = null } = {}) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    _s.set(...(typeof s === 'number' ? [s, s, s] : s));
    _m.compose(_p.set(...p), _q.setFromEuler(_e.set(...r)), _s);
    if (m) _m.premultiply(m);
    g.applyMatrix4(_m);
    if (flat) g.computeVertexNormals();
    const n = g.attributes.position.count, col = new Float32Array(n * 3);
    _c.set(color);
    if (top != null) { _c2.set(top); g.computeBoundingBox(); }
    for (let i = 0; i < n; i++) {
      let c = _c;
      if (top != null) { const { min, max } = g.boundingBox; c = _c.clone().lerp(_c2, (g.attributes.position.getY(i) - min.y) / (max.y - min.y || 1)); }
      if (paint) c = _c2.set(paint(g.attributes.position.getX(i), g.attributes.position.getY(i), g.attributes.position.getZ(i)));
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.parts.push(g);
    return this;
  }
  geometry() { const g = mergeGeometries(this.parts); this.parts.forEach(x => x.dispose()); return g; }
  build({ outline = 0.02, shadow = true, material = toonVC, outlineColor } = {}) {
    const geo = this.geometry();
    const mesh = new THREE.Mesh(geo, material);
    mesh.castShadow = shadow; mesh.receiveShadow = shadow;
    if (outline) {
      mesh.userData.hull = outline; /* a whole thing: softEdge, people.js and the glow look for this */
      if (OUTLINE || outlineColor) { addHullNormals(geo); const h = new THREE.Mesh(geo, hullMaterial(outline, outlineColor)); h.raycast = () => {}; mesh.add(h); }
    }
    return mesh;
  }
}
/* characters and things to tap: a thin edge in a darker shade of their own colours, so they do not melt into the ground behind them */
const EDGE = 0x8a6d5e;
export function softEdge(root, wide = 1) {
  const all = []; if (!OUTLINE) root.traverse(o => { if (o.isMesh && o.userData.hull && !o.userData.edge) all.push(o); });
  for (const o of all) {
    o.userData.edge = true;
    if (!o.geometry.attributes.hullN) addHullNormals(o.geometry);
    const h = new THREE.Mesh(o.geometry, hullMaterial(+(o.userData.hull * wide).toFixed(4), EDGE, true)); h.raycast = () => {}; o.add(h);
  }
  return root;
}
export { addHullNormals, mergeGeometries, mergeVertices };

/* ---- small shape helpers ---- */
export const G = {
  box: (w, h, d) => new THREE.BoxGeometry(w, h, d),
  /* box with soft bevelled edges */
  rbox: (w, h, d, r = 0.08) => {
    const sh = new THREE.Shape(), x = -w / 2 + r, y = -h / 2 + r, W = w - 2 * r, H = h - 2 * r;
    sh.moveTo(x, y); sh.lineTo(x + W, y); sh.lineTo(x + W, y + H); sh.lineTo(x, y + H); sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(0.001, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 3 });
    g.translate(0, 0, -(d - 2 * r) / 2); return g;
  },
  ball: (r = 1, detail = 16) => new THREE.SphereGeometry(r, detail, Math.max(4, detail * 0.7 | 0)),
  rock: (r = 1, seed = 1, d = 1) => { const g = new THREE.IcosahedronGeometry(r, d), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const k = 0.82 + 0.3 * hash3(p.getX(i) + seed, p.getY(i), p.getZ(i)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); } g.computeVertexNormals(); return g; },
  cyl: (rt, rb, h, seg = 16) => new THREE.CylinderGeometry(rt, rb, h, seg),
  cone: (r, h, seg = 16) => new THREE.ConeGeometry(r, h, seg),
  torus: (R, r, seg = 24, arc = Math.PI * 2) => new THREE.TorusGeometry(R, r, 8, seg, arc),
  capsule: (r, len, seg = 12) => new THREE.CapsuleGeometry(r, len, 6, seg),
  /* turned shape from [radius, y] pairs, bottom to top */
  lathe: (pts, seg = 20) => new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(q[0], q[1])), seg),
  /* bent rod through [x,y,z] points */
  tube: (pts, r = 0.05, seg = 24, closed = false, rad = 8) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(...q)), closed), seg, r, rad, closed),
  /* flat shape from [x,y] outline, given thickness, centred in z */
  slab: (pts, depth = 0.1, bevel = 0) => {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(q => new THREE.Vector2(q[0], q[1]))), { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2 });
    g.translate(0, 0, -depth / 2); return g;
  },
};

/* ---- random and noise, always the same world ---- */
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export function hash3(x, y, z) { const s = Math.sin(Math.round(x * 97) * 12.9898 + Math.round(y * 97) * 78.233 + Math.round(z * 97) * 37.719) * 43758.5453; return s - Math.floor(s); }
export function noise2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const h = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
  return (h(xi, yi) * (1 - u) + h(xi + 1, yi) * u) * (1 - v) + (h(xi, yi + 1) * (1 - u) + h(xi + 1, yi + 1) * u) * v;
}
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

export function canvasTex(w, h, draw, { repeat = null, srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
export const css = (hex) => '#' + new THREE.Color(hex).getHexString();
