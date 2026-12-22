/* install.js — one Install button, only here in the menu. It shows only when this device can install (never after a double-click).
   One install brings every game: each game then saves itself for playing with no internet. */
import { GAMES } from './games.js'; import { find } from './links.js'; import { ICON } from './icons.js';
const online = location.protocol.startsWith('http'), app = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches && !document.fullscreenElement || navigator.standalone === true, apple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
let asked = null; const button = () => document.querySelector('.install'), show = (v) => { const b = button(); if (b) b.hidden = !v; };
export async function saveAll() { if (!online || !('serviceWorker' in navigator)) return; for (const g of GAMES) { const at = await find(g); if (at) await navigator.serviceWorker.register(at + 'sw.js', { scope: at }).catch(() => {}); } }
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); asked = e; if (button()) show(true); });
addEventListener('appinstalled', () => { asked = null; show(false); saveAll(); });
function help() { const d = document.createElement('div'); d.className = 'board'; d.innerHTML = `<div class="plank"><h2>Install</h2><p>1. Tap the Share button.<br>2. Tap "Add to Home Screen".</p><button class="go ok"><i>${ICON.ok}</i>OK</button></div>`; d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('.ok')) d.remove(); }); document.querySelector('#ui').append(d); }
addEventListener('load', () => { const b = button(); if (!b) return; b.addEventListener('click', async () => { if (!asked) return help(); const a = asked; asked = null; show(false); a.prompt(); await a.userChoice.catch(() => {}); }); if (asked || (online && apple && !app)) show(true); if (app) saveAll(); });
