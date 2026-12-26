import { Vector3 as V } from "three/src/math/Vector3.js";
import { Quaternion as Q } from "three/src/math/Quaternion.js";
import { Euler } from "three/src/math/Euler.js";
import { Color } from "three/src/math/Color.js";

const axes = {
  R: [1, 0, 0],
  L: [-1, 0, 0],
  U: [0, 1, 0],
  D: [0, -1, 0],
  F: [0, 0, 1],
  B: [0, 0, -1],
};
const colors = {
  F: "#22e2c5",
  R: "#8879ff",
  U: "#dcf4ff",
  D: "#ffcc5d",
  L: "#ff7656",
  B: "#3296ff",
};
export const trigger = ["R", "U", "R'", "U'"];
export const inverse = (m) => (m.endsWith("'") ? m[0] : m + "'");
const turn = (move, step = 1) =>
  new Q().setFromAxisAngle(
    new V(...axes[move[0]]),
    ((move.length > 1 ? 1 : -1) * step * Math.PI) / 2,
  );
const inLayer = (c, m) => c.p.dot(new V(...axes[m[0]])) > 0.9;
const basis = Object.entries(axes).map(([side, n]) => {
  const normal = new V(...n);
  const up = new V(0, 1, 0);
  if (normal.y) up.set(0, 0, -normal.y);
  const right = up.clone().cross(normal);
  return { normal, right, up, side };
});
export function solved() {
  const pieces = [];
  for (let x = -1; x <= 1; x++)
    for (let y = -1; y <= 1; y++)
      for (let z = -1; z <= 1; z++) {
        const p = new V(x, y, z);
        if (p.lengthSq()) pieces.push({ p, home: p.clone(), q: new Q() });
      }
  return pieces;
}
export function move(cube, m) {
  const rotation = turn(m);
  for (const c of cube)
    if (inLayer(c, m)) {
      c.p.applyQuaternion(rotation).round();
      c.q.premultiply(rotation).normalize();
    }
}
export const isSolved = (cube) =>
  cube.every(
    (c) =>
      c.p.equals(c.home) &&
      (c.home.lengthSq() === 1 || Math.abs(c.q.w) > 0.999999),
  );
export const ease = (t) => t * t * (3 - 2 * t);
function tint(color, mix) {
  const c = new Color(color);
  return (
    "#" +
    c
      .lerp(new Color(mix > 0 ? "#ffffff" : "#01051a"), Math.abs(mix))
      .getHexString()
  );
}
function rounded(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
const mats = {};
function face(ctx, paint, dot, brand) {
  const g = ctx.createLinearGradient(-0.38, -0.5, 0.38, 0.5);
  g.addColorStop(0, "#475575");
  g.addColorStop(0.09, "#17253c");
  g.addColorStop(0.47, "#0c1121");
  g.addColorStop(0.93, "#030715");
  g.addColorStop(1, "#233551");
  rounded(ctx, -0.49, -0.49, 0.98, 0.98, 0.075);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 0.021;
  ctx.strokeStyle = "#0b1120";
  ctx.stroke();
  if (!paint) return;
  const key = paint + ":" + Math.floor(dot * 12);
  const mat = (mats[key] ??= [
    tint(paint, 0.41),
    tint(paint, 0.07),
    paint,
    tint(paint, -0.22),
    tint(paint, -0.55),
  ]);
  const f = ctx.createLinearGradient(-0.38, -0.47, 0.14, 0.48);
  f.addColorStop(0, mat[0]);
  f.addColorStop(0.17, mat[1]);
  f.addColorStop(0.68, mat[2]);
  f.addColorStop(1, mat[3]);
  rounded(ctx, -0.439, -0.415, 0.878, 0.868, 0.111);
  ctx.fillStyle = mat[4];
  ctx.fill();
  rounded(ctx, -0.433, -0.44, 0.866, 0.852, 0.106);
  ctx.fillStyle = f;
  ctx.fill();
  ctx.lineWidth = 0.016;
  ctx.strokeStyle = "rgba(249,255,255,.43)";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-0.355, -0.393);
  ctx.lineTo(0.29, -0.393);
  ctx.strokeStyle = "rgba(255,255,255,.6)";
  ctx.stroke();
  if (brand) {
    ctx.beginPath();
    ctx.moveTo(-0.23, 0.15);
    ctx.lineTo(-0.23, -0.17);
    ctx.lineTo(0, 0.025);
    ctx.lineTo(0.23, -0.17);
    ctx.lineTo(0.23, 0.15);
    ctx.strokeStyle = "#10283e";
    ctx.lineWidth = 0.079;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.stroke();
  }
}
export function drawCube(
  ctx,
  cube,
  {
    x,
    y,
    unit,
    yaw = -0.635,
    pitch = 0.45,
    roll = -0.095,
    active = "",
    fraction = 0,
    explode = 0,
  },
) {
  const view = new Q().setFromEuler(new Euler(pitch, yaw, roll, "ZXY"));
  const partial = active ? turn(active, fraction) : null;
  const faces = [];
  // A rotating layer shares a separating plane with the rest of the cube.
  const order = active
    ? Math.sign(new V(...axes[active[0]]).applyQuaternion(view).z)
    : 0;
  for (const c of cube) {
    const orbit =
      partial && inLayer(c, active) ? view.clone().multiply(partial) : view;
    const center = c.p
      .clone()
      .multiplyScalar(1 + explode)
      .applyQuaternion(orbit);
    const rot = orbit.clone().multiply(c.q);
    for (const { normal, up, right, side } of basis) {
      const n = normal.clone().applyQuaternion(rot);
      if (n.z < 0.001) continue;
      const pos = center.clone().addScaledVector(n, 0.49);
      const u = right.clone().applyQuaternion(rot);
      const v = up.clone().applyQuaternion(rot);
      faces.push({
        layer: partial && inLayer(c, active) ? order : 0,
        pos,
        u,
        v,
        dot: n.z,
        paint: c.home.dot(normal) === 1 ? colors[side] : null,
        brand: side === "F" && c.home.z === 1 && c.home.lengthSq() === 1,
      });
    }
  }
  faces.sort((a, b) => a.layer - b.layer || a.pos.z - b.pos.z);
  for (const { pos, u, v, paint, dot, brand } of faces) {
    ctx.save();
    ctx.transform(
      u.x * unit,
      -u.y * unit,
      -v.x * unit,
      v.y * unit,
      x + pos.x * unit,
      y - pos.y * unit,
    );
    face(ctx, paint, dot, brand);
    ctx.restore();
  }
}
export function orbit(ctx, x, y, r, t) {
  ctx.save();
  ctx.translate(x, y);
  const light = ctx.createRadialGradient(0, 0, 0.02 * r, 0, 0, r);
  light.addColorStop(0, "#23568e88");
  light.addColorStop(0.64, "#19408149");
  light.addColorStop(1, "#10295200");
  ctx.fillStyle = light;
  ctx.fillRect(-r, -r, r * 2, r * 2);
  ctx.rotate(-0.2);
  for (let j = 0; j < 2; j++) {
    const rx = r * (0.91 + 0.114 * j),
      ry = r * (0.31 + 0.067 * j);
    ctx.strokeStyle = j ? "#76b7f257" : "#79fdea80";
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    const a = (t + j * 0.39) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(rx * Math.cos(a), ry * Math.sin(a), r * 0.014, 0, Math.PI * 2);
    ctx.fillStyle = j ? "#b1a4ff" : "#62eedf";
    ctx.fill();
  }
  ctx.restore();
}
