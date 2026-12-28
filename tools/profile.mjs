import { writeFileSync, readFileSync } from "node:fs";
import { puzzle, skyline } from "./models.mjs";
const { days } = JSON.parse(readFileSync("threejs/snapshot.json", "utf8"));
const github = "https://github.com/Minhwritecode";
const activity =
  "https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/";
const en3d = puzzle(),
  sky3d = skyline(days);
const stamp = days.at(-1)[0];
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
function picture(path, alt, { mobile = false, webp = false } = {}) {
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
  return lines.join("\n");
}
const details = (title, body) =>
  `<details>\n<summary><strong>${title}</strong></summary>\n\n${body}\n\n</details>`;
for (const vi of [false, true]) {
  const t = (en, local) => (vi ? local : en);
  const pic = (name, en, vn, opts) =>
    picture("./assets/" + name, t(en, vn), opts);
  const chart = (name, period = "") =>
    picture(
      activity + name + (vi ? "-vi" : "") + period,
      name === "snake"
        ? t(
            "Purple snake following my public GitHub contribution calendar.",
            "Rắn tím chạy trên lịch đóng góp GitHub công khai của mình.",
          )
        : t(
            "Commit City. Contributions, active days and longest streak for " +
              (period ? period.slice(1) + " days" : "the last year") +
              ".",
            "Thành phố đóng góp, số ngày hoạt động và chuỗi dài nhất trong " +
              (period ? period.slice(1) + " ngày" : "năm qua") +
              ".",
          ),
    );
  const url = vi ? github : github + "/Minhwritecode/blob/main/README.vi.md";
  const table = projects
    .map(
      ([name, repo, en, vn, live]) =>
        `| **[${name}](${github}/${repo})** | ${t(en, vn)}${live ? " [" + t("Try it", "Dùng thử") + " ↗](" + live + ")" : ""} |`,
    )
    .join("\n");
  const title = t("Selected projects", "Dự án nổi bật");
  const puzzleHint = t(
    "Drag to rotate the cube. Scroll to zoom. The top layer is partway through a turn.",
    "Kéo để xoay khối, cuộn để phóng to hoặc thu nhỏ. Tầng trên đang ở giữa một lượt xoay.",
  );
  const cityHint =
    t(
      "Drag to orbit the skyline. Each tower represents one active day. This model uses the public calendar through ",
      "Kéo để đổi góc nhìn. Mỗi tòa nhà ứng với một ngày có đóng góp. Mô hình dùng lịch công khai đến ngày ",
    ) +
    stamp +
    ".";
  const content =
    [
      "<!-- Built with GPRM. Edit tools/profile.mjs and run npm run profile to regenerate the embedded STL models. -->",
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
        "I also speedcube. That’s how I ended up building a [camera-based cube solver](" +
          github +
          "/Rubik-s-cube-Solver). Try spotting when the cube below returns to its starting position.",
        "Mình mê giải Rubik tốc độ nên đã làm [ứng dụng giải Rubik bằng camera](" +
          github +
          "/Rubik-s-cube-Solver). Thử đếm xem sau bao nhiêu lượt thì khối bên dưới trở lại như ban đầu nhé.",
      ),
      pic(
        "cube",
        "Cube Lab. A 3×3 cube performing the four moves R U R′ U′ six times.",
        "Khối Rubik 3×3 thực hiện sáu lần chuỗi bốn bước R U R′ U′.",
        { webp: true },
      ),
      details(
        t("Rotate the cube in 3D", "Xoay Rubik 3D tại đây"),
        puzzleHint + "\n\n" + en3d,
      ),
      details(
        t("Look inside the cube", "Khám phá cấu tạo bên trong Rubik"),
        t(
          "Eight corners, twelve edges and six centers. The four moves `R U R′ U′` repeated six times bring all 26 pieces back to the start.",
          "Tám viên góc, mười hai viên cạnh và sáu viên tâm. Lặp chuỗi `R U R′ U′` sáu lần sẽ đưa cả 26 viên về vị trí ban đầu.",
        ) +
          "\n\n" +
          pic(
            "cube-exploded",
            "The 26 moving pieces spread apart and come back together.",
            "Hai mươi sáu viên tách ra rồi ghép lại thành khối.",
            { webp: true },
          ),
      ),
      "## " + title,
      `| ${t("Project", "Dự án")} | ${t("What you can do", "Bạn có thể làm gì")} |\n| :--- | :--- |\n${table}`,
      "## " + t("Tools I use", "Công nghệ mình dùng"),
      picture("./assets/stack", stack, { mobile: true }),
      details(
        t("Beyond the stack", "Ngoài những dòng code"),
        t(
          "I work with Java, JavaScript, Swift and C++ too. For computer vision and AI experiments I use TensorFlow, PyTorch, LangChain and Dify. I also build small robots with ESP32 boards, sensors and servos.\n\nMy earlier projects include a line-following Arduino car, video analysis and a health screening prototype. Away from my MacBook, I like dogs and books on psychology.",
          "Mình còn dùng Java, JavaScript, Swift và C++. Khi thử nghiệm thị giác máy tính và AI, mình dùng TensorFlow, PyTorch, LangChain và Dify. Mình cũng thích lắp robot nhỏ từ ESP32, cảm biến và động cơ servo.\n\nMột số dự án trước đây của mình gồm xe Arduino dò đường, phân tích video và nguyên mẫu sàng lọc sức khỏe. Ngoài giờ code trên MacBook, mình thích chó và đọc sách tâm lý học.",
        ),
      ),
      "## " + t("GitHub activity", "Hoạt động trên GitHub"),
      chart("stats"),
      details(
        t("Rotate the city in 3D", "Xoay thành phố 3D tại đây"),
        cityHint + "\n\n" + sky3d,
      ),
      details(t("Last 30 days", "30 ngày qua"), chart("stats", "-30")),
      details(t("Last 90 days", "90 ngày qua"), chart("stats", "-90")),
      chart("snake"),
    ].join("\n\n") + "\n";
  if (Buffer.byteLength(content) > 450000)
    throw Error("Review model size before publishing");
  writeFileSync(vi ? "README.vi.md" : "README.md", content);
}
