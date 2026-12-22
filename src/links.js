/* links.js — finds each game. On this computer a game is a folder (dir), on GitHub it has another name (web).
   Both are always next to the menu. The game's own small files tell us if it is really there. */
const online = location.protocol.startsWith('http'), folders = /\/\d\d-[^/]*\/[^/]*$/.test(location.pathname), known = {};
const look = (at) => new Promise((ok) => { /* true: there, false: not there, null: no internet, cannot tell */
  const t = setTimeout(() => ok(null), 5000), say = (v) => { clearTimeout(t); ok(v); };
  if (online) return fetch(at + 'manifest.json', { cache: 'no-cache' }).then(r => say(r.ok), () => say(null));
  const i = new Image(); i.onload = () => say(true); i.onerror = () => say(false); i.src = at + 'icon-192.png';
});
export const address = (g) => known[g.id];
export async function find(g) {
  const dir = `../${g.dir}/`, web = `../${g.web}/`, tries = !online ? [dir] : folders ? [dir, web] : [web, dir]; let unsure = false;
  for (const at of tries) { const r = await look(at); if (r) return known[g.id] = at; if (r === null) unsure = true; }
  return unsure ? tries[0] : null; /* no internet: try anyway, the game may be saved on this device */
}
