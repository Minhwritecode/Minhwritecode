import { W, H, cx, palette, stage } from "./lab-art.mjs";
const fmt = (n) => Number(n.toFixed(2));
const digits = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
function date(iso, vi) {
  const [y, m, d] = iso.split("-");
  return vi
    ? [d, m, y].join("/")
    : Number(d) + " " + digits[Number(m) - 1] + " " + y;
}
function overview(days) {
  let total = 0,
    high = 0,
    peak = 0;
  days.forEach(([, n], i) => {
    total += n;
    if (n > high) {
      high = n;
      peak = i;
    }
  });
  return { total, high, peak };
}

// Sample the lab's orthographic camera. The same yaw and pitch project both the
// streets and every tower face. The camera stays within one depth-order quadrant.
function geometry(days, night, high, peak) {
  const tones = night
    ? [
        ["#375574", "#253b5c", "#2a4869"],
        ["#78cde7", "#28749e", "#4197bb"],
        ["#83f5df", "#1c9893", "#36c4ae"],
        ["#c5baff", "#6a56c8", "#9382ff"],
        ["#ffe2b2", "#e58045", "#ffad66"],
      ]
    : [
        ["#c8deef", "#9fbfdc", "#afcfe4"],
        ["#80d6fa", "#1a679a", "#4d9fc5"],
        ["#4ce2c6", "#087f7d", "#22b19f"],
        ["#b5a6ff", "#5940c5", "#8370ed"],
        ["#ffe5a8", "#cc5b27", "#ff954f"],
      ];
  const cols = Math.ceil(Math.sqrt(days.length)),
    rows = Math.ceil(days.length / cols);
  const size = 544 / Math.hypot(cols, rows);
  const views = [-0.36, -0.44, -0.64, -0.9, -1.1, -1.18].map((yaw, k) => {
    const c = Math.cos(yaw),
      s = Math.sin(yaw),
      pitch = 0.55 + 0.08 * Math.sin((k * Math.PI) / 5);
    // ZXY Euler with zero roll, equivalent to threejs/src/city.mjs.
    return (x, z, h = 0, local = false) => [
      fmt((local ? 0 : cx) + size * (c * x + s * z)),
      fmt(
        (local ? 0 : 262) +
          size * ((c * z - s * x) * Math.sin(pitch) - h * Math.cos(pitch)),
      ),
    ];
  });
  let seq = 0,
    rules = "";
  const key = (data, prop, format) => {
    const name = "q" + seq++;
    rules +=
      "@keyframes " +
      name +
      "{" +
      data
        .map((d, i) => i * 20 + "%{" + prop + ":" + format(d) + "}")
        .join("") +
      "}";
    return ' class="orbit" style="animation-name:' + name + '"';
  };
  const line = (pts) => "M" + pts.map((p) => p.join(" ")).join("L");
  const path = (coords, fill, extra = "") => {
    const transform = key(coords, "d", (d) => "path('" + d + "')");
    return (
      '<path d="' +
      coords[2] +
      '" fill="' +
      fill +
      '"' +
      extra +
      transform +
      "/>"
    );
  };
  const move = (coords, body) => {
    const motion = key(
      coords,
      "transform",
      ([x, y]) => "translate(" + x + "px," + y + "px)",
    );
    return (
      '<g transform="translate(' +
      coords[2].join(" ") +
      ')"' +
      motion +
      ">" +
      body +
      "</g>"
    );
  };
  const box = (v, x, z, w, h) => [
    v(x, z),
    v(x + w, z),
    v(x + w, z + h),
    v(x, z + h),
  ];
  const ground = path(
    views.map((v) => line(box(v, -cols / 2, -rows / 2, cols, rows)) + "Z"),
    tones[0][0],
  );
  const streets = path(
    views.map((v) => {
      let d = "";
      for (let i = 1; i < cols; i++)
        d += line([v(i - cols / 2, -rows / 2), v(i - cols / 2, rows / 2)]);
      for (let i = 1; i < rows; i++)
        d += line([v(-cols / 2, i - rows / 2), v(cols / 2, i - rows / 2)]);
      return d;
    }),
    "none",
    ' stroke="' + (night ? "#172d46" : "#92b4d5") + '" stroke-width="1.15"',
  );
  const towers = days
    .map(([, n], i) => ({
      n,
      i,
      x: (i % cols) - (cols - 1) / 2,
      z: Math.floor(i / cols) - (rows - 1) / 2,
    }))
    .filter((t) => t.n > 0)
    .sort((a, b) => a.x + a.z - b.x - b.z);
  // Reuse wall geometry by contribution count. A level and its selected version
  // share the same dimensions. The roof marker follows the actual highest day.
  const buildings = new Map();
  let defs = "",
    blocks = "",
    beacon = "";
  for (const { x, z, n, i } of towers) {
    const selected = i === peak;
    const ratio = Math.log1p(n) / Math.log1p(Math.max(1, high));
    const color =
      tones[ratio < 0.35 ? 1 : ratio < 0.65 ? 2 : ratio < 0.9 ? 3 : 4];
    const height = 0.12 + ratio * cols * 0.34,
      id = "b" + n + (selected ? "p" : "");
    const r = 0.458;
    if (!buildings.has(id)) {
      const faces = views.map((v) => {
        const A = v(-r, r, 0, true),
          B = v(r, r, 0, true),
          C = v(r, -r, 0, true);
        const a = v(-r, r, height, true),
          b = v(r, r, height, true),
          c = v(r, -r, height, true),
          d = v(-r, -r, height, true);
        return [
          [A, B, b, a],
          [B, C, c, b],
          [a, b, c, d],
        ];
      });
      const outline = selected
        ? ' stroke="#ffffff" stroke-width="1.45" stroke-linejoin="round"'
        : "";
      const shape = [1, 2, 0]
        .map((j, k) =>
          path(
            faces.map((f) => line(f[k]) + "Z"),
            selected && k === 2 ? "#fff" : color[j],
            outline,
          ),
        )
        .join("");
      buildings.set(id, shape);
      defs += '<g id="' + id + '">' + shape + "</g>";
    }
    blocks += move(
      views.map((v) => v(x, z)),
      '<use xlink:href="#' + id + '"/>',
    );
    if (selected) {
      const positions = views.map((v) => v(x, z, height));
      const stem = Math.min(
        40,
        Math.max(2, Math.min(...positions.map(([a, b]) => b)) - 44),
      );
      beacon = move(
        positions,
        '<path d="M0 0V-' +
          stem +
          '" stroke="#fff" stroke-width="2"/><g transform="translate(0 -' +
          stem +
          ')"><circle r="16" fill="#ffac63" opacity=".24" class="pulse"/><circle r="7" fill="#ff9d42" stroke="#fff" stroke-width="2.5"/></g>',
      );
    }
  }
  return `<defs>${defs}</defs><style>
 ${rules}
 @keyframes pulse{0%,100%{opacity:.18;transform:scale(.75)}50%{opacity:.44;transform:scale(1.08)}}
 @media(prefers-reduced-motion:no-preference){
 .orbit{animation-duration:6s;animation-timing-function:linear;animation-iteration-count:infinite;animation-direction:alternate}
 .pulse{animation:pulse 2s ease-in-out infinite}}
 </style><g>${ground}${streets}${blocks}${beacon}</g>`;
}
export function city(days, dark, vi) {
  const p = palette(dark),
    { total, high, peak } = overview(days);
  const trans = (en, vn) => (vi ? vn : en);
  const dates = date(days[0][0], vi) + " – " + date(days.at(-1)[0], vi);
  const top =
    date(days[peak][0], vi) +
    "  ·  " +
    high +
    " " +
    trans(high === 1 ? "contribution" : "contributions", "lượt đóng góp");
  const badge = trans("One tower per day", "Mỗi ngày một tòa nhà");
  const heading = trans(
    "02   /   GITHUB ACTIVITY",
    "02   /   HOẠT ĐỘNG GITHUB",
  );
  const title = "Commit City";
  const axis = (peak / Math.max(1, days.length - 1)) * 436;
  const suffix = trans("contributions", "lượt đóng góp");
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" font-family="system-ui,Arial,sans-serif" fill="${p.ink}">
 <title>${title} · ${dates} · ${total} ${suffix}</title>
 ${stage(p)}
 ${geometry(days, dark, high, peak)}
 <g font-family="ui-monospace,Menlo,monospace">
 <text x="48" y="65" font-size="18" fill="${p.sub}" letter-spacing="1.7">GITHUB  /  3D</text>
 <circle cx="53" cy="422" r="5.4" fill="${p.mint}"/>
 <text x="70" y="429" font-size="20" fill="${p.mint}">${badge}</text>
 <text x="708" y="94" font-size="20" fill="${p.mint}" letter-spacing="2.3" xml:space="preserve">${heading}</text></g>
 <text x="703" y="185" font-size="73" font-weight="750" letter-spacing="-4">${title}<tspan fill="${p.mint}">.</tspan></text>
 <text x="706" y="263" font-weight="700" font-size="56" letter-spacing="-2">${total}<tspan dx="15" font-weight="500" font-size="27" letter-spacing="-.5" fill="${p.sub}">${suffix}</tspan></text>
 <text x="708" y="305" font-size="20" fill="${p.sub}" font-family="ui-monospace,Menlo,monospace">${dates}</text>
 ${
   high
     ? `<g transform="translate(710 350)">
 <rect y="-3" width="436" height="6" rx="3" fill="${p.line}"/>
 <rect y="-3" width="${fmt(axis)}" height="6" rx="3" fill="${p.mint}"/>
 <circle cx="${fmt(axis)}" r="9" fill="#ffab58" stroke="${p.paper}" stroke-width="2.2"/>
 <text y="53" font-size="${vi ? 20 : 22}" font-weight="550" fill="${p.mint}">${trans("Peak", "Cao nhất")} · ${top}</text></g>`
     : ""
 }
 </svg>`;
}
