// Platane/snk provides the path and the exact step when each contribution
// is collected. Use those animations as a slim game strip, without repeating
// GitHub's calendar heading, year picker, axes, contribution totals or legend.
import { palette } from "./lab-art.mjs";

export function snake(raw, dark, vi) {
  const css = raw.match(/<style>([\s\S]*?)<\/style>/)?.[1] || "";
  const style = css.match(/\.s\{[^}]*\}/)?.[0];
  const path = css.match(
    /@keyframes s[\da-z]+\{.*?\}\}|\.s\.s[\da-z]+\{[^}]*\}/g,
  );
  const collect = css.match(
    /@keyframes c[\da-z]+\{.*?\}\}|\.c\.c[\da-z]+\{[^}]*\}/g,
  );
  const duration = Number(style?.match(/(\d+)ms/)?.[1]);
  const segments = raw.match(/<rect class="s s[\da-z]+"[^>]+\/>/g);
  const cells = [
    ...raw.matchAll(
      /<rect class="c(?: (c[\da-z]+))?" x="([\d.]+)" y="([\d.]+)"[^>]+\/>/g,
    ),
  ];
  if (!path || !duration || !segments || !cells.length)
    throw Error("Unexpected snk SVG format");
  const levels = new Map(
    [...css.matchAll(/\.c\.(c[\da-z]+)\{fill:var\(--c(\d)\)/g)].map((m) => [
      m[1],
      Number(m[2]),
    ]),
  );
  const ink = palette(dark);
  const food = dark
    ? ["#285c6a", "#259699", "#42d3bd", "#84ffe1"]
    : ["#94dacf", "#40b5aa", "#07877d", "#075b5d"];
  const skin = dark
    ? ["#d4beff", "#ba99ff", "#a283f6", "#886ce9"]
    : ["#6838bb", "#7852d1", "#916eea", "#aa92ed"];
  const width = Math.max(...cells.map(([, , x]) => Number(x))) + 14 + 48;
  const height = 164;
  const title = vi
    ? "Rắn tím đi qua các ngày mình đóng góp trên GitHub"
    : "A purple snake collecting my GitHub contributions";
  const field = cells
    .map(([, name, x, y]) => {
      const left = +x + 6,
        top = +y + 6;
      if (!name) return '<circle cx="' + left + '" cy="' + top + '" r="1.7"/>';
      const color = food[levels.get(name) - 1];
      if (!color) throw Error("Unknown snk contribution level");
      return (
        '<circle cx="' +
        left +
        '" cy="' +
        top +
        '" r="1.7"/><rect class="c ' +
        name +
        '" x="' +
        x +
        '" y="' +
        y +
        '" width="12" height="12" rx="3" fill="' +
        color +
        '"/>'
      );
    })
    .join("");
  const body = segments
    .map((rect, i) => {
      const name = rect.match(/class="s (s[\da-z]+)"/)[1];
      const eyes =
        i === 0
          ? '<g stroke="none"><circle cx="5.1" cy="6" r="2" fill="white"/><circle cx="10.9" cy="6" r="2" fill="white"/><circle cx="5.1" cy="6.4" r="1.1" fill="#151633"/><circle cx="10.9" cy="6.4" r="1.1" fill="#151633"/></g>'
          : "";
      // The fallback transform also gives a useful pose in static SVG viewers.
      return (
        '<g class="s ' +
        name +
        '" transform="translate(' +
        16 * (12 - i) +
        ' 32)" fill="' +
        skin[Math.min(i, 3)] +
        '">' +
        rect.replace(/class="[^"]+"/, "") +
        eyes +
        "</g>"
      );
    })
    .reverse()
    .join("");
  // Start with the snake already on the field. Offset food and body equally.
  const offset = Math.round(duration * 0.08);
  // Keep only the animation names on the selectors. Static renderers use
  // the fill and transform attributes, which also work without CSS variables.
  const animations = [...(collect || []), ...path]
    .map((rule) =>
      rule.startsWith("@")
        ? rule
        : rule.replace(/\{[^}]*?animation-name:/, "{animation-name:"),
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
 <title>${title}</title><desc>Platane/snk · github.com/Minhwritecode</desc>
 <style>
 :root{--ce:transparent;${food.map((c, i) => "--c" + (i + 1) + ":" + c).join(";")}}
 .s,.c{animation-duration:${duration}ms;animation-delay:-${offset}ms;animation-timing-function:linear;animation-iteration-count:infinite}
 .s{stroke:${ink.paper};stroke-width:.85}
 ${animations}
 @media(prefers-reduced-motion:reduce){.s,.c{animation-play-state:paused}}
 </style>
 <rect x=".75" y=".75" width="${width - 1.5}" height="${height - 1.5}" rx="18" fill="${ink.paper}" stroke="${ink.line}"/>
 <g transform="translate(24 26)"><g fill="${dark ? "#324663" : "#b6cce1"}">${field}</g>${body}</g>
 </svg>`;
}
