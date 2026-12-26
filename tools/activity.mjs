import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const source = JSON.parse(readFileSync(process.argv[2], "utf8"));
const out = process.argv[3] || "dist";
const calendar = source.data.user.contributionsCollection.contributionCalendar;
const days = calendar.weeks
  .flatMap((w) => w.contributionDays)
  .map((d) => [d.date, d.contributionCount]);
const total = days.reduce((n, [, c]) => n + c, 0);
if (
  days.length < 360 ||
  days.length > 378 ||
  !days.every(
    ([d, c]) => /^\d{4}-\d\d-\d\d$/.test(d) && Number.isInteger(c) && c >= 0,
  ) ||
  total !== calendar.totalContributions
)
  throw Error("Incomplete GitHub calendar");
let active = 0,
  run = 0,
  best = 0;
for (const [, c] of days) {
  if (c) {
    active++;
    best = Math.max(best, ++run);
  } else run = 0;
}
mkdirSync(out, { recursive: true });
writeFileSync(out + "/calendar.json", JSON.stringify({ days }) + "\n");
const labels = ["Contributions", "Active days", "Best streak"];
const width = Math.ceil(Math.sqrt(days.length));
const top = Math.max(1, ...days.map((d) => d[1]));
function skyline(dark) {
  const palette = [
    dark
      ? ["#243a57", "#0f1e32", "#192b41"]
      : ["#cedfee", "#9db4ca", "#b8cbe0"],
    ["#76d9f0", "#23779a", "#4aa6c6"],
    ["#7dffe5", "#179587", "#38ceb3"],
    ["#c0b0ff", "#6651b9", "#9682f1"],
    ["#ffe4ab", "#e58957", "#ffb665"],
  ];
  const tiles = days.map(([, count], i) => {
    const row = Math.floor(i / width),
      col = i % width;
    const r = Math.log(count + 1) / Math.log(top + 1);
    const y = 53 + (row + col) * 6;
    const x = 871 + (col - row) * 11;
    const h = Math.min(y - 15, 4 + Math.round(82 * r));
    const [roof, l, rgt] =
      palette[count === 0 ? 0 : r < 0.35 ? 1 : r < 0.65 ? 2 : r < 0.9 ? 3 : 4];
    return {
      order: row + col,
      markup: `<g transform="translate(${x} ${y - h})"><path fill="${l}" d="M-10 0l10 5.4v${h}l-10-5.4z"/><path fill="${rgt}" d="M10 0L0 5.4v${h}l10-5.4z"/><path ${count === top ? 'class="peak" ' : ""}fill="${roof}" d="M0-5.4L10 0 0 5.4-10 0Z"/></g>`,
    };
  });
  return tiles
    .sort((a, b) => a.order - b.order)
    .map((t) => t.markup)
    .join("");
}
for (const dark of [true, false]) {
  const ink = dark ? "#eff8ff" : "#15253d",
    sub = dark ? "#bfd0e7" : "#364967";
  const accents = dark
    ? ["#67f5dc", "#8ccaff", "#b7a9ff"]
    : ["#067669", "#225fa9", "#6248ad"];
  const stats = [total, active, best]
    .map(
      (n, i) =>
        `<g transform="translate(${[54, 274, 468][i]} 0)"><text y="217" fill="${accents[i]}" font-size="48" font-weight="700">${n}${i === 2 ? '<tspan font-size="24" dx="6">days</tspan>' : ""}</text><text y="253" font-size="24" fill="${sub}">${labels[i]}</text></g>`,
    )
    .join("");
  const title =
    days[0][0] +
    " – " +
    days.at(-1)[0] +
    ": " +
    total +
    " contributions on " +
    active +
    " days, longest streak " +
    best +
    " days";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="316" viewBox="0 0 1120 316" font-family="system-ui,Arial,sans-serif" role="img"><title>${title}</title><style>@keyframes peak{50%{fill:#fff}}@media(prefers-reduced-motion:no-preference){.peak{animation:peak 2.4s ease-in-out infinite}}</style>
 <rect width="1120" height="316" rx="20" fill="${dark ? "#0c1b30" : "#eef5fb"}"/>
 <text x="54" y="56" font-family="monospace" font-size="20" letter-spacing="2.2" fill="${accents[0]}">GITHUB  /  LAST 12 MONTHS</text>
 <text x="50" y="136" fill="${ink}" font-weight="700" font-size="72" letter-spacing="-4">Commit City</text>
 <path d="M525 129l37-37m-34 0h34v34" stroke="${accents[0]}" stroke-width="5" fill="none"/>
 ${stats}${skyline(dark)}
 </svg>\n`;
  writeFileSync(out + "/stats-" + (dark ? "dark" : "light") + ".svg", svg);
}
console.log({ active, total, best });
