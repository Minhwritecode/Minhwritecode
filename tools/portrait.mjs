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
      if (tone) tones[tone] += "M" + i + " " + j + "h1.08v1.06h-1.08z";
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
function hero(mobile) {
  const w = mobile ? 760 : 1440,
    h = mobile ? 650 : 544;
  const px = mobile ? 289 : 779,
    py = mobile ? -8 : -48,
    k = mobile ? 0.83 : 1.06;
  const cx = mobile ? 551 : 1093;
  let body = `<defs>
 <linearGradient id="bg" x2="1" y2=".3"><stop stop-color="#070e19"/><stop offset=".48" stop-color="#0a1627"/><stop offset="1" stop-color="#07121e"/></linearGradient>
 <radialGradient id="lit"><stop stop-color="#22416b" stop-opacity=".55"/><stop offset="1" stop-color="#0e203a" stop-opacity="0"/></radialGradient>
 <linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="115" y1="60" x2="480" y2="470"><stop stop-color="#52598f"/><stop offset=".43" stop-color="#b7caff"/><stop offset=".67" stop-color="#affdff"/><stop offset="1" stop-color="#45e3ce"/></linearGradient>
 <linearGradient id="shade" x1="0" x2="0" y2="1"><stop offset=".72" stop-color="#07121e" stop-opacity="0"/><stop offset="1" stop-color="#07121e"/></linearGradient>
 <pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.1" fill="#789fd2" opacity=".23"/></pattern>
 <clipPath id="frame"><rect width="${w}" height="${h}" rx="26"/></clipPath>
 <clipPath id="sweep"><rect class="scan" width="640" y="-100" height="95"/></clipPath>
 ${text}
 </defs>
 <style>
 @keyframes line{0%,15%{transform:translateY(0)}85%,100%{transform:translateY(750px)}}
 @keyframes cursor{0%,42%,100%{opacity:1}51%,89%{opacity:.15}}
 @keyframes spark{0%,100%{opacity:.22}50%{opacity:1}}
 @media(prefers-reduced-motion:no-preference){.scan{animation:line 7s cubic-bezier(.42,.18,.58,.78) infinite}.cursor{animation:cursor 2s infinite}.spark{animation:spark 4s ease-in-out infinite}}
 </style>
 <g clip-path="url(#frame)"><rect width="100%" height="100%" fill="url(#bg)"/><ellipse cx="${cx}" cy="220" rx="530" ry="550" fill="url(#lit)"/><rect x="${mobile ? 350 : 640}" width="840" height="600" fill="url(#dots)"/>
 <g stroke="#8ab6ec" opacity=".22" fill="none"><circle cx="${cx}" cy="238" r="${mobile ? 205 : 265}" stroke-dasharray="4 14"/><circle cx="${cx}" cy="238" r="${mobile ? 235 : 296}"/><circle cx="${cx}" cy="238" r="${mobile ? 243 : 304}" stroke-dasharray="1 7" stroke-width="4"/></g>`;
  for (let i = 0; i < (mobile ? 55 : 120); i++) {
    const x = rand() * w,
      y = rand() * h;
    if (x < (mobile ? 380 : 680)) continue;
    body += `<circle cx="${Math.floor(x)}" cy="${Math.floor(y)}" r="${(rand() * 1.45 + 0.35).toFixed(1)}" opacity="${rand().toFixed(2)}" fill="#9ddeff"/>`;
  }
  body += `<g transform="translate(${px} ${py}) scale(${k})">
 <use xlink:href="#light" fill="#94ffee"/><use xlink:href="#type" fill="url(#ink)"/>
 <g clip-path="url(#sweep)"><use xlink:href="#type" fill="#e3fffb"/></g></g>
 <rect width="${w}" height="${mobile ? 520 : h}" fill="url(#shade)"/>`;
  if (mobile) body += '<path fill="#07121e" d="M0 518H760V650H0Z"/>';
  const x = mobile ? 39 : 76;
  body += mark(x, mobile ? 45 : 57, 1.02);
  body += label(
    "MINHWRITECODE",
    x + 55,
    mobile ? 76 : 88,
    22,
    "#ccddf0",
    mono,
    3.1,
  );
  const titleY = mobile ? 238 : 255,
    sz = mobile ? 98 : 154;
  body += label("Michael", x - 8, titleY, sz, "#f0f7ff", sans, -sz * 0.065);
  body += `<rect class="cursor" x="${x + sz * 3.65}" y="${titleY - sz * 0.104}" width="${sz * 0.39}" height="${sz * 0.104}" fill="#51f5d9" rx="2"/>`;
  body += label(
    "Đinh Trần Tiến Minh",
    x,
    mobile ? 300 : 328,
    mobile ? 32 : 44,
    "#66f3dc",
    medium,
    -1,
  );
  body += label(
    "Mobile & Web Developer",
    x,
    mobile ? 362 : 391,
    mobile ? 30 : 36,
    "#d9e6f8",
    medium,
    -0.8,
  );
  const y = mobile ? 565 : 468;
  body += `<g transform="translate(${x + 12} ${y - 8})" stroke="#54e8d3" fill="none" stroke-width="2.6"><path d="M0 14 Q-12 1 -11 -4 A11 11 0 0 1 11 -4 Q12 1 0 14Z"/><circle cy="-4" r="3.5"/></g>`;
  body += label("Đà Nẵng, Việt Nam", x + 40, y, 25, "#b2c4de", medium, -0.5);
  body +=
    `<circle cx="${x + 293}" cy="${y - 8}" r="3.2" fill="#7386a8"/>` +
    label("VKU", x + 316, y, 25, "#b2c4de", mono, 1.5);
  body += `<g fill="none" stroke="#63e9da" stroke-width="2" opacity=".8"><path d="M${w - 64} 51h20v20m-20 ${h - 122}h20v-20"/><path class="spark" d="M${w - 80} ${mobile ? 333 : 263}h22m-11 -11v22"/></g></g>`;
  return base(
    w,
    h,
    "Đinh Trần Tiến Minh (Michael) • Mobile &amp; Web Developer in Đà Nẵng, Việt Nam",
    body,
  );
}
for (const mode of ["desktop", "mobile"])
  fs.writeFileSync("assets/console-" + mode + ".svg", hero(mode === "mobile"));
fs.writeFileSync("assets/mark.svg", base(44, 44, "Minhwritecode", mark(4, 1)));
