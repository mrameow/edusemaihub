/* film.js — runs inside a game (never packed in it) and films its scenes (menu/scenes.js in the game) for its window.
   Every frame is stepped by hand, so the film is smooth even on a slow computer. */
(() => {
  const real = window.requestAnimationFrame.bind(window); let stopped = false; window.requestAnimationFrame = (f) => stopped ? 0 : real(f);
  const wait = (ms) => new Promise(r => setTimeout(r, ms)), DT = 0.03, W = 576, H = 568, SLIDE = 16;
  const at = (list) => { const l = list.slice(); return (t) => { while (l.length && t >= l[0][0]) l.shift()[1](); }; };
  /* each scene: get ready, then say what happens at which second */
  /* no scenes.js in a game: just its first screen */
  const PLAIN = (F) => [{ len: 4, ready: () => { if (F.title) F.title(); F.step(0.6); }, play: () => at([]) }];
  /* a small WebM writer */
  const num = (n) => { const o = []; do { o.unshift(n & 255); n = Math.floor(n / 256); } while (n); return o; }, big = (n) => { const o = new Uint8Array(8); new DataView(o.buffer).setUint32(4, n); o[0] = 1; return o; };
  const cat = (a) => { const o = new Uint8Array(a.reduce((s, x) => s + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; }, el = (id, v) => { const b = typeof v === 'string' ? new TextEncoder().encode(v) : typeof v === 'number' ? num(v) : Array.isArray(v) ? cat(v) : v; return cat([num(id), big(b.length), b]); };
  function webm(chunks, ms) {
    const f = new Uint8Array(8); new DataView(f.buffer).setFloat64(0, ms);
    const info = el(0x1549A966, [el(0x2AD7B1, 1000000), el(0x4489, f), el(0x4D80, 'film'), el(0x5741, 'film')]), tracks = el(0x1654AE6B, [el(0xAE, [el(0xD7, 1), el(0x73C5, 1), el(0x83, 1), el(0x86, 'V_VP9'), el(0xE0, [el(0xB0, W), el(0xBA, H)])])]);
    const groups = []; for (const c of chunks) { if (c.key) groups.push([]); groups[groups.length - 1].push(c); }
    const clusters = groups.map(g => el(0x1F43B675, [el(0xE7, g[0].t), ...g.map(c => { const r = c.t - g[0].t; return el(0xA3, cat([[0x81, r >> 8, r & 255, c.key ? 0x80 : 0], c.d])); })]));
    const four = (n) => { const o = new Uint8Array(4); new DataView(o.buffer).setUint32(0, n); return o; }, cues = (start) => { let p = start; return el(0x1C53BB6B, groups.map((g, i) => { const q = el(0xBB, [el(0xB3, four(g[0].t)), el(0xB7, [el(0xF7, 1), el(0xF1, four(p))])]); p += clusters[i].length; return q; })); };
    const size = cues(0).length, body = [info, tracks, cues(info.length + tracks.length + size), ...clusters];
    return cat([el(0x1A45DFA3, [el(0x4286, 1), el(0x42F7, 1), el(0x42F2, 4), el(0x42F3, 8), el(0x4282, 'webm'), el(0x4287, 4), el(0x4285, 2)]), el(0x18538067, body)]);
  }
  const b64 = (u) => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
  window.film = async (rate) => {
    while (!window.__ft) await wait(50); await wait(300); stopped = true; const F = window.__ft, src = document.querySelector('#view'), cv = document.createElement('canvas'), x = cv.getContext('2d'); cv.width = W; cv.height = H; x.imageSmoothingQuality = 'high'; await F.A.start(true); await wait(700);
    const chunks = [], enc = new VideoEncoder({ output: (c) => { const d = new Uint8Array(c.byteLength); c.copyTo(d); chunks.push({ t: Math.round(c.timestamp / 1000), key: c.type === 'key', d }); }, error: (e) => { throw e; } }); enc.configure({ codec: 'vp09.00.21.08', width: W, height: H, bitrate: rate, framerate: 33, latencyMode: 'quality' });
    let n = 0; const emit = async (key) => { const v = new VideoFrame(cv, { timestamp: n * 30000, duration: 30000 }); enc.encode(v, { keyFrame: key || n % 110 === 0 }); v.close(); n++; if (enc.encodeQueueSize > 8) await wait(10); }, copy = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(src, 0, 0, W, H); return c; };
    const slide = async (tail, to) => { for (let i = 0; i < tail.length; i++) { const k = (i + 1) / tail.length, e = k * k * (3 - 2 * k), X = -W * e; x.drawImage(tail[i], X, 0); x.drawImage(to, X + W, 0); x.fillStyle = '#fff3d6'; x.fillRect(X + W - 5, 0, 10, H); await emit(); } };
    let opening = null, tail = null; const list = (window.SCENES || PLAIN)(F, at), marks = [];
    for (const s of list) { s.ready(); if (F.snap) F.snap(); F.step(DT); const one = copy(); opening ??= one; if (tail) await slide(tail, one); marks.push(n); tail = []; const act = s.play(), frames = Math.round(s.len / DT); for (let i = 0; i < frames; i++) { act(i * DT); F.step(DT); if (i >= frames - SLIDE) tail.push(copy()); else { x.drawImage(src, 0, 0, W, H); await emit(i === 0); } if (i % 5 === 0) await wait(0); } }
    await slide(tail, opening); await enc.flush(); return { film: b64(webm(chunks, n * 30)), still: opening.toDataURL('image/jpeg', 0.88).split(',')[1], frames: n, marks };
  };
})();
