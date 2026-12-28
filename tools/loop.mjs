import { createCanvas, loadImage } from "@napi-rs/canvas";
import { Resvg } from "@resvg/resvg-js";
import { retainFrames } from "./cube-frames.mjs";
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { base, label, mono, sans, medium } from "./art.mjs";
import {
  trigger,
  solved,
  move,
  drawCube,
  isSolved,
  ease,
} from "../threejs/src/scene.mjs";

const W = 1120,
  H = 332,
  cx = 810,
  cy = 164,
  tau = 2 * Math.PI;
const palettes = {
  light: {
    bg: "#f1f7ff",
    bg2: "#e7f3ff",
    bg3: "#f2edff",
    aura: "#a2ebe5",
    ink: "#132c4b",
    label: "#345371",
    mint: "#007865",
    purple: "#6550cb",
    line: "#859fbf",
    grid: "#a9bdd6",
    shadow: "#5797ac",
  },
  dark: {
    bg: "#152942",
    bg2: "#183452",
    bg3: "#2d345c",
    aura: "#217b96",
    ink: "#f2faff",
    label: "#cde4fa",
    mint: "#70fae4",
    purple: "#c1b4ff",
    line: "#80b7de",
    grid: "#81bade",
    shadow: "#011430",
  },
};

function lettering(p, explode) {
  const title = explode ? "Inside the cube" : "Cube Lab";
  const headline = explode
    ? "CUBE LAB   /   EXPLODED VIEW"
    : "SPEEDCUBING   /   THREE.JS";
  const desc = explode
    ? "26 pieces fit around a central core."
    : "Six rounds bring every piece home.";
  let score = "";
  if (explode) {
    for (const [i, x, number, kind] of [
      [0, 54, "8", "corners"],
      [1, 232, "12", "edges"],
      [2, 382, "6", "centers"],
    ]) {
      score += label(number, x, 277, 41, i === 1 ? p.purple : p.mint, sans, -2);
      score += label(
        kind,
        x + (i === 1 ? 55 : 38),
        276,
        24,
        p.label,
        medium,
        -0.6,
      );
    }
  } else {
    for (let i = 0; i < trigger.length; i++) {
      const x = 56 + i * 90;
      score += label(trigger[i], x, 274, 40, i % 2 ? p.purple : p.mint, mono);
      if (i < 3)
        score +=
          '<path d="M' +
          (x + 51) +
          ' 260h20l-7-7m7 7-7 7" stroke="' +
          p.line +
          '" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
    }
    score += label("× 6", 432, 274, 37, p.ink, mono);
    score += '<path d="M389 239v43" stroke="' + p.grid + '" stroke-width="2"/>';
  }
  return (
    label(headline, 56, 60, 19, p.mint, mono, 2.15) +
    label(title, 50, 148, explode ? 69 : 87, p.ink, sans, explode ? -4 : -5) +
    label(desc, 55, 203, 29, p.label, medium, -0.8) +
    score
  );
}
async function stillLife(p, explode) {
  const svg = base(
    W,
    H,
    "Cube Lab",
    `
<defs>
  <linearGradient id="sky" x1="0" y1=".1" x2="1" y2=".6"><stop stop-color="${p.bg}"/><stop offset=".52" stop-color="${p.bg2}"/><stop offset="1" stop-color="${p.bg3}"/></linearGradient>
  <radialGradient id="aura"><stop stop-color="${p.aura}" stop-opacity=".95"/><stop offset="1" stop-color="${p.aura}" stop-opacity="0"/></radialGradient>
  <radialGradient id="shade"><stop stop-color="${p.shadow}" stop-opacity=".62"/><stop offset="1" stop-color="${p.shadow}" stop-opacity="0"/></radialGradient>
  <pattern id="grid" width="31" height="31" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.35" fill="${p.grid}" fill-opacity=".45"/></pattern>
  <clipPath id="panel"><rect width="${W}" height="${H}" rx="22"/></clipPath>
</defs>
<g clip-path="url(#panel)">
<rect width="${W}" height="${H}" fill="url(#sky)"/>
<rect x="560" y="0" width="560" height="${H}" fill="url(#grid)"/>
<ellipse cx="${cx}" cy="${cy}" rx="306" ry="242" fill="url(#aura)"/>
<ellipse cx="${cx + 2}" cy="303" rx="136" ry="18" fill="url(#shade)"/>
<g transform="translate(${cx} ${cy}) rotate(-15)" fill="none">
  <ellipse rx="228" ry="83" stroke="${p.mint}" stroke-width="1.5" opacity=".6"/>
  <ellipse rx="245" ry="94" stroke="${p.purple}" stroke-width="1.5" opacity=".48" stroke-dasharray="2 7"/>
  <ellipse rx="207" ry="65" stroke="${p.line}" stroke-width="1.1" opacity=".6"/>
  <circle cx="207" cy="-35" r="5" fill="${p.purple}"/>
  <circle cx="-227" cy="8" r="4.5" fill="${p.mint}"/>
</g>
<path fill="${p.purple}" d="M627 71q0 12 12 12-12 0-12 12 0-12-12-12 12 0 12-12Z"/>
<path fill="${p.mint}" d="M1000 227q0 15 15 15-15 0-15 15 0-15-15-15 15 0 15-15Z"/>
<g stroke="${p.line}" fill="none" stroke-width="2" opacity=".8"><path d="M1056 35h24v24m-24 238h24v-24M557 47h16m-8 -8v16M557 289h16m-8 -8v16"/></g>
${lettering(p, explode)}
</g>
`,
  );
  return await loadImage(new Resvg(svg).render().asPng());
}

// Draw antialiased edges at twice the final resolution. The main scene has
// a locked camera so only the turning layer changes between frames.
const sheet = createCanvas(W, H),
  ctx = sheet.getContext("2d");
const slice = createCanvas(640, 640),
  scene = slice.getContext("2d");
scene.scale(2, 2);
ctx.imageSmoothingEnabled = true;
ctx.imageSmoothingQuality = "high";
function render(bg, cube, index, explode) {
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(bg, 0, 0);
  const t = index / framesPerTurn,
    step = Math.floor(t),
    active = trigger[step % 4];
  const phase = index / (explosionLength - 1),
    open = (1 - Math.cos(tau * phase)) * 0.5;
  scene.clearRect(0, 0, 320, 320);
  drawCube(
    scene,
    cube,
    explode
      ? {
          x: 160,
          y: 160,
          unit: 44,
          pitch: 0.405 + 0.15 * open,
          yaw: -0.65 + 0.28 * Math.sin(tau * phase) * Math.sin(Math.PI * phase),
          roll: -0.055,
          explode: 0.56 * open,
        }
      : {
          x: 160,
          y: 160,
          unit: 54,
          pitch: 0.5,
          yaw: -0.64,
          roll: -0.09,
          active,
          fraction: ease(t - step),
        },
  );
  ctx.drawImage(slice, cx - 160, cy - 160, 320, 320);
}
const framesPerTurn = 11,
  totalFrames = 24 * framesPerTurn,
  explosionLength = 85;
const args = process.argv.slice(2);
for (const [mode, p] of Object.entries(palettes)) {
  if (
    (args.includes("--light") && mode !== "light") ||
    (args.includes("--dark") && mode !== "dark")
  )
    continue;
  for (const explode of [false, true]) {
    if (
      (args.includes("--main") && explode) ||
      (args.includes("--exploded") && !explode)
    )
      continue;
    const bg = await stillLife(p, explode);
    const cube = solved();
    if (
      cube.length !== 26 ||
      new Set(cube.map(({ p }) => p.toArray().join())).size !== 26
    )
      throw Error("The 3×3 model needs 26 distinct pieces");
    const name = "assets/cube-" + (explode ? "exploded-" : "") + mode;
    const count = explode ? explosionLength : totalFrames;
    render(bg, cube, explode ? (count - 1) / 2 : 0, explode);
    writeFileSync(name + "-still.webp", sheet.toBuffer("image/webp", 91));
    if (args.includes("--still")) continue;
    const dir = mkdtempSync(join(tmpdir(), "minh-cube-"));
    const frames = [];
    try {
      for (let frame = 0; frame < count; frame++) {
        render(bg, cube, frame, explode);
        const path = join(dir, frame + ".png");
        writeFileSync(path, sheet.toBuffer("image/png"));
        frames.push(path);
        if (!explode && (frame + 1) % framesPerTurn === 0)
          move(cube, trigger[Math.floor(frame / framesPerTurn) % 4]);
      }
      if (!isSolved(cube))
        throw Error("Cube must return to its starting state");
      // Hold the fully restored cube briefly. Reusing the exact first frame also
      // keeps the loop seam free of a last partial quarter turn.
      if (!explode) frames.push("-d", "450", frames[0]);
      execFileSync(
        "img2webp",
        [
          "-loop",
          "0",
          "-min_size",
          "-lossy",
          "-q",
          "66",
          "-m",
          "5",
          "-d",
          explode ? "44" : "40",
          ...frames,
          "-o",
          name + ".webp",
        ],
        { stdio: "inherit" },
      );
      writeFileSync(name + ".webp", retainFrames(readFileSync(name + ".webp")));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  }
}
