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
const labels = ["Contributions", "Active days", "Longest streak"];
for (const dark of [true, false]) {
  const ink = dark ? "#e8f0ff" : "#1c2a42",
    sub = dark ? "#b3c5df" : "#435773";
  const accents = dark
    ? ["#58e9d1", "#83bdff", "#b1a1ff"]
    : ["#067669", "#1961b9", "#674db9"];
  let stats = [total, active, best]
    .map(
      (n, i) =>
        `<g transform="translate(${i * 300 + 12} 0)"><rect y="14" rx="3" width="6" height="72" fill="${accents[i]}"/><text x="24" y="51" fill="${ink}" font-size="49" font-weight="700">${n}${i === 2 ? '<tspan font-size="23"> days</tspan>' : ""}</text><text x="24" y="86" font-size="24" fill="${sub}">${labels[i]}</text></g>`,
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
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="108" viewBox="0 0 900 108" font-family="system-ui,Arial,sans-serif" role="img"><title>${title}</title>${stats}</svg>\n`;
  writeFileSync(out + "/stats-" + (dark ? "dark" : "light") + ".svg", svg);
}
console.log({ active, total, best });
