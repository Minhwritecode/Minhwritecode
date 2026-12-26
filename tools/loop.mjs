import { createCanvas, loadImage } from "@napi-rs/canvas";
import { Resvg } from "@resvg/resvg-js";
import { writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { base, label, mono, sans, medium } from "./art.mjs";
import {
  trigger,
  solved,
  move,
  drawCube,
  orbit,
  inverse,
  ease,
} from "../threejs/src/scene.mjs";
const w = 1120,
  h = 332;
const canvas = createCanvas(w, h),
  ctx = canvas.getContext("2d");
const dir = mkdtempSync(join(tmpdir(), "minh-cube-"));
const img = async (svg) => loadImage(new Resvg(svg).render().asPng());
const bg = await img(
  base(
    w,
    h,
    "Cube Lab",
    `
<defs>
  <linearGradient id="bg" x1="0" y1=".2" x2="1" y2=".7"><stop stop-color="#081421"/><stop offset=".56" stop-color="#0d1f34"/><stop offset="1" stop-color="#0d1630"/></linearGradient>
  <pattern id="p" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#89ccf5" fill-opacity=".22"/></pattern>
</defs>
<rect width="${w}" height="${h}" rx="20" fill="url(#bg)"/>
<rect x="484" y="8" width="630" height="310" fill="url(#p)"/>
${label("THREE.JS   /   3 × 3", 54, 58, 19, "#67e6d6", mono, 2.2)}
${label("Cube Lab", 50, 146, 83, "#eff8ff", sans, -5)}
<g stroke="#67f0dc" stroke-width="5" stroke-linejoin="round" fill="none"><path d="M453 139l40-40m-35 0h35v35"/></g>
${label("Open the interactive cube", 55, 199, 29, "#c0cfe7", medium, -0.5)}
<path d="M1054 35h24v24m-24 238h24v-24" fill="none" stroke="#82c3df" stroke-width="1.7"/>
`,
  ),
);
const symbols = await Promise.all(
  trigger.map((m) =>
    img(
      base(
        68,
        58,
        "",
        `<rect x="1" y="1" width="65" height="55" rx="9" stroke="#547994" stroke-width="1.7" fill="#102337"/>${label(m, 34, 37, 25, "#ddfaff", mono, 0, "center")}`,
      ),
    ),
  ),
);
const moves = [...trigger, ...trigger.slice().reverse().map(inverse)];
const frames = [];
const size = process.argv.includes("--still") ? 1 : 104;
for (let i = 0; i < size; i++) {
  const phase = i / size,
    angle = phase * Math.PI * 2,
    t = phase * 8;
  const step = Math.floor(t),
    frac = ease(Math.min(1, Math.max(0, ((t % 1) - 0.04) / 0.82)));
  const state = solved();
  for (let n = 0; n < step; n++) move(state, moves[n]);
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(bg, 0, 0);

  for (let n = 0; n < 4; n++) {
    const x = 54 + 82 * n;
    ctx.drawImage(symbols[n], x, 233);
    if ((step < 4 ? step : 7 - step) === n) {
      ctx.strokeStyle = "#62eddc";
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.roundRect(x + 1, 234, 65, 55, 9);
      ctx.stroke();
    }
  }
  orbit(ctx, 806, 164, 231, 0.4 + phase);
  drawCube(ctx, state, {
    x: 806,
    y: 164,
    unit: 55,
    pitch: 0.5,
    yaw: -0.625,
    roll: -0.1,
    active: moves[step],
    fraction: frac,
  });
  const buf = canvas.toBuffer("image/png");
  if (i === 0) writeFileSync("assets/cube-still.png", buf);
  const path = join(dir, i + ".png");
  writeFileSync(path, buf);
  frames.push(path);
}
console.log(dir);
if (size > 1)
  execFileSync(
    "img2webp",
    [
      "-loop",
      "0",
      "-min_size",
      "-lossy",
      "-q",
      "75",
      "-m",
      "4",
      "-d",
      "50",
      ...frames,
      "-o",
      "assets/cube.webp",
    ],
    { stdio: "inherit" },
  );
