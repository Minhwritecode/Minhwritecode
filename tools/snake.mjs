// Keep the path calculated by Platane/snk and its original day positions.
// Preserve cell colours underneath the moving snake so the calendar stays
// readable throughout the loop, even after the snake has visited a day.
const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const step = 16;
const size = 12;
const fmt = (s, vi) => {
  const [year, month, date] = s.split("-");
  return vi
    ? `${date}/${month}/${year}`
    : `${Number(date)} ${months[month - 1]} ${year}`;
};
export function snake(raw, days, total, dark, vi) {
  const palette = dark
    ? ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"]
    : ["#eff2f5", "#aceebb", "#4ac26b", "#2da44e", "#116329"];
  const bg = dark ? "#0d1117" : "#ffffff",
    fg = dark ? "#f0f6fc" : "#1f2328",
    muted = dark ? "#b1bcc8" : "#59636e",
    line = dark ? "#3d444d" : "#d1d9e0";
  const snakeColor = dark ? "#c5acff" : "#7740c9";
  const css = raw.match(/<style>([\s\S]*?)<\/style>/)?.[1] || "";
  const style = css.match(/\.s\{[^}]*\}/)?.[0];
  const heads = css.match(
    /@keyframes s[\da-z]+\{.*?\}\}|\.s\.s[\da-z]+\{[^}]*\}/g,
  );
  const duration = Number(style?.match(/(\d+)ms/)?.[1]);
  const body = raw.match(/<rect class="s s[\da-z]+"[^>]+\/>/g);
  const cells = [
    ...raw.matchAll(
      /<rect class="c(?: (c[\da-z]+))?" x="([\d.]+)" y="([\d.]+)"[^>]+\/>/g,
    ),
  ];
  if (!style || !heads || !duration || !body || !cells.length)
    throw Error("Unexpected snk SVG format");
  const levels = new Map(
    [...css.matchAll(/\.c\.(c[\da-z]+)\{fill:var\(--c(\d)\)/g)].map((m) => [
      m[1],
      Number(m[2]),
    ]),
  );
  const x0 = 72,
    y0 = 94;
  const cellsWide = Math.max(...cells.map((m) => Number(m[2]))) + 14;
  const width = x0 + cellsWide + 28,
    height = 265;
  // snk displays complete weeks starting on Sunday. Derive the label for
  // each actual column from the API date, never from a machine's local TZ.
  const sunday = new Date(days[0][0] + "T00:00:00Z");
  sunday.setUTCDate(sunday.getUTCDate() - sunday.getUTCDay());
  let labels = "";
  const label = (x, y, t) => `<text x="${x}" y="${y}">${t}</text>`;
  for (let col = 0; col < cellsWide / step; col++) {
    const d = new Date(sunday.getTime() + col * 7 * 86400000);
    const month = d.getUTCMonth();
    if (d.getUTCDate() <= 7 && cellsWide - col * step >= 32)
      labels += label(
        x0 + col * step + 1,
        70,
        vi ? "Th" + (month + 1) : months[month],
      );
  }
  for (const [i, day] of (vi
    ? ["T2", "T4", "T6"]
    : ["Mon", "Wed", "Fri"]
  ).entries()) {
    labels += label(17, y0 + (2 * i + 1) * step + 13, day);
  }
  // A static fallback for non-animated SVG renderers, overridden by the
  // original CSS route in browsers. Group the eyes with the leading rect.
  const segments = body
    .map((rect, i) => {
      const name = rect.match(/class="s (s[\da-z]+)"/)[1];
      const face =
        i === 0
          ? '<circle cx="10" cy="5.3" r="1.5" fill="#fff" stroke="none"/><circle cx="10" cy="10.5" r="1.5" fill="#fff" stroke="none"/>'
          : "";
      return (
        '<g class="s ' +
        name +
        '" transform="translate(' +
        step * (12 - i) +
        ' 32)">' +
        rect.replace(/class="[^"]+"/, "") +
        face +
        "</g>"
      );
    })
    .reverse()
    .join("");
  const grid = cells
    .map(([, name, x, y]) => {
      const level = name ? levels.get(name) : 0;
      if (!palette[level]) throw Error("Unknown snk contribution level");
      return `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="2.5" fill="${palette[level]}"/>`;
    })
    .join("");
  const legend = palette
    .map(
      (color, i) =>
        `<rect x="${i * 16}" width="12" height="12" rx="2.5" fill="${color}"/>`,
    )
    .join("");
  const count = vi
    ? `${total} lượt đóng góp trong năm qua`
    : `${total} contributions in the last year`;
  const dates = fmt(days[0][0], vi) + " – " + fmt(days.at(-1)[0], vi);
  // A short negative delay puts the snake on the grid even on first paint.
  // With reduced motion, keep a single frozen pose on the same route.
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" font-family="system-ui,Arial,sans-serif" font-size="15" fill="${fg}">
 <title>${count} · ${dates}</title>
 <desc>Generated with https://github.com/Platane/snk</desc>
 <style>${style.replace("var(--cs)", snakeColor)}${heads.join("")}
 .s{animation-delay:-${Math.round(duration * 0.06)}ms;stroke:${bg};stroke-width:.9}
 @media(prefers-reduced-motion:reduce){.s{animation-play-state:paused}}</style>
 <rect width="${width}" height="${height}" fill="${bg}" rx="10"/>
 <text x="1" y="23" font-size="20" font-weight="500">${count}</text>
 <text text-anchor="end" x="${width - 2}" y="22" font-size="15" fill="${muted}">${dates}</text>
 <rect x=".7" y="39" width="${width - 1.4}" height="${height - 40}" fill="none" stroke="${line}" stroke-width="1.2" rx="9"/>
 ${labels}
 <g transform="translate(${x0} ${y0})"><g stroke="${fg}" stroke-opacity=".075">${grid}</g><g fill="${snakeColor}">${segments}</g></g>
 <g transform="translate(${width - 156} 234)" fill="${muted}"><text x="-9" y="11" text-anchor="end">${vi ? "Ít" : "Less"}</text>${legend}<text x="85" y="11">${vi ? "Nhiều" : "More"}</text></g></svg>`;
}
