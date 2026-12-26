import {
  solved,
  move,
  isSolved,
  trigger,
  inverse,
} from "../threejs/src/scene.mjs";
import { strict as assert } from "node:assert";
const c = solved();
assert.equal(c.length, 26);
for (const m of "RLUDFB") {
  move(c, m);
  assert(!isSolved(c));
  move(c, inverse(m));
  assert(isSolved(c));
  for (let i = 0; i < 4; i++) move(c, m);
  assert(isSolved(c));
}
for (let i = 0; i < 6; i++) {
  for (const m of trigger) move(c, m);
  assert.equal(isSolved(c), i === 5);
}
const scramble = Array.from(
  { length: 100 },
  (_, i) => "RLUDFB"[(i * i + 2 * i + 3) % 6] + (i % 3 ? "'" : ""),
);
for (const m of scramble) move(c, m);
assert.equal(new Set(c.map((b) => b.p.toArray().join())).size, 26);
for (const m of scramble.reverse()) move(c, inverse(m));
assert(isSolved(c));
console.log("Passed state, rotation, trigger and undo tests");
