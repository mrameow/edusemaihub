/* find-games.mjs — looks in every game folder for menu/info.json and writes src/games.js. Nobody edits that list by hand. */
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), home = path.resolve(root, '..');
const COLOURS = { English: '#d9503c', Maths: '#3f88c5', Matematik: '#3f88c5', Science: '#5aa748', Malay: '#e08a3c', 'Bahasa Melayu': '#e08a3c', 'Engrok Semai': '#5aa748', History: '#a5713f', Art: '#c9578f', Music: '#8a62b5', PE: '#2f9d92' }, MORE = ['#6b7fd0', '#b8862f', '#3d9a6b', '#b0577a', '#4f8d9d'], PAINT = ['#8a62b5', '#2f9d92', '#c9578f', '#a5713f', '#5f8a3a', '#d9703c'];
export function findGames() {
  const games = [], notes = [], ids = {};
  for (const dir of fs.readdirSync(home).filter(d => /^\d\d-/.test(d) && !d.startsWith('00-')).sort()) {
    const at = (...p) => path.join(home, dir, ...p); if (!fs.existsSync(at('menu/info.json'))) { notes.push(`${dir}: not in the menu (it has no menu/info.json)`); continue; }
    let g; try { g = JSON.parse(fs.readFileSync(at('menu/info.json'), 'utf8').replace(/^\uFEFF/, '')); } catch (e) { notes.push(`${dir}: LEFT OUT. menu/info.json has a typing mistake: ${e.message}`); continue; }
    if (g.show === false) { notes.push(`${dir}: hidden ("show": false)`); continue; }
    const id = g.web || dir, num = dir.slice(0, 2), miss = [...['name', 'subject', 'web'].filter(k => !g[k]).map(k => `"${k}" in menu/info.json`), ...['index.html', 'game.js', 'logo.png', 'icon-192.png', 'manifest.json', 'sw.js', 'src/hub.js'].filter(f => !fs.existsSync(at(f)))];
    if (ids[num]) miss.push(`its own number (${num} is also ${ids[num]})`); if (g.web && !/^[a-z0-9._-]+$/i.test(g.web)) miss.push('a simple "web" name: letters and numbers only'); const twin = games.find(x => x.web === g.web); if (twin) miss.push(`its own "web" name (${twin.dir} has the same)`);
    if (miss.length) { notes.push(`${dir}: LEFT OUT. It still needs: ${miss.join(', ')}`); continue; }
    ids[num] = dir; games.push({ id, dir, web: g.web, name: g.name, subjects: [].concat(g.subject), paint: g.paint, order: g.order ?? 100 + +num });
  }
  games.sort((a, b) => a.order - b.order || a.dir.localeCompare(b.dir)); games.forEach((g, i) => { g.paint = /^#[0-9a-f]{6}$/i.test(g.paint || '') ? g.paint : PAINT[i % PAINT.length]; delete g.order; });
  let k = 0; const subjects = {}; for (const n of games.flatMap(g => g.subjects)) subjects[n] ??= COLOURS[n] || MORE[k++ % MORE.length];
  return { games, subjects, notes };
}
export function writeList({ games, subjects }) {
  const hex = (c) => '0x' + c.slice(1), q = JSON.stringify;
  fs.writeFileSync(path.join(root, 'src/games.js'), `/* games.js — made by tools/find-games.mjs from menu/info.json in every game. Do not edit: change the game's info.json, then run "Update menu.bat". */\nexport const SUBJECTS = { ${Object.entries(subjects).map(([n, c]) => `${q(n)}: ${hex(c)}`).join(', ')} };\nexport const GAMES = [\n${games.map(g => `  { id: ${q(g.id)}, dir: ${q(g.dir)}, web: ${q(g.web)}, name: ${q(g.name)}, subjects: ${q(g.subjects)}, paint: ${hex(g.paint)} },`).join('\n')}\n];\n`);
}
