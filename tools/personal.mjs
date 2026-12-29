import { readFileSync, writeFileSync } from "node:fs";
import { label, base, sans, medium, mono } from "./art.mjs";
import { palette } from "./lab-art.mjs";
const fields = JSON.parse(
  readFileSync(new URL("./personal.json", import.meta.url)),
);
export const { building, speedcubing } = fields;
const times = ["single", "ao5", "ao12"].map((k) => speedcubing[k]);
for (const time of times)
  if (time !== null && (!Number.isFinite(time) || time <= 0 || time >= 3600))
    throw Error("Enter a positive solve time in seconds or null");
export function timeText(s) {
  if (s === null) return "—";
  const cs = Math.round(100 * s);
  return (
    (cs >= 6000 ? Math.floor(cs / 6000) + ":" : "") +
    ((cs % 6000) / 100).toFixed(2).padStart(cs >= 6000 ? 5 : 4, "0")
  );
}
const motion = `<style>
@media (prefers-reduced-motion:no-preference){
.hover{animation:lift 4.8s ease-in-out infinite}.glint{animation:glow 3.1s ease-in-out infinite}.later{animation-delay:-1.5s}
@keyframes lift{0%,100%{transform:translateY(3px)}50%{transform:translateY(-6px)}}
@keyframes glow{0%,100%{opacity:.35}45%{opacity:1}}
}</style>`;
const line = (x1, y1, x2, y2, color, w = 2) =>
  `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`;
const dot = (x, y, r, c) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const star = (x, y, s, c) =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M0-15Q2-2 14 0Q2 2 0 15Q-2 2-14 0Q-2-2 0-15" fill="${c}"/>`;
function frame(w, h, p, flip = false) {
  return (
    motion +
    `<defs>
  <linearGradient id="page" x1="${flip ? 1 : 0}" y1="0" x2="${flip ? 0 : 1}" y2=".28"><stop stop-color="${p.paper}"/><stop offset="1" stop-color="${p.panel}"/></linearGradient>
  <pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse">${dot(2, 2, 1.2, p.dots)}</pattern>
  <linearGradient id="ice" x1=".2" y1="0" x2=".7" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#b8dbff"/></linearGradient>
  <linearGradient id="indigo" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#9675ff"/><stop offset="1" stop-color="#3544ae"/></linearGradient>
  <linearGradient id="aqua" x2="1" y2="1"><stop stop-color="#9dffeb"/><stop offset="1" stop-color="#12bca9"/></linearGradient>
  </defs><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="24" fill="url(#page)" stroke="${p.line}" stroke-width="1.6"/>`
  );
}
function book(p) {
  const path =
    "M-145-46L-23-102Q-6-110 4-98L123-36Q141-27 121-17L6 43Q-8 51-27 41L-145-23Q-166-35-145-46Z";
  return `<ellipse cy="70" rx="130" ry="29" fill="#17285b" opacity=".16"/>
  <g class="hover"><path d="${path}" fill="#343ca1" transform="translate(0 41)"/>
  <path d="M-154-28V6Q-154 12-142 18L-27 82Q-8 92 6 84L123 23Q132 17 132 13V-26Z" fill="url(#indigo)"/>
  <path d="M-146-25V2L-25 69Q-10 77 7 70L126 8V-17Z" fill="#9fa9ea"/>
  <path d="M-12 50V75Q-3 75 7 70L126 8V-17Z" fill="#e2f5ff"/>
  <path d="M-138-12L-27 49M-138-4L-27 57M6 53L117-4M6 61L119 3" stroke="#6a78c9" stroke-width="2" opacity=".6"/>
  <path d="${path}" fill="#404ab6" transform="translate(0 7)"/><path d="${path}" stroke="#9d9eff" stroke-width="2" fill="url(#indigo)"/>
  <path d="M-51 15L-21 31Q-12 36-1 30L88-15" stroke="#b4afff" stroke-width="2" fill="none"/>
  <path d="M-91-70L38 0" stroke="#47f6d3" stroke-width="12"/>
  <path d="M40 44L60 34V74L50 71L40 84Z" fill="#08ba9c"/>
  <g transform="translate(-67 -139) skewY(13)">
  <rect width="160" height="113" rx="13" fill="#5cbdd3" transform="translate(-8 7)"/>
  <rect width="160" height="113" rx="13" fill="url(#ice)" stroke="#fff" stroke-width="2.5"/>
  <rect x="14" y="14" width="40" height="42" rx="9" fill="url(#indigo)"/>
  ${label("?", 34, 46, 31, "#fff", sans, 0, "center")}
  ${line(69, 24, 137, 24, "#526bb1", 7) + line(69, 40, 112, 40, "#8798d5", 7)}
  <rect x="15" y="71" width="129" height="29" rx="7" fill="#a4efde" stroke="#55c9b0" stroke-width="1.5"/>
  <path d="M25 84L31 90L42 78" stroke="#007565" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  ${line(55, 85, 117, 85, "#0f9485", 6)}</g></g>
  <g class="glint">${star(-111, -108, 1.25, p.mint) + star(159, -65, 1.2, p.gold) + star(89, 69, 0.78, p.violet)}</g>
  <g class="glint later">${star(-148, -78, 0.6, p.violet) + star(127, -105, 0.54, p.blue)}</g>`;
}
function papyrus(vi, m, p) {
  const w = m ? 640 : 1120,
    h = m ? 369 : 284;
  const title = vi ? "Đang phát triển" : "Currently building";
  const [a, b] = building[vi ? "vi" : "en"];
  const action = vi ? "Dùng thử" : "Try the demo";
  let s = frame(w, h, p);
  s += `<rect x="${m ? 355 : 678}" y="6" width="${m ? 274 : 430}" height="${m ? 183 : 270}" rx="20" opacity=".25" fill="url(#grid)"/>`;
  s += `<g transform="translate(${m ? "503 116" : "891 161"}) scale(${m ? 0.63 : 0.985})">${book(p)}</g>`;
  const x = m ? 34 : 45;
  s +=
    `<g opacity=".15">${dot(x + 9, 42, 13, p.mint)}</g>` +
    dot(x + 9, 42, 6, p.mint);
  s += label(title, x + 32, 50, m ? 25 : 23, p.mint, sans, -0.5);
  s += label(
    building.name,
    x - 2,
    m ? 138 : 115,
    m ? 67 : 58,
    p.ink,
    sans,
    -2.5,
  );
  s += label(a, x, m ? 219 : 164, m ? 28 : 26, p.sub, medium, -0.65);
  s += label(b, x, m ? 257 : 199, m ? 28 : 26, p.sub, medium, -0.65);
  const y = m ? 319 : 250,
    arrow = x + (vi ? (m ? 155 : 130) : m ? 204 : 179);
  s += label(action, x, y, m ? 29 : 25, p.blue, sans, -0.6);
  s += `<path d="M${arrow} ${y - 1}l16-16m-15 0h15v15" stroke="${p.blue}" fill="none" stroke-linecap="round" stroke-width="3.6"/>`;
  return base(w, h, title + " · " + building.name, s);
}
function clock(p) {
  const ticks = Array.from(
    { length: 12 },
    (_, i) =>
      `<g transform="rotate(${i * 30})">${line(0, -33, 0, i % 3 ? -30 : -27, "#5065a3", i % 3 ? 2 : 3)}</g>`,
  ).join("");
  return `<path d="M-8-44V-60H8V-44M29-32L41-45" stroke="#4755b1" stroke-width="10" fill="none"/><rect x="-15" y="-65" width="30" height="12" rx="5" fill="#9480ff"/>
  ${dot(0, 4, 50, "#323c98") + dot(0, 0, 50, "url(#indigo)") + dot(0, 0, 41, "url(#ice)")}
  <path d="M0 0L0-37A37 37 0 0 1 32 18Z" fill="url(#aqua)"/>${ticks}
  <path d="M-6 11L13-24" stroke-linecap="round" stroke="#352d87" stroke-width="5"/>${dot(0, 0, 6, "#5141b9") + dot(0, 0, 2.5, "white")}
  <g class="glint">${star(51, -40, 0.69, p.mint) + star(-47, 37, 0.48, p.blue)}</g>`;
}
function timer(vi, m, p) {
  const w = m ? 640 : 1120,
    h = m ? 250 : 169;
  const title = vi ? "Kỷ lục cá nhân" : "Personal bests";
  let s = frame(w, h, p, true);
  s += `<g transform="translate(${m ? "76 66" : "86 88"}) scale(${m ? 0.62 : 0.87})">${clock(p)}</g>`;
  s += label(
    vi ? "RUBIK 3×3" : "SPEEDCUBING  /  3×3",
    m ? 139 : 165,
    m ? 47 : 69,
    m ? 21 : 19,
    p.violet,
    medium,
    1.3,
  );
  s += label(
    title,
    m ? 138 : 164,
    m ? 91 : 113,
    m ? 36 : 34,
    p.ink,
    sans,
    -1.2,
  );
  const captions = vi
    ? ["Nhanh nhất", "TB 5 lần", "TB 12 lần"]
    : ["Single", "Ao5", "Ao12"];
  const width = m ? 201 : 202,
    x0 = m ? 119 : 584;
  times.forEach((time, i) => {
    const x = x0 + i * width;
    if (i || !m)
      s += line(
        x - width / 2,
        m ? 133 : 42,
        x - width / 2,
        m ? 221 : 126,
        p.line,
        1.8,
      );
    s += label(
      captions[i],
      x,
      m ? 159 : 70,
      m ? 24 : 23,
      p.sub,
      medium,
      -0.2,
      "center",
    );
    if (time == null) {
      const y = m ? 199 : 109;
      for (let j = 0; j < 4; j++)
        s += line(
          x - 46 + j * 23 + (j >= 2 ? 7 : 0),
          y,
          x - 31 + j * 23 + (j >= 2 ? 7 : 0),
          y,
          p.violet,
          5,
        );
      s += dot(x, y + 10, 3, p.violet);
    } else {
      const value = timeText(time);
      s += label(
        value,
        x,
        m ? 217 : 121,
        value.length > 6 ? 32 : 39,
        p.mint,
        mono,
        -0.9,
        "center",
      );
    }
  });
  return base(w, h, title + " · 3×3", s);
}
const milestones = [
  [
    "2026",
    "KOICA Hackathon",
    "International hackathon participant",
    "KOICA Hackathon",
    "Tham dự hackathon quốc tế",
  ],
  [
    "2024",
    "Best Web Design",
    "Finalist · University Web Engineering Contest",
    "Thiết kế web",
    "Vào chung kết hạng mục Best Web Design",
  ],
  [
    "2024",
    "Student Ambassador",
    "Top 10 · Men’s category",
    "Đại sứ sinh viên",
    "Top 10 thí sinh nam",
  ],
  [
    null,
    "English",
    "Professional English Communication Certificate",
    "Ngoại ngữ",
    "Chứng chỉ giao tiếp tiếng Anh chuyên nghiệp",
  ],
];
export function honorsAlt(vi) {
  return milestones
    .map(([year, title, note, local, sub]) =>
      [year, vi ? local : title, vi ? sub : note].filter(Boolean).join(" · "),
    )
    .join(". ");
}
function pin(i, p) {
  const colors = ["#2879e2", "#da7916", "#875bde", "#0caa9b"];
  const c = colors[i];
  let glyph = [
    '<path d="M-6-8l-8 8 8 8M6-8l8 8-8 8M3-12l-6 24"/>',
    '<path d="M-9-10h18v5a9 9 0 0 1-18 0ZM-9-7h-6q0 9 8 9M9-7h6q0 9-8 9M0 4v7m-7 0H7"/>',
    '<path d="M0-13l4 8 9 1-6.5 6 1.5 9-8-4.5-8 4.5 1.5-9-6.5-6 9-1Z"/>',
    '<path d="M-11 0l7 7L11-8"/>',
  ][i];
  return `<path fill="${c}" d="M-15 9L-24 36L-13 32L-5 41L2 14M14 9L24 36L13 32L5 41L-3 14"/>
    ${dot(0, 1, 27, c) + dot(0, -2, 26, p.paper) + dot(0, -2, 23, c)}
    <path d="M-19-9A21 21 0 0 1 12-19" stroke="white" stroke-width="3" stroke-linecap="round" fill="none" opacity=".45"/>
    <g transform="translate(0 -2)" stroke="white" stroke-width="3" stroke-linejoin="round" fill="none" stroke-linecap="round">${glyph}</g>`;
}
function honors(vi, m, p) {
  const w = m ? 640 : 1120,
    h = m ? 502 : 393,
    step = m ? 119 : 92;
  let s = frame(w, h, p);
  const ix = m ? 56 : 68,
    left = m ? 109 : 125;
  for (const [i, [year, title, note, local, sub]] of milestones.entries()) {
    const y = (m ? 73 : 57) + i * step;
    if (i) s += line(left, y - step / 2, w - 32, y - step / 2, p.line, 1.4);
    s += `<g transform="translate(${ix} ${y - 3}) scale(${m ? 1 : 0.94})">${pin(i, p)}</g>`;
    const tag = year || (vi ? "Chứng chỉ" : "Certificate");
    s += label(
      vi ? local : title,
      left,
      y + (m ? -5 : 10),
      m ? 29 : 27,
      p.ink,
      sans,
      -0.75,
    );
    s += label(
      vi ? sub : note,
      m ? left : 441,
      y + (m ? 32 : 9),
      m ? 21.9 : 21.8,
      p.sub,
      medium,
      -0.5,
    );
    s += label(
      tag,
      w - (m ? 28 : 38),
      y + (m ? -6 : 8),
      year ? (m ? 22 : 21) : 19,
      i === 3 ? p.mint : p.violet,
      year ? mono : sans,
      -0.4,
      "end",
    );
  }
  return base(w, h, vi ? "Dấu mốc và chứng chỉ" : "Achievements", s);
}

function cv(vi) {
  const w = vi ? 110 : 154;
  return base(
    w,
    36,
    vi ? "Tải CV" : "Download CV",
    `<rect x=".6" y=".6" width="${w - 1.2}" height="34.8" rx="9" fill="#164783" stroke="#8ac3ff"/><path d="M19 9v12m-5-5 5 5 5-5M12 23v4h14v-4" stroke="#93ffdf" fill="none" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>` +
      label(vi ? "Tải CV" : "Download CV", 35, 23.6, 15.5, "#fff", sans, -0.34),
  );
}
export function buildPersonal(vi) {
  const lang = vi ? "vi" : "en";
  writeFileSync("assets/cv-" + lang + ".svg", cv(vi));
  for (const mobile of [false, true])
    for (const night of [false, true]) {
      const p = palette(night);
      for (const [key, make] of Object.entries({
        building: papyrus,
        records: timer,
        honors,
      })) {
        const file = [
          "assets/" + key,
          lang,
          mobile ? "mobile" : "desktop",
          night ? "dark" : "light",
        ].join("-");
        writeFileSync(file + ".svg", make(vi, mobile, p));
      }
    }
}
