import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { city } from "./city.mjs";
import { W, H } from "./lab-art.mjs";
const read = (f) => readFileSync(f, "utf8");
const { days } = JSON.parse(read("threejs/snapshot.json"));
for (const vi of [false, true]) {
  const md = read(vi ? "README.vi.md" : "README.md");
  assert.doesNotMatch(md, /<details|<summary|\x60\x60\x60stl/);
  assert.doesNotMatch(md, /activity\/snake|contribution-calendar|github-contribution-grid/i);
  assert.doesNotMatch(md, /^## (Selected projects|Dự án nổi bật)\s*$/im);
  assert.equal(md.match(/<picture>/g).length, 4);
  const suffix = vi ? "-vi" : "";
  const links = [
    ...md.matchAll(
      /<a href="([^"]+)">\s*(<picture>[\s\S]*?<\/picture>)\s*<\/a>/g,
    ),
  ];
  assert.equal(links.length, 2);
  for (const [index, scene] of ["cube", "city"].entries()) {
    const [, url, art] = links[index];
    assert.equal(
      url,
      "https://minhwritecode.github.io/Minhwritecode/threejs/#" + scene,
    );
    for (const tone of ["dark", "light"]) {
      assert(
        art.includes(
          scene === "cube"
            ? "assets/lab-" + tone + ".webp"
            : "activity/stats" + suffix + "-" + tone + ".svg",
        ),
      );
    }
  }
  for (const match of md.matchAll(/src(?:set)?="(\.\/assets\/[^"]+)"/g))
    assert(readFileSync(match[1]).length);
  for (const dark of [false, true])
    for (const dates of [
      days,
      days.slice(-30),
      days.slice(-90),
      days.map(([d]) => [d, 0]),
      days.map(([d]) => [d, 1]),
    ]) {
      const svg = city(dates, dark, vi);
      assert(!/NaN|undefined|Infinity|<script/.test(svg));
      assert(svg.includes('viewBox="0 0 ' + W + " " + H + '"'));
      assert(svg.includes("prefers-reduced-motion"));
      const total = dates.reduce((sum, [, n]) => sum + n, 0);
      assert(svg.includes("· " + total + " "));
      assert.equal(
        (svg.match(/<use xlink:href="#b/g) || []).length,
        dates.filter(([, n]) => n > 0).length,
      );
    }
}
console.log("Passed inline scene, accessibility and activity data checks");
