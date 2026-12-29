import { writeFileSync } from "node:fs";
const github = "https://github.com/Minhwritecode";
const lab = "https://minhwritecode.github.io/Minhwritecode/threejs/";
const activity =
  "https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/";
const stack =
  "TypeScript, Next.js, Node.js, PostgreSQL, Supabase, React Native, Expo, Dart, Flutter, Kotlin, Three.js, Python, OpenCV, Arduino, OpenStack";
const projects = [
  [
    "Papyrus",
    "Quiz-Game-MultyPlatform",
    "Turn a page of class notes into a quiz and play against friends in a 3D arena.",
    "Chụp trang vở để tạo câu hỏi ôn tập rồi rủ bạn bè thi đấu trong đấu trường 3D.",
    "https://papyrus-lyart-five.vercel.app/",
  ],
  [
    "NexMile",
    "nexmile-vku",
    "Compare buses 06 and 13 to VKU using arrival estimates and local weather.",
    "So sánh tuyến 06 và 13 đến VKU theo giờ xe dự kiến tới trạm và thời tiết Đà Nẵng.",
    "https://nexmile-vku.vercel.app/",
  ],
  [
    "Luminex",
    "AI-Product-Development",
    "Manage a restaurant’s QR waitlist, send orders to the kitchen and track bills and stock.",
    "Quản lý khách chờ bằng mã QR, gửi món xuống bếp, tính tiền và theo dõi tồn kho.",
  ],
  [
    "Ledgerly",
    "VKU-Expense-OCR",
    "Scan receipts on a phone and search past expenses, even offline.",
    "Đọc hóa đơn trên điện thoại và tra cứu khoản chi kể cả khi mất mạng.",
  ],
  [
    "StrataCloud",
    "cloud-portal-billing",
    "Provision an OpenStack server and track hourly costs by project.",
    "Tạo máy chủ OpenStack và xem chi phí theo giờ của từng dự án.",
  ],
];
function picture(path, alt, { mobile = false, webp = false, scene } = {}) {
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
  return scene ? `<a href="${lab}#${scene}">\n${html}\n</a>` : html;
}
for (const vi of [false, true]) {
  const t = (en, local) => (vi ? local : en);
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
  const table = projects
    .map(
      ([name, repo, en, vn, live]) =>
        `| **[${name}](${github}/${repo})** | ${t(en, vn)}${live ? " [" + t("Try it", "Dùng thử") + " ↗](" + live + ")" : ""} |`,
    )
    .join("\n");
  const title = t("Selected projects", "Dự án nổi bật");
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
  <a href="https://minhwritecode.github.io/MichaelDev_Portfolio/"><strong>Portfolio</strong></a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/michael0308/"><strong>LinkedIn</strong></a> &nbsp; · &nbsp;
  <a href="${url}"><strong>${t("Tiếng Việt", "English")}</strong></a>
</p>`,
      t(
        "**Hi, I’m Minh.** I study at VKU in Da Nang. Two of my projects started with questions I had on campus. How can I turn a page of notes into a quiz? Which bus will get me to class sooner, the 06 or the 13?",
        "**Chào bạn, mình là Minh.** Mình học ở VKU, Đà Nẵng. Hai câu hỏi quen thuộc đã trở thành hai dự án của mình. Làm sao biến một trang vở thành bài trắc nghiệm? Sáng nay đi xe buýt 06 hay 13 thì đến trường sớm hơn?",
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
      chart,
      "## " + title,
      `| ${t("Project", "Dự án")} | ${t("What you can do", "Bạn có thể làm gì")} |\n| :--- | :--- |\n${table}`,
      "## " + t("Tools I use", "Công nghệ mình dùng"),
      picture("./assets/stack", stack, { mobile: true }),
      t(
        "I also build small robots with ESP32 boards and experiment with computer vision using OpenCV and PyTorch.",
        "Mình còn lắp robot nhỏ với ESP32 và thử nghiệm thị giác máy tính bằng OpenCV và PyTorch.",
      ),
      picture(
        activity + "snake" + (vi ? "-vi" : ""),
        t(
          "Purple snake collecting my GitHub contributions.",
          "Rắn tím đi qua các ngày mình đóng góp trên GitHub.",
        ),
      ),
    ].join("\n\n") + "\n";
  if (/<details|<summary|\x60\x60\x60stl/.test(content))
    throw Error("The profile should show both scenes directly.");
  writeFileSync(vi ? "README.vi.md" : "README.md", content);
}
