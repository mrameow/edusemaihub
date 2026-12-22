/* build.mjs — run: node tools/build.mjs (add --music to make the tune again; "Update menu.bat" does everything: finds games, films them, then builds)
   Uses the tools already inside Game 4, so this folder stays small.
   Logos and pictures are packed inside pictures.js: 3D cannot read picture files after a double-click. */
import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), at = (...p) => path.join(root, ...p), mods = at('../04-kampung-picture-dictionary/node_modules');
const { default: esbuild } = await import(pathToFileURL(path.join(mods, 'esbuild/lib/main.js')));
const { GAMES } = await import(pathToFileURL(at('src/games.js'))), b64 = (f) => fs.readFileSync(f).toString('base64'), pics = {};
for (const g of GAMES) pics[g.id] = { logo: 'data:image/png;base64,' + b64(at('..', g.dir, 'logo.png')), icon: 'data:image/png;base64,' + b64(at('..', g.dir, 'icon-192.png')), inside: 'data:image/jpeg;base64,' + b64(at('src/pictures', g.id + '.jpg')) };
/* the menu's own name: change it in name.json */
const NAME = JSON.parse(fs.readFileSync(at('name.json'), 'utf8').replace(/^\uFEFF/, '')), safe = NAME.name.replace(/[<>&"]/g, ''), man = JSON.parse(fs.readFileSync(at('manifest.json'), 'utf8')); man.name = man.short_name = safe; fs.writeFileSync(at('manifest.json'), JSON.stringify(man, null, 2) + '\n');
fs.writeFileSync(at('index.html'), fs.readFileSync(at('index.html'), 'utf8').replace(/<title>.*?<\/title>/, () => `<title>${safe}</title>`)); { const f = fs.readFileSync(at('logo.png')); pics.menu = { logo: 'data:image/png;base64,' + f.toString('base64'), k: f.readUInt32BE(20) / f.readUInt32BE(16) }; }
fs.writeFileSync(at('pictures.js'), 'window.PICTURES=' + JSON.stringify(pics) + ';');
fs.writeFileSync(at('films.js'), 'window.FILMS=' + JSON.stringify(Object.fromEntries(GAMES.filter(g => fs.existsSync(at('src/pictures', g.id + '.webm'))).map(g => [g.id, b64(at('src/pictures', g.id + '.webm'))]))) + ';window.filmsReady&&window.filmsReady();');
if (process.argv.includes('--music') || !fs.existsSync(at('sounds.js'))) {
  const lame = (await import(pathToFileURL(path.join(mods, '@breezystack/lamejs/dist/lamejs.js')))).default, m = (await import('./music.mjs')).render(); if (m.bad) throw new Error('music has NaN');
  const enc = new lame.Mp3Encoder(2, m.sr, 96), o = []; for (let i = 0; i < m.chans[0].length; i += 1152) o.push(Buffer.from(enc.encodeBuffer(...m.chans.map(c => c.subarray(i, i + 1152))))); o.push(Buffer.from(enc.flush()));
  fs.writeFileSync(at('sounds.js'), 'window.FT_SOUNDS=' + JSON.stringify({ ph: {}, w: {}, own: { ph: [], w: [] }, music: { d: Buffer.concat(o).toString('base64'), start: m.loopStart, len: m.loop } }) + ';'); console.log('music', m.loop.toFixed(1) + 's', 'loudness', m.rms.toFixed(3));
}
fs.writeFileSync(at('style.css'), `@font-face{font-family:Andika;font-weight:700;src:url(data:font/woff2;base64,${b64(path.join(mods, '@fontsource/andika/files/andika-latin-700-normal.woff2'))}) format("woff2")}\n` + fs.readFileSync(at('src/style.css'), 'utf8'));
await esbuild.build({ entryPoints: [at('src/main.js')], bundle: true, minify: true, format: 'iife', target: 'es2020', outfile: at('game.js'), nodePaths: [mods], legalComments: 'none' });
for (const f of ['game.js', 'pictures.js', 'films.js', 'sounds.js', 'style.css']) console.log(f, (fs.statSync(at(f)).size / 1024 | 0) + ' KB');
