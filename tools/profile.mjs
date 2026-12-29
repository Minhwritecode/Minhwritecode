import { writeFileSync } from "node:fs";
import {
  building,
  buildPersonal,
  speedcubing,
  timeText,
  honorsAlt,
} from "./personal.mjs";
const github = "https://github.com/Minhwritecode";
const portfolio = "https://minhwritecode.github.io/MichaelDev_Portfolio/";
const cv =
  "https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/main/assets/Dinh-Tran-Tien-Minh-CV.pdf";
const lab = "https://minhwritecode.github.io/Minhwritecode/threejs/";
const activity =
  "https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/";
const stack =
  "TypeScript, Next.js, Node.js, PostgreSQL, Supabase, React Native, Expo, Dart, Flutter, Kotlin, Three.js, Python, OpenCV, Arduino, OpenStack";
function picture(
  path,
  alt,
  { mobile = false, webp = false, scene, href } = {},
) {
  const url = (tone, small = false, still = false) =>
    path +
    (mobile ? (small ? "-mobile" : "-desktop") : "") +
    "-" +
    tone +
    (still ? "-still" : "") +
    (webp ? ".webp" : ".svg");
  const source = (media, asset) =>
    '  <source media="' + media + '" srcset="' + asset + '">';
  const lines = ["<picture>"];
  if (mobile)
    lines.push(
      source(
        "(max-width: 700px) and (prefers-color-scheme: dark)",
        url("dark", true),
      ),
      source("(max-width: 700px)", url("light", true)),
    );
  if (webp)
    lines.push(
      source(
        "(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)",
        url("dark", false, true),
      ),
      source("(prefers-reduced-motion: reduce)", url("light", false, true)),
    );
  lines.push(
    source("(prefers-color-scheme: dark)", url("dark")),
    '  <img alt="' + alt + '" width="100%" src="' + url("light") + '">',
    "</picture>",
  );
  const html = lines.join("\n");
  const target = scene ? lab + "#" + scene : href;
  return target ? `<a href="${target}">\n${html}\n</a>` : html;
}
for (const vi of [false, true]) {
  buildPersonal(vi);
  const t = (en, local) => (vi ? local : en);
  const lang = t("en", "vi");
  const custom = (key, alt, href) =>
    picture("./assets/" + key + "-" + lang, alt, { mobile: true, href });
  const pb = [
    t("3×3 speedcubing personal bests", "Kỷ lục Rubik 3×3"),
    ...["single", "ao5", "ao12"].map(
      (k, i) =>
        [t("Single", "Nhanh nhất"), "Ao5", "Ao12"][i] +
        " " +
        timeText(speedcubing[k]),
    ),
  ].join(" · ");
  const pic = (name, en, vn, opts) =>
    picture("./assets/" + name, t(en, vn), opts);
  const chart = picture(
    activity + "stats" + (vi ? "-vi" : ""),
    t(
      "Commit City. Open the 3D city to explore individual contribution dates.",
      "Commit City. Mở thành phố 3D để xem số lượt đóng góp từng ngày.",
    ),
    { scene: "city" },
  );
  const url = vi ? github : github + "/Minhwritecode/blob/main/README.vi.md";
  const content =
    [
      "<!-- Built with GPRM. Edit tools/profile.mjs and run npm run profile to regenerate both languages. -->",
      pic(
        "hero-" + t("en", "vi"),
        "Michael · Fullstack Developer · Da Nang, Vietnam · VKU. Character portrait above the Dragon Bridge.",
        "Tiến Minh · Lập trình viên fullstack · Đà Nẵng, Việt Nam · VKU. Chân dung bằng ký tự bên Cầu Rồng.",
        { mobile: true },
      ),
      `<p align="center">
  <a href="${portfolio}"><strong>Portfolio</strong></a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/michael0308/"><strong>LinkedIn</strong></a> &nbsp;
  <a href="${cv}"><img height="32" align="middle" alt="${t("Download CV (PDF)", "Tải CV (PDF)")}" src="./assets/cv-${lang}.svg"></a> &nbsp;
  <a href="${url}"><strong>${t("Tiếng Việt", "English")}</strong></a>
</p>`,
      t(
        `**Hi, I’m Minh.** I study software engineering at VKU in Da Nang. For VKU’s AI for Everyday Life Hackathon, I built [NexMile](${github}/nexmile-vku) to help students choose between buses 06 and 13. Now I’m building [${building.name}](${github}/${building.repository}) so my friends and I can study together.`,
        `**Chào bạn, mình là Minh.** Mình học Kỹ thuật phần mềm tại VKU, Đà Nẵng. Tại cuộc thi AI for Everyday Life của VKU, mình làm [NexMile](${github}/nexmile-vku) để giúp sinh viên chọn giữa hai tuyến xe buýt 06 và 13. Hiện mình đang phát triển [${building.name}](${github}/${building.repository}) để cả nhóm cùng ôn thi.`,
      ),
      custom(
        "building",
        [
          t("Currently building", "Đang phát triển"),
          building.name,
          ...building[lang],
          t("Try the demo", "Dùng thử"),
        ].join(" · "),
        building.demo,
      ),
      t(
        "I’m a speedcuber. I built a [camera-based cube solver](" +
          github +
          "/Rubik-s-cube-Solver) and turned my GitHub activity into a city. Each tower is one day.",
        "Mình mê giải Rubik tốc độ nên đã làm [ứng dụng giải Rubik bằng camera](" +
          github +
          "/Rubik-s-cube-Solver) và dựng một thành phố từ lịch GitHub. Mỗi tòa nhà ứng với một ngày.",
      ),
      pic(
        "lab",
        "Cube Lab. Open the interactive 3×3 cube and try the sequence R U R′ U′.",
        "Cube Lab. Mở Rubik 3×3 để thử chuỗi xoay R U R′ U′.",
        { webp: true, scene: "cube" },
      ),
      custom("records", pb),
      chart,
      "## " + t("Achievements", "Thành tích và chứng chỉ"),
      custom("honors", honorsAlt(vi), portfolio + "#education"),
      "## " + t("Tools I use", "Công nghệ mình dùng"),
      picture("./assets/stack", stack, { mobile: true }),
      t(
        "I also build small robots with ESP32 boards and experiment with computer vision using OpenCV and PyTorch.",
        "Mình còn lắp robot nhỏ với ESP32 và thử nghiệm thị giác máy tính bằng OpenCV và PyTorch.",
      ),
    ].join("\n\n") + "\n";
  if (/<details|<summary|\x60\x60\x60stl/.test(content))
    throw Error("The profile should show both scenes directly.");
  writeFileSync(vi ? "README.vi.md" : "README.md", content);
}
