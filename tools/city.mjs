// Isometric skyline. A shared clipping plane anchors every moving building
// to the ground, leaving its roof and windows undistorted when it rises.
const themes = {
  day: {
    bg: ["#f1f7ff", "#e7f3ff", "#f2edff"],
    aura: "#a2ebe5",
    grid: "#a9bdd6",
    ink: "#132c4b",
    body: "#345371",
    accents: ["#007865", "#235bb3", "#6550cb"],
    tiles: [
      ["#d5e7f9", "#8caacb", "#b1c9e8"],
      ["#93dcff", "#347bc0", "#58adf4"],
      ["#60f4d7", "#068a86", "#1dc4ae"],
      ["#c4adff", "#5e47ba", "#8e70e3"],
      ["#ffdf97", "#e97945", "#ffad5a"],
    ],
  },
  night: {
    bg: ["#152942", "#183452", "#2d345c"],
    aura: "#217b96",
    grid: "#81bade",
    ink: "#f2faff",
    body: "#cde4fa",
    accents: ["#70fae4", "#92ccff", "#c1b4ff"],
    tiles: [
      ["#3b6081", "#183650", "#244667"],
      ["#8ce9ff", "#2c72aa", "#36aff5"],
      ["#82fff2", "#168f92", "#2ed4ba"],
      ["#d7c7ff", "#6e50cc", "#a68ef9"],
      ["#fff0bc", "#e2804e", "#ffc66c"],
    ],
  },
};
function metric(days) {
  let total = 0,
    active = 0,
    streak = 0,
    best = 0;
  for (const [, count] of days) {
    total += count;
    if (count) {
      active++;
      best = Math.max(best, ++streak);
    } else streak = 0;
  }
  return [total, active, best];
}
const fmt = (x) => +x.toFixed(2);
function skyline(days, p) {
  const cols = Math.ceil(Math.sqrt(days.length));
  const rows = Math.ceil(days.length / cols);
  const step = 458 / (cols + rows);
  const max = Math.max(1, ...days.map(([, count]) => count));
  const dx = fmt(step * 0.928),
    dy = fmt(dx * 0.49);
  const cap = `M0 -${dy} L${dx} 0 0 ${dy} -${dx} 0Z`;
  const depth = 120;
  const base = `M-${dx} -${depth}H${dx}V0L0 ${dy} -${dx} 0Z`;
  const definitions = p.tiles
    .map(([roof, left, right], i) => {
      const height = i ? depth : 5;
      const side = (dir) =>
        `M0 ${dy}L${dir * dx} 0v${height}L0 ${dy + height}Z`;
      return `<g id="b${i}"><path fill="${left}" d="${side(-1)}"/><path fill="${right}" d="${side(1)}"/><path fill="${roof}" d="${cap}"/></g>`;
    })
    .join("");
  const lamplight = Array.from({ length: 11 }, (_, k) => {
    const level = fmt(dy + 6 + k * 8),
      w = fmt(dx * 0.45);
    return `M${fmt(-dx * 0.7)} ${fmt(level - dy * 0.7)}l${w} ${fmt(w * 0.49)}`;
  }).join("");
  // Windows share one shape. The active diagonal travels from the back
  // corner to the front corner. Empty days are quiet, flat city blocks.
  const tiles = days.map(([, count], i) => {
    const row = Math.floor(i / cols),
      col = i % cols,
      depth = row + col;
    const x = fmt(830 + (col - row - (cols - rows) / 2) * step);
    const y = fmt(
      75 +
        (days.length === 30 ? 23 : days.length === 90 ? 12 : 0) +
        depth * step * 0.49,
    );
    if (!count)
      return { depth, svg: `<use x="${x}" y="${y - 5}" xlink:href="#b0"/>` };
    const ratio = Math.log1p(count) / Math.log1p(max);
    const index = ratio < 0.35 ? 1 : ratio < 0.65 ? 2 : ratio < 0.9 ? 3 : 4;
    const height = Math.min(
      Math.floor(y - dy - 19),
      8 + Math.round(82 * ratio),
    );
    const delay = fmt(9 - (depth * 3.6) / (cols + rows - 2));
    return {
      depth,
      svg: `<g transform="translate(${x} ${y})" clip-path="url(#base)"><g transform="translate(0 -${height})"><g class="rise" style="--delay:-${delay}s"><use xlink:href="#b${index}"/><use xlink:href="#windows" class="light" opacity=".4"/></g></g></g>`,
    };
  });
  return `<defs><clipPath id="base"><path d="${base}"/></clipPath>${definitions}<path id="windows" d="${lamplight}" fill="none" stroke="#fff7c6" stroke-width="2.05" stroke-linecap="round"/></defs>
  <style>
    @keyframes wave {0%,52%,100%{transform:translateY(0)}18%{transform:translateY(-9px)}38%{transform:translateY(1px)}}
    @keyframes glow {0%,53%,100%{opacity:.25}19%{opacity:1}}
    @media (prefers-reduced-motion:no-preference){
      .rise{animation:wave 9s ease-in-out var(--delay) infinite}
      .light{animation:glow 9s ease-in-out var(--delay) infinite}
    }
  </style>
  ${tiles
    .sort((a, b) => a.depth - b.depth)
    .map((t) => t.svg)
    .join("")}`;
}
export function city(days, dark, vi) {
  const p = dark ? themes.night : themes.day;
  const metrics = metric(days);
  const range =
    days.length > 90
      ? vi
        ? "12 THÁNG QUA"
        : "LAST 12 MONTHS"
      : days.length + (vi ? " NGÀY QUA" : " DAYS");
  const labels = vi
    ? ["Lượt đóng góp", "Ngày hoạt động", "Chuỗi dài nhất"]
    : ["Contributions", "Active days", "Best streak"];
  const stats = metrics
    .map((value, i) => {
      const suffix =
        i === 2
          ? `<tspan font-size="23" dx="6">${vi ? "ngày" : value === 1 ? "day" : "days"}</tspan>`
          : "";
      return `<g transform="translate(${[54, 258, 464][i]} 0)"><text y="241" fill="${p.accents[i]}" font-size="51" font-weight="700" letter-spacing="-1">${value}${suffix}</text><text y="278" fill="${p.body}" font-size="${vi ? 21 : 23}">${labels[i]}</text></g>`;
    })
    .join("");
  const title = metrics.map((n, i) => labels[i] + " " + n).join(" · ");
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1120" height="332" viewBox="0 0 1120 332" font-family="system-ui,Arial,sans-serif" role="img">
  <title>Commit City · ${days[0][0]} – ${days.at(-1)[0]} · ${title}</title>
  <defs>
   <linearGradient id="sky" x1="0" y1=".1" x2="1" y2=".6"><stop stop-color="${p.bg[0]}"/><stop offset=".52" stop-color="${p.bg[1]}"/><stop offset="1" stop-color="${p.bg[2]}"/></linearGradient>
   <radialGradient id="aura"><stop stop-color="${p.aura}" stop-opacity=".95"/><stop offset="1" stop-color="${p.aura}" stop-opacity="0"/></radialGradient>
   <pattern id="grid" width="31" height="31" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.35" fill="${p.grid}" opacity=".45"/></pattern>
   <clipPath id="frame"><rect width="1120" height="332" rx="22"/></clipPath>
  </defs>
  <g clip-path="url(#frame)">
    <rect width="1120" height="332" fill="url(#sky)"/>
    <rect x="602" width="518" height="332" fill="url(#grid)"/>
    <ellipse cx="828" cy="167" rx="315" ry="243" fill="url(#aura)"/>
    <path fill="none" stroke-width="2" stroke="${p.grid}" d="M1056 35h24v24m-24 238h24v-24M557 47h16m-8-8v16"/>
    <text x="56" y="60" font-family="monospace" font-size="19" letter-spacing="2.15" fill="${p.accents[0]}">GITHUB  /  ${range}</text>
    <text x="50" y="148" font-size="82" font-weight="700" letter-spacing="-4" fill="${p.ink}">Commit City</text>
    ${stats}${skyline(days, p)}
  </g></svg>`;
}
