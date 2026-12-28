// ASCII STL for GitHub's own 3D viewer. Integer coordinates keep the README small.
const faces = [
  [
    [0, 0, -1],
    [0, 3, 2, 1],
  ],
  [
    [0, 0, 1],
    [4, 5, 6, 7],
  ],
  [
    [0, -1, 0],
    [0, 1, 5, 4],
  ],
  [
    [1, 0, 0],
    [1, 2, 6, 5],
  ],
  [
    [0, 1, 0],
    [2, 3, 7, 6],
  ],
  [
    [-1, 0, 0],
    [3, 0, 4, 7],
  ],
];
function block(x, y, z, a, b, c, turned = false) {
  // Pythagorean rotation (3,4,5) keeps the twisted face vertices integral.
  const rotate = ([x, y, z]) =>
    turned ? [0.8 * x - 0.6 * y, 0.6 * x + 0.8 * y, z] : [x, y, z];
  const v = [
    [0, 0, 0],
    [1, 0, 0],
    [1, 1, 0],
    [0, 1, 0],
    [0, 0, 1],
    [1, 0, 1],
    [1, 1, 1],
    [0, 1, 1],
  ].map(([i, j, k]) =>
    rotate([x + i * a, y + j * b, z + k * c])
      .map(Math.round)
      .join(" "),
  );
  const facets = [];
  for (const [normal, [i, j, k, l]] of faces) {
    const n = rotate(normal).join(" ");
    for (const [s, t, r] of [
      [i, j, k],
      [i, k, l],
    ])
      facets.push(
        `facet normal ${n}\nouter loop\nvertex ${v[s]}\nvertex ${v[t]}\nvertex ${v[r]}\nendloop\nendfacet`,
      );
  }
  return facets.join("\n");
}
const solid = (name, blocks) =>
  ["```stl", "solid " + name, ...blocks, "endsolid " + name, "```"].join("\n");
export function puzzle() {
  const boxes = [];
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++)
      for (let k = -1; k <= 1; k++) {
        if (i || j || k)
          boxes.push(
            block(
              i * 100 - 45,
              j * 100 - 45,
              k * 100 - 45,
              90,
              90,
              90,
              k === 1,
            ),
          );
      }
  return solid("MinhCube", boxes);
}
export function skyline(days) {
  const w = Math.ceil(Math.sqrt(days.length)),
    h = Math.ceil(days.length / w);
  const boxes = [block(-2, -2, 0, w * 11 + 3, h * 11 + 3, 3)];
  const top = Math.max(1, ...days.map((d) => d[1]));
  days.forEach(([, count], i) => {
    if (count > 0)
      boxes.push(
        block(
          (i % w) * 11,
          (h - 1 - Math.floor(i / w)) * 11,
          3,
          10,
          10,
          Math.round((Math.log1p(count) * 75) / Math.log1p(top)),
        ),
      );
  });
  return solid("CommitCity", boxes);
}
