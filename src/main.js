/* main.js — walk along the house, look into each window, open a game. */
import * as THREE from 'three';
import { clamp, lerp } from './art.js';
import { GAMES, SUBJECTS } from './games.js';
import { ICON } from './icons.js';
import { find, address } from './links.js';
import { play, stop, isPlaying, backInGame } from './player.js';
import { backButton, byFinger } from './back.js';
import { screen } from './screen.js';
import './install.js';
import { buildHouse, menuLogo, GAP, WIN } from './house.js';
import { makeKancil } from './kancil.js';
import * as W from './who.js';
import * as A from './audio.js';
const $ = (s) => document.querySelector(s), TEST = location.search.includes('test');
const canvas = $('#view'), renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 0.1, 400), FOV = Math.tan(16 * Math.PI / 180);
let dpr = Math.min(window.devicePixelRatio || 1, 1.75), now = 0, at = 0, pos = 0, vel = 0, dist = 14, eye = 3, drag = null, opening = 0, house, last = 0, slow = 0, frames = 0;

/* ---- what is remembered on this device ---- */
const read = (k, d) => { try { return JSON.parse(localStorage.getItem('all-games-' + k)) ?? d; } catch (e) { return d; } }, save = (k, v) => { try { localStorage.setItem('all-games-' + k, JSON.stringify(v)); } catch (e) { /* storage closed */ } };
const ALL = [...new Set(GAMES.flatMap(g => g.subjects))]; let hidden = read('hidden', []).filter?.(n => ALL.includes(n)) || []; if (hidden.length >= ALL.length) hidden = []; /* hidden, not shown: so a new subject is on by itself */
let list = GAMES.filter(g => g.subjects.some(n => !hidden.includes(n))), musicOn = read('music', true) !== false, board = null; const last1 = () => list.length - 1;
at = pos = 0; /* always open at the first game (the teacher's choice) */ A.setMusic(musicOn);

/* ---- buttons ---- */
const ui = $('#ui'); ui.classList.add('intro'); ui.innerHTML = `<div class="hand bye">${ICON.hand}</div>
<div class="corner l"><button class="small subj" aria-label="Subjects"><i>${ICON.list}</i><span>Subjects</span></button></div><div class="corner r"><button class="small install" hidden aria-label="Install"><i>${ICON.install}</i><span>Install</span></button><button class="small screen"><i></i></button><button class="small tune" aria-label="Music"><i></i></button></div>
<button class="top" aria-label="First screen"></button>
<div class="hello"><button class="me" aria-label="Who is playing?"></button><div class="row"><button class="go start"><i>${ICON.play}</i>Start</button><button class="notme">Not me</button></div></div>
<div class="foot"><div class="dots"></div><div class="row"><button class="arrow left" aria-label="Back one"><i>${ICON.next}</i></button><button class="go"><i>${ICON.play}</i>Play</button><button class="arrow right" aria-label="Next one"><i>${ICON.next}</i></button></div></div>`;
/* the swipe hand comes only after a while with no touch, and leaves at the first touch */
let quiet = 0; const HAND = 8, hand = $('.hand'), bye = () => { quiet = 0; hand.classList.add('bye'); }, tune = () => { $('.tune i').innerHTML = ICON[musicOn ? 'music' : 'nomusic']; };
function show() { $('.dots').innerHTML = list.length > 1 ? list.map((_, i) => `<b class="${i === at ? 'on' : ''}"></b>`).join('') : ''; $('.left').classList.toggle('none', at === 0); $('.right').classList.toggle('none', at === last1()); $('.foot .go').setAttribute('aria-label', 'Play ' + list[at].name); if (list.length < 2) bye(); }
function go(i) { if (opening || board || busy) return; i = clamp(i, 0, last1()); if (i !== at) { at = i; A.fx('small'); bye(); } show(); }
let target = '';
/* ---- first screen: the name of the menu, up in the sky. Start brings the camera down to the house, and the name stays above it. A tap on the name goes up again ---- */
let intro = 1, going = 0, room = 0.7, name3 = null; const NAME_H = 1.55, start = $('.start');
const hello = $('.hello');
function greet() { const p = W.now(); hello.classList.toggle('known', !!p); $('.me').innerHTML = p ? `${W.face(p)}<p>Hi, ${p.name}!</p>` : ''; measure(); }
/* the part of the screen above the picture and the buttons is for the name */
function measure() { const p = $('.me p'); room = clamp((hello.getBoundingClientRect().top + Math.min(0, p ? p.offsetTop : 0)) / innerHeight, 0.2, 0.9); }
W.setup({ sound: (k) => { A.start(); A.fx(k === 'yes' ? 'yes' : k === 'no' ? 'small' : 'tap'); }, changed: greet, prizes: GAMES.map(g => ({ name: g.name, web: g.web, icon: window.PICTURES[g.id].icon })) }); greet();
W.chip(ui);
function begin() { if (going || !intro) return; A.start(); W.need(down); }
function down() { if (going || !intro) return; going = 1; A.fx('yes'); hello.classList.add('gone'); start.disabled = true; kancil.userData.hop = 0; }
function arrive() { going = 0; quiet = 0; if (!intro) { busy = false; ui.classList.remove('intro'); } else { hello.classList.remove('gone'); start.disabled = false; } }
function up() { if (going || intro || opening || board || busy || drag) return; A.start(); A.fx('tap'); bye(); busy = true; going = -1; ui.classList.add('intro'); measure(); }
async function open() {
  if (opening || board || busy) return; target = address(list[at]); if (!target) { busy = true; target = await find(list[at]); busy = false; if (!target) return missing(); }
  opening = 0.001; bye(); A.fx('in'); A.setMusic(false, 0.3); ui.classList.add('off'); kancil.userData.hop = 0.8;
}
function missing() { /* the game is not next to the menu */
  A.fx('small'); board = document.createElement('div'); board.className = 'board'; board.innerHTML = `<div class="plank" role="alertdialog" aria-label="This game is not here yet"><h2>${list[at].name}</h2><p>This game is not here yet.</p><button class="go ok"><i>${ICON.ok}</i>OK</button></div>`; ui.append(board);
  const shut = () => { if (!board) return; A.fx('tap'); board.remove(); board = null; }; board.querySelector('.ok').addEventListener('click', shut); board.addEventListener('click', (e) => { if (e.target === board) shut(); });
}
const press = (q, f) => $(q).addEventListener('click', () => { A.start(); f(); }); press('.left', () => go(at - 1)); press('.right', () => go(at + 1)); press('.top', up); for (const q of ['.notme', '.me']) press(q, () => { if (going || !intro) return; A.fx('tap'); W.choose(); }); press('.foot .go', open); start.addEventListener('click', begin);
press('.tune', () => { musicOn = !musicOn; save('music', musicOn); A.setMusic(musicOn); tune(); }); press('.subj', () => { if (!opening && !busy) subjects(); }); tune(); screen($('.screen'));

/* ---- choose the subjects ---- */
function subjects() {
  if (board) return; A.fx('tap'); bye(); const on = new Set(ALL.filter(n => !hidden.includes(n))); board = document.createElement('div'); board.className = 'board';
  board.innerHTML = `<div class="plank" role="dialog" aria-label="Subjects"><h2>Subjects</h2><div class="cards">${ALL.map(n => `<button class="card" data-n="${n}" style="--c:#${new THREE.Color(SUBJECTS[n] ?? 0x6fa544).getHexString()}"><i class="tick">${ICON.ok}</i><b>${n}</b><small>${((k) => k + (k > 1 ? ' games' : ' game'))(GAMES.filter(g => g.subjects.includes(n)).length)}</small></button>`).join('')}</div><button class="go ok"><i>${ICON.ok}</i>OK</button></div>`; ui.append(board);
  const mark = () => board.querySelectorAll('.card').forEach(b => { b.classList.toggle('on', on.has(b.dataset.n)); b.setAttribute('aria-pressed', on.has(b.dataset.n)); }); mark();
  board.querySelectorAll('.card').forEach(b => b.addEventListener('click', () => { const n = b.dataset.n; if (on.has(n) && on.size === 1) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return A.fx('small'); } /* one must stay */ on.has(n) ? on.delete(n) : on.add(n); A.fx('tap'); mark(); }));
  const shut = () => { if (!board) return; board.remove(); board = null; const h = ALL.filter(n => !on.has(n)); if (h.join() !== hidden.join()) { hidden = h; save('hidden', hidden); A.fx('yes'); again(); } else A.fx('tap'); };
  board.querySelector('.ok').addEventListener('click', shut); board.addEventListener('click', (e) => { if (e.target === board) shut(); });
}

/* ---- the phone's Back button: in a game, one page back. In the menu, first ask ---- */
const asking = () => !!board && board.classList.contains('bye-bye');
function askLeave() {
  A.fx('small'); bye(); board = document.createElement('div'); board.className = 'board bye-bye'; const b = board;
  b.innerHTML = `<div class="plank" role="alertdialog" aria-label="Stop playing?"><h2>Stop playing?</h2><p hidden></p><div class="row"><button class="out" data-leave><i>${ICON.leave}</i>Leave</button><button class="go stay"><i>${ICON.play}</i>Play</button></div></div>`; ui.append(b);
  const stay = () => { if (board !== b) return; A.fx('tap'); b.remove(); board = null; }; b.querySelector('.stay').addEventListener('click', stay); b.addEventListener('click', (e) => { if (e.target === b) stay(); });
  b.querySelector('.out').addEventListener('click', () => { A.fx('tap'); leaveMenu(b); });
}
/* the app closes by itself. A web page may not close itself: go to the page before, or say what to do */
function leaveMenu(b) {
  if (window.hubBack) { location.href = 'leave'; return; } A.setMusic(false, 0.3); window.close(); history.back();
  setTimeout(() => { if (board !== b) return; const p = b.querySelector('p'); p.textContent = byFinger ? 'Press Back one more time.' : 'You can close this page now.'; p.hidden = false; b.querySelector('.out').hidden = true; b.querySelector('.stay').addEventListener('click', () => A.setMusic(musicOn)); }, 600);
}
backButton({ first: asking, back() { const q = document.querySelector('.who-is [data-back]'); if (q) return q.click(); if (isPlaying()) return leaving && !awake ? backInGame() : undefined; if (asking()) return window.hubBack && leaveMenu(board); if (board) return board.querySelector('.ok').click(); if (!opening && !going) askLeave(); } });
let busy = true; /* until the first screen is left */ const wait = (ms) => new Promise(r => setTimeout(r, ms));
async function again() { /* build the house again, behind a soft curtain */
  busy = true; drag = null; $('#fade').classList.add('on'); await wait(TEST ? 0 : 320); const was = list[at].id; film.stop(); list = GAMES.filter(g => g.subjects.some(n => !hidden.includes(n))); const old = house, fresh = await buildHouse(scene, list); old.gone(); house = fresh;
  at = pos = Math.max(0, list.findIndex(g => g.id === was)); vel = 0; kancil.position.x = at * GAP + 1.68; show(); resize(); busy = false; $('#fade').classList.remove('on');
}

/* ---- the film in the middle window: real scenes from the game, one after another ---- */
const film = (() => {
  const v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.disablePictureInPicture = true; const urls = {}; let tex = null, id = null, win = null, k = 0, ok = false, turn = 0;
  const url = (n) => urls[n] ??= URL.createObjectURL(new Blob([Uint8Array.from(atob(window.FILMS[n]), c => c.charCodeAt(0))], { type: 'video/webm' })); v.addEventListener('timeupdate', () => { if (v.currentTime > 0) ok = true; });
  const off = () => { if (win) win.mov.visible = false; win = null; id = null; k = 0; ok = false; v.pause(); };
  return { v, stop: off, get id() { return id; }, get showing() { return k; }, tick(dt) {
    const want = window.FILMS && house.wins[at], here = win && win === want && Math.abs(at - pos) < 0.6;
    if (win) { k = clamp(k + (here && ok ? dt : -dt) / 0.3); win.mov.material.opacity = k; win.mov.visible = k > 0; if (win !== want && k === 0) off(); }
    if (!win && want && !drag && Math.abs(at - pos) < 0.08 && !opening && !intro && window.FILMS[want.id]) { win = want; id = want.id; ok = false; const me = ++turn; v.src = url(id); if (tex) tex.dispose(); tex = new THREE.VideoTexture(v); tex.colorSpace = THREE.SRGBColorSpace; win.mov.material.map = tex; win.mov.material.needsUpdate = true; v.play().catch(() => { if (me === turn) ok = false; }); }
  } };
})();
document.addEventListener('visibilitychange', () => { if (!document.hidden && awake && film.id) film.v.play().catch(() => {}); });
addEventListener('keydown', e => { if (e.repeat || W.isOpen()) return; if (e.key === 'ArrowLeft') go(at - 1); else if (e.key === 'ArrowRight') go(at + 1); else if (e.key === 'Escape' && board) board.querySelector('.ok, .stay').click(); else if (e.key === 'Enter' && !board && e.target.tagName !== 'BUTTON') intro ? begin() : open(); });
for (const e of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(e, bye, { capture: true, passive: true });
let wheel = 0; addEventListener('wheel', e => { const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if (Math.abs(d) < 8 || performance.now() - wheel < 420) return; wheel = performance.now(); go(at + Math.sign(d)); }, { passive: true });

/* ---- swipe: the house follows the finger ---- */
const perPx = () => 2 * dist * FOV * cam.aspect / innerWidth / GAP;
canvas.addEventListener('pointerdown', e => { if (drag || opening || board || busy) return; A.start(); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, from: pos, t: performance.now(), far: 0, v: 0, px: e.clientX, pt: performance.now() }; try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* made-up pointer */ } canvas.classList.add('drag'); });
canvas.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const t = performance.now(), dx = e.clientX - drag.x; drag.far = Math.max(drag.far, Math.hypot(dx, e.clientY - drag.y)); if (t > drag.pt) { drag.v = lerp(drag.v, (e.clientX - drag.px) / (t - drag.pt), 0.5); drag.px = e.clientX; drag.pt = t; } if (drag.far > 8) { let p = drag.from - dx * perPx(); if (p < 0) p *= 0.3; if (p > last1()) p = last1() + (p - last1()) * 0.3; pos = p; vel = 0; } });
const drop = (e) => {
  if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; canvas.classList.remove('drag'); if (opening) return;
  if (d.far > 8) { const dx = e.clientX - d.x, flick = performance.now() - d.pt < 90 && Math.abs(d.v) > 0.25, start = Math.round(d.from); let to = Math.round(pos); if (to === start && (flick || Math.abs(dx) > innerWidth * 0.14)) to = start - Math.sign(flick ? d.v : dx); return go(to); }
  if (e.type === 'pointercancel') return;
  const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), cam); const o = r.ray.origin, v = r.ray.direction, t = (0.2 - o.z) / v.z, x = o.x + v.x * t, y = o.y + v.y * t, i = Math.round(x / GAP);
  if (i < 0 || i > last1() || Math.abs(x - i * GAP) > WIN.w / 2 + 0.3 || y < 0.4 || y > 7) return; i === at ? open() : go(i);
};
canvas.addEventListener('pointerup', drop); canvas.addEventListener('pointercancel', drop);

/* ---- camera ---- */
let see = 8, pad = 0; const SKY = { up: 7, tilt: 0.2 };
let spot = '', press3 = 1; /* the button lies exactly on the 3D name, which grows a little under a finger or mouse */
/* the name goes with the camera: big in the middle of the sky, then small above the roof (e = 1 sky, 0 house) */
function hang(e) {
  if (!name3) return; const k = name3.userData.k, far = 9, vh = 2 * far * FOV, vw = vh * cam.aspect, sky = cam.aspect < 1 ? pad : 0.03, big = Math.min(vw * (cam.aspect < 1 ? 0.92 : 0.7), vh * 0.6 / k, vh * (room - sky - 0.03) / k), low = Math.min(vh * NAME_H / see / k, vw * 0.6), w = lerp(low, big, e), up = opening * vh * 0.5;
  name3.scale.setScalar(w / 5 * press3); if (!intro && !opening) { const q = innerHeight / vh, box = `${w * q | 0}px,${w * k * q | 0}px,${pad * innerHeight | 0}px`; if (box !== spot) { spot = box; const [a, b, c] = box.split(','); Object.assign($('.top').style, { width: a, height: b, top: c }); } } name3.position.set(0, lerp(vh * (0.5 - pad) - w * k, vh * (0.5 - (sky + room) / 2) - w * k / 2, e) + up + Math.sin(now * 1.1) * 0.05 * e, -far).applyMatrix4(cam.matrixWorld); name3.quaternion.copy(cam.quaternion); name3.rotateY(Math.sin(now * 0.9) * 0.14); name3.rotateX(Math.sin(now * 0.7) * 0.03); name3.visible = opening < 0.7;
}
function resize() {
  if (!awake && isPlaying()) return;
  const w = innerWidth, h = innerHeight; renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
  const foot = $('.foot').getBoundingClientRect(), free = clamp(foot.top / h, 0.5, 1); /* the part above the buttons */
  measure(); pad = cam.aspect < 1 ? $('.corner.r').getBoundingClientRect().bottom / h + 0.008 : 0.012; /* the name hangs under the small buttons on a phone */
  const all = 7 + NAME_H, tall = all / (free - pad) / (2 * FOV), wide = 4.95 / (2 * FOV * cam.aspect); dist = Math.max(tall, wide) + 0.6;
  see = 2 * (dist - 0.6) * FOV; eye = all / 2 - see * (0.5 - (pad + free) / 2);
}
const kancil = makeKancil(); kancil.scale.multiplyScalar(0.62); scene.add(kancil); const face = { v: 0.3 };
function step(dt) {
  now += dt; quiet = board || busy || opening || drag || list.length < 2 ? 0 : quiet + dt; if (quiet > HAND) hand.classList.remove('bye');
  if (!drag) { const k = 70, c = 14.5; for (let i = 0; i < 2; i++) { vel += ((at - pos) * k - vel * c) * dt / 2; pos += vel * dt / 2; } }
  const x = pos * GAP; let z = dist, y = eye, cx = x;
  press3 = lerp(press3, !intro && $('.top').matches(':hover, :active, :focus-visible') ? 1.08 : 1, Math.min(1, dt * 12)); if (going) { intro = clamp(intro - going * dt / 1.8); if (intro === (going > 0 ? 0 : 1)) arrive(); }
  const e = intro * intro * (3 - 2 * intro); /* 1 = up in the sky */
  if (opening) { opening = Math.min(1, opening + dt / 0.85); const e = opening * opening * (3 - 2 * opening); z = lerp(dist, 0.55, e); y = lerp(eye, WIN.y, Math.min(1, e * 1.25)); cx = lerp(x, at * GAP, Math.min(1, e * 2)); if (opening > 0.6) $('#fade').classList.add('on'); if (opening === 1 && !leaving) leave(); }
  cam.position.set(cx, y + e * SKY.up, z); cam.rotation.set(e * SKY.tilt, 0, 0); cam.updateMatrixWorld(); hang(e);
  /* the mousedeer runs to the window you look at */
  const kx = at * GAP + 1.68, d = kx - kancil.position.x, run = Math.abs(d) > 0.08; if (run) kancil.position.x += Math.sign(d) * Math.min(Math.abs(d), dt * (5 + Math.abs(d) * 2.2)); kancil.userData.run = run; face.v = lerp(face.v, run ? Math.sign(d) * 1.45 : -0.35, Math.min(1, dt * 12)); kancil.rotation.y = face.v; kancil.position.z = 2.1; kancil.userData.tick(now, dt);
  house.wins.forEach((w, i) => { const off = i - pos; w.logo.rotation.y = clamp(off * 0.42, -0.5, 0.5) + Math.sin(now * 0.9 + i) * 0.13; w.logo.rotation.x = -0.04 + Math.sin(now * 0.7 + i) * 0.02; w.glow.material.opacity = clamp(1 - Math.abs(off) * 2) * (0.55 + 0.35 * Math.sin(now * 3)); });
  house.tick(now, dt, cam); film.tick(dt);
}
/* the game opens inside the menu, so full screen stays on. The menu rests until the child comes home */
let leaving = false, awake = true;
async function leave() { leaving = true; await play(list[at], target, { shown() { awake = false; film.stop(); renderer.setSize(1, 1, false); A.nap(true); $('#fade').classList.remove('on'); }, home() { $('#fade').classList.add('on'); setTimeout(back, 300); } }); }
function back() { stop(); opening = 0; leaving = false; drag = null; vel = 0; quiet = 0; ui.classList.remove('off'); W.look(); A.nap(false); A.setMusic(musicOn); resize(); if (!awake) { awake = true; last = performance.now(); requestAnimationFrame(frame); } setTimeout(() => $('#fade').classList.remove('on'), 120); }
function frame(ms) {
  if (!awake) return; requestAnimationFrame(frame); if (W.isOpen()) { last = ms; return; } const raw = (ms - last) / 1000 || 0; last = ms; step(Math.min(raw, 0.05)); renderer.render(scene, cam);
  if (raw < 0.5 && ++frames > 60) { slow += raw > 0.03 ? 1 : 0; if (frames > 150) { if (slow > 45) { if (dpr > 0.8) { dpr = Math.max(0.75, dpr - 0.35); resize(); } else house.sun.castShadow = false; } frames = 60; slow = 0; } } /* weak tablet: draw fewer pixels, then drop shadows */
}
document.fonts.load('700 40px Readable').catch(() => {}).then(() => buildHouse(scene, list)).then(async h => {
  house = h; name3 = await menuLogo(); if (name3) { name3.userData.k = window.PICTURES.menu.k; scene.add(name3); } A.start(); GAMES.forEach(find); show(); resize(); kancil.position.x = at * GAP + 1.68; addEventListener('resize', resize); step(0.016); renderer.render(scene, cam); requestAnimationFrame(frame);
  if (TEST) window.__ft = { begin, get intro() { return intro; }, address, get target() { return target; }, film, A, subjects, get list() { return list.map(g => g.id).join(); }, get busy() { return busy; }, get scene() { return scene; }, mem: () => renderer.info.memory, go, open, resize, step: (s) => { for (let t = 0; t < s; t += 0.03) step(0.03); renderer.render(scene, cam); }, info: () => renderer.info.render, get at() { return at; }, get pos() { return pos; }, set pos(v) { pos = v; }, get opening() { return opening; }, get leaving() { return leaving; } };
});

/* online: keep a copy, so the menu also opens with no internet */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
