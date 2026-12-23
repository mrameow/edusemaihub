/* back.js — the phone's Back button goes to the page before, not out of the game. This is the SAME file in every game and in the menu.
   Change it only in _shared/game-kit, then run "Update menu.bat" in 00-edusemaihub: it copies this file everywhere.

   backButton({ back, first })   back(): go one page back.   first(): true when Back should really leave.

   How: a phone counts pages. We put a few extra ones behind the game, so each Back uses one of them and we show our own page.
   A phone allows this only after a touch, so they are made again at every touch. On the first page we take them away.
   In full screen, Back only makes the screen small and says nothing else: we see that as Back too, and full screen returns at the next touch.
   The Android app has no such rules: it calls window.hubBack() itself. */
const MANY = 8, APP = navigator.userAgent.includes('EduSemaiHubApp'), finger = matchMedia('(pointer: coarse)').matches;
let deep = 0, moving = false, late = 0, act = null, first = () => false, mine = false, regrow = false;
const count = () => (history.state && history.state.back) || 0;
function settle() {
  if (!act || APP || moving) return;
  if (first()) { if (deep) { moving = true; history.go(-deep); clearTimeout(late); late = setTimeout(() => { moving = false; deep = count(); }, 700); } }
  else while (deep < MANY) history.pushState({ back: ++deep }, '');
}
/* a touch: also called by the menu when the touch was inside a game */
export function touched() { if (regrow && !document.fullscreenElement) { regrow = false; document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {}); } setTimeout(settle, 30); }
/* leave full screen with our own button: that is not Back */
export function smallScreen() { mine = true; setTimeout(() => { mine = false; }, 1500); document.exitFullscreen().catch(() => {}); }
export const byFinger = finger;
export function backButton(o) {
  act = o.back; first = o.first || first; deep = count();
  if (APP) { window.hubBack = () => { act(); return true; }; return; }
  addEventListener('popstate', () => {
    const was = deep; deep = count(); if (moving) { moving = false; clearTimeout(late); return; }
    if (deep < was) { act(); if (first()) settle(); }
  });
  for (const e of ['pointerup', 'click', 'keydown']) addEventListener(e, (x) => { if (!x.isTrusted) return; if (x.target.closest && x.target.closest('[data-leave]')) regrow = false; touched(); }, true); /* only a real touch: new pages after a click made by code make the phone skip all of them */
  document.addEventListener('fullscreenchange', () => { if (document.fullscreenElement) { mine = false; return; } if (mine || !finger) { mine = false; return; } setTimeout(() => { if (document.hidden || document.fullscreenElement) return; regrow = true; act(); if (first()) settle(); }, 150); });
}
