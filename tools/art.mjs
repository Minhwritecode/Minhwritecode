import { openSync } from "fontkit";
import { createRequire } from "node:module";
const req = createRequire(import.meta.url);
const face = (
  name,
  weight = "700",
  langs = ["latin", "vietnamese", "latin-ext"],
) =>
  langs.map((lang) =>
    openSync(
      req.resolve(
        `@fontsource/${name}/files/${name}-${lang}-${weight}-normal.woff2`,
      ),
    ),
  );
export const sans = face("be-vietnam-pro"),
  medium = face("be-vietnam-pro", "500"),
  mono = face("ibm-plex-mono", "500", ["latin"]);
export function label(
  str,
  x,
  y,
  sz,
  color,
  fonts = sans,
  tracking = 0,
  alignment = "left",
) {
  const scale = sz / 1000;
  let w = 0,
    d = "";
  for (const c of str) {
    const code = c.codePointAt(0);
    const f = fonts.find((f) => f.hasGlyphForCodePoint(code));
    if (!f) throw Error("missing glyph " + c);
    const g = f.glyphForCodePoint(code);
    if (c !== " ")
      d +=
        '<path transform="translate(' +
        Math.round(w) +
        ')" d="' +
        g.path.toSVG() +
        '"/>';
    w += g.advanceWidth + tracking / scale;
  }
  return (
    '<g fill="' +
    color +
    '" transform="translate(' +
    (
      x -
      (alignment === "center"
        ? (w * scale) / 2
        : alignment === "end"
          ? w * scale
          : 0)
    ).toFixed(1) +
    " " +
    y +
    ") scale(" +
    scale +
    " -" +
    scale +
    ')">' +
    d +
    "</g>"
  );
}
export const base = (w, h, title, inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"><title>${title}</title>${inner}</svg>`;
export function mark(x, y, k = 1) {
  return `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 10 18 0 36 10 18 20Z" fill="#d3fcff"/><path d="M0 13 16.7 22.4V42L0 32.5Z" fill="#51f5d9"/><path d="M19.4 22.4 36 13V32.5L19.4 42Z" fill="#8989ff"/><path d="M8.5 5.3 27 15.5V38M27 5.3 8.5 15.5V38" stroke="#07111c" stroke-width="2.3" fill="none"/></g>`;
}
