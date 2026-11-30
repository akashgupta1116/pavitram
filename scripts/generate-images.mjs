/* eslint-disable @typescript-eslint/no-unused-vars */
/**
 * Generates the illustrated placeholder artwork used across the site.
 *
 *   node scripts/generate-images.mjs
 *
 * Output goes to public/images/{hero,categories,products,brand}. Every image the
 * site references is produced here, so nothing is ever a broken link. To use real
 * photography, simply overwrite the generated .jpg files (keep the file names).
 *
 * Requires `sharp`, which ships with Next.js.
 */
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT = path.resolve(process.cwd(), "public/images");

// ---------- Palette ----------
const C = {
  ivory: "#F5F0E6",
  cream: "#FAF8F3",
  sand: "#D8C7AD",
  sage: "#89947A",
  earth: "#594735",
  charcoal: "#292720",
  brass: "#C09A4E",
  brassDark: "#8F6B2F",
  brassLight: "#E3C57E",
  copper: "#B5683F",
  copperDark: "#8A4A2A",
  terra: "#B8613F",
  terraDark: "#8E4529",
  marigold: "#E2A22E",
  marigoldDeep: "#CC7F1C",
  kumkum: "#A33A32",
  haldi: "#E3B53A",
  rose: "#DE9E98",
  roseDeep: "#C97A7A",
  leaf: "#6E7D5E",
  leafDark: "#566349",
  flame: "#F4B948",
  flameCore: "#FFEBB0",
  wood: "#8A5A37",
};

const TONES = {
  sand: { wall: "#EADFCB", arch: "#F6EFE0", floor: "#D2BE9C", cloth: "#B9A07A" },
  sage: { wall: "#C6CEBA", arch: "#DDE3D3", floor: "#A3AD94", cloth: "#7F8B70" },
  blush: { wall: "#EBD2C5", arch: "#F6E6DC", floor: "#CFAA94", cloth: "#B98B75" },
  cream: { wall: "#EFE8D8", arch: "#FBF7EC", floor: "#DECDB2", cloth: "#C5AE8A" },
  earth: { wall: "#8A7560", arch: "#A58E78", floor: "#5E4A38", cloth: "#4A3A2B" },
  gold: { wall: "#E6CF9E", arch: "#F3E4BD", floor: "#C9A866", cloth: "#A98746" },
};
const TONE_ORDER = ["sand", "sage", "blush", "cream", "earth", "gold"];

// ---------- Motifs (drawn around local origin, base at y = 0) ----------
const shadow = (rx, ry = rx * 0.16, op = 0.22) =>
  `<ellipse cx="0" cy="3" rx="${rx}" ry="${ry}" fill="#2a1d10" opacity="${op}" filter="url(#soft)"/>`;

const M = {
  diya: ({ color = C.terra, dark = C.terraDark } = {}) => `
    ${shadow(70)}
    <ellipse cx="0" cy="-66" rx="52" ry="52" fill="${C.flame}" opacity=".28" filter="url(#glow)"/>
    <path d="M-64,-32 C-64,-4 -36,0 0,0 C36,0 64,-4 64,-32 Z" fill="${color}"/>
    <path d="M-64,-32 C-62,-12 -44,-4 -20,-2 C-46,-8 -58,-18 -64,-32Z" fill="${dark}" opacity=".45"/>
    <ellipse cx="0" cy="-32" rx="64" ry="11" fill="${dark}"/>
    <ellipse cx="0" cy="-31" rx="52" ry="7" fill="#5a3418"/>
    <rect x="-3" y="-44" width="6" height="14" rx="3" fill="#EFE6D2"/>
    <path d="M0,-100 C17,-76 21,-58 0,-38 C-21,-58 -17,-76 0,-100Z" fill="${C.flame}"/>
    <path d="M0,-78 C8,-66 10,-56 0,-44 C-10,-56 -8,-66 0,-78Z" fill="${C.flameCore}"/>`,

  thali: ({ r = 150 } = {}) => `
    ${shadow(r * 1.04, 16, 0.26)}
    <ellipse cx="0" cy="-6" rx="${r}" ry="${r * 0.2}" fill="${C.brassDark}"/>
    <ellipse cx="0" cy="-13" rx="${r}" ry="${r * 0.2}" fill="${C.brass}"/>
    <ellipse cx="0" cy="-12" rx="${r * 0.84}" ry="${r * 0.15}" fill="${C.brassDark}" opacity=".4"/>
    <ellipse cx="0" cy="-13" rx="${r * 0.8}" ry="${r * 0.135}" fill="${C.brassLight}" opacity=".6"/>
    <path d="M${-r * 0.9},-18 Q${-r * 0.5},${-r * 0.3} ${-r * 0.1},${-r * 0.2}" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/>`,

  bowl: ({ fill = C.kumkum, mound = true } = {}) => `
    ${shadow(50, 8)}
    <path d="M-46,-26 C-46,-4 -26,0 0,0 C26,0 46,-4 46,-26Z" fill="${C.brass}"/>
    <path d="M-46,-26 C-44,-10 -28,-3 -10,-2 C-34,-8 -42,-16 -46,-26Z" fill="${C.brassDark}" opacity=".45"/>
    <ellipse cx="0" cy="-26" rx="46" ry="8" fill="${C.brassDark}"/>
    ${mound ? `<path d="M-38,-27 C-32,-56 32,-56 38,-27 C20,-22 -20,-22 -38,-27Z" fill="${fill}"/>
    <path d="M-20,-40 C-10,-50 8,-50 14,-44" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none" stroke-linecap="round"/>` : ""}`,

  marigold: ({ r = 46 } = {}) => {
    const ring = (n, rr, pr, col, off = 0) =>
      Array.from({ length: n }, (_, i) => {
        const a = ((i / n) * 360 + off) * (Math.PI / 180);
        const x = Math.cos(a) * rr;
        const y = Math.sin(a) * rr;
        return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${pr}" ry="${pr * 0.78}" transform="rotate(${((a * 180) / Math.PI).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${col}"/>`;
      }).join("");
    return `<g transform="translate(0 ${-r * 0.9})">
      ${ring(14, r * 0.66, r * 0.36, C.marigoldDeep)}
      ${ring(11, r * 0.46, r * 0.32, C.marigold, 10)}
      ${ring(8, r * 0.22, r * 0.24, C.flame, 5)}
      <circle r="${r * 0.1}" fill="${C.marigoldDeep}"/></g>`;
  },

  lotus: ({ r = 1 } = {}) => {
    const petal = (rot, col, len = 100, w = 24) =>
      `<path transform="rotate(${rot})" d="M0,0 C${-w},${-len * 0.3} ${-w * 0.8},${-len * 0.7} 0,${-len} C${w * 0.8},${-len * 0.7} ${w},${-len * 0.3} 0,0Z" fill="${col}"/>`;
    return `<g transform="scale(${r})">
      ${shadow(80, 10, 0.18)}
      <ellipse cx="0" cy="-6" rx="86" ry="14" fill="${C.leaf}"/>
      <ellipse cx="0" cy="-9" rx="80" ry="11" fill="${C.leafDark}" opacity=".35"/>
      <g transform="translate(0 -10)">
        ${[-75, 75, -52, 52].map((a) => petal(a, C.roseDeep, 96, 22)).join("")}
        ${[-28, 28, 0].map((a) => petal(a, C.rose, 108, 24)).join("")}
        ${[-12, 12].map((a) => petal(a, "#F3CFCB", 86, 18)).join("")}
        <circle cx="0" cy="-22" r="9" fill="${C.haldi}"/>
      </g></g>`;
  },

  kalash: ({ chunri = false } = {}) => {
    const leaves = [-72, -42, -14, 14, 42, 72]
      .map(
        (a) =>
          `<path transform="translate(0 -122) rotate(${a - 90})" d="M0,0 C26,-14 56,-12 84,0 C56,12 26,14 0,0Z" fill="${C.leaf}"/>
           <path transform="translate(0 -122) rotate(${a - 90})" d="M4,0 L78,0" stroke="${C.leafDark}" stroke-width="2"/>`,
      )
      .join("");
    const dots = Array.from({ length: 7 }, (_, i) => {
      const x = -36 + i * 12;
      return `<circle cx="${x}" cy="${-46 + Math.abs(i - 3) * 1.6}" r="3" fill="${C.kumkum}"/>`;
    }).join("");
    return `
      ${shadow(66, 11)}
      <path d="M-52,-100 C-80,-78 -80,-22 -44,0 L44,0 C80,-22 80,-78 52,-100 Z" fill="${C.brass}"/>
      <path d="M-52,-100 C-78,-78 -78,-26 -48,-4 C-66,-30 -68,-70 -44,-96Z" fill="${C.brassDark}" opacity=".4"/>
      <path d="M30,-92 C52,-70 54,-34 36,-10" stroke="#fff" stroke-opacity=".3" stroke-width="5" fill="none" stroke-linecap="round"/>
      <rect x="-30" y="-124" width="60" height="28" rx="6" fill="${C.brassDark}"/>
      <ellipse cx="0" cy="-124" rx="36" ry="8" fill="${C.brassLight}"/>
      ${leaves}
      ${dots}
      <path d="M-52,-90 Q0,-80 52,-90" stroke="${C.kumkum}" stroke-width="6" fill="none"/>
      <circle cx="0" cy="-154" r="35" fill="#7B5336"/>
      <path d="M-24,-172 Q0,-188 24,-172" stroke="#A57B55" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M-30,-150 Q-12,-140 -26,-128 M10,-182 Q26,-166 20,-146 M-6,-134 Q8,-130 20,-136" stroke="#5a3b24" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>
      ${
        chunri
          ? `<path d="M-34,-122 C-64,-100 -76,-60 -66,-24 L-28,-38 L0,-26 L28,-38 L66,-24 C76,-60 64,-100 34,-122 Z" fill="${C.kumkum}" opacity=".95"/>
             <path d="M-66,-24 L-28,-38 L0,-26 L28,-38 L66,-24" stroke="${C.brassLight}" stroke-width="5" fill="none"/>`
          : ""
      }`;
  },

  bell: () => `
    ${shadow(54, 9)}
    <path d="M-52,0 C-46,-14 -40,-22 -36,-32 C-36,-70 -22,-96 0,-96 C22,-96 36,-70 36,-32 C40,-22 46,-14 52,0 Z" fill="${C.brass}"/>
    <path d="M-52,0 C-46,-14 -40,-22 -36,-32 C-36,-60 -30,-84 -14,-94 C-28,-70 -30,-40 -40,-18Z" fill="${C.brassDark}" opacity=".4"/>
    <path d="M18,-86 C28,-70 28,-48 26,-36" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
    <ellipse cx="0" cy="0" rx="52" ry="8" fill="${C.brassDark}"/>
    <path d="M-30,-36 L30,-36" stroke="${C.brassDark}" stroke-width="3" opacity=".6"/>
    <rect x="-9" y="-134" width="18" height="42" rx="8" fill="${C.brassDark}"/>
    <circle cx="0" cy="-136" r="9" fill="${C.brass}"/>`,

  incense: () => {
    const sticks = [-34, 0, 34]
      .map((x, i) => {
        const dx = (i - 1) * 16;
        return `<line x1="${x}" y1="-14" x2="${x + dx}" y2="-170" stroke="#A47446" stroke-width="4" stroke-linecap="round"/>
          <circle cx="${x + dx}" cy="-170" r="4.5" fill="#E8662A"/>
          <path d="M${x + dx},-176 C${x + dx - 18},-210 ${x + dx + 18},-236 ${x + dx},-276" stroke="#fff" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/>`;
      })
      .join("");
    return `
      ${shadow(80, 10)}
      ${sticks}
      <rect x="-76" y="-18" width="152" height="18" rx="5" fill="${C.wood}"/>
      <rect x="-76" y="-18" width="152" height="6" rx="3" fill="#a77248" opacity=".7"/>
      <circle cx="-34" cy="-18" r="4" fill="#4a2e18"/><circle cx="0" cy="-18" r="4" fill="#4a2e18"/><circle cx="34" cy="-18" r="4" fill="#4a2e18"/>`;
  },

  box: ({ w = 270, h = 150, col = C.earth, rib = C.sand, bow = true } = {}) => `
    ${shadow(w * 0.6, 14, 0.26)}
    <rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="3" fill="${col}"/>
    <rect x="${-w / 2}" y="${-h}" width="${w * 0.12}" height="${h}" fill="#000" opacity=".1"/>
    <rect x="${-w / 2 - 9}" y="${-h - 30}" width="${w + 18}" height="36" rx="4" fill="${col}"/>
    <rect x="${-w / 2 - 9}" y="${-h - 30}" width="${w + 18}" height="10" rx="4" fill="#fff" opacity=".12"/>
    <rect x="-15" y="${-h - 30}" width="30" height="${h + 30}" fill="${rib}"/>
    <rect x="${-w / 2}" y="${-h * 0.42}" width="${w}" height="20" fill="${rib}" opacity=".9"/>
    <rect x="${-w * 0.26}" y="${-h * 0.82}" width="${w * 0.2}" height="${h * 0.3}" rx="3" fill="${C.cream}" opacity=".92"/>
    <path d="M${-w * 0.23},${-h * 0.72} h${w * 0.14} M${-w * 0.23},${-h * 0.64} h${w * 0.1}" stroke="${col}" stroke-width="3" opacity=".55"/>
    ${
      bow
        ? `<path d="M0,${-h - 30} C-62,${-h - 96} -92,${-h - 30} -6,${-h - 28}Z" fill="${rib}"/>
           <path d="M0,${-h - 30} C62,${-h - 96} 92,${-h - 30} 6,${-h - 28}Z" fill="${rib}"/>
           <path d="M0,${-h - 30} C-62,${-h - 96} -92,${-h - 30} -6,${-h - 28}Z" fill="#000" opacity=".08"/>
           <circle cx="0" cy="${-h - 32}" r="13" fill="${rib}"/>`
        : ""
    }`,

  modak: () => `
    ${shadow(40, 6)}
    <path d="M0,-70 C20,-48 42,-38 42,-18 C42,-2 22,3 0,3 C-22,3 -42,-2 -42,-18 C-42,-38 -20,-48 0,-70Z" fill="#F2E3BE"/>
    <path d="M0,-70 C-10,-50 -14,-26 -12,2 M0,-70 C10,-50 14,-26 12,2 M0,-70 C-26,-46 -34,-24 -30,0 M0,-70 C26,-46 34,-24 30,0" stroke="#C9AE72" stroke-width="2.5" fill="none"/>`,

  coins: () => `
    ${shadow(46, 8)}
    ${[0, 1, 2, 3].map((i) => `<ellipse cx="0" cy="${-8 - i * 9}" rx="40" ry="10" fill="${i % 2 ? C.brass : C.brassLight}" stroke="${C.brassDark}" stroke-width="2"/>`).join("")}`,

  matchbox: () => `
    ${shadow(42, 7)}
    <rect x="-42" y="-26" width="84" height="26" rx="3" fill="${C.kumkum}"/>
    <rect x="-42" y="-26" width="84" height="8" fill="#fff" opacity=".14"/>
    <rect x="-24" y="-20" width="48" height="12" rx="2" fill="${C.cream}" opacity=".9"/>`,

  cotton: () => M.bowl({ fill: "#F7F3EA" }),

  kund: () => `
    ${shadow(130, 18, 0.28)}
    <path d="M-124,0 L124,0 L100,-62 L-100,-62Z" fill="${C.copper}"/>
    <path d="M-124,0 L-100,-62 L-88,-62 L-108,0Z" fill="#000" opacity=".12"/>
    <path d="M-100,-62 L100,-62 L74,-96 L-74,-96Z" fill="${C.copperDark}"/>
    <path d="M-86,-66 L86,-66 L64,-90 L-64,-90Z" fill="#2a1a10"/>
    <line x1="-60" y1="-72" x2="40" y2="-84" stroke="${C.wood}" stroke-width="10" stroke-linecap="round"/>
    <line x1="-40" y1="-84" x2="60" y2="-72" stroke="#6e4528" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="0" cy="-110" rx="60" ry="60" fill="${C.flame}" opacity=".3" filter="url(#glow)"/>
    <path d="M-36,-78 C-52,-110 -30,-138 -34,-160 C-6,-138 -2,-100 -14,-78Z" fill="#E8742A"/>
    <path d="M0,-80 C-18,-120 12,-146 6,-190 C40,-150 44,-110 28,-80Z" fill="${C.flame}"/>
    <path d="M8,-82 C0,-110 16,-124 12,-146 C26,-124 28,-104 22,-82Z" fill="${C.flameCore}"/>
    <path d="M32,-78 C24,-100 42,-116 40,-134 C58,-112 58,-92 50,-78Z" fill="#E8742A"/>`,

  leafPlate: ({ r = 180 } = {}) => `
    <path d="M${-r},-6 C${-r * 0.6},${-r * 0.3} ${r * 0.6},${-r * 0.3} ${r},-6 C${r * 0.6},${r * 0.1} ${-r * 0.6},${r * 0.1} ${-r},-6Z" fill="${C.leaf}"/>
    <path d="M${-r},-6 C${-r * 0.6},${-r * 0.3} ${r * 0.6},${-r * 0.3} ${r},-6 C${r * 0.6},${-r * 0.2} ${-r * 0.6},${-r * 0.2} ${-r},-6Z" fill="${C.leafDark}" opacity=".35"/>
    <path d="M${-r * 0.95},-6 L${r * 0.95},-6" stroke="#9AAA86" stroke-width="3"/>
    ${Array.from({ length: 11 }, (_, i) => {
      const x = -r * 0.8 + (i * r * 1.6) / 10;
      return `<path d="M${x},-6 l${r * 0.07},${-r * 0.1} M${x},-6 l${r * 0.07},${r * 0.04}" stroke="#9AAA86" stroke-width="1.6" fill="none" opacity=".8"/>`;
    }).join("")}`,

  rangoli: ({ r = 150 } = {}) => {
    const petals = (n, rad, pr, col) =>
      Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        return `<ellipse cx="${(Math.cos(a) * rad).toFixed(1)}" cy="${(Math.sin(a) * rad * 0.28).toFixed(1)}" rx="${pr}" ry="${pr * 0.28}" fill="${col}"/>`;
      }).join("");
    return `
      <ellipse cx="0" cy="-4" rx="${r}" ry="${r * 0.28}" fill="${C.cream}" opacity=".9"/>
      ${petals(16, r * 0.8, r * 0.16, C.kumkum)}
      ${petals(12, r * 0.55, r * 0.14, C.marigold)}
      ${petals(8, r * 0.3, r * 0.12, C.sage)}
      <ellipse cx="0" cy="-4" rx="${r * 0.1}" ry="${r * 0.03}" fill="${C.earth}"/>`;
  },

  clothRoll: ({ col = C.kumkum } = {}) => `
    ${shadow(70, 8)}
    <rect x="-64" y="-34" width="128" height="34" rx="17" fill="${col}"/>
    <ellipse cx="64" cy="-17" rx="12" ry="17" fill="${C.brassLight}"/>
    <rect x="-64" y="-34" width="128" height="9" rx="4" fill="#fff" opacity=".15"/>
    <path d="M-50,-4 H50" stroke="${C.brassLight}" stroke-width="3" opacity=".8"/>`,

  potli: () => `
    ${shadow(60, 9)}
    <path d="M-52,0 C-70,-40 -48,-86 -20,-100 L20,-100 C48,-86 70,-40 52,0 Z" fill="${C.kumkum}"/>
    <path d="M-52,0 C-70,-40 -48,-86 -20,-100 C-40,-70 -50,-30 -40,0Z" fill="#000" opacity=".16"/>
    <path d="M-30,-100 C-20,-120 20,-120 30,-100Z" fill="${C.kumkum}"/>
    <path d="M-24,-96 H24" stroke="${C.brassLight}" stroke-width="5"/>
    ${[-24, 0, 24].map((x) => `<circle cx="${x}" cy="-44" r="6" fill="${C.brassLight}"/>`).join("")}
    <path d="M-36,-70 Q0,-58 36,-70" stroke="${C.brassLight}" stroke-width="3" fill="none"/>`,

  tin: ({ col = C.kumkum } = {}) => `
    ${shadow(40, 6)}
    <rect x="-38" y="-40" width="76" height="40" rx="5" fill="${C.brassDark}"/>
    <rect x="-38" y="-40" width="76" height="14" rx="5" fill="${C.brass}"/>
    <ellipse cx="0" cy="-40" rx="38" ry="6" fill="${col}"/>`,
};

// ---------- Decorations drawn in absolute coordinates ----------
function mandala(cx, cy, r, col, op = 0.35) {
  const petal = (rot, scale) =>
    `<path transform="translate(${cx} ${cy}) rotate(${rot}) scale(${scale})" d="M0,${-r * 0.45} C${r * 0.13},${-r * 0.65} ${r * 0.13},${-r * 0.86} 0,${-r} C${-r * 0.13},${-r * 0.86} ${-r * 0.13},${-r * 0.65} 0,${-r * 0.45}Z" fill="none" stroke="${col}" stroke-width="2.5"/>`;
  return `<g opacity="${op}">
    ${Array.from({ length: 16 }, (_, i) => petal(i * 22.5, 1)).join("")}
    ${Array.from({ length: 8 }, (_, i) => petal(i * 45 + 22.5, 0.62)).join("")}
    <circle cx="${cx}" cy="${cy}" r="${r * 0.42}" fill="none" stroke="${col}" stroke-width="2.5"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 1.04}" fill="none" stroke="${col}" stroke-width="2.5"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.14}" fill="${col}" opacity=".6"/></g>`;
}

function marigoldAt(x, y, r) {
  return `<g transform="translate(${x} ${y + r * 0.9})">${M.marigold({ r })}</g>`;
}

function garland(x1, y1, x2, y2, sag, n, r, { leaves = false } = {}) {
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 + sag * 2;
  const pt = (t) => [
    (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t ** 2 * x2,
    (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t ** 2 * y2,
  ];
  let out = `<path d="M${x1},${y1} Q${cx},${cy} ${x2},${y2}" stroke="${C.leafDark}" stroke-width="3" fill="none"/>`;
  for (let i = 0; i <= n; i++) {
    const [x, y] = pt(i / n);
    if (leaves) {
      out += `<g transform="translate(${x} ${y}) rotate(90)"><path d="M0,0 C20,-12 56,-10 90,0 C56,10 20,12 0,0Z" fill="${C.leaf}"/><path d="M4,0 L84,0" stroke="${C.leafDark}" stroke-width="2"/></g>`;
    }
    out += marigoldAt(x, y - r * 0.4, r);
  }
  return out;
}

// ---------- Scene engine ----------
let uid = 0;

function renderScene({ W, H, tone, items, arch = true, mandalaOn = true, sun = false, garlandOn = false, toran = false, variant = 1, tableFrac = 0.66 }) {
  const P = TONES[tone];
  const k = Math.min(W / 1000, H / 1250);
  const tableY = H * tableFrac;
  const archW = Math.min(W * 0.66, H * 0.62);
  const archX = (W - archW) / 2;
  const archTop = H * 0.11;
  const r = archW / 2;
  const gid = `g${uid++}`;
  const dark = tone === "earth";

  const sorted = [...items].sort((a, b) => a.z - b.z);
  const body = sorted
    .map((it) => `<g transform="translate(${it.x.toFixed(1)} ${it.y.toFixed(1)}) scale(${(it.s * k * BOOST).toFixed(3)})">${M[it.m](it.o ?? {})}</g>`)
    .join("\n");

  // Variants: 1 = as composed, 2 = close-up, 3 = mirrored.
  let itemsGroup = body;
  if (variant === 2) {
    const px = W / 2;
    const py = H * 0.86;
    itemsGroup = `<g transform="translate(${px} ${py}) scale(1.32) translate(${-px} ${-py})">${body}</g>`;
  } else if (variant === 3) {
    itemsGroup = `<g transform="translate(${W} 0) scale(-1 1)">${body}</g>`;
  }

  const archPath = `M${archX},${tableY} L${archX},${archTop + r} A${r},${r} 0 0 1 ${archX + archW},${archTop + r} L${archX + archW},${tableY} Z`;
  const inset = 22 * k;
  const innerR = r - inset;
  const innerPath = `M${archX + inset},${tableY} L${archX + inset},${archTop + r} A${innerR},${innerR} 0 0 1 ${archX + archW - inset},${archTop + r} L${archX + archW - inset},${tableY}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <filter id="soft" x="-40%" y="-200%" width="180%" height="500%"><feGaussianBlur stdDeviation="${7}"/></filter>
    <filter id="glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="16"/></filter>
    <radialGradient id="${gid}-light" cx="50%" cy="38%" r="70%">
      <stop offset="0" stop-color="#fff" stop-opacity="${dark ? 0.12 : 0.5}"/>
      <stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${gid}-table" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${P.floor}"/>
      <stop offset="1" stop-color="${dark ? "#3c2e22" : P.cloth}"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${P.wall}"/>
  ${sun ? `<circle cx="${W / 2}" cy="${archTop + r * 0.9}" r="${r * 0.72}" fill="${dark ? C.flame : "#fff"}" opacity="${dark ? 0.22 : 0.4}"/>` : ""}
  ${arch ? `<path d="${archPath}" fill="${P.arch}"/><path d="${innerPath}" fill="none" stroke="${dark ? C.brassLight : C.sand}" stroke-width="${3 * k}" opacity=".8"/>` : ""}
  ${arch && mandalaOn ? mandala(W / 2, archTop + r * 1.05, r * 0.62, dark ? C.brassLight : P.cloth, dark ? 0.3 : 0.32) : ""}
  <rect width="${W}" height="${H}" fill="url(#${gid}-light)"/>
  ${garlandOn ? garland(archX + 8, archTop + r * 1.25, archX + archW - 8, archTop + r * 1.25, r * 0.28, 12, 26 * k) : ""}
  ${toran ? garland(archX + 4, archTop + r * 0.95, archX + archW - 4, archTop + r * 0.95, r * 0.34, 10, 24 * k, { leaves: true }) : ""}
  <rect y="${tableY}" width="${W}" height="${H - tableY}" fill="url(#${gid}-table)"/>
  <rect y="${tableY}" width="${W}" height="${6 * k}" fill="#000" opacity=".1"/>
  <rect y="${tableY + 6 * k}" width="${W}" height="${3 * k}" fill="#fff" opacity=".25"/>
  ${Array.from({ length: Math.ceil(W / (44 * k)) }, (_, i) => `<path d="M${i * 44 * k + 22 * k},${tableY + 16 * k} l${8 * k},${8 * k} l${-8 * k},${8 * k} l${-8 * k},${-8 * k}Z" fill="${dark ? C.brassLight : "#fff"}" opacity=".28"/>`).join("")}
  ${itemsGroup}
</svg>`;
}

// ---------- Compositions ----------
const BOOST = 1.42; // global item scale so objects fill the frame
const I = (m, x, y, s = 1, o, z) => ({ m, x, y, s, o, z: z ?? y });

/** A thali with items resting on it. dx is in thali-local units. */
function onThali(tx, ty, ts, k, list) {
  return list.map(({ m, dx, dy = 0, s = 1, o }) =>
    I(m, tx + dx * ts * k * BOOST, ty - (12 + dy) * ts * k * BOOST, s * ts, o, ty + 1));
}

const recipes = {
  "daily-pooja-kit": ({ W, H, k }) => {
    const tx = W * 0.5, ty = H * 0.85, ts = 1.3;
    return [
      I("incense", W * 0.2, H * 0.76, 1),
      I("bell", W * 0.82, H * 0.77, 1),
      I("thali", tx, ty, ts, { r: 150 }),
      ...onThali(tx, ty, ts, k, [
        { m: "diya", dx: -62, s: 0.82 },
        { m: "bowl", dx: 36, s: 0.62, o: { fill: C.kumkum } },
        { m: "bowl", dx: 96, s: 0.55, o: { fill: C.haldi } },
        { m: "marigold", dx: -112, dy: 0, s: 0.7, o: { r: 40 } },
      ]),
      I("lotus", W * 0.18, H * 0.93, 0.8),
      I("marigold", W * 0.84, H * 0.92, 1, { r: 44 }),
    ];
  },
  "griha-pravesh-pooja-kit": ({ W, H, k }) => [
    I("kalash", W * 0.5, H * 0.8, 1.5),
    I("box", W * 0.2, H * 0.9, 0.9, { col: C.earth, rib: C.sand }),
    I("marigold", W * 0.76, H * 0.9, 1.1, { r: 46 }),
    I("marigold", W * 0.86, H * 0.93, 0.9, { r: 40 }),
    I("diya", W * 0.67, H * 0.94, 0.9),
    I("bowl", W * 0.36, H * 0.95, 0.75, { fill: C.haldi }),
  ],
  "ganesh-pooja-kit": ({ W, H, k }) => {
    const tx = W * 0.5, ty = H * 0.86, ts = 1.2;
    return [
      I("clothRoll", W * 0.2, H * 0.8, 1.2),
      I("bell", W * 0.82, H * 0.78, 1),
      I("thali", tx, ty, ts, { r: 150 }),
      ...onThali(tx, ty, ts, k, [
        { m: "modak", dx: -70, s: 0.8 },
        { m: "modak", dx: -10, s: 0.9 },
        { m: "modak", dx: 50, s: 0.8 },
        { m: "diya", dx: 108, s: 0.6 },
      ]),
      I("marigold", W * 0.17, H * 0.93, 1.05, { r: 46 }),
      I("bowl", W * 0.82, H * 0.93, 0.8, { fill: C.kumkum }),
    ];
  },
  "lakshmi-pooja-kit": ({ W, H, k }) => {
    const tx = W * 0.5, ty = H * 0.86, ts = 1.25;
    return [
      I("kalash", W * 0.2, H * 0.78, 1.15),
      I("coins", W * 0.82, H * 0.78, 1.1),
      I("lotus", W * 0.5, H * 0.74, 1.25),
      I("thali", tx, ty, ts, { r: 150 }),
      ...onThali(tx, ty, ts, k, [
        { m: "diya", dx: -76, s: 0.8 },
        { m: "coins", dx: 14, s: 0.65 },
        { m: "bowl", dx: 90, s: 0.6, o: { fill: C.kumkum } },
      ]),
      I("marigold", W * 0.17, H * 0.94, 0.9, { r: 40 }),
      I("diya", W * 0.84, H * 0.93, 0.85),
    ];
  },
  "havan-samagri-kit": ({ W, H, k }) => [
    I("kund", W * 0.5, H * 0.84, 1.45),
    I("bowl", W * 0.17, H * 0.78, 0.9, { fill: "#6B4A2E" }),
    I("bowl", W * 0.83, H * 0.78, 0.9, { fill: C.haldi }),
    I("bowl", W * 0.28, H * 0.94, 0.8, { fill: "#C2A26A" }),
    I("bowl", W * 0.74, H * 0.95, 0.8, { fill: "#3d3a2e" }),
    I("matchbox", W * 0.5, H * 0.97, 1),
  ],
  "satyanarayan-pooja-kit": ({ W, H, k }) => [
    I("leafPlate", W * 0.5, H * 0.9, 1.7, { r: 180 }),
    I("kalash", W * 0.5, H * 0.87, 1.3),
    I("bowl", W * 0.2, H * 0.78, 0.9, { fill: C.haldi }),
    I("bell", W * 0.82, H * 0.78, 0.9),
    I("marigold", W * 0.3, H * 0.93, 0.95, { r: 42 }),
    I("marigold", W * 0.68, H * 0.94, 0.95, { r: 42 }),
    I("clothRoll", W * 0.2, H * 0.92, 0.85, { col: C.haldi }),
  ],
  "daily-pooja-essentials": ({ W, H, k }) => [
    I("incense", W * 0.2, H * 0.76, 1),
    I("tin", W * 0.8, H * 0.76, 1.3, { col: C.kumkum }),
    I("bowl", W * 0.36, H * 0.84, 0.95, { fill: C.kumkum }),
    I("bowl", W * 0.5, H * 0.88, 0.95, { fill: C.haldi }),
    I("cotton", W * 0.64, H * 0.84, 0.95),
    I("matchbox", W * 0.24, H * 0.93, 1.1),
    I("diya", W * 0.78, H * 0.94, 0.8),
    I("clothRoll", W * 0.5, H * 0.99, 0.6, { col: C.kumkum }),
  ],
  "spiritual-gift-box": ({ W, H, k }) => [
    I("box", W * 0.5, H * 0.84, 1.45, { col: C.earth, rib: C.brassLight }),
    I("lotus", W * 0.2, H * 0.92, 0.85),
    I("diya", W * 0.82, H * 0.92, 0.95, { color: C.brass, dark: C.brassDark }),
    I("incense", W * 0.15, H * 0.76, 0.9),
    I("bell", W * 0.86, H * 0.77, 0.8),
  ],
  "diwali-pooja-collection": ({ W, H, k }) => [
    I("rangoli", W * 0.5, H * 0.95, 2.4, { r: 150 }),
    I("box", W * 0.5, H * 0.82, 1.2, { col: C.kumkum, rib: C.brassLight }),
    I("diya", W * 0.22, H * 0.9, 1),
    I("diya", W * 0.78, H * 0.9, 1),
    I("diya", W * 0.35, H * 0.96, 0.85),
    I("diya", W * 0.65, H * 0.96, 0.85),
    I("diya", W * 0.12, H * 0.8, 0.8),
    I("diya", W * 0.88, H * 0.8, 0.8),
    I("marigold", W * 0.5, H * 0.97, 0.9, { r: 40 }),
  ],
  "navratri-pooja-set": ({ W, H, k }) => [
    I("kalash", W * 0.5, H * 0.82, 1.5, { chunri: true }),
    I("clothRoll", W * 0.2, H * 0.84, 1.1, { col: C.kumkum }),
    I("bowl", W * 0.8, H * 0.82, 0.9, { fill: C.kumkum }),
    I("diya", W * 0.3, H * 0.94, 0.95),
    I("diya", W * 0.7, H * 0.94, 0.95),
    I("marigold", W * 0.5, H * 0.96, 0.95, { r: 42 }),
  ],
  "incense-and-dhoop-set": ({ W, H, k }) => [
    I("incense", W * 0.34, H * 0.84, 1.5),
    I("incense", W * 0.68, H * 0.78, 1.2),
    I("bowl", W * 0.2, H * 0.94, 0.9, { fill: "#6B4A2E" }),
    I("bowl", W * 0.5, H * 0.96, 0.9, { fill: "#8f7a54" }),
    I("matchbox", W * 0.8, H * 0.94, 1.1),
  ],
  "brass-diya-and-wicks-set": ({ W, H, k }) => [
    I("diya", W * 0.34, H * 0.84, 1.55, { color: C.brass, dark: C.brassDark }),
    I("diya", W * 0.7, H * 0.8, 1.2, { color: C.brass, dark: C.brassDark }),
    I("cotton", W * 0.2, H * 0.94, 1),
    I("matchbox", W * 0.52, H * 0.95, 1.1),
    I("cotton", W * 0.82, H * 0.94, 0.85),
  ],
  "festive-gifting-hamper": ({ W, H, k }) => {
    const tx = W * 0.5, ty = H * 0.78, ts = 1.0;
    return [
      I("potli", W * 0.22, H * 0.8, 1.5),
      I("thali", W * 0.6, H * 0.84, 1.35, { r: 150 }),
      ...onThali(W * 0.6, H * 0.84, 1.35, k, [
        { m: "diya", dx: -60, s: 0.8, o: { color: C.brass, dark: C.brassDark } },
        { m: "bowl", dx: 40, s: 0.6, o: { fill: C.kumkum } },
        { m: "bowl", dx: 100, s: 0.55, o: { fill: C.haldi } },
      ]),
      I("incense", W * 0.82, H * 0.76, 0.85),
      I("marigold", W * 0.4, H * 0.95, 0.9, { r: 40 }),
      I("tin", W * 0.14, H * 0.94, 1.1, { col: C.haldi }),
    ];
  },
  // ---- Categories ----
  "cat-pooja-kits": ({ W, H, k }) => [
    I("box", W * 0.5, H * 0.82, 1.5, { col: C.earth, rib: C.sand }),
    I("diya", W * 0.2, H * 0.92, 0.95),
    I("bowl", W * 0.8, H * 0.92, 0.9, { fill: C.kumkum }),
    I("marigold", W * 0.34, H * 0.96, 0.9, { r: 40 }),
    I("bell", W * 0.84, H * 0.78, 0.85),
  ],
  "cat-daily-essentials": ({ W, H, k }) => [
    I("incense", W * 0.28, H * 0.82, 1.3),
    I("diya", W * 0.66, H * 0.84, 1.35, { color: C.brass, dark: C.brassDark }),
    I("bowl", W * 0.2, H * 0.95, 0.85, { fill: C.kumkum }),
    I("bowl", W * 0.5, H * 0.95, 0.85, { fill: C.haldi }),
    I("cotton", W * 0.8, H * 0.95, 0.85),
  ],
  "cat-festive-collections": ({ W, H, k }) => [
    I("rangoli", W * 0.5, H * 0.95, 2.2, { r: 150 }),
    I("diya", W * 0.3, H * 0.84, 1.1),
    I("diya", W * 0.7, H * 0.84, 1.1),
    I("diya", W * 0.5, H * 0.9, 1.2),
    I("diya", W * 0.18, H * 0.95, 0.8),
    I("diya", W * 0.82, H * 0.95, 0.8),
  ],
  "cat-spiritual-gifting": ({ W, H, k }) => [
    I("box", W * 0.46, H * 0.84, 1.5, { col: C.leaf, rib: C.cream }),
    I("lotus", W * 0.8, H * 0.92, 0.85),
    I("diya", W * 0.18, H * 0.93, 0.9, { color: C.brass, dark: C.brassDark }),
  ],
  // ---- Hero & brand ----
  hero: ({ W, H, k }) => {
    const tx = W * 0.5, ty = H * 0.86, ts = 1.55;
    return [
      I("kalash", W * 0.2, H * 0.8, 1.25),
      I("bell", W * 0.82, H * 0.79, 1.15),
      I("thali", tx, ty, ts, { r: 150 }),
      ...onThali(tx, ty, ts, k, [
        { m: "diya", dx: -62, s: 0.85 },
        { m: "diya", dx: 40, s: 0.7 },
        { m: "bowl", dx: 100, s: 0.55, o: { fill: C.kumkum } },
        { m: "marigold", dx: -112, s: 0.7, o: { r: 40 } },
      ]),
      I("lotus", W * 0.84, H * 0.94, 0.95),
    ];
  },
  "brand-story": ({ W, H, k }) => [
    I("diya", W * 0.5, H * 0.84, 1.8),
    I("marigold", W * 0.26, H * 0.9, 1.3, { r: 46 }),
    I("marigold", W * 0.74, H * 0.9, 1.3, { r: 46 }),
    I("bowl", W * 0.2, H * 0.78, 0.95, { fill: C.haldi }),
    I("incense", W * 0.82, H * 0.78, 1.1),
    I("lotus", W * 0.5, H * 0.96, 0.8),
  ],
  "about-wide": ({ W, H, k }) => [
    I("kalash", W * 0.16, H * 0.8, 1.2),
    I("thali", W * 0.46, H * 0.86, 1.3, { r: 150 }),
    ...onThali(W * 0.46, H * 0.86, 1.3, k, [
      { m: "diya", dx: -50, s: 0.85 },
      { m: "bowl", dx: 50, s: 0.62, o: { fill: C.kumkum } },
    ]),
    I("bell", W * 0.76, H * 0.8, 1.1),
    I("lotus", W * 0.9, H * 0.92, 0.8),
    I("incense", W * 0.64, H * 0.94, 0.8),
  ],
  "about-portrait": ({ W, H, k }) => [
    I("box", W * 0.5, H * 0.82, 1.3, { col: C.earth, rib: C.brassLight }),
    I("diya", W * 0.2, H * 0.92, 1),
    I("diya", W * 0.8, H * 0.92, 1),
    I("marigold", W * 0.5, H * 0.95, 1.1, { r: 44 }),
  ],
};

// ---------- Jobs ----------
const jobs = [];
const productScenes = [
  ["daily-pooja-kit", "sand"],
  ["griha-pravesh-pooja-kit", "sage"],
  ["ganesh-pooja-kit", "blush"],
  ["lakshmi-pooja-kit", "gold"],
  ["havan-samagri-kit", "earth"],
  ["satyanarayan-pooja-kit", "gold"],
  ["daily-pooja-essentials", "cream"],
  ["spiritual-gift-box", "sage"],
  ["diwali-pooja-collection", "earth"],
  ["navratri-pooja-set", "blush"],
  ["incense-and-dhoop-set", "sage"],
  ["brass-diya-and-wicks-set", "sand"],
  ["festive-gifting-hamper", "blush"],
];
for (const [slug, tone] of productScenes) {
  for (let v = 1; v <= 3; v++) {
    const t = TONE_ORDER[(TONE_ORDER.indexOf(tone) + (v - 1) * 2) % TONE_ORDER.length];
    jobs.push({
      file: `products/${slug}-${v}.jpg`,
      scene: { W: 1000, H: 1250, tone: v === 1 ? tone : t, variant: v, recipe: slug, mandalaOn: v !== 2, garlandOn: slug === "diwali-pooja-collection" && v === 1, sun: v === 3 },
    });
  }
}
for (const [slug, tone] of [
  ["pooja-kits", "sand"],
  ["daily-essentials", "sage"],
  ["festive-collections", "earth"],
  ["spiritual-gifting", "blush"],
]) {
  jobs.push({ file: `categories/${slug}.jpg`, scene: { W: 1000, H: 1250, tone, recipe: `cat-${slug}`, garlandOn: slug === "festive-collections" } });
}
jobs.push({ file: "hero/hero.jpg", scene: { W: 1200, H: 1500, tone: "sage", recipe: "hero", sun: true, toran: true } });
jobs.push({ file: "brand/story.jpg", scene: { W: 1000, H: 1250, tone: "gold", recipe: "brand-story", sun: true } });
jobs.push({ file: "brand/about-wide.jpg", scene: { W: 1500, H: 1000, tone: "cream", recipe: "about-wide", sun: false, tableFrac: 0.68 } });
jobs.push({ file: "brand/about-portrait.jpg", scene: { W: 1000, H: 1250, tone: "blush", recipe: "about-portrait", garlandOn: true } });

for (const job of jobs) {
  const { recipe, ...rest } = job.scene;
  const k = Math.min(rest.W / 1000, rest.H / 1250);
  const items = recipes[recipe]({ W: rest.W, H: rest.H, k });
  const svg = renderScene({ ...rest, items });
  const target = path.join(OUT, job.file);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await sharp(Buffer.from(svg)).jpeg({ quality: 82, mozjpeg: true }).toFile(target);
}
console.log(`Generated ${jobs.length} images in ${OUT}`);
