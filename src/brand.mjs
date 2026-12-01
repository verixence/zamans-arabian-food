/* Zaman's logo: Arabic calligraphy wordmark (زمان) in gold foil with an English lockup.
   Pure vector paths from brand-src/logo-data.json, so nothing depends on a web font. */
import fs from "node:fs";
const L = JSON.parse(fs.readFileSync(new URL("../brand-src/logo-data.json", import.meta.url), "utf8"));

const TONES = {
  /* gold foil on dark green / black */
  dark: {
    foil: [["0", "#fff4c8"], ["0.26", "#ecca6e"], ["0.5", "#b9892f"], ["0.6", "#f4dc92"], ["0.82", "#cfa246"], ["1", "#94701f"]],
    en: "#ead9a4", rule: "#c9a44a",
  },
  /* deeper antique gold on cream / white */
  light: {
    foil: [["0", "#c9a04a"], ["0.3", "#a67a24"], ["0.5", "#7a5616"], ["0.62", "#b88a30"], ["0.85", "#8f6a1f"], ["1", "#5e420f"]],
    en: "#0b221a", rule: "#a8842e",
  },
};
const grad = (id, tone) => `<linearGradient id="${id}" x1="0" y1="0" x2="0.18" y2="1">${TONES[tone].foil.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
/* ref=true: point at the shared in-page sprite (spriteSvg) instead of repeating the outline. */
const NAME = new Map(Object.entries(L).filter(([, v]) => v && v.d).map(([k, v]) => [v, k]));
const place = (p, x, y, s, ref) => {
  const t = `transform="translate(${+x.toFixed(2)} ${+y.toFixed(2)}) scale(${+s.toFixed(4)})"`;
  return ref ? `<use href="#zlp-${NAME.get(p)}" ${t}/>` : `<path ${t} d="${p.d}"/>`;
};
const diamond = (cx, cy, r) => `M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}L${cx - r} ${cy}Z`;
const open = (w, h, { cls, label, standalone }) => `<svg${standalone ? ' xmlns="http://www.w3.org/2000/svg"' : ""}${cls ? ` class="${cls}"` : ""} viewBox="0 0 ${w} ${h}"${label ? ` role="img" aria-label="${label}"` : ' aria-hidden="true" focusable="false"'}>${label ? `<title>${label}</title>` : ""}`;

/* Stacked logo: calligraphy over an ornament rule and "ZAMAN’S ARABIAN FOOD". */
export function logoStacked({ tone = "dark", id = "zl", cls = "", label = "", standalone = false, ref = false } = {}) {
  const t = TONES[tone];
  const W = 440, enW = 392, enS = enW / L.en.w;
  const aX = (W - L.arabic.w) / 2, aY = 8;
  const ruleY = aY + L.arabic.h + 22;
  const enY = ruleY + 18;
  const H = Math.ceil(enY + L.en.h * enS + 8);
  return `${open(W, H, { cls, label, standalone })}${ref ? "" : `<defs>${grad(id, tone)}</defs>`}
<g fill="url(#${id})">${place(L.arabic, aX, aY, 1, ref)}</g>
<g fill="${t.rule}"><rect x="${W / 2 - 150}" y="${ruleY - 0.6}" width="128" height="1.2"/><rect x="${W / 2 + 22}" y="${ruleY - 0.6}" width="128" height="1.2"/><path d="${diamond(W / 2, ruleY, 7)}"/><path d="${diamond(W / 2 - 160, ruleY, 3)}"/><path d="${diamond(W / 2 + 160, ruleY, 3)}"/></g>
<g fill="${t.en}">${place(L.en, (W - enW) / 2, enY, enS, ref)}</g></svg>`;
}

/* Horizontal lockup for the header: calligraphy | ZAMAN’S / ARABIAN FOOD. */
export function logoHorizontal({ tone = "dark", id = "zh", cls = "", label = "", standalone = false, ref = false } = {}) {
  const t = TONES[tone];
  const aS = 100 / L.arabic.h, aW = L.arabic.w * aS;
  const colX = aW + 34, colW = 222;
  const nS = colW / L.enName.w, sS = colW / L.enSub.w;
  const nH = L.enName.h * nS, sH = L.enSub.h * sS, gap = 11;
  const top = (100 - (nH + gap + sH)) / 2 + 4;
  const W = Math.ceil(colX + colW + 2);
  return `${open(W, 104, { cls, label, standalone })}${ref ? "" : `<defs>${grad(id, tone)}</defs>`}
<g fill="url(#${id})">${place(L.arabic, 0, 2, aS, ref)}</g>
<rect x="${aW + 16}" y="22" width="1.4" height="60" fill="${t.rule}" opacity="0.7"/>
<g fill="${t.en}">${place(L.enName, colX, top, nS, ref)}</g>
<g fill="${t.rule}">${place(L.enSub, colX, top + nH + gap, sS, ref)}</g></svg>`;
}

/* Calligraphy only (used where the English name is already printed nearby). */
export function logoArabic({ tone = "dark", id = "za", cls = "", label = "" } = {}) {
  return `${open(L.arabic.w + 8, L.arabic.h + 8, { cls, label })}<defs>${grad(id, tone)}</defs><g fill="url(#${id})">${place(L.arabic, 4, 4, 1)}</g></svg>`;
}

/* Square monogram: ز inside an eight-point (khatam) frame on emerald.
   bleed=true fills the square edge to edge (maskable/apple icons, artwork kept inside the safe circle). */
export function monogram({ bleed = false, small = false } = {}) {
  const S = 512, c = S / 2;
  const glyphH = small ? 400 : bleed ? 196 : 226;
  const s = glyphH / L.monogram.h;
  const gx = c - (L.monogram.w * s) / 2, gy = c - (L.monogram.h * s) / 2;
  const half = bleed ? 140 : 156;
  const sq = (r, rot) => `<rect x="${c - r}" y="${c - r}" width="${2 * r}" height="${2 * r}" transform="rotate(${rot} ${c} ${c})"/>`;
  const frame = small ? "" : `<g fill="none" stroke="url(#mg)" stroke-width="${bleed ? 7 : 9}" stroke-linejoin="round">${sq(half, 0)}${sq(half, 45)}</g>`;
  const bg = bleed
    ? `<rect width="${S}" height="${S}" fill="url(#mb)"/>`
    : `<rect width="${S}" height="${S}" rx="112" fill="url(#mb)"/><rect x="18" y="18" width="${S - 36}" height="${S - 36}" rx="96" fill="none" stroke="#c9a44a" stroke-opacity="0.65" stroke-width="${small ? 14 : 8}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}"><defs>${grad("mg", "dark")}<radialGradient id="mb" cx="0.5" cy="0.38" r="0.75"><stop offset="0" stop-color="#17463a"/><stop offset="0.6" stop-color="#0b221a"/><stop offset="1" stop-color="#06140f"/></radialGradient></defs>${bg}${frame}<g fill="url(#mg)">${place(L.monogram, gx, gy, s)}</g></svg>`;
}

export const brandFiles = () => ({
  "logo.svg": logoStacked({ tone: "dark", standalone: true, label: "Zaman’s Arabian Food" }),
  "logo-on-dark.svg": logoStacked({ tone: "dark", standalone: true, label: "Zaman’s Arabian Food" }),
  "logo-on-light.svg": logoStacked({ tone: "light", standalone: true, label: "Zaman’s Arabian Food" }),
  "logo-horizontal-on-dark.svg": logoHorizontal({ tone: "dark", standalone: true, label: "Zaman’s Arabian Food" }),
  "logo-horizontal-on-light.svg": logoHorizontal({ tone: "light", standalone: true, label: "Zaman’s Arabian Food" }),
  "monogram.svg": monogram(),
});

/* One hidden sprite per page holding the outlines and foil gradient; placements use ref:true with id "zlg-<tone>". */
export function spriteSvg() {
  const paths = [...NAME].filter(([, k]) => k !== "monogram").map(([p, k]) => `<path id="zlp-${k}" d="${p.d}"/>`).join("");
  return `<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>${grad("zlg-dark", "dark")}${paths}</defs></svg>`;
}
