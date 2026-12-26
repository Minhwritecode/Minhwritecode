import { Vector3 } from "three/src/math/Vector3.js";
import { Quaternion } from "three/src/math/Quaternion.js";
import { Euler } from "three/src/math/Euler.js";
const tones = [
  ["#2b415e", "#15233b", "#1c3051"],
  ["#57aac4", "#24638f", "#3185a1"],
  ["#70e6d4", "#178f88", "#2bbdb1"],
  ["#b2a7ff", "#5644a8", "#7861e4"],
  ["#ffe4ac", "#d7804a", "#fcaa60"],
];
export function city(ctx, days, selected, { x, y, size, yaw, pitch }) {
  const n = days.length;
  const width = Math.ceil(Math.sqrt(n)),
    depth = Math.ceil(n / width);
  const max = Math.max(...days.map((d) => d[1]), 1);
  const q = new Quaternion().setFromEuler(new Euler(pitch, yaw, 0, "ZXY"));
  const unit =
    (size * 0.85) /
    (width * Math.abs(Math.cos(yaw)) + depth * Math.abs(Math.sin(yaw)));
  const v = (a, b, c) => new Vector3(a, b, c).applyQuaternion(q);
  const dx = v(0.455, 0, 0),
    dz = v(0, 0, 0.455);
  const screen = (p) => [x + unit * p.x, y - unit * p.y + size * 0.08];
  const draw = (ps, color, outline = false) => {
    ctx.beginPath();
    for (const p of ps) ctx.lineTo(...screen(p));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    if (outline) {
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.9;
      ctx.stroke();
    }
  };
  const pts = [];
  const cells = days
    .map(([, c], i) => {
      const p = v(
        (i % width) - (width - 1) * 0.5,
        0,
        Math.floor(i / width) - (depth - 1) * 0.5,
      );
      return { p, i, c };
    })
    .sort((a, b) => a.p.z - b.p.z);
  for (const { p, i, c } of cells) {
    const k = c ? Math.log(c + 1) / Math.log(1 + max) : 0;
    const high = v(0, 0.12 + k * width * 0.34, 0);
    const faces = [];
    const ring = [
      [-1, -1],
      [-1, 1],
      [1, 1],
      [1, -1],
    ].map(([s, t]) => p.clone().addScaledVector(dx, s).addScaledVector(dz, t));
    const roof = ring.map((b) => b.clone().add(high));
    const colors =
      tones[c === 0 ? 0 : k < 0.35 ? 1 : k < 0.65 ? 2 : k < 0.9 ? 3 : 4];
    for (let j = 0; j < 4; j++) {
      const next = (j + 1) % 4;
      if (ring[j].z + ring[next].z > 2 * p.z) {
        const side = [ring[j], ring[next], roof[next], roof[j]];
        faces.push(side.map(screen));
        draw(side, colors[1 + (j % 2)], i === selected);
      }
    }
    faces.push(roof.map(screen));
    draw(roof, i === selected ? "#ffffff" : colors[0], i === selected);
    const [a, b] = screen(p.clone().add(high));
    pts.push({ x: a, y: b, i, faces });
  }
  return pts;
}
