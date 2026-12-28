import { createCanvas, loadImage } from "@napi-rs/canvas";
import { Resvg } from "@resvg/resvg-js";
import { mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { retainFrames } from "./cube-frames.mjs";
import { base, label, mono, sans, medium } from "./art.mjs";
import { W, H, cx, cy, palette, stage } from "./lab-art.mjs";
import {
  trigger,
  solved,
  move,
  drawCube,
  isSolved,
  ease,
} from "../threejs/src/scene.mjs";

// Keep the stage and camera fixed while the 24 face turns play.
// Each status change is tied to the same move as the geometry.
const count = 24,
  steps = 11,
  args = process.argv.slice(2);
const svgLayer = async (w, h, data) =>
  loadImage(new Resvg(base(w, h, "Cube Lab", data)).render().asPng());
async function backdrop(p) {
  return svgLayer(
    W,
    H,
    stage(p) +
      `<g transform="translate(${cx} ${cy}) rotate(-12)" fill="none" stroke-width="1.4">
 <ellipse rx="272" ry="93" stroke="${p.mint}" opacity=".52"/>
 <ellipse rx="303" ry="112" stroke="${p.blue}" opacity=".38"/>
 </g>` +
      label("3 × 3 × 3", 48, 65, 18, p.sub, mono, 1.75) +
      label("01   /   SPEEDCUBING", 708, 94, 20, p.mint, mono, 2.3) +
      label("Cube Lab", 704, 192, 86, p.ink, sans, -5.6) +
      `<circle cx="1093" cy="183" r="10.2" fill="${p.mint}"/>
 <path d="M708 311H1148" stroke="${p.line}" stroke-width="1.7"/>`,
  );
}
function display(p, turn) {
  const done = turn === count;
  const lit = turn % 4,
    round = done ? 6 : 1 + Math.floor(turn / 4);
  let s = "";
  for (let i = 0; i < 4; i++) {
    const center = 725 + i * 105;
    s += label(
      trigger[i],
      center,
      272,
      47,
      i === lit || done ? p.mint : p.sub,
      mono,
      1,
      "center",
    );
    if (i < 3)
      s += `<path d="M${center + 40} 257h24m-8-8 8 8-8 8" stroke="${p.sub}" opacity=".7" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  }
  s += label("× 6", 1147, 270, 33, p.violet, mono, -1, "end");
  s += label("Round " + round + " / 6", 709, 363, 25, p.ink, medium, -0.65);
  s += label(
    done ? "Solved" : "Turn " + String(turn + 1).padStart(2, "0") + " / 24",
    1148,
    363,
    23,
    done ? p.mint : p.sub,
    mono,
    -0.65,
    "end",
  );
  for (let j = 0; j < 24; j++) {
    const x = 709 + j * 17 + Math.floor(j / 4) * 6;
    s += `<rect x="${x}" y="390" width="13" height="8" rx="3" fill="${j < turn || done ? p.mint : j === turn ? p.violet : p.line}"/>`;
  }
  s += `<circle cx="53" cy="422" r="5.4" fill="${p.mint}"/>`;
  s += label("26 pieces", 70, 429, 20, p.mint, mono, 0.15);
  return s;
}
const target = createCanvas(W, H),
  ctx = target.getContext("2d");
const high = createCanvas(820, 820),
  layer = high.getContext("2d");
layer.scale(2, 2);
ctx.imageSmoothingEnabled = true;
ctx.imageSmoothingQuality = "high";
function draw(bg, state, cube, turn, frame, p) {
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(bg, 0, 0);
  ctx.drawImage(state, 0, 0);
  const t = (turn + frame / steps) / count;
  for (const [j, rx, ry, col] of [
    [0, 272, 93, p.mint],
    [1, 303, 112, p.violet],
  ]) {
    const a = (0.4 + j * 0.39 + t) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-Math.PI / 15);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(rx * Math.cos(a), ry * Math.sin(a), 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  layer.clearRect(0, 0, 410, 410);
  drawCube(layer, cube, {
    x: 205,
    y: 205,
    unit: 72,
    active: turn === count ? "" : trigger[turn % 4],
    fraction: ease(Math.min(1, (frame / steps) * 1.1)),
  });
  ctx.drawImage(high, cx - 205, cy - 205, 410, 410);
}
for (const name of ["dark", "light"]) {
  if (
    (args.includes("--light") && name === "dark") ||
    (args.includes("--dark") && name === "light")
  )
    continue;
  const file = "assets/lab-" + name,
    p = palette(name === "dark"),
    cube = solved(),
    bg = await backdrop(p);
  const state = await svgLayer(W, H, display(p, count));
  draw(bg, state, cube, count, 0, p);
  writeFileSync(file + "-still.webp", target.toBuffer("image/webp", 94));
  if (args.includes("--still")) continue;
  const dir = mkdtempSync(join(tmpdir(), "minh-lab-"));
  try {
    const still = join(dir, "rest.png");
    writeFileSync(still, target.toBuffer("image/png"));
    const files = ["-d", "950", still, "-d", "41"];
    for (let turn = 0; turn < count; turn++) {
      const status = await svgLayer(W, H, display(p, turn));
      for (let frame = 0; frame < steps; frame++) {
        draw(bg, status, cube, turn, frame, p);
        const path = join(dir, turn + "-" + frame + ".png");
        writeFileSync(path, target.toBuffer("image/png"));
        files.push(path);
      }
      move(cube, trigger[turn % 4]);
    }
    if (!isSolved(cube)) throw Error("Cube must be solved at the seam");
    execFileSync(
      "img2webp",
      [
        "-loop",
        "0",
        "-min_size",
        "-lossy",
        "-q",
        "68",
        "-m",
        "4",
        ...files,
        "-o",
        file + ".webp",
      ],
      { stdio: "inherit" },
    );
    writeFileSync(file + ".webp", retainFrames(readFileSync(file + ".webp")));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
