/* icons.js — hand-drawn pictures for the buttons */
const O = 'stroke="#3a2413" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const svg = (s) => `<svg viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
export const ICON = {
  install: svg(`<path d="M12 62 V84 H88 V62" fill="none" stroke="#3a2413" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 62 V84 H88 V62" fill="none" stroke="#fffaf0" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 10 H62 V36 H80 L50 68 L20 36 H38 Z" fill="#6fae3a" ${O}/>`),
  play: svg(`<path d="M32 17 L82 50 L32 83 Z" fill="#fffaf0" ${O}/>`),
  next: svg(`<path d="M14 38 H50 V18 L88 50 L50 82 V62 H14 Z" fill="#fffaf0" ${O}/>`),
  music: svg(`<path d="M36 72 V22 L80 13 V62" fill="none" stroke="#3a2413" stroke-width="19" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="25" cy="73" rx="15" ry="12" fill="#fffaf0" ${O}/><ellipse cx="69" cy="63" rx="15" ry="12" fill="#fffaf0" ${O}/><path d="M36 72 V22 L80 13 V62" fill="none" stroke="#fffaf0" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`),
  nomusic: svg(`<g opacity=".55"><path d="M36 72 V22 L80 13 V62" fill="none" stroke="#3a2413" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="25" cy="73" rx="15" ry="12" fill="#3a2413"/><ellipse cx="69" cy="63" rx="15" ry="12" fill="#3a2413"/></g><path d="M14 14 L86 86" stroke="#3a2413" stroke-width="19" stroke-linecap="round"/><path d="M14 14 L86 86" stroke="#e4574a" stroke-width="10" stroke-linecap="round"/>`),
  ok: svg(`<path d="M18 54 L40 76 L82 26" fill="none" stroke="#3a2413" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 54 L40 76 L82 26" fill="none" stroke="#fffaf0" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`),
  list: svg(`<rect x="10" y="12" width="80" height="76" rx="13" fill="#c08a52" ${O}/><rect x="21" y="23" width="24" height="22" rx="5" fill="#fffaf0" ${O}/><rect x="21" y="55" width="24" height="22" rx="5" fill="#fffaf0" ${O}/><path d="M56 34 H78 M56 66 H78" stroke="#fffaf0" stroke-width="9" stroke-linecap="round"/><path d="M26 33 L32 40 L45 22" fill="none" stroke="#5a9a35" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`),
  hand: svg(`<path d="M36 92 C28 78 16 68 12 58 C10 51 18 48 23 53 L33 63 V18 C33 8 47 8 47 18 V44 C49 38 59 39 60 46 C62 41 72 42 73 50 C76 46 85 48 85 56 C86 72 82 82 78 92 Z" fill="#d6996a" ${O}/>`),
};
