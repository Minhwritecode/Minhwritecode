import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { city } from "./city.mjs";
import { snake } from "./snake.mjs";

const [input, out = "dist", snakeDir] = process.argv.slice(2);
const source = JSON.parse(readFileSync(input, "utf8"));
const calendar = source.data.user.contributionsCollection.contributionCalendar;
const days = calendar.weeks
  .flatMap((week) => week.contributionDays)
  .map(({ date, contributionCount }) => [date, contributionCount]);
const total = days.reduce((n, [, count]) => n + count, 0);
if (
  days.length < 360 ||
  days.length > 378 ||
  !days.every(
    ([date, count], i) =>
      /^\d{4}-\d\d-\d\d$/.test(date) &&
      Number.isSafeInteger(count) &&
      count >= 0 &&
      (!i || Date.parse(date) - Date.parse(days[i - 1][0]) === 86_400_000),
  )
)
  throw Error("Incomplete GitHub calendar");

if (total !== calendar.totalContributions)
  console.warn(
    "The visible calendar differs from the annual aggregate. Using visible days.",
  );
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "calendar.json"), JSON.stringify({ days }) + "\n");
for (const theme of ["light", "dark"]) {
  const dark = theme === "dark";
  const raw =
    snakeDir && readFileSync(join(snakeDir, `snake-${theme}.svg`), "utf8");
  for (const vi of [false, true]) {
    const lang = vi ? "-vi" : "";
    const save = (base, svg) =>
      writeFileSync(join(out, `${base}-${theme}.svg`), svg + "\n");
    for (const length of [0, 30, 90]) {
      const period = length ? "-" + length : "";
      save(`stats${lang}${period}`, city(days.slice(-length), dark, vi));
    }
    if (raw) save(`snake${lang}`, snake(raw, days, total, dark, vi));
  }
}
console.log({ from: days[0][0], to: days.at(-1)[0], total });
