/* player.js — opens a game inside the menu (in a frame) and listens to it. The other half is hub.js in every game. */
import { screenState, flipScreen, onScreen } from './screen.js'; import { touched } from './back.js';
let box = null, home = null;
export const isPlaying = () => !!box;
const say = () => { if (box && box.contentWindow) box.contentWindow.postMessage({ allGames: 'state', ...screenState() }, '*'); }; onScreen(say);
export function play(game, at, { shown, home: onHome }) {
  if (box) return; home = onHome; let open = false; const show = () => { if (open || !box) return; open = true; clearTimeout(late); say(); shown(); box.focus(); };
  box = document.createElement('iframe'); box.id = 'game'; box.name = 'all-games'; box.title = game.name; box.allow = 'fullscreen *; autoplay *; microphone *; camera *'; box.src = at + 'index.html';
  const late = setTimeout(show, 12000); box.addEventListener('load', () => setTimeout(show, 350)); document.body.append(box);
}
export function stop() { clearTimeout(deaf); if (box) box.remove(); box = null; home = null; }
function leave() { const h = home; home = null; if (h) h(); }
/* the phone's Back button: the game goes one page back. From its first screen, or if it does not answer, the child comes home */
let deaf = 0; export function backInGame() { if (!box) return; box.contentWindow.postMessage({ allGames: 'back' }, '*'); clearTimeout(deaf); deaf = setTimeout(leave, 700); }
addEventListener('message', (e) => {
  if (!box || e.source !== box.contentWindow || !e.data) return;
  if (e.data.allGames === 'hello') say(); else if (e.data.allGames === 'screen') flipScreen(); else if (e.data.allGames === 'heard') clearTimeout(deaf); else if (e.data.allGames === 'touch') touched(); else if (e.data.allGames === 'home') leave();
});
