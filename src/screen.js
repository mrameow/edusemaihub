/* screen.js — one full screen for the menu and every game in it. The choice is remembered:
   next time the first touch brings full screen back (a browser never allows it before a touch). */
import { smallScreen, byFinger } from './back.js';
const O = 'fill="none" stroke-linecap="round" stroke-linejoin="round"', arrows = (d) => `<path d="${d}" ${O} stroke="#3a2413" stroke-width="19"/><path d="${d}" ${O} stroke="#fffaf0" stroke-width="9"/>`;
const pic = (d) => `<svg viewBox="0 0 100 100" aria-hidden="true"><rect x="5" y="9" width="90" height="82" rx="15" fill="#4fa3c7" stroke="#3a2413" stroke-width="6"/>${arrows(d)}</svg>`;
const GROW = pic('M46 54 L24 75 M24 57 V75 H43 M54 46 L76 25 M57 25 H76 V43'), SHRINK = pic('M22 77 L43 57 M25 57 H43 V75 M78 23 L57 43 M57 25 V43 H75');
const KEY = 'all-games-full', read = () => { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }, save = (v) => { try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) { /* storage closed */ } };
const on = () => !!document.fullscreenElement, app = navigator.userAgent.includes('EduSemaiHubApp') || matchMedia('(display-mode: fullscreen)').matches && !on(); /* the app is full already: no button */
const can = !!document.fullscreenEnabled && !app, heard = []; export const onScreen = (f) => heard.push(f), screenState = () => ({ full: on() || app, can });
const enter = () => document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
export function flipScreen() { if (!can) return; if (on()) { save(false); smallScreen(); } else { save(true); enter(); } }
export function screen(b) {
  const paint = () => { b.hidden = !can; b.querySelector('i').innerHTML = on() ? SHRINK : GROW; b.setAttribute('aria-label', on() ? 'Small screen' : 'Full screen'); };
  document.addEventListener('fullscreenchange', () => { paint(); heard.forEach(f => f()); const now = on(); setTimeout(() => { if (on() === now && (now || !byFinger)) save(now); /* a phone's Back button makes the screen small for a moment: not a choice */ }, 600); }); paint(); b.addEventListener('click', flipScreen);
  if (can && read()) { const first = (e) => { removeEventListener('pointerup', first, true); if (!on() && !(e.target.closest && e.target.closest('.screen'))) enter(); }; addEventListener('pointerup', first, true); }
}
