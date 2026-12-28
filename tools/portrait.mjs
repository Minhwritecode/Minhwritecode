// The private PNG is an input to the glyph sampler. Only typeset characters ship.
import fs from "node:fs";
import { PNG } from "pngjs";
import { base, mark, label, medium, mono, sans } from "./art.mjs";
const input = process.argv[2];
if (!input)
  throw Error("Pass the source portrait as a path outside this repository.");
const { data, width, height } = PNG.sync.read(fs.readFileSync(input));
function light(u, v) {
  if (u < 0 || v < 0 || u >= 1 || v >= 1) return 0;
  const i = 4 * (Math.floor(u * width) + width * Math.floor(v * height));
  return (
    ((0.26 * data[i] + 0.62 * data[i + 1] + 0.12 * data[i + 2]) * data[i + 3]) /
    65025
  );
}
let seed = 3010;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const glyphs = "  ..,:;~=-+!ircxvnz^%USD02MHB#@@";
function characters() {
  let rows = "",
    tones = Array(8).fill("");
  const cols = 135,
    n = 100,
    scale = 568;
  for (let j = 0; j < n; j++) {
    let str = "";
    for (let i = 0; i < cols; i++) {
      const u = 0.064 + (i / cols) * 0.87,
        v = 0.059 + (j / n) * 0.82;
      let l = 0;
      for (let dx = -1; dx <= 1; dx++)
        for (let dy = -1; dy <= 1; dy++)
          l += light(u + 0.002 * dx, v + 0.0025 * dy) / 9;
      let pop =
        4 * l -
        light(u - 0.009, v) -
        light(u + 0.009, v) -
        light(u, v + 0.01) -
        light(u, v - 0.01);
      l = Math.max(0, l + pop * 0.4);
      const density = Math.min(
        1,
        Math.pow(Math.max(l - 0.013, 0), 0.69) * (1.03 + 0.1 * (rand() - 0.5)),
      );
      const tone = Math.floor(Math.pow(Math.min(l, 1), 1.58) * 7.98);
      if (tone) tones[tone] += "M" + i + " " + j + "h1v1h-1z";
      str += glyphs[Math.floor(density * (glyphs.length - 1))];
    }
    const start = str.search(/\S/),
      text = str.trimEnd().slice(start);
    if (start >= 0)
      rows += `<text x="${((start * scale) / cols).toFixed(1)}" y="${(j * 6.15 + 5).toFixed(1)}" textLength="${((text.length * scale) / cols).toFixed(1)}" lengthAdjust="spacingAndGlyphs">${text}</text>`;
  }
  const shade = tones
    .map((d, i) =>
      d ? `<path opacity="${(i * 0.079).toFixed(3)}" d="${d}"/>` : "",
    )
    .join("");
  return `<g id="light" transform="translate(0 -1) scale(4.207 6.15)">${shade}</g><g id="type" font-family="Courier New,DejaVu Sans Mono,monospace" font-weight="bold" font-size="7.05" xml:space="preserve">${rows}</g>`;
}
const text = characters();
function hero(mobile, dark, vi) {
  const w = mobile ? 820 : 1440,
    h = mobile ? 616 : 542;
  const x = mobile ? 40 : 72,
    cx = mobile ? 625 : 1086,
    cy = mobile ? 230 : 258;
  const scale = mobile ? 0.61 : 0.899,
    radius = mobile ? 180 : 267;
  const c = dark
    ? {
        bg: "#132944",
        wash: "#233961",
        halo: "#216066",
        paper: "#152942",
        edge: "#385875",
        text: "#f1f8ff",
        sub: "#c7e1ff",
        accent: "#62f6d5",
        dot: "#a99aff",
        blue: "#569eff",
        lines: "#a1e2ff",
        wave: "#233b66",
        far: "#2b5070",
        city: "#41678a",
        gold: "#ffcf76",
        sun: "#ff9581",
        path: "#84c9ff",
        orb: "#aebeff",
        hot: "#bcafff",
      }
    : {
        bg: "#f6fcff",
        wash: "#e1edff",
        halo: "#9ef3ee",
        paper: "#f3f9ff",
        edge: "#cadfed",
        text: "#10254b",
        sub: "#294164",
        accent: "#006e77",
        dot: "#755ae4",
        blue: "#3578eb",
        lines: "#327cb0",
        wave: "#e2edff",
        far: "#d1e3f7",
        city: "#b8d7f3",
        gold: "#f4a62f",
        sun: "#ff7965",
        path: "#569bdd",
        orb: "#7066df",
        hot: "#865bda",
      };
  const p = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
  const line = (d, color, thick, opts = "") =>
    p(
      d,
      "none",
      `stroke="${color}" stroke-width="${thick}" stroke-linecap="round" stroke-linejoin="round" ${opts}`,
    );
  const ring = (r, stroke, attr = "") =>
    `<circle r="${r}" fill="none" stroke="${stroke}" ${attr}/>`;
  function cube(x, y, size, delay, rot) {
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${size / 36})"><g class="float" style="animation-delay:${delay}s"><path fill="#a5fff1" d="M0-20 18-10 0 0-18-10Z"/><path fill="url(#left)" d="M-18-10 0 0V21L-18 11Z"/><path fill="url(#right)" d="M18-10 0 0V21L18 11Z"/><path fill="none" stroke="#e3ffff" stroke-width="1" d="M-18-10 0 0 18-10M0 0V21"/></g></g>`;
  }
  let body = `<defs>
 <linearGradient id="bg" x2=".95" y2=".35"><stop stop-color="${c.bg}"/><stop offset="1" stop-color="${c.wash}"/></linearGradient>
 <radialGradient id="sky"><stop stop-color="${c.halo}" stop-opacity=".94"/><stop offset="1" stop-color="${c.halo}" stop-opacity="0"/></radialGradient>
 <linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="80" y1="30" x2="421" y2="518"><stop stop-color="#979cfa"/><stop offset=".43" stop-color="#f1f4ff"/><stop offset=".78" stop-color="#83f9ff"/><stop offset="1" stop-color="#5ff2c8"/></linearGradient>
 <linearGradient id="left" x2="0" y2="1"><stop stop-color="#4feddf"/><stop offset="1" stop-color="#00b6c8"/></linearGradient>
 <linearGradient id="right" x2="0" y2="1"><stop stop-color="#747aff"/><stop offset="1" stop-color="#4247c0"/></linearGradient>
 <linearGradient id="disc" x1=".21" y1="0" x2=".87" y2=".9"><stop stop-color="#453a92"/><stop offset=".42" stop-color="#1d3464"/><stop offset=".74" stop-color="#125367"/><stop offset="1" stop-color="#178389"/></linearGradient>
 <linearGradient id="sun" x1="0" x2="0" y2="1"><stop stop-color="${c.gold}"/><stop offset="1" stop-color="${c.sun}"/></linearGradient>
 <pattern id="dots" width="23" height="23" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.3" fill="${c.lines}" opacity=".28"/></pattern>
 <clipPath id="frame"><rect width="${w}" height="${h}" rx="30"/></clipPath>
 <clipPath id="photo"><circle cx="${cx}" cy="${cy}" r="${radius - 14}"/></clipPath>
 <clipPath id="sweep"><rect class="scan" width="655" y="-127" height="100"/></clipPath>
 ${text}
 </defs>
 <style>
 @keyframes orbit{to{transform:rotate(360deg)}}
 @keyframes rise{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
 @keyframes light{0%,100%{opacity:.43}50%{opacity:1}}
 @keyframes breeze{from{stroke-dashoffset:0}to{stroke-dashoffset:-126}}
 @keyframes scan{0%,18%{transform:translateY(0)}87%,100%{transform:translateY(788px)}}
 @media(prefers-reduced-motion:no-preference){
 .revolve{animation:orbit 37s linear infinite}.rev{animation:orbit 29s linear infinite reverse}
 .float{animation:rise 4.6s ease-in-out infinite}.spark{animation:light 3.8s ease-in-out infinite}
 .water{animation:breeze 11s linear infinite}.scan{animation:scan 9s ease-in-out infinite}
 }
 </style>
 <g clip-path="url(#frame)">
 <rect width="100%" height="100%" fill="url(#bg)"/>
 <ellipse cx="${cx}" cy="${cy}" rx="${radius * 1.9}" ry="${radius * 1.9}" fill="url(#sky)"/>
 <rect x="${mobile ? 396 : 652}" width="850" height="${h}" fill="url(#dots)"/>
 <g transform="translate(${cx} ${cy})">
 ${ring(radius + 29, c.lines, 'stroke-width="1.4" opacity=".33"')}
 ${ring(radius - 4, c.lines, 'stroke-width="1.6" opacity=".58"')}
 <g class="revolve">${ring(radius + 12, c.orb, 'stroke-width="3" stroke-dasharray="1 12" opacity=".6"')}<circle cx="${radius + 29}" r="6" fill="${c.dot}"/><circle cx="-${radius + 29}" r="7" fill="${c.blue}"/></g>
 <g class="rev">${ring(radius - 4, c.accent, 'stroke-width="4" stroke-dasharray="145 177 23 180" opacity=".76"')}</g>
 </g>
 <g clip-path="url(#photo)"><circle cx="${cx}" cy="${cy}" r="${radius}" fill="url(#disc)"/>
 <rect x="${cx - radius}" width="${radius * 2}" height="610" fill="url(#dots)" opacity=".65"/>
 <g transform="translate(${cx - 312 * scale} ${cy - 300 * scale}) scale(${scale})">
 <use xlink:href="#light" fill="#aefff9"/><use xlink:href="#type" fill="url(#ink)"/>
 <g clip-path="url(#sweep)" opacity=".76"><use xlink:href="#type" fill="#ffffff"/></g></g></g>`;
  // A low waterfront skyline keeps the portrait readable at small sizes.
  const bx = mobile ? -0.02 : 0.046,
    sy = mobile ? 1.15 : 1,
    oy = mobile ? 5 : 0;
  body += `<g transform="translate(${w * bx} ${oy}) scale(${mobile ? 0.87 : 1} ${sy})">`;
  body += `<circle cx="725" cy="449" r="44" fill="url(#sun)" opacity=".93"/>`;
  body += p(
    "M-90 482L26 451 63 464 119 449 162 474 269 451 359 472 416 453 473 480 577 464 623 476 713 448 812 480 1040 435 1550 478V600H-90Z",
    c.far,
  );
  let skyline = "";
  for (let i = -4; i < 84; i++) {
    const ix = 20 * i;
    const ht = 17 + Math.abs(Math.cos(i * 3.731) * Math.sin(i * 0.921)) * 47;
    if (ix > 570 && ix < 760) continue;
    skyline += `M${ix} 503v-${Math.round(ht)}h${14 + ((i + 6) % 8)}V503z`;
  }
  body += p(skyline, c.city);
  body += p(
    "M65 506v-59h17v-16h6v-15h3v15h8v16h11v59M536 503v-73l19-14v87M561 503v-48h9v-27h10v75M997 503v-26l12-19v-15l21-14v74M1297 508v-78h13v-18h6v18h6v78",
    c.city,
  );
  body += p("M-100 496H1560V600H-100Z", c.wave);
  body += line("M-85 499H1540", c.path, 2, 'opacity=".68"');
  // The undulating yellow spans echo Da Nang’s Dragon Bridge.
  for (let j = 0; j < 5; j++) {
    const ix = 40 + 112 * j;
    body += line(
      `M${ix} 493Q${ix + 58} ${417 - 8 * Math.sin((Math.PI * j) / 4)} ${ix + 112} 493`,
      c.gold,
      5,
    );
    body += line(`M${ix + 12} 493Q${ix + 62} 441 ${ix + 110} 493`, c.gold, 2.1);
    body += line(`M${ix} 489v14`, c.path, 6);
  }
  body += line(
    "M576 471Q609 509 643 465L660 454 673 455 682 464 665 466 651 471",
    c.gold,
    5,
  );
  body += line(
    "M610 486L636 458 653 455 641 444 661 452 679 452 690 461 678 461",
    c.gold,
    3,
  );
  body += line("M-91 491H729", dark ? "#aacfff" : "#357598", 3.2);
  for (let i = 0; i < 3; i++)
    body += line(
      "M-96 " + (507 + i * 11) + "h1680",
      c.path,
      2,
      `class="water" stroke-dasharray="21 8 42 33 8 14" opacity="${0.52 - i * 0.11}" style="animation-delay:-${i * 3}s"`,
    );
  body += "</g>";
  body += mobile
    ? cube(485, 90, 44, -1, -9) + cube(744, 388, 56, -3, 16)
    : cube(817, 135, 59, -1.5, -15) +
      cube(1325, 397, 80, -3, 12) +
      cube(1360, 103, 33, -2, 14);
  for (const [i, j, r] of mobile
    ? [
        [485, 273, 9],
        [770, 84, 7],
        [459, 329, 8],
      ]
    : [
        [727, 89, 12],
        [801, 316, 16],
        [1325, 219, 9],
        [1227, 62, 9],
        [1400, 286, 14],
      ]) {
    body += `<g transform="translate(${i} ${j})"><path class="spark" fill="${c.hot}" d="M0 -${r}Q1 -1 ${r} 0Q1 1 0 ${r}Q-1 1 -${r} 0Q-1 -1 0 -${r}" style="animation-delay:-${r * 0.3}s"/></g>`;
  }
  const brandMark = mark(x, mobile ? 54 : 56, 1.02);
  body += dark
    ? brandMark
    : brandMark
        .replace("#d3fcff", "#55c6f0")
        .replace("#51f5d9", "#00baa9")
        .replace("#8989ff", "#665de6")
        .replace("#07111c", c.bg);
  body += label(
    "MINHWRITECODE",
    x + 53,
    mobile ? 85 : 87,
    mobile ? 23 : 22,
    c.sub,
    mono,
    2.7,
  );
  const y = mobile ? 228 : 243,
    sz = mobile ? (vi ? 76 : 92) : vi ? 132 : 157;
  const name = vi ? "Tiến Minh" : "Michael";
  body += label(name, x - 7, y, sz, c.text, sans, -0.061 * sz);
  const width = name
    .split("")
    .map((ch) => {
      const code = ch.codePointAt(0);
      return (
        sans.find((f) => f.hasGlyphForCodePoint(code)).glyphForCodePoint(code)
          .advanceWidth /
          1000 -
        0.061
      );
    })
    .reduce((a, b) => a + b, 0);
  body += `<circle class="spark" cx="${x + width * sz + sz * 0.126}" cy="${y - sz * 0.09}" r="${sz * 0.095}" fill="${c.dot}"/>`;
  const title = vi ? "Lập trình viên fullstack" : "Fullstack Developer";
  body += label(
    title,
    x,
    mobile ? 297 : 324,
    mobile ? (vi ? 33 : 36) : 52,
    c.accent,
    medium,
    -(mobile ? 1 : 2),
  );
  const row = mobile ? 383 : 387;
  body += `<g transform="translate(${x + 11} ${row - 9})" stroke="${c.blue}" fill="none" stroke-width="2.8"><path d="M0 14 Q-12 1 -11 -4 A11 11 0 0 1 11 -4 Q12 1 0 14Z"/><circle cy="-4" r="3.5"/></g>`;
  body += label(
    vi ? "Đà Nẵng, Việt Nam" : "Da Nang, Vietnam",
    x + 37,
    row,
    mobile ? 24 : 28,
    c.sub,
    medium,
    -0.6,
  );
  const offset = mobile ? 269 : 307;
  body +=
    `<circle cx="${x + offset}" cy="${row - 8}" r="3.1" fill="${c.blue}"/>` +
    label("VKU", x + offset + 22, row, mobile ? 24 : 27, c.sub, mono, 1);
  body += `<rect x="1.2" y="1.2" width="${w - 2.4}" height="${h - 2.4}" rx="29" fill="none" stroke="${c.edge}" stroke-width="2.4"/></g>`;
  return base(w, h, name + " · " + title, body);
}
for (const mode of ["desktop", "mobile"])
  for (const theme of ["dark", "light"])
    for (const vi of [true, false])
      fs.writeFileSync(
        `assets/hero-${vi ? "vi" : "en"}-${mode}-${theme}.svg`,
        hero(mode === "mobile", theme === "dark", vi),
      );
fs.writeFileSync("assets/mark.svg", base(44, 44, "Minhwritecode", mark(4, 1)));
