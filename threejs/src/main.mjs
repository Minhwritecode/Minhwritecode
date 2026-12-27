import {
  drawCube,
  orbit,
  move,
  inverse,
  solved,
  isSolved,
  ease,
  trigger,
} from "./scene.mjs";
import { city } from "./city.mjs";
import saved from "../snapshot.json";

const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const view = $("#view"),
  ctx = view.getContext("2d");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const cubeView = () => ({ yaw: -0.635, pitch: 0.45 }),
  cityView = () => ({ yaw: -0.64, pitch: 0.58 });
const angles = { cube: cubeView(), city: cityView() };
const faceNames = {
  R: "Right",
  U: "Up",
  F: "Front",
  L: "Left",
  D: "Down",
  B: "Back",
};
let scene = "cube",
  cube = solved(),
  history = [],
  pending = [],
  turn = null,
  reverse = false,
  playing = false,
  pausedAt = 0;
let last = 0,
  id = 0,
  drag = null,
  elapsed = 0;
let data = saved.days,
  period = 0,
  days = data,
  chosen = 0,
  points = [],
  requested = false;
const date = (s) =>
  new Date(s + "T00:00:00Z").toLocaleDateString("en-GB", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
const faceKey = (m) => (reverse ? inverse(m) : m);
function present() {
  const busy = Boolean(turn || pending.length);
  $("#counter").textContent =
    scene === "city"
      ? "One tower per day"
      : playing
        ? "Sequence · " +
          (Math.floor((24 - pending.length - 1) / 4) + 1) +
          " / 6"
        : isSolved(cube) && !busy
          ? "Solved"
          : history.length + (history.length === 1 ? " turn" : " turns");
  $("#undo").disabled = busy || !history.length;
  $("#shuffle").disabled = busy;
  $("#play").textContent = playing ? "Stop" : "Play ×6";
  $("#play").disabled = !playing && busy;
  for (const b of all("#faces button")) b.disabled = busy;
  all(".sequence span").forEach((s, i) =>
    s.classList.toggle("on", playing && turn?.step % 4 === i),
  );
}
function halt(reset = false) {
  turn = null;
  pending = [];
  playing = false;
  pausedAt = 0;
  if (reset) {
    cube = solved();
    history = [];
  }
  present();
  render();
}
function enqueue(list, mode = "single") {
  if (turn || pending.length) return;
  pending = list.map((m, step) => ({ m, step, mode }));
  step(performance.now());
  render();
}
function step(now) {
  if (!turn && pending.length) {
    turn = { ...pending.shift(), start: now };
    turn.ms = turn.mode === "play" ? 450 : turn.mode === "shuffle" ? 100 : 235;
    present();
  }
  if (!turn) return;
  const t = (now - turn.start) / turn.ms;
  turn.fraction = reduced.matches
    ? 0
    : ease(Math.max(0, Math.min(1, t * 1.13)));
  if (t >= 1 || (reduced.matches && turn.mode !== "play")) {
    move(cube, turn.m);
    if (turn.mode === "undo") history.pop();
    else history.push(turn.m);
    turn = null;
    if (!pending.length) {
      playing = false;
      present();
    } else step(now);
  }
}
function render() {
  if (!id && !document.hidden) id = requestAnimationFrame(frame);
}
function frame(now) {
  id = 0;
  const w = view.clientWidth,
    h = view.clientHeight;
  const ratio = Math.min(devicePixelRatio || 1, 2, 1300 / Math.max(w, h));
  // Skip the entire paint, including the clear, when throttling idle motion.
  if (
    scene === "cube" &&
    !turn &&
    !drag &&
    !reduced.matches &&
    now - last < 30 &&
    Math.round(w * ratio) === view.width &&
    Math.round(h * ratio) === view.height
  ) {
    render();
    return;
  }
  if (
    view.width !== Math.round(w * ratio) ||
    view.height !== Math.round(h * ratio)
  ) {
    view.width = Math.round(w * ratio);
    view.height = Math.round(h * ratio);
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const size = Math.min(w, h);
  if (scene === "city") {
    points = city(ctx, days, chosen, {
      x: w * 0.5,
      y: h * 0.47,
      size,
      ...angles.city,
    });
    return;
  }
  if (!reduced.matches) elapsed += Math.max(0, Math.min(50, now - last)) / 1000;
  last = now;
  step(now);
  orbit(ctx, w / 2, h / 2, size * 0.56, elapsed * 0.035 + 0.4);
  drawCube(ctx, cube, {
    x: w / 2,
    y: h / 2 + size * 0.008 * Math.sin(elapsed * 1.3),
    unit: size * 0.14,
    ...angles.cube,
    active: turn?.m,
    fraction: turn?.fraction,
  });
  if (turn || pending.length || !reduced.matches) render();
}
for (const [key, name] of Object.entries(faceNames)) {
  const btn = document.createElement("button");
  btn.textContent = key;
  btn.title = name;
  btn.dataset.face = key;
  btn.setAttribute("aria-label", name + " face");
  btn.onclick = () => enqueue([faceKey(key)]);
  $("#faces").appendChild(btn);
}
$("#prime").onclick = () => {
  reverse = !reverse;
  $("#prime").setAttribute("aria-pressed", String(reverse));
  for (const b of all("#faces button"))
    b.textContent = b.dataset.face + (reverse ? "′" : "");
};
$("#reset").onclick = () => {
  halt(true);
  angles.cube = cubeView();
  if (reverse) $("#prime").click();
};
$("#undo").onclick = () => {
  if (history.length) enqueue([inverse(history.at(-1))], "undo");
};
$("#play").onclick = () => {
  if (playing) return halt();
  playing = true;
  enqueue(Array.from({ length: 6 }, () => trigger).flat(), "play");
};
$("#shuffle").onclick = () => {
  const keys = Object.keys(faceNames),
    seq = [];
  for (let i = 0; i < 16; i++) {
    const options = keys.filter((k) => k !== seq.at(-1)?.[0]);
    seq.push(
      options[Math.floor(Math.random() * options.length)] +
        (Math.random() < 0.5 ? "'" : ""),
    );
  }
  enqueue(seq, "shuffle");
};
$("#home").onclick = () => {
  angles[scene] = scene === "cube" ? cubeView() : cityView();
  render();
};
function rotate(dx, dy) {
  const a = angles[scene];
  a.yaw += dx;
  a.pitch = Math.min(
    1.45,
    Math.max(scene === "cube" ? -1.45 : 0.21, a.pitch + dy),
  );
  render();
}
view.addEventListener("pointerdown", (e) => {
  if (drag) return;
  view.setPointerCapture(e.pointerId);
  drag = { x: e.clientX, y: e.clientY, d: 0, id: e.pointerId };
});
view.addEventListener("pointermove", (e) => {
  if (drag?.id !== e.pointerId) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  drag.d += Math.abs(dx) + Math.abs(dy);
  drag.x = e.clientX;
  drag.y = e.clientY;
  rotate(dx * 0.009, dy * 0.009);
});
view.addEventListener("pointerup", (e) => {
  if (drag?.id !== e.pointerId) return;
  if (drag.d < 7 && scene === "city" && points.length) {
    const b = view.getBoundingClientRect();
    const distance = (p) =>
      Math.hypot(e.clientX - b.left - p.x, e.clientY - b.top - p.y);
    const inside = (poly) => {
      const x = e.clientX - b.left,
        y = e.clientY - b.top;
      let sign = 0;
      for (let i = 0; i < poly.length; i++) {
        const [x0, y0] = poly[i],
          [x1, y1] = poly[(i + 1) % poly.length];
        const side = Math.sign((x - x0) * (y1 - y0) - (y - y0) * (x1 - x0));
        if (side && sign && side !== sign) return false;
        if (side) sign = side;
      }
      return true;
    };
    const target =
      points
        .slice()
        .reverse()
        .find((p) => p.faces.some(inside)) ??
      points.reduce((nearest, p) =>
        distance(p) < distance(nearest) ? p : nearest,
      );
    select(target.i);
  }
  drag = null;
});
view.addEventListener("lostpointercapture", () => {
  drag = null;
});
window.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || e.target.tagName === "INPUT")
    return;
  if (e.key === "Escape" && scene === "cube") return halt();
  const key = e.key.toUpperCase();
  if (scene === "cube" && key in faceNames && !e.repeat) {
    e.preventDefault();
    enqueue([e.shiftKey ? inverse(key) : faceKey(key)]);
  }
  if (e.target === view && e.key.startsWith("Arrow")) {
    e.preventDefault();
    rotate(
      e.key === "ArrowLeft" ? -0.14 : e.key === "ArrowRight" ? 0.14 : 0,
      e.key === "ArrowUp" ? -0.14 : e.key === "ArrowDown" ? 0.14 : 0,
    );
  }
});
function select(i) {
  chosen = i;
  $("#day").value = i;
  const [d, n] = days[i];
  $("#picked").textContent =
    date(d) + " · " + n + (n === 1 ? " contribution" : " contributions");
  render();
}
function range(n) {
  period = n;
  days = n ? data.slice(-n) : data;
  for (const b of all("[data-days]"))
    b.setAttribute("aria-pressed", String(Number(b.dataset.days) === n));
  $("#day").max = days.length - 1;
  $("#dates").textContent = date(days[0][0]) + " – " + date(days.at(-1)[0]);
  $("#total").textContent = days
    .reduce((sum, [, c]) => sum + c, 0)
    .toLocaleString("en-US");
  select(days.reduce((best, [, c], i) => (days[best][1] >= c ? best : i), 0));
}
for (const b of all("[data-days]"))
  b.onclick = () => range(Number(b.dataset.days));
$("#day").oninput = (e) => select(Number(e.target.value));
async function load() {
  if (requested) return;
  requested = true;
  $("#source").textContent = "GitHub snapshot · " + date(data.at(-1)[0]);
  range(period);
  try {
    const r = await fetch(
      "https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/calendar.json",
      { credentials: "omit", signal: AbortSignal.timeout(5500) },
    );
    if (!r.ok) return;
    const body = await r.json();
    if (
      body.days.length < 360 ||
      body.days.length > 378 ||
      !body.days.every(
        ([d, n]) =>
          /^\d{4}-\d\d-\d\d$/.test(d) && Number.isSafeInteger(n) && n >= 0,
      )
    )
      return;
    data = body.days;
    $("#source").textContent = "GitHub calendar · " + date(data.at(-1)[0]);
    range(period);
  } catch {
    /* The bundled public snapshot remains available offline. */
  }
}
function route() {
  const target = location.hash === "#city" ? "city" : "cube";
  if (target !== scene) {
    if (target === "city") {
      pausedAt = performance.now();
    } else if (turn && pausedAt) {
      turn.start += performance.now() - pausedAt;
      pausedAt = 0;
    }
  }
  scene = target;
  for (const panel of all(".panel"))
    panel.hidden = panel.id !== scene + "-panel";
  for (const link of all("nav a")) {
    if (link.hash === "#" + scene) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  document.title =
    (scene === "city" ? "Commit City" : "Cube Lab") + " · Minhwritecode";
  $("#badge").textContent = scene === "city" ? "GITHUB  /  3D" : "3 × 3 × 3";
  view.setAttribute(
    "aria-label",
    scene === "city"
      ? "GitHub contributions in 3D. Use the arrow keys to rotate and the date slider to inspect each day."
      : "Draggable cube. Use arrows to rotate the view and R, U, F, L, D, B for face turns.",
  );
  if (scene === "city") load();
  present();
  render();
}
for (const a of all("nav a"))
  a.onclick = (e) => {
    e.preventDefault();
    historyRoute(a.hash);
  };
function historyRoute(hash) {
  if (location.hash !== hash) window.history.pushState(null, "", hash);
  route();
}
new ResizeObserver(render).observe(view);
reduced.addEventListener("change", render);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    cancelAnimationFrame(id);
    id = 0;
  } else render();
});
window.addEventListener("hashchange", route);
route();
