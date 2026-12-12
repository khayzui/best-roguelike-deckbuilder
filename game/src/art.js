// Original inline SVG art for Emberfall. No external images.
const PAL = { ember: '#ff7a3c', gold: '#f5c04e', ash: '#8a8fa3', dark: '#1c1f2b', red: '#e04a4a', teal: '#3ec6b8', bone: '#e8e3d5', violet: '#9a6ee0' };

function svg(body, size = 120) {
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
}

export function sennaArt(size = 120) {
  return svg(`
    <circle cx="60" cy="34" r="16" fill="#f2c9a0"/>
    <path d="M44 30 Q60 8 76 30 L72 46 Q60 38 48 46 Z" fill="${PAL.dark}"/>
    <path d="M38 104 L48 54 Q60 46 72 54 L82 104 Z" fill="#31456e"/>
    <path d="M48 54 L60 96 L72 54 L66 50 L60 78 L54 50 Z" fill="${PAL.gold}"/>
    <rect x="84" y="52" width="4" height="26" fill="#5a4632"/>
    <rect x="78" y="40" width="16" height="16" rx="3" fill="${PAL.dark}" stroke="${PAL.gold}" stroke-width="2"/>
    <circle cx="86" cy="48" r="4" fill="${PAL.ember}"/>
    <circle cx="54" cy="34" r="2" fill="${PAL.dark}"/><circle cx="66" cy="34" r="2" fill="${PAL.dark}"/>
    <path d="M54 42 Q60 46 66 42" stroke="${PAL.dark}" fill="none" stroke-width="2"/>`, size);
}

const KIND_ART = {
  imp: `<path d="M30 40 L46 18 L54 38 L66 38 L74 18 L90 40 L84 88 L36 88 Z" fill="${PAL.red}"/><circle cx="48" cy="58" r="5" fill="${PAL.gold}"/><circle cx="72" cy="58" r="5" fill="${PAL.gold}"/><path d="M46 78 L54 70 L62 78 L70 70 L76 78" stroke="${PAL.dark}" fill="none" stroke-width="3"/>`,
  rat: `<ellipse cx="60" cy="70" rx="34" ry="22" fill="${PAL.ash}"/><circle cx="88" cy="58" r="13" fill="${PAL.ash}"/><circle cx="84" cy="50" r="5" fill="#c9a0a0"/><circle cx="94" cy="56" r="2.5" fill="${PAL.dark}"/><path d="M28 76 Q6 70 10 52" stroke="#c9a0a0" fill="none" stroke-width="4"/><path d="M100 62 L108 66 L100 68" fill="${PAL.bone}"/>`,
  sprite: `<circle cx="60" cy="52" r="22" fill="#b9c4d6" opacity="0.85"/><path d="M30 44 Q10 30 16 52 Q26 58 36 54" fill="${PAL.teal}"/><path d="M90 44 Q110 30 104 52 Q94 58 84 54" fill="${PAL.teal}"/><circle cx="52" cy="50" r="3" fill="${PAL.dark}"/><circle cx="68" cy="50" r="3" fill="${PAL.dark}"/><path d="M48 84 Q60 74 72 84 L66 98 L54 98 Z" fill="#b9c4d6" opacity="0.7"/>`,
  acolyte: `<path d="M60 14 L84 96 L36 96 Z" fill="#3a5a7a"/><circle cx="60" cy="40" r="12" fill="${PAL.bone}"/><circle cx="55" cy="40" r="2.5" fill="${PAL.dark}"/><circle cx="65" cy="40" r="2.5" fill="${PAL.dark}"/><rect x="82" y="40" width="5" height="44" fill="#5a4632"/><circle cx="84" cy="36" r="6" fill="${PAL.teal}"/>`,
  hound: `<ellipse cx="58" cy="66" rx="36" ry="20" fill="#7a4a3a"/><path d="M86 52 L104 60 L88 72 Z" fill="#7a4a3a"/><path d="M84 48 L92 34 L96 50" fill="#5e382c"/><circle cx="94" cy="58" r="2.5" fill="${PAL.gold}"/><path d="M96 66 L104 66 L98 72" fill="${PAL.bone}"/><rect x="36" y="80" width="7" height="18" fill="#5e382c"/><rect x="70" y="80" width="7" height="18" fill="#5e382c"/>`,
  wraith: `<path d="M34 96 L38 44 Q60 20 82 44 L86 96 L74 84 L64 96 L54 84 L44 96 Z" fill="#5a6ee0" opacity="0.85"/><circle cx="50" cy="50" r="4" fill="#0e1020"/><circle cx="70" cy="50" r="4" fill="#0e1020"/><ellipse cx="60" cy="66" rx="6" ry="9" fill="#0e1020"/><path d="M46 26 Q60 14 74 26" stroke="${PAL.gold}" fill="none" stroke-width="3"/>`,
  cultist: `<path d="M60 16 L86 98 L34 98 Z" fill="#6e2f2f"/><circle cx="60" cy="42" r="11" fill="#d8b28a"/><path d="M44 34 Q60 20 76 34 L72 44 Q60 36 48 44 Z" fill="#4a1f1f"/><circle cx="60" cy="70" r="8" fill="${PAL.ember}"/><path d="M60 58 Q66 66 60 74 Q54 66 60 58" fill="${PAL.gold}"/>`,
  gargoyle: `<path d="M34 92 L40 40 L60 26 L80 40 L86 92 Z" fill="#6b7186"/><path d="M40 44 Q14 30 20 58 Q30 62 40 56" fill="#565c70"/><path d="M80 44 Q106 30 100 58 Q90 62 80 56" fill="#565c70"/><circle cx="50" cy="48" r="3.5" fill="${PAL.ember}"/><circle cx="70" cy="48" r="3.5" fill="${PAL.ember}"/><path d="M48 66 L56 60 L64 66 L72 60" stroke="${PAL.dark}" fill="none" stroke-width="3"/><path d="M46 28 L52 16 L58 26 M74 28 L68 16 L62 26" stroke="#565c70" stroke-width="4" fill="none"/>`,
  skeleton: `<circle cx="60" cy="38" r="17" fill="${PAL.bone}"/><circle cx="53" cy="38" r="4" fill="${PAL.dark}"/><circle cx="67" cy="38" r="4" fill="${PAL.dark}"/><path d="M52 52 L68 52" stroke="${PAL.dark}" stroke-width="3"/><path d="M44 66 L76 66 M44 76 L76 76 M44 86 L76 86" stroke="${PAL.bone}" stroke-width="4"/><path d="M60 58 L60 92" stroke="${PAL.bone}" stroke-width="4"/>`,
  serpent: `<path d="M24 88 Q40 40 66 52 Q92 64 88 34" stroke="#3e8a6e" fill="none" stroke-width="13" stroke-linecap="round"/><path d="M88 34 L102 26 L96 42 Z" fill="#3e8a6e"/><circle cx="93" cy="33" r="2.5" fill="${PAL.gold}"/><path d="M102 30 L112 28" stroke="${PAL.red}" stroke-width="2.5"/><circle cx="50" cy="58" r="4" fill="#2c6650"/><circle cx="70" cy="62" r="4" fill="#2c6650"/>`,
  knight: `<path d="M38 100 L42 44 L78 44 L82 100 Z" fill="#4a4f63"/><path d="M42 44 Q60 22 78 44 L74 58 L46 58 Z" fill="#5d637c"/><rect x="50" y="46" width="20" height="4" fill="${PAL.ember}"/><path d="M60 58 L60 96" stroke="${PAL.gold}" stroke-width="3"/><rect x="84" y="46" width="6" height="40" fill="${PAL.bone}"/><path d="M87 46 L87 34" stroke="${PAL.gold}" stroke-width="3"/>`,
  ghoul: `<path d="M38 98 L44 48 Q60 30 76 48 L82 98 Z" fill="#5a6e4a"/><circle cx="60" cy="44" r="13" fill="#c9d1a8"/><circle cx="54" cy="43" r="3" fill="${PAL.dark}"/><circle cx="66" cy="43" r="3" fill="${PAL.dark}"/><path d="M50 56 L56 50 L62 56 L68 50" stroke="${PAL.dark}" fill="none" stroke-width="2.5"/><rect x="86" y="52" width="4" height="24" fill="#5a4632"/><rect x="80" y="42" width="15" height="14" fill="${PAL.dark}" stroke="${PAL.teal}" stroke-width="2"/><circle cx="87" cy="49" r="3.5" fill="${PAL.teal}"/>`,
  mage: `<path d="M60 12 L88 98 L32 98 Z" fill="${PAL.violet}"/><path d="M38 34 L60 8 L82 34 L74 40 L46 40 Z" fill="#3a2a5e"/><circle cx="60" cy="48" r="10" fill="#e6c9a8"/><circle cx="56" cy="48" r="2" fill="${PAL.dark}"/><circle cx="64" cy="48" r="2" fill="${PAL.dark}"/><circle cx="88" cy="58" r="9" fill="${PAL.violet}" opacity="0.8"/><circle cx="88" cy="58" r="4" fill="${PAL.gold}"/>`,
  brute: `<path d="M30 98 L36 44 Q60 26 84 44 L90 98 Z" fill="#8a5a3a"/><circle cx="60" cy="42" r="13" fill="#a87a52"/><path d="M44 32 Q60 22 76 32" stroke="#5e3a22" stroke-width="5" fill="none"/><circle cx="54" cy="42" r="2.5" fill="${PAL.dark}"/><circle cx="66" cy="42" r="2.5" fill="${PAL.dark}"/><path d="M48 54 L72 54" stroke="${PAL.dark}" stroke-width="3"/><rect x="86" y="30" width="8" height="44" fill="#5a4632"/><path d="M82 30 L98 30 L94 18 L86 18 Z" fill="${PAL.ash}"/>`,
  ferryman: `<path d="M36 100 L44 46 Q60 28 76 46 L84 100 Z" fill="#2a4a5e"/><circle cx="60" cy="42" r="12" fill="#b9d1d6"/><circle cx="55" cy="42" r="2.5" fill="${PAL.dark}"/><circle cx="65" cy="42" r="2.5" fill="${PAL.dark}"/><rect x="88" y="22" width="5" height="72" fill="#5a4632"/><path d="M88 22 L104 30 L88 38" fill="${PAL.teal}"/><path d="M28 100 Q60 88 92 100 L84 108 L36 108 Z" fill="#3a2e20"/>`,
  bellkeeper: `<path d="M36 100 L42 48 Q60 28 78 48 L84 100 Z" fill="#5e4a2a"/><path d="M44 40 Q60 16 76 40 L80 52 L40 52 Z" fill="${PAL.gold}"/><circle cx="60" cy="56" r="5" fill="#8a6a2a"/><circle cx="52" cy="66" r="2.5" fill="${PAL.dark}"/><circle cx="68" cy="66" r="2.5" fill="${PAL.dark}"/><path d="M34 76 Q60 66 86 76" stroke="${PAL.gold}" fill="none" stroke-width="3"/>`,
  queen: `<path d="M36 100 L46 52 L74 52 L84 100 Z" fill="#7a2f4a"/><circle cx="60" cy="40" r="12" fill="#f0c9a8"/><path d="M46 30 L52 16 L60 28 L68 16 L74 30 L70 36 L50 36 Z" fill="${PAL.gold}"/><circle cx="55" cy="40" r="2" fill="${PAL.dark}"/><circle cx="65" cy="40" r="2" fill="${PAL.dark}"/><circle cx="60" cy="66" r="7" fill="${PAL.ember}"/><path d="M60 56 Q66 64 60 72 Q54 64 60 56" fill="${PAL.gold}"/>`,
  regent: `<path d="M32 102 L40 46 Q60 24 80 46 L88 102 Z" fill="#2b2b3a"/><circle cx="60" cy="40" r="14" fill="#d8d3c3"/><path d="M44 30 L50 12 L60 26 L70 12 L76 30 L70 36 L50 36 Z" fill="${PAL.ash}"/><circle cx="53" cy="41" r="3" fill="${PAL.ember}"/><circle cx="67" cy="41" r="3" fill="${PAL.ember}"/><path d="M50 54 Q60 48 70 54" stroke="${PAL.dark}" fill="none" stroke-width="3"/><circle cx="60" cy="74" r="10" fill="${PAL.dark}" stroke="${PAL.ember}" stroke-width="2.5"/><circle cx="60" cy="74" r="4" fill="${PAL.ember}"/><path d="M24 102 L40 60 M96 102 L80 60" stroke="${PAL.ash}" stroke-width="4"/>`,
};

export function enemyArt(kind, size = 120) {
  return svg(KIND_ART[kind] ?? KIND_ART.imp, size);
}

export function cardIcon(type, size = 28) {
  const body = type === 'attack'
    ? `<path d="M18 4 L24 10 L12 22 L8 24 L6 20 L16 8 Z" fill="${PAL.ember}"/><rect x="4" y="20" width="8" height="3" fill="${PAL.gold}" transform="rotate(45 8 21)"/>`
    : type === 'power'
      ? `<path d="M14 3 L17 11 L25 11 L19 16 L21 24 L14 19 L7 24 L9 16 L3 11 L11 11 Z" fill="${PAL.violet}"/>`
      : `<path d="M14 3 L24 6 L24 14 Q24 21 14 25 Q4 21 4 14 L4 6 Z" fill="${PAL.teal}"/>`;
  return `<svg viewBox="0 0 28 28" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

const NODE_ICONS = {
  fight: `<path d="M8 22 L20 6 M20 22 L8 6" stroke="${PAL.ember}" stroke-width="3" stroke-linecap="round"/>`,
  elite: `<path d="M14 3 L17 11 L25 11 L19 16 L21 24 L14 19 L7 24 L9 16 L3 11 L11 11 Z" fill="${PAL.red}"/>`,
  shop: `<circle cx="14" cy="14" r="9" fill="${PAL.gold}"/><text x="14" y="19" text-anchor="middle" font-size="12" fill="${PAL.dark}" font-weight="bold">$</text>`,
  rest: `<path d="M14 4 Q19 12 14 18 Q9 12 14 4" fill="${PAL.ember}"/><path d="M6 22 L22 22 M8 18 L20 24 M20 18 L8 24" stroke="#8a5a3a" stroke-width="2.5"/>`,
  event: `<text x="14" y="21" text-anchor="middle" font-size="18" fill="${PAL.violet}" font-weight="bold">?</text>`,
  treasure: `<rect x="4" y="10" width="20" height="12" rx="2" fill="#8a5a3a"/><path d="M4 12 Q14 4 24 12" fill="${PAL.gold}"/><rect x="12" y="12" width="4" height="5" fill="${PAL.gold}"/>`,
  boss: `<path d="M5 20 L7 8 L12 14 L14 5 L16 14 L21 8 L23 20 Z" fill="${PAL.ash}"/><circle cx="14" cy="17" r="2.5" fill="${PAL.ember}"/>`,
};

export function nodeIcon(type, size = 28) {
  return `<svg viewBox="0 0 28 28" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">${NODE_ICONS[type] ?? NODE_ICONS.fight}</svg>`;
}

export function intentIcon(kind, size = 20) {
  const body = {
    attack: `<path d="M4 16 L14 4 L16 6 L8 16 L5 17 Z" fill="${PAL.red}"/>`,
    multi: `<path d="M3 17 L11 5 M9 17 L17 5" stroke="${PAL.red}" stroke-width="2.5" stroke-linecap="round"/>`,
    heavy: `<path d="M10 2 L18 10 L10 18 L2 10 Z" fill="${PAL.red}"/><text x="10" y="14" text-anchor="middle" font-size="9" fill="#fff" font-weight="bold">!</text>`,
    charge: `<circle cx="10" cy="10" r="7" fill="none" stroke="${PAL.gold}" stroke-width="2.5"/><path d="M10 5 L10 10 L14 12" stroke="${PAL.gold}" stroke-width="2"/>`,
    block: `<path d="M10 2 L17 4 L17 10 Q17 15 10 18 Q3 15 3 10 L3 4 Z" fill="${PAL.teal}"/>`,
    buff: `<path d="M10 17 L10 4 M5 9 L10 4 L15 9" stroke="${PAL.gold}" stroke-width="2.5" fill="none"/>`,
    debuff: `<path d="M10 3 L10 16 M5 11 L10 16 L15 11" stroke="${PAL.violet}" stroke-width="2.5" fill="none"/>`,
  }[kind] ?? '';
  return `<svg viewBox="0 0 20 20" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}
