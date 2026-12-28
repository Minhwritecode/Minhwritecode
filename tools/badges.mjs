import * as icons from "simple-icons";
import { writeFileSync } from "node:fs";
import { base, sans, mono } from "./art.mjs";

// Group the GPRM selection by the kind of work it supports. The same groups
// run horizontally on wide displays and vertically on narrow ones.
const groups = [
  {
    title: "Web & data",
    accent: ["#0876ba", "#7bc9ff"],
    tools: [
      ["Typescript", "#2672c5", "#65afff"],
      ["Nextdotjs", "#122042", "#eff7ff"],
      ["Nodedotjs", "#328143", "#96e686"],
      ["Postgresql", "#3569be", "#88bafa"],
      ["Supabase", "#089367", "#50dfad"],
    ],
  },
  {
    title: "Mobile",
    accent: ["#6a46ce", "#c0aaff"],
    tools: [
      ["React", "#007faf", "#76dfff", "React Native"],
      ["Expo", "#182948", "#fbfbff"],
      ["Dart", "#006fc5", "#73bdff"],
      ["Flutter", "#087fc0", "#74daff"],
      ["Kotlin", "#8240da", "#d4a5ff"],
    ],
  },
  {
    title: "Lab & ops",
    accent: ["#00796e", "#60edd6"],
    tools: [
      ["Threedotjs", "#142648", "#f5fdff"],
      ["Python", "#39649c", "#ffdb73"],
      ["Opencv", "#6442df", "#beaaff"],
      ["Arduino", "#007f89", "#64ebde"],
      ["Openstack", "#d72950", "#ff8399"],
    ],
  },
];

const palettes = {
  light: {
    bg: ["#f4faff", "#ecf4ff", "#f6f4ff"],
    ink: "#12284c",
    line: "#c3d5ec",
    glass: "#ffffff",
    shadow: "#3974b7",
    edge: "#a8c6ed",
    intensity: 0.16,
  },
  dark: {
    bg: ["#172e4b", "#142740", "#232e52"],
    ink: "#f2f7ff",
    line: "#425977",
    glass: "#304a6a",
    shadow: "#08162c",
    edge: "#526c92",
    intensity: 0.25,
  },
};

const podium = `<g id="base">
 <path d="M-45 0 0 13 45 0v7Q45 10 41 11L7 25Q0 28-7 25L-41 11Q-45 10-45 7Z" fill="currentColor" opacity=".42"/>
 <path d="M-45 0 0 13v13Q-4 26-7 25L-41 11Q-45 10-45 7Z" fill="currentColor" opacity=".4"/>
 <path id="cap" d="M-41-3-7-16Q0-19 7-16L41-3Q49 0 41 4L7 17Q0 20-7 17L-41 4Q-49 0-41-3Z"/>
</g>`;

// Reuse each glyph outline so the typography matches the banner without
// shipping a font or requiring one to be installed on the visitor's device.
function lettering() {
  const glyphs = new Map();
  function label(text, x, y, size, color, fonts, tracking, alignment = "left") {
    const font = fonts[0];
    const scale = size / font.unitsPerEm;
    let width = 0;
    const runs = Array.from(text, (ch) => {
      const code = ch.codePointAt(0);
      const glyph = font.glyphForCodePoint(code);
      const id = (fonts === mono ? "m" : "b") + code;
      const offset = Math.round(width);
      width += glyph.advanceWidth + tracking / scale;
      if (ch === " ") return "";
      if (!glyphs.has(id))
        glyphs.set(id, `<path id="${id}" d="${glyph.path.toSVG()}"/>`);
      return `<use xlink:href="#${id}" x="${offset}"/>`;
    });
    const left =
      alignment === "center" ? x - (width * scale - tracking) / 2 : x;
    return `<g fill="${color}" transform="translate(${left.toFixed(1)} ${y}) scale(${scale} ${-scale})">${runs.join("")}</g>`;
  }
  return { label, glyphs };
}

function render(mobile, dark) {
  const { label, glyphs } = lettering();
  const p = dark ? palettes.dark : palettes.light;
  const [w, h] = mobile ? [660, 866] : [1120, 474];
  const gap = mobile ? 153 : 151;
  const first = mobile ? 165 : 95;
  const defs = `<defs>
  <linearGradient id="panel" x2="1" y2=".75"><stop stop-color="${p.bg[0]}"/><stop offset=".55" stop-color="${p.bg[1]}"/><stop offset="1" stop-color="${p.bg[2]}"/></linearGradient>
  <pattern id="mesh" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="${p.edge}" opacity=".38"/></pattern>
  ${podium}
 </defs>
 <style>
 @keyframes levitate {0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
 @keyframes signal {to{stroke-dashoffset:-920}}
 @keyframes pulse {0%,100%{opacity:.49}50%{opacity:.2}}
 @media(prefers-reduced-motion:no-preference){
   .lift{animation:levitate 4s ease-in-out infinite}
   .wave{animation:signal 6.6s linear infinite}
   .aura{animation:pulse 4s ease-in-out infinite}
 }
 </style>`;
  const field = `<rect width="${w}" height="${h}" rx="24" fill="url(#panel)"/>
  <rect width="${w}" height="${h}" rx="24" fill="url(#mesh)"/>`;
  const boards = groups
    .map(({ title, accent, tools }, row) => {
      const color = accent[dark ? 1 : 0];
      const x0 = mobile ? 110 + row * 220 : 289;
      const y0 = mobile ? first : first + row * gap;
      const line = mobile
        ? `M${x0} 77V${y0 + 4 * gap + 6}`
        : `M210 ${y0 + 6}h809`;
      const boardName = mobile
        ? label(title, x0, 56, 28, p.ink, sans, -0.9, "center")
        : label("0" + (row + 1), 38, y0 - 16, 20, color, mono, 1.8) +
          label(title, 36, y0 + 21, 27, p.ink, sans, -1);
      const divider =
        row === 0
          ? ""
          : `<path d="${mobile ? "M" + (x0 - 110) + " 33V833" : "M36 " + (y0 - 82) + "h1048"}" stroke="${p.line}" stroke-dasharray="3 7" fill="none"/>`;
      const tracks = mobile
        ? `<path d="M${x0 - 61} 78h122" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`
        : `<path d="M73 ${y0 - 23}h52" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`;
      const rail = mobile
        ? ""
        : `<g fill="none" stroke-linecap="round"><path d="${line}" stroke="${p.line}" stroke-width="2"/>
  <path class="wave" d="${line}" stroke="${color}" stroke-width="3.5" stroke-dasharray="19 9 4 888" opacity=".75" style="animation-delay:-${row * 1.4 + 0.25}s"/></g>`;
      const stages = tools
        .map(([slug, lightInk, darkInk, name], col) => {
          const { title, path } = icons["si" + slug];
          const ink = dark ? darkInk : lightInk;
          const x = mobile ? x0 : x0 + col * 182,
            y = mobile ? y0 + col * gap : y0;
          const delay = (row * 0.9 + col * 0.32).toFixed(2);
          const size =
            (mobile ? 56 : 49) *
            (slug === "Arduino" || slug === "React" ? 1.15 : 1);
          return `<g transform="translate(${x} ${y})" color="${color}">
      <ellipse cy="14" rx="44" ry="16" fill="${p.shadow}" opacity="${p.intensity}"/>
      <use xlink:href="#base" fill="${p.glass}"/>
      <use xlink:href="#cap" fill="currentColor" opacity="${p.intensity}" stroke="currentColor" stroke-width="2"/>
      <ellipse class="aura" rx="22" ry="5.2" fill="${ink}" opacity=".32" style="animation-delay:-${delay}s"/>
      <g class="lift" style="animation-delay:-${delay}s"><path transform="translate(${-size / 2} ${-36 - size / 2}) scale(${(size / 24).toFixed(4)})" fill="${ink}" d="${path}"/></g>
      ${label(name || title, 0, mobile ? 62 : 55, mobile ? 26 : 22, p.ink, sans, -0.7, "center")}
    </g>`;
        })
        .join("");
      return divider + boardName + tracks + rail + stages;
    })
    .join("");
  const legend = `<defs>${Array.from(glyphs.values()).join("")}</defs>`;
  return base(
    w,
    h,
    "Minh’s full-stack toolkit",
    defs + legend + field + boards,
  );
}
for (const size of ["desktop", "mobile"])
  for (const theme of Object.keys(palettes)) {
    writeFileSync(
      "assets/stack-" + size + "-" + theme + ".svg",
      render(size === "mobile", theme === "dark") + "\n",
    );
  }
