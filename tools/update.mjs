/* update.mjs — the one command after any game changes, or when a new game is ready ("Update menu.bat" runs it).
   1. copies hub.js and back.js to every game and builds the games that need it   2. finds all games
   3. films new or changed games   4. builds the menu.      Add --films to film every game again. */
import fs from 'fs'; import path from 'path'; import crypto from 'crypto'; import { execFileSync } from 'child_process'; import { pathToFileURL } from 'url';
import { findGames, writeList, root, home } from './find-games.mjs'; import { page, wait } from '../../_shared/game-kit/chrome.mjs';
const read = (f) => { try { return fs.readFileSync(f); } catch { return null; } }, pics = path.join(root, 'src/pictures'), kit = path.join(home, '_shared/game-kit'), shared = ['hub.js', 'back.js'], WHO = ['who.js', 'who-scene.js', 'who-animals.js', 'who-art.js', 'faces.js'], say = (...a) => console.log(...a); let bad = 0;
const git = (dir, ...a) => { try { return execFileSync('git', ['-C', dir, ...a], { stdio: ['ignore', 'pipe', 'ignore'] }).toString(); } catch { return ''; } };
/* a published game needs a new number in sw.js once after each push, or tablets keep the old game */
function newNumber(dir) { const f = path.join(home, dir, 'sw.js'), now = read(f)?.toString(), old = fs.existsSync(path.join(home, dir, '.git')) ? git(path.join(home, dir), 'show', 'HEAD:sw.js') : '', n = (s) => +(/-v(\d+)'/.exec(s || '') || [])[1]; if (now && old && n(now) === n(old)) { fs.writeFileSync(f, now.replace(/-v(\d+)'/, (_, v) => `-v${+v + 1}'`)); return true; } }
/* 1 */
for (const f of ['back.js', ...WHO]) fs.copyFileSync(path.join(kit, f), path.join(root, 'src', f));
for (const dir of fs.readdirSync(home).filter(d => /^\d\d-/.test(d) && fs.existsSync(path.join(home, d, 'src/hub.js')))) {
  const old = [...shared, ...(read(path.join(home, dir, 'src/who.js')) ? WHO : [])].filter(f => !read(path.join(home, dir, 'src', f))?.equals(read(path.join(kit, f)))); if (!old.length) continue; for (const f of old) fs.copyFileSync(path.join(kit, f), path.join(home, dir, 'src', f)); newNumber(dir);
  try { execFileSync(process.execPath, ['tools/build.mjs'], { cwd: path.join(home, dir), stdio: ['ignore', 'ignore', 'pipe'] }); say(`${dir}: got the new menu part`); } catch (e) { bad++; say(`${dir}: COULD NOT BE BUILT. ${String(e.stderr || e).trim().split('\n').slice(0, 3).join(' ')}`); }
}
/* 2 */
const found = findGames(); found.notes.forEach(n => { if (/LEFT OUT/.test(n)) bad++; say(n); }); if (!found.games.length) { say('No games were found. The old menu is unchanged.'); process.exit(1); }
/* 3 */
const doneFile = path.join(pics, 'films.json'), done = JSON.parse(read(doneFile) || '{}'), all = process.argv.includes('--films'), filmer = read(path.join(root, 'tools/film.js')).toString();
async function shoot(g) {
  const dir = path.join(home, g.dir), scenes = read(path.join(dir, 'menu/scenes.js')) || '', key = crypto.createHash('md5').update(read(path.join(dir, 'game.js'))).update(scenes).update(filmer).digest('hex'), webm = path.join(pics, g.id + '.webm'), jpg = path.join(pics, g.id + '.jpg'); if (!all && done[g.id] === key && fs.existsSync(webm) && fs.existsSync(jpg)) return;
  let b; try { b = await page(pathToFileURL(path.join(dir, 'index.html')).href + '?test', { w: 720, h: 710, dpr: 1.4, before: filmer + '\n' + scenes }); await wait(700); const r = await Promise.race([b.ev('film(700000)'), wait(90000).then(() => { throw new Error('it took too long'); })]); fs.writeFileSync(webm, Buffer.from(r.film, 'base64')); fs.writeFileSync(jpg, Buffer.from(r.still, 'base64')); done[g.id] = key; say(`${g.dir}: filmed`); }
  catch (e) { bad++; say(`${g.dir}: COULD NOT BE FILMED${fs.existsSync(webm) ? ', so the old film stays' : ''}. ${e.message.split('\n')[0]}`); } finally { if (b) await b.close(); }
}
const queue = found.games.slice(); await Promise.all([0, 1].map(async () => { while (queue.length) await shoot(queue.shift()); })); fs.writeFileSync(doneFile, JSON.stringify(done, null, 1));
/* the menu's logo, when its name in name.json changed */
const nameNow = read(path.join(root, 'name.json')).toString(); if (done.name !== nameNow || !fs.existsSync(path.join(root, 'logo.png'))) try { execFileSync(process.execPath, ['tools/logo.mjs'], { cwd: root, stdio: ['ignore', 'ignore', 'pipe'] }); done.name = nameNow; fs.writeFileSync(doneFile, JSON.stringify(done, null, 1)); say('The menu has a new logo'); } catch (e) { bad++; say('THE LOGO COULD NOT BE DRAWN. Check name.json.', String(e.stderr || e).trim().split('\n').slice(0, 3).join(' ')); }
/* 4 */
found.games = found.games.filter(g => fs.existsSync(path.join(pics, g.id + '.jpg'))); found.subjects = Object.fromEntries(Object.entries(found.subjects).filter(([n]) => found.games.some(g => g.subjects.includes(n))));
const keepList = read(path.join(root, 'src/games.js')); writeList(found);
try { newNumber('00-edusemaihub'); execFileSync(process.execPath, ['tools/build.mjs'], { cwd: root, stdio: ['ignore', 'ignore', 'pipe'] }); } catch (e) { if (keepList) fs.writeFileSync(path.join(root, 'src/games.js'), keepList); say('THE MENU COULD NOT BE BUILT.', String(e.stderr || e).trim().split('\n').slice(0, 4).join(' ')); process.exit(1); }
say(`\nIn the menu now (${found.games.length}):`); found.games.forEach(g => say(`  ${g.name.padEnd(24)} ${g.subjects.join(', ')}`)); say(bad ? `\nDONE, but ${bad} thing${bad > 1 ? 's' : ''} above need${bad > 1 ? '' : 's'} help. Show this to Claude.` : '\nDONE. Everything is fine. Close the menu and open it again.'); process.exit(bad ? 2 : 0);
