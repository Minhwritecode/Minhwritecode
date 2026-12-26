import * as icons from "simple-icons";
import { writeFileSync } from "node:fs";

// The GPRM selection rendered locally in two responsive grids.
const technology = [
  ["Typescript", "#65aaff"],
  ["Python", "#ffcf5b"],
  ["Dart", "#5cc5ff"],
  ["Kotlin", "#ce96ff"],
  ["Threedotjs", "#f4f7ff"],
  ["React", "#6ad8ff", "React Native"],
  ["Expo", "#ffffff"],
  ["Flutter", "#5bc9ff"],
  ["Nextdotjs", "#ebf0ff"],
  ["Nodedotjs", "#95de83"],
  ["Postgresql", "#80baf7"],
  ["Supabase", "#5ae5ae"],
  ["Openstack", "#ff6a85"],
  ["Opencv", "#ae9cfc"],
  ["Arduino", "#51e9d5"],
];
for (const columns of [3, 5]) {
  const w = columns * 218 + 10,
    h = 76 * (15 / columns) + 10;
  const chips = technology
    .map(([slug, color, name], i) => {
      const { title, path } = icons["si" + slug];
      return `<g transform="translate(${(i % columns) * 218 + 6} ${Math.floor(i / columns) * 76 + 6})"><rect x="0" y="0" width="208" height="66" rx="12" stroke="#2a4058" fill="#0d1c30"/><path fill="${color}" transform="translate(17 16) scale(1.4)" d="${path}"/><text x="62" y="41" fill="#e5f0ff" font-family="Arial,Helvetica,sans-serif" font-size="22" font-weight="600" letter-spacing="-.55">${name || title}</text></g>`;
    })
    .join("");
  writeFileSync(
    "assets/stack-" + (columns === 3 ? "mobile" : "desktop") + ".svg",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img"><title>Minh’s technology stack</title>${chips}</svg>\n`,
  );
}
