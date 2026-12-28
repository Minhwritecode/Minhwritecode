<!-- Built with GPRM. Edit tools/profile.mjs and run npm run profile to regenerate the embedded STL models. -->

<picture>
  <source media="(max-width: 700px) and (prefers-color-scheme: dark)" srcset="./assets/hero-vi-mobile-dark.svg">
  <source media="(max-width: 700px)" srcset="./assets/hero-vi-mobile-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-vi-desktop-dark.svg">
  <img alt="Tiến Minh · Lập trình viên fullstack · Đà Nẵng, Việt Nam · VKU. Chân dung bằng ký tự bên Cầu Rồng." width="100%" src="./assets/hero-vi-desktop-light.svg">
</picture>

<p align="center">
  <a href="https://minhwritecode.github.io/MichaelDev_Portfolio/"><strong>Portfolio</strong></a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/michael0308/"><strong>LinkedIn</strong></a> &nbsp; · &nbsp;
  <a href="https://github.com/Minhwritecode"><strong>English</strong></a>
</p>

**Chào bạn, mình là Minh.** Mình học ở VKU, Đà Nẵng. Hai câu hỏi quen thuộc đã trở thành hai dự án của mình. Làm sao biến một trang vở thành bài trắc nghiệm? Sáng nay đi xe buýt 06 hay 13 thì đến trường sớm hơn?

Mình mê giải Rubik tốc độ nên đã làm [ứng dụng giải Rubik bằng camera](https://github.com/Minhwritecode/Rubik-s-cube-Solver). Thử đếm xem sau bao nhiêu lượt thì khối bên dưới trở lại như ban đầu nhé.

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./assets/cube-dark-still.webp">
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/cube-light-still.webp">
  <source media="(prefers-color-scheme: dark)" srcset="./assets/cube-dark.webp">
  <img alt="Khối Rubik 3×3 thực hiện sáu lần chuỗi bốn bước R U R′ U′." width="100%" src="./assets/cube-light.webp">
</picture>

<details>
<summary><strong>Xoay Rubik 3D tại đây</strong></summary>

Kéo để xoay khối, cuộn để phóng to hoặc thu nhỏ. Tầng trên đang ở giữa một lượt xoay.

```stl
solid MinhCube
facet normal 0 0 -1
outer loop
vertex -145 -145 -145
vertex -145 -55 -145
vertex -55 -55 -145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -145 -145 -145
vertex -55 -55 -145
vertex -55 -145 -145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -145 -145 -55
vertex -55 -145 -55
vertex -55 -55 -55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -145 -145 -55
vertex -55 -55 -55
vertex -145 -55 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -145 -145 -145
vertex -55 -145 -145
vertex -55 -145 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -145 -145 -145
vertex -55 -145 -55
vertex -145 -145 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -55 -145 -145
vertex -55 -55 -145
vertex -55 -55 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -55 -145 -145
vertex -55 -55 -55
vertex -55 -145 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -55 -55 -145
vertex -145 -55 -145
vertex -145 -55 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -55 -55 -145
vertex -145 -55 -55
vertex -55 -55 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -145 -55 -145
vertex -145 -145 -145
vertex -145 -145 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -145 -55 -145
vertex -145 -145 -55
vertex -145 -55 -55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -145 -145 -45
vertex -145 -55 -45
vertex -55 -55 -45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -145 -145 -45
vertex -55 -55 -45
vertex -55 -145 -45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -145 -145 45
vertex -55 -145 45
vertex -55 -55 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -145 -145 45
vertex -55 -55 45
vertex -145 -55 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -145 -145 -45
vertex -55 -145 -45
vertex -55 -145 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -145 -145 -45
vertex -55 -145 45
vertex -145 -145 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -55 -145 -45
vertex -55 -55 -45
vertex -55 -55 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -55 -145 -45
vertex -55 -55 45
vertex -55 -145 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -55 -55 -45
vertex -145 -55 -45
vertex -145 -55 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -55 -55 -45
vertex -145 -55 45
vertex -55 -55 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -145 -55 -45
vertex -145 -145 -45
vertex -145 -145 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -145 -55 -45
vertex -145 -145 45
vertex -145 -55 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29 -203 55
vertex -83 -131 55
vertex -11 -77 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -29 -203 55
vertex -11 -77 55
vertex 43 -149 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29 -203 145
vertex 43 -149 145
vertex -11 -77 145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -29 -203 145
vertex -11 -77 145
vertex -83 -131 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -29 -203 55
vertex 43 -149 55
vertex 43 -149 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -29 -203 55
vertex 43 -149 145
vertex -29 -203 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 43 -149 55
vertex -11 -77 55
vertex -11 -77 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 43 -149 55
vertex -11 -77 145
vertex 43 -149 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -11 -77 55
vertex -83 -131 55
vertex -83 -131 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -11 -77 55
vertex -83 -131 145
vertex -11 -77 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -83 -131 55
vertex -29 -203 55
vertex -29 -203 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -83 -131 55
vertex -29 -203 145
vertex -83 -131 145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -145 -45 -145
vertex -145 45 -145
vertex -55 45 -145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -145 -45 -145
vertex -55 45 -145
vertex -55 -45 -145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -145 -45 -55
vertex -55 -45 -55
vertex -55 45 -55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -145 -45 -55
vertex -55 45 -55
vertex -145 45 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -145 -45 -145
vertex -55 -45 -145
vertex -55 -45 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -145 -45 -145
vertex -55 -45 -55
vertex -145 -45 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -55 -45 -145
vertex -55 45 -145
vertex -55 45 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -55 -45 -145
vertex -55 45 -55
vertex -55 -45 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -55 45 -145
vertex -145 45 -145
vertex -145 45 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -55 45 -145
vertex -145 45 -55
vertex -55 45 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -145 45 -145
vertex -145 -45 -145
vertex -145 -45 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -145 45 -145
vertex -145 -45 -55
vertex -145 45 -55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -145 -45 -45
vertex -145 45 -45
vertex -55 45 -45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -145 -45 -45
vertex -55 45 -45
vertex -55 -45 -45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -145 -45 45
vertex -55 -45 45
vertex -55 45 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -145 -45 45
vertex -55 45 45
vertex -145 45 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -145 -45 -45
vertex -55 -45 -45
vertex -55 -45 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -145 -45 -45
vertex -55 -45 45
vertex -145 -45 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -55 -45 -45
vertex -55 45 -45
vertex -55 45 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -55 -45 -45
vertex -55 45 45
vertex -55 -45 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -55 45 -45
vertex -145 45 -45
vertex -145 45 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -55 45 -45
vertex -145 45 45
vertex -55 45 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -145 45 -45
vertex -145 -45 -45
vertex -145 -45 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -145 45 -45
vertex -145 -45 45
vertex -145 45 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -89 -123 55
vertex -143 -51 55
vertex -71 3 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -89 -123 55
vertex -71 3 55
vertex -17 -69 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -89 -123 145
vertex -17 -69 145
vertex -71 3 145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -89 -123 145
vertex -71 3 145
vertex -143 -51 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -89 -123 55
vertex -17 -69 55
vertex -17 -69 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -89 -123 55
vertex -17 -69 145
vertex -89 -123 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -17 -69 55
vertex -71 3 55
vertex -71 3 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -17 -69 55
vertex -71 3 145
vertex -17 -69 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -71 3 55
vertex -143 -51 55
vertex -143 -51 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -71 3 55
vertex -143 -51 145
vertex -71 3 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -143 -51 55
vertex -89 -123 55
vertex -89 -123 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -143 -51 55
vertex -89 -123 145
vertex -143 -51 145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -145 55 -145
vertex -145 145 -145
vertex -55 145 -145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -145 55 -145
vertex -55 145 -145
vertex -55 55 -145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -145 55 -55
vertex -55 55 -55
vertex -55 145 -55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -145 55 -55
vertex -55 145 -55
vertex -145 145 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -145 55 -145
vertex -55 55 -145
vertex -55 55 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -145 55 -145
vertex -55 55 -55
vertex -145 55 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -55 55 -145
vertex -55 145 -145
vertex -55 145 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -55 55 -145
vertex -55 145 -55
vertex -55 55 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -55 145 -145
vertex -145 145 -145
vertex -145 145 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -55 145 -145
vertex -145 145 -55
vertex -55 145 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -145 145 -145
vertex -145 55 -145
vertex -145 55 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -145 145 -145
vertex -145 55 -55
vertex -145 145 -55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -145 55 -45
vertex -145 145 -45
vertex -55 145 -45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -145 55 -45
vertex -55 145 -45
vertex -55 55 -45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -145 55 45
vertex -55 55 45
vertex -55 145 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -145 55 45
vertex -55 145 45
vertex -145 145 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -145 55 -45
vertex -55 55 -45
vertex -55 55 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -145 55 -45
vertex -55 55 45
vertex -145 55 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -55 55 -45
vertex -55 145 -45
vertex -55 145 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex -55 55 -45
vertex -55 145 45
vertex -55 55 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -55 145 -45
vertex -145 145 -45
vertex -145 145 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex -55 145 -45
vertex -145 145 45
vertex -55 145 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -145 145 -45
vertex -145 55 -45
vertex -145 55 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -145 145 -45
vertex -145 55 45
vertex -145 145 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -149 -43 55
vertex -203 29 55
vertex -131 83 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -149 -43 55
vertex -131 83 55
vertex -77 11 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -149 -43 145
vertex -77 11 145
vertex -131 83 145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -149 -43 145
vertex -131 83 145
vertex -203 29 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -149 -43 55
vertex -77 11 55
vertex -77 11 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -149 -43 55
vertex -77 11 145
vertex -149 -43 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -77 11 55
vertex -131 83 55
vertex -131 83 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -77 11 55
vertex -131 83 145
vertex -77 11 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -131 83 55
vertex -203 29 55
vertex -203 29 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -131 83 55
vertex -203 29 145
vertex -131 83 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -203 29 55
vertex -149 -43 55
vertex -149 -43 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -203 29 55
vertex -149 -43 145
vertex -203 29 145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45 -145 -145
vertex -45 -55 -145
vertex 45 -55 -145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45 -145 -145
vertex 45 -55 -145
vertex 45 -145 -145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45 -145 -55
vertex 45 -145 -55
vertex 45 -55 -55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45 -145 -55
vertex 45 -55 -55
vertex -45 -55 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45 -145 -145
vertex 45 -145 -145
vertex 45 -145 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45 -145 -145
vertex 45 -145 -55
vertex -45 -145 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45 -145 -145
vertex 45 -55 -145
vertex 45 -55 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45 -145 -145
vertex 45 -55 -55
vertex 45 -145 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45 -55 -145
vertex -45 -55 -145
vertex -45 -55 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45 -55 -145
vertex -45 -55 -55
vertex 45 -55 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45 -55 -145
vertex -45 -145 -145
vertex -45 -145 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45 -55 -145
vertex -45 -145 -55
vertex -45 -55 -55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45 -145 -45
vertex -45 -55 -45
vertex 45 -55 -45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45 -145 -45
vertex 45 -55 -45
vertex 45 -145 -45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45 -145 45
vertex 45 -145 45
vertex 45 -55 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45 -145 45
vertex 45 -55 45
vertex -45 -55 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45 -145 -45
vertex 45 -145 -45
vertex 45 -145 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45 -145 -45
vertex 45 -145 45
vertex -45 -145 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45 -145 -45
vertex 45 -55 -45
vertex 45 -55 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45 -145 -45
vertex 45 -55 45
vertex 45 -145 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45 -55 -45
vertex -45 -55 -45
vertex -45 -55 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45 -55 -45
vertex -45 -55 45
vertex 45 -55 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45 -55 -45
vertex -45 -145 -45
vertex -45 -145 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45 -55 -45
vertex -45 -145 45
vertex -45 -55 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 51 -143 55
vertex -3 -71 55
vertex 69 -17 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 51 -143 55
vertex 69 -17 55
vertex 123 -89 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 51 -143 145
vertex 123 -89 145
vertex 69 -17 145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 51 -143 145
vertex 69 -17 145
vertex -3 -71 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 51 -143 55
vertex 123 -89 55
vertex 123 -89 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 51 -143 55
vertex 123 -89 145
vertex 51 -143 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 123 -89 55
vertex 69 -17 55
vertex 69 -17 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 123 -89 55
vertex 69 -17 145
vertex 123 -89 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 69 -17 55
vertex -3 -71 55
vertex -3 -71 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 69 -17 55
vertex -3 -71 145
vertex 69 -17 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -3 -71 55
vertex 51 -143 55
vertex 51 -143 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -3 -71 55
vertex 51 -143 145
vertex -3 -71 145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45 -45 -145
vertex -45 45 -145
vertex 45 45 -145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45 -45 -145
vertex 45 45 -145
vertex 45 -45 -145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45 -45 -55
vertex 45 -45 -55
vertex 45 45 -55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45 -45 -55
vertex 45 45 -55
vertex -45 45 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45 -45 -145
vertex 45 -45 -145
vertex 45 -45 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45 -45 -145
vertex 45 -45 -55
vertex -45 -45 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45 -45 -145
vertex 45 45 -145
vertex 45 45 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45 -45 -145
vertex 45 45 -55
vertex 45 -45 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45 45 -145
vertex -45 45 -145
vertex -45 45 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45 45 -145
vertex -45 45 -55
vertex 45 45 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45 45 -145
vertex -45 -45 -145
vertex -45 -45 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45 45 -145
vertex -45 -45 -55
vertex -45 45 -55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9 -63 55
vertex -63 9 55
vertex 9 63 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -9 -63 55
vertex 9 63 55
vertex 63 -9 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9 -63 145
vertex 63 -9 145
vertex 9 63 145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -9 -63 145
vertex 9 63 145
vertex -63 9 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -9 -63 55
vertex 63 -9 55
vertex 63 -9 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -9 -63 55
vertex 63 -9 145
vertex -9 -63 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 63 -9 55
vertex 9 63 55
vertex 9 63 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 63 -9 55
vertex 9 63 145
vertex 63 -9 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 9 63 55
vertex -63 9 55
vertex -63 9 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 9 63 55
vertex -63 9 145
vertex 9 63 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -63 9 55
vertex -9 -63 55
vertex -9 -63 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -63 9 55
vertex -9 -63 145
vertex -63 9 145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45 55 -145
vertex -45 145 -145
vertex 45 145 -145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45 55 -145
vertex 45 145 -145
vertex 45 55 -145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45 55 -55
vertex 45 55 -55
vertex 45 145 -55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45 55 -55
vertex 45 145 -55
vertex -45 145 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45 55 -145
vertex 45 55 -145
vertex 45 55 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45 55 -145
vertex 45 55 -55
vertex -45 55 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45 55 -145
vertex 45 145 -145
vertex 45 145 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45 55 -145
vertex 45 145 -55
vertex 45 55 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45 145 -145
vertex -45 145 -145
vertex -45 145 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45 145 -145
vertex -45 145 -55
vertex 45 145 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45 145 -145
vertex -45 55 -145
vertex -45 55 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45 145 -145
vertex -45 55 -55
vertex -45 145 -55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45 55 -45
vertex -45 145 -45
vertex 45 145 -45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -45 55 -45
vertex 45 145 -45
vertex 45 55 -45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45 55 45
vertex 45 55 45
vertex 45 145 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -45 55 45
vertex 45 145 45
vertex -45 145 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45 55 -45
vertex 45 55 -45
vertex 45 55 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -45 55 -45
vertex 45 55 45
vertex -45 55 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45 55 -45
vertex 45 145 -45
vertex 45 145 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 45 55 -45
vertex 45 145 45
vertex 45 55 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45 145 -45
vertex -45 145 -45
vertex -45 145 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 45 145 -45
vertex -45 145 45
vertex 45 145 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45 145 -45
vertex -45 55 -45
vertex -45 55 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -45 145 -45
vertex -45 55 45
vertex -45 145 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -69 17 55
vertex -123 89 55
vertex -51 143 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -69 17 55
vertex -51 143 55
vertex 3 71 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -69 17 145
vertex 3 71 145
vertex -51 143 145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -69 17 145
vertex -51 143 145
vertex -123 89 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -69 17 55
vertex 3 71 55
vertex 3 71 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -69 17 55
vertex 3 71 145
vertex -69 17 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 3 71 55
vertex -51 143 55
vertex -51 143 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 3 71 55
vertex -51 143 145
vertex 3 71 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -51 143 55
vertex -123 89 55
vertex -123 89 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -51 143 55
vertex -123 89 145
vertex -51 143 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -123 89 55
vertex -69 17 55
vertex -69 17 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -123 89 55
vertex -69 17 145
vertex -123 89 145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 -145 -145
vertex 55 -55 -145
vertex 145 -55 -145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 -145 -145
vertex 145 -55 -145
vertex 145 -145 -145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 -145 -55
vertex 145 -145 -55
vertex 145 -55 -55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 -145 -55
vertex 145 -55 -55
vertex 55 -55 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 -145 -145
vertex 145 -145 -145
vertex 145 -145 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 -145 -145
vertex 145 -145 -55
vertex 55 -145 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 145 -145 -145
vertex 145 -55 -145
vertex 145 -55 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 145 -145 -145
vertex 145 -55 -55
vertex 145 -145 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 145 -55 -145
vertex 55 -55 -145
vertex 55 -55 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 145 -55 -145
vertex 55 -55 -55
vertex 145 -55 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 -55 -145
vertex 55 -145 -145
vertex 55 -145 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 -55 -145
vertex 55 -145 -55
vertex 55 -55 -55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 -145 -45
vertex 55 -55 -45
vertex 145 -55 -45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 -145 -45
vertex 145 -55 -45
vertex 145 -145 -45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 -145 45
vertex 145 -145 45
vertex 145 -55 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 -145 45
vertex 145 -55 45
vertex 55 -55 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 -145 -45
vertex 145 -145 -45
vertex 145 -145 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 -145 -45
vertex 145 -145 45
vertex 55 -145 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 145 -145 -45
vertex 145 -55 -45
vertex 145 -55 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 145 -145 -45
vertex 145 -55 45
vertex 145 -145 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 145 -55 -45
vertex 55 -55 -45
vertex 55 -55 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 145 -55 -45
vertex 55 -55 45
vertex 145 -55 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 -55 -45
vertex 55 -145 -45
vertex 55 -145 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 -55 -45
vertex 55 -145 45
vertex 55 -55 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 131 -83 55
vertex 77 -11 55
vertex 149 43 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 131 -83 55
vertex 149 43 55
vertex 203 -29 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 131 -83 145
vertex 203 -29 145
vertex 149 43 145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 131 -83 145
vertex 149 43 145
vertex 77 -11 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 131 -83 55
vertex 203 -29 55
vertex 203 -29 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 131 -83 55
vertex 203 -29 145
vertex 131 -83 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 203 -29 55
vertex 149 43 55
vertex 149 43 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 203 -29 55
vertex 149 43 145
vertex 203 -29 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 149 43 55
vertex 77 -11 55
vertex 77 -11 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 149 43 55
vertex 77 -11 145
vertex 149 43 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 77 -11 55
vertex 131 -83 55
vertex 131 -83 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 77 -11 55
vertex 131 -83 145
vertex 77 -11 145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 -45 -145
vertex 55 45 -145
vertex 145 45 -145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 -45 -145
vertex 145 45 -145
vertex 145 -45 -145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 -45 -55
vertex 145 -45 -55
vertex 145 45 -55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 -45 -55
vertex 145 45 -55
vertex 55 45 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 -45 -145
vertex 145 -45 -145
vertex 145 -45 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 -45 -145
vertex 145 -45 -55
vertex 55 -45 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 145 -45 -145
vertex 145 45 -145
vertex 145 45 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 145 -45 -145
vertex 145 45 -55
vertex 145 -45 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 145 45 -145
vertex 55 45 -145
vertex 55 45 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 145 45 -145
vertex 55 45 -55
vertex 145 45 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 45 -145
vertex 55 -45 -145
vertex 55 -45 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 45 -145
vertex 55 -45 -55
vertex 55 45 -55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 -45 -45
vertex 55 45 -45
vertex 145 45 -45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 -45 -45
vertex 145 45 -45
vertex 145 -45 -45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 -45 45
vertex 145 -45 45
vertex 145 45 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 -45 45
vertex 145 45 45
vertex 55 45 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 -45 -45
vertex 145 -45 -45
vertex 145 -45 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 -45 -45
vertex 145 -45 45
vertex 55 -45 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 145 -45 -45
vertex 145 45 -45
vertex 145 45 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 145 -45 -45
vertex 145 45 45
vertex 145 -45 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 145 45 -45
vertex 55 45 -45
vertex 55 45 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 145 45 -45
vertex 55 45 45
vertex 145 45 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 45 -45
vertex 55 -45 -45
vertex 55 -45 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 45 -45
vertex 55 -45 45
vertex 55 45 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 -3 55
vertex 17 69 55
vertex 89 123 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 71 -3 55
vertex 89 123 55
vertex 143 51 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 71 -3 145
vertex 143 51 145
vertex 89 123 145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 71 -3 145
vertex 89 123 145
vertex 17 69 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 71 -3 55
vertex 143 51 55
vertex 143 51 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 71 -3 55
vertex 143 51 145
vertex 71 -3 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 143 51 55
vertex 89 123 55
vertex 89 123 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 143 51 55
vertex 89 123 145
vertex 143 51 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 89 123 55
vertex 17 69 55
vertex 17 69 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 89 123 55
vertex 17 69 145
vertex 89 123 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 17 69 55
vertex 71 -3 55
vertex 71 -3 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 17 69 55
vertex 71 -3 145
vertex 17 69 145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 55 -145
vertex 55 145 -145
vertex 145 145 -145
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 55 -145
vertex 145 145 -145
vertex 145 55 -145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 55 -55
vertex 145 55 -55
vertex 145 145 -55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 55 -55
vertex 145 145 -55
vertex 55 145 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 55 -145
vertex 145 55 -145
vertex 145 55 -55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 55 -145
vertex 145 55 -55
vertex 55 55 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 145 55 -145
vertex 145 145 -145
vertex 145 145 -55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 145 55 -145
vertex 145 145 -55
vertex 145 55 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 145 145 -145
vertex 55 145 -145
vertex 55 145 -55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 145 145 -145
vertex 55 145 -55
vertex 145 145 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 145 -145
vertex 55 55 -145
vertex 55 55 -55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 145 -145
vertex 55 55 -55
vertex 55 145 -55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 55 -45
vertex 55 145 -45
vertex 145 145 -45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 55 -45
vertex 145 145 -45
vertex 145 55 -45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 55 45
vertex 145 55 45
vertex 145 145 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 55 45
vertex 145 145 45
vertex 55 145 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 55 -45
vertex 145 55 -45
vertex 145 55 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 55 -45
vertex 145 55 45
vertex 55 55 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 145 55 -45
vertex 145 145 -45
vertex 145 145 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 145 55 -45
vertex 145 145 45
vertex 145 55 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 145 145 -45
vertex 55 145 -45
vertex 55 145 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 145 145 -45
vertex 55 145 45
vertex 145 145 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 145 -45
vertex 55 55 -45
vertex 55 55 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 145 -45
vertex 55 55 45
vertex 55 145 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 77 55
vertex -43 149 55
vertex 29 203 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 77 55
vertex 29 203 55
vertex 83 131 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 77 145
vertex 83 131 145
vertex 29 203 145
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 77 145
vertex 29 203 145
vertex -43 149 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 11 77 55
vertex 83 131 55
vertex 83 131 145
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 11 77 55
vertex 83 131 145
vertex 11 77 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 83 131 55
vertex 29 203 55
vertex 29 203 145
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 83 131 55
vertex 29 203 145
vertex 83 131 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 29 203 55
vertex -43 149 55
vertex -43 149 145
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 29 203 55
vertex -43 149 145
vertex 29 203 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -43 149 55
vertex 11 77 55
vertex 11 77 145
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -43 149 55
vertex 11 77 145
vertex -43 149 145
endloop
endfacet
endsolid MinhCube
```

</details>

<details>
<summary><strong>Khám phá cấu tạo bên trong Rubik</strong></summary>

Tám viên góc, mười hai viên cạnh và sáu viên tâm. Lặp chuỗi `R U R′ U′` sáu lần sẽ đưa cả 26 viên về vị trí ban đầu.

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./assets/cube-exploded-dark-still.webp">
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/cube-exploded-light-still.webp">
  <source media="(prefers-color-scheme: dark)" srcset="./assets/cube-exploded-dark.webp">
  <img alt="Hai mươi sáu viên tách ra rồi ghép lại thành khối." width="100%" src="./assets/cube-exploded-light.webp">
</picture>

</details>

## Dự án nổi bật

| Dự án | Bạn có thể làm gì |
| :--- | :--- |
| **[Papyrus](https://github.com/Minhwritecode/Quiz-Game-MultyPlatform)** | Chụp trang vở để tạo câu hỏi ôn tập rồi rủ bạn bè thi đấu trong đấu trường 3D. [Dùng thử ↗](https://papyrus-lyart-five.vercel.app/) |
| **[NexMile](https://github.com/Minhwritecode/nexmile-vku)** | So sánh tuyến 06 và 13 đến VKU theo giờ xe dự kiến tới trạm và thời tiết Đà Nẵng. [Dùng thử ↗](https://nexmile-vku.vercel.app/) |
| **[Luminex](https://github.com/Minhwritecode/AI-Product-Development)** | Quản lý khách chờ bằng mã QR, gửi món xuống bếp, tính tiền và theo dõi tồn kho. |
| **[Ledgerly](https://github.com/Minhwritecode/VKU-Expense-OCR)** | Đọc hóa đơn trên điện thoại và tra cứu khoản chi kể cả khi mất mạng. |
| **[StrataCloud](https://github.com/Minhwritecode/cloud-portal-billing)** | Tạo máy chủ OpenStack và xem chi phí theo giờ của từng dự án. |

## Công nghệ mình dùng

<picture>
  <source media="(max-width: 700px) and (prefers-color-scheme: dark)" srcset="./assets/stack-mobile-dark.svg">
  <source media="(max-width: 700px)" srcset="./assets/stack-mobile-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="./assets/stack-desktop-dark.svg">
  <img alt="TypeScript, Next.js, Node.js, PostgreSQL, Supabase, React Native, Expo, Dart, Flutter, Kotlin, Three.js, Python, OpenCV, Arduino, OpenStack" width="100%" src="./assets/stack-desktop-light.svg">
</picture>

<details>
<summary><strong>Ngoài những dòng code</strong></summary>

Mình còn dùng Java, JavaScript, Swift và C++. Khi thử nghiệm thị giác máy tính và AI, mình dùng TensorFlow, PyTorch, LangChain và Dify. Mình cũng thích lắp robot nhỏ từ ESP32, cảm biến và động cơ servo.

Một số dự án trước đây của mình gồm xe Arduino dò đường, phân tích video và nguyên mẫu sàng lọc sức khỏe. Ngoài giờ code trên MacBook, mình thích chó và đọc sách tâm lý học.

</details>

## Hoạt động trên GitHub

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/stats-vi-dark.svg">
  <img alt="Thành phố đóng góp, số ngày hoạt động và chuỗi dài nhất trong năm qua." width="100%" src="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/stats-vi-light.svg">
</picture>

<details>
<summary><strong>Xoay thành phố 3D tại đây</strong></summary>

Kéo để đổi góc nhìn. Mỗi tòa nhà ứng với một ngày có đóng góp. Mô hình dùng lịch công khai đến ngày 2026-12-27.

```stl
solid CommitCity
facet normal 0 0 -1
outer loop
vertex -2 -2 0
vertex -2 210 0
vertex 221 210 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -2 -2 0
vertex 221 210 0
vertex 221 -2 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -2 -2 3
vertex 221 -2 3
vertex 221 210 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -2 -2 3
vertex 221 210 3
vertex -2 210 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -2 -2 0
vertex 221 -2 0
vertex 221 -2 3
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex -2 -2 0
vertex 221 -2 3
vertex -2 -2 3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 221 -2 0
vertex 221 210 0
vertex 221 210 3
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 221 -2 0
vertex 221 210 3
vertex 221 -2 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 221 210 0
vertex -2 210 0
vertex -2 210 3
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 221 210 0
vertex -2 210 3
vertex 221 210 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -2 210 0
vertex -2 -2 0
vertex -2 -2 3
endloop
endfacet
facet normal -1 0 0
outer loop
vertex -2 210 0
vertex -2 -2 3
vertex -2 210 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 132 3
vertex 154 142 3
vertex 164 142 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 132 3
vertex 164 142 3
vertex 164 132 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 132 18
vertex 164 132 18
vertex 164 142 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 132 18
vertex 164 142 18
vertex 154 142 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 154 132 3
vertex 164 132 3
vertex 164 132 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 154 132 3
vertex 164 132 18
vertex 154 132 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 164 132 3
vertex 164 142 3
vertex 164 142 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 164 132 3
vertex 164 142 18
vertex 164 132 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 164 142 3
vertex 154 142 3
vertex 154 142 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 164 142 3
vertex 154 142 18
vertex 164 142 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 154 142 3
vertex 154 132 3
vertex 154 132 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 154 142 3
vertex 154 132 18
vertex 154 142 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 66 121 3
vertex 66 131 3
vertex 76 131 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 66 121 3
vertex 76 131 3
vertex 76 121 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 66 121 18
vertex 76 121 18
vertex 76 131 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 66 121 18
vertex 76 131 18
vertex 66 131 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 66 121 3
vertex 76 121 3
vertex 76 121 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 66 121 3
vertex 76 121 18
vertex 66 121 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 76 121 3
vertex 76 131 3
vertex 76 131 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 76 121 3
vertex 76 131 18
vertex 76 121 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 76 131 3
vertex 66 131 3
vertex 66 131 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 76 131 3
vertex 66 131 18
vertex 76 131 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 66 131 3
vertex 66 121 3
vertex 66 121 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 66 131 3
vertex 66 121 18
vertex 66 131 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 77 121 3
vertex 77 131 3
vertex 87 131 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 77 121 3
vertex 87 131 3
vertex 87 121 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 77 121 27
vertex 87 121 27
vertex 87 131 27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 77 121 27
vertex 87 131 27
vertex 77 131 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 77 121 3
vertex 87 121 3
vertex 87 121 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 77 121 3
vertex 87 121 27
vertex 77 121 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 87 121 3
vertex 87 131 3
vertex 87 131 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 87 121 3
vertex 87 131 27
vertex 87 121 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 87 131 3
vertex 77 131 3
vertex 77 131 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 87 131 3
vertex 77 131 27
vertex 87 131 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 77 131 3
vertex 77 121 3
vertex 77 121 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 77 131 3
vertex 77 121 27
vertex 77 131 27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 132 99 3
vertex 132 109 3
vertex 142 109 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 132 99 3
vertex 142 109 3
vertex 142 99 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 132 99 18
vertex 142 99 18
vertex 142 109 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 132 99 18
vertex 142 109 18
vertex 132 109 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 132 99 3
vertex 142 99 3
vertex 142 99 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 132 99 3
vertex 142 99 18
vertex 132 99 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 142 99 3
vertex 142 109 3
vertex 142 109 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 142 99 3
vertex 142 109 18
vertex 142 99 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 142 109 3
vertex 132 109 3
vertex 132 109 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 142 109 3
vertex 132 109 18
vertex 142 109 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 132 109 3
vertex 132 99 3
vertex 132 99 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 132 109 3
vertex 132 99 18
vertex 132 109 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 88 3
vertex 154 98 3
vertex 164 98 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 88 3
vertex 164 98 3
vertex 164 88 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 88 33
vertex 164 88 33
vertex 164 98 33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 88 33
vertex 164 98 33
vertex 154 98 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 154 88 3
vertex 164 88 3
vertex 164 88 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 154 88 3
vertex 164 88 33
vertex 154 88 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 164 88 3
vertex 164 98 3
vertex 164 98 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 164 88 3
vertex 164 98 33
vertex 164 88 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 164 98 3
vertex 154 98 3
vertex 154 98 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 164 98 3
vertex 154 98 33
vertex 164 98 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 154 98 3
vertex 154 88 3
vertex 154 88 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 154 98 3
vertex 154 88 33
vertex 154 98 33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 66 3
vertex 44 76 3
vertex 54 76 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 66 3
vertex 54 76 3
vertex 54 66 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 66 33
vertex 54 66 33
vertex 54 76 33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 66 33
vertex 54 76 33
vertex 44 76 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 66 3
vertex 54 66 3
vertex 54 66 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 66 3
vertex 54 66 33
vertex 44 66 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 66 3
vertex 54 76 3
vertex 54 76 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 66 3
vertex 54 76 33
vertex 54 66 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 76 3
vertex 44 76 3
vertex 44 76 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 76 3
vertex 44 76 33
vertex 54 76 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 76 3
vertex 44 66 3
vertex 44 66 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 76 3
vertex 44 66 33
vertex 44 76 33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 99 66 3
vertex 99 76 3
vertex 109 76 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 99 66 3
vertex 109 76 3
vertex 109 66 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 99 66 38
vertex 109 66 38
vertex 109 76 38
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 99 66 38
vertex 109 76 38
vertex 99 76 38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 99 66 3
vertex 109 66 3
vertex 109 66 38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 99 66 3
vertex 109 66 38
vertex 99 66 38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 109 66 3
vertex 109 76 3
vertex 109 76 38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 109 66 3
vertex 109 76 38
vertex 109 66 38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 109 76 3
vertex 99 76 3
vertex 99 76 38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 109 76 3
vertex 99 76 38
vertex 109 76 38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 99 76 3
vertex 99 66 3
vertex 99 66 38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 99 76 3
vertex 99 66 38
vertex 99 76 38
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 66 3
vertex 154 76 3
vertex 164 76 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 66 3
vertex 164 76 3
vertex 164 66 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 66 27
vertex 164 66 27
vertex 164 76 27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 66 27
vertex 164 76 27
vertex 154 76 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 154 66 3
vertex 164 66 3
vertex 164 66 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 154 66 3
vertex 164 66 27
vertex 154 66 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 164 66 3
vertex 164 76 3
vertex 164 76 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 164 66 3
vertex 164 76 27
vertex 164 66 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 164 76 3
vertex 154 76 3
vertex 154 76 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 164 76 3
vertex 154 76 27
vertex 164 76 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 154 76 3
vertex 154 66 3
vertex 154 66 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 154 76 3
vertex 154 66 27
vertex 154 76 27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 165 66 3
vertex 165 76 3
vertex 175 76 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 165 66 3
vertex 175 76 3
vertex 175 66 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 165 66 18
vertex 175 66 18
vertex 175 76 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 165 66 18
vertex 175 76 18
vertex 165 76 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 165 66 3
vertex 175 66 3
vertex 175 66 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 165 66 3
vertex 175 66 18
vertex 165 66 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 175 66 3
vertex 175 76 3
vertex 175 76 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 175 66 3
vertex 175 76 18
vertex 175 66 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 175 76 3
vertex 165 76 3
vertex 165 76 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 175 76 3
vertex 165 76 18
vertex 175 76 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 165 76 3
vertex 165 66 3
vertex 165 66 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 165 76 3
vertex 165 66 18
vertex 165 76 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 176 66 3
vertex 176 76 3
vertex 186 76 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 176 66 3
vertex 186 76 3
vertex 186 66 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 176 66 18
vertex 186 66 18
vertex 186 76 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 176 66 18
vertex 186 76 18
vertex 176 76 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 176 66 3
vertex 186 66 3
vertex 186 66 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 176 66 3
vertex 186 66 18
vertex 176 66 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 186 66 3
vertex 186 76 3
vertex 186 76 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 186 66 3
vertex 186 76 18
vertex 186 66 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 186 76 3
vertex 176 76 3
vertex 176 76 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 186 76 3
vertex 176 76 18
vertex 186 76 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 176 76 3
vertex 176 66 3
vertex 176 66 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 176 76 3
vertex 176 66 18
vertex 176 76 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 187 66 3
vertex 187 76 3
vertex 197 76 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 187 66 3
vertex 197 76 3
vertex 197 66 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 187 66 18
vertex 197 66 18
vertex 197 76 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 187 66 18
vertex 197 76 18
vertex 187 76 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 187 66 3
vertex 197 66 3
vertex 197 66 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 187 66 3
vertex 197 66 18
vertex 187 66 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 197 66 3
vertex 197 76 3
vertex 197 76 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 197 66 3
vertex 197 76 18
vertex 197 66 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 197 76 3
vertex 187 76 3
vertex 187 76 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 197 76 3
vertex 187 76 18
vertex 197 76 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 187 76 3
vertex 187 66 3
vertex 187 66 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 187 76 3
vertex 187 66 18
vertex 187 76 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 55 3
vertex 11 65 3
vertex 21 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 55 3
vertex 21 65 3
vertex 21 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 55 18
vertex 21 55 18
vertex 21 65 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 55 18
vertex 21 65 18
vertex 11 65 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 55 3
vertex 21 55 3
vertex 21 55 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 55 3
vertex 21 55 18
vertex 11 55 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 21 55 3
vertex 21 65 3
vertex 21 65 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 21 55 3
vertex 21 65 18
vertex 21 55 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 21 65 3
vertex 11 65 3
vertex 11 65 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 21 65 3
vertex 11 65 18
vertex 21 65 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 65 3
vertex 11 55 3
vertex 11 55 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 65 3
vertex 11 55 18
vertex 11 65 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 55 3
vertex 22 65 3
vertex 32 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 55 3
vertex 32 65 3
vertex 32 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 55 18
vertex 32 55 18
vertex 32 65 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 55 18
vertex 32 65 18
vertex 22 65 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 22 55 3
vertex 32 55 3
vertex 32 55 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 22 55 3
vertex 32 55 18
vertex 22 55 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 32 55 3
vertex 32 65 3
vertex 32 65 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 32 55 3
vertex 32 65 18
vertex 32 55 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 32 65 3
vertex 22 65 3
vertex 22 65 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 32 65 3
vertex 22 65 18
vertex 32 65 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 22 65 3
vertex 22 55 3
vertex 22 55 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 22 65 3
vertex 22 55 18
vertex 22 65 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 33 55 3
vertex 33 65 3
vertex 43 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 33 55 3
vertex 43 65 3
vertex 43 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 33 55 27
vertex 43 55 27
vertex 43 65 27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 33 55 27
vertex 43 65 27
vertex 33 65 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 33 55 3
vertex 43 55 3
vertex 43 55 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 33 55 3
vertex 43 55 27
vertex 33 55 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 43 55 3
vertex 43 65 3
vertex 43 65 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 43 55 3
vertex 43 65 27
vertex 43 55 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 43 65 3
vertex 33 65 3
vertex 33 65 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 43 65 3
vertex 33 65 27
vertex 43 65 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 33 65 3
vertex 33 55 3
vertex 33 55 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 33 65 3
vertex 33 55 27
vertex 33 65 27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 55 3
vertex 44 65 3
vertex 54 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 55 3
vertex 54 65 3
vertex 54 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 55 48
vertex 54 55 48
vertex 54 65 48
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 55 48
vertex 54 65 48
vertex 44 65 48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 55 3
vertex 54 55 3
vertex 54 55 48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 55 3
vertex 54 55 48
vertex 44 55 48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 55 3
vertex 54 65 3
vertex 54 65 48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 55 3
vertex 54 65 48
vertex 54 55 48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 65 3
vertex 44 65 3
vertex 44 65 48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 65 3
vertex 44 65 48
vertex 54 65 48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 65 3
vertex 44 55 3
vertex 44 55 48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 65 3
vertex 44 55 48
vertex 44 65 48
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 55 3
vertex 55 65 3
vertex 65 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 55 3
vertex 65 65 3
vertex 65 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 55 18
vertex 65 55 18
vertex 65 65 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 55 18
vertex 65 65 18
vertex 55 65 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 55 3
vertex 65 55 3
vertex 65 55 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 55 3
vertex 65 55 18
vertex 55 55 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 65 55 3
vertex 65 65 3
vertex 65 65 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 65 55 3
vertex 65 65 18
vertex 65 55 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 65 65 3
vertex 55 65 3
vertex 55 65 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 65 65 3
vertex 55 65 18
vertex 65 65 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 65 3
vertex 55 55 3
vertex 55 55 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 65 3
vertex 55 55 18
vertex 55 65 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 88 55 3
vertex 88 65 3
vertex 98 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 88 55 3
vertex 98 65 3
vertex 98 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 88 55 27
vertex 98 55 27
vertex 98 65 27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 88 55 27
vertex 98 65 27
vertex 88 65 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 88 55 3
vertex 98 55 3
vertex 98 55 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 88 55 3
vertex 98 55 27
vertex 88 55 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 98 55 3
vertex 98 65 3
vertex 98 65 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 98 55 3
vertex 98 65 27
vertex 98 55 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 98 65 3
vertex 88 65 3
vertex 88 65 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 98 65 3
vertex 88 65 27
vertex 98 65 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 88 65 3
vertex 88 55 3
vertex 88 55 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 88 65 3
vertex 88 55 27
vertex 88 65 27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 99 55 3
vertex 99 65 3
vertex 109 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 99 55 3
vertex 109 65 3
vertex 109 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 99 55 18
vertex 109 55 18
vertex 109 65 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 99 55 18
vertex 109 65 18
vertex 99 65 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 99 55 3
vertex 109 55 3
vertex 109 55 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 99 55 3
vertex 109 55 18
vertex 99 55 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 109 55 3
vertex 109 65 3
vertex 109 65 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 109 55 3
vertex 109 65 18
vertex 109 55 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 109 65 3
vertex 99 65 3
vertex 99 65 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 109 65 3
vertex 99 65 18
vertex 109 65 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 99 65 3
vertex 99 55 3
vertex 99 55 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 99 65 3
vertex 99 55 18
vertex 99 65 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 110 55 3
vertex 110 65 3
vertex 120 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 110 55 3
vertex 120 65 3
vertex 120 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 110 55 48
vertex 120 55 48
vertex 120 65 48
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 110 55 48
vertex 120 65 48
vertex 110 65 48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 110 55 3
vertex 120 55 3
vertex 120 55 48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 110 55 3
vertex 120 55 48
vertex 110 55 48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 120 55 3
vertex 120 65 3
vertex 120 65 48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 120 55 3
vertex 120 65 48
vertex 120 55 48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 120 65 3
vertex 110 65 3
vertex 110 65 48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 120 65 3
vertex 110 65 48
vertex 120 65 48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 110 65 3
vertex 110 55 3
vertex 110 55 48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 110 65 3
vertex 110 55 48
vertex 110 65 48
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 132 55 3
vertex 132 65 3
vertex 142 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 132 55 3
vertex 142 65 3
vertex 142 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 132 55 18
vertex 142 55 18
vertex 142 65 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 132 55 18
vertex 142 65 18
vertex 132 65 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 132 55 3
vertex 142 55 3
vertex 142 55 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 132 55 3
vertex 142 55 18
vertex 132 55 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 142 55 3
vertex 142 65 3
vertex 142 65 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 142 55 3
vertex 142 65 18
vertex 142 55 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 142 65 3
vertex 132 65 3
vertex 132 65 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 142 65 3
vertex 132 65 18
vertex 142 65 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 132 65 3
vertex 132 55 3
vertex 132 55 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 132 65 3
vertex 132 55 18
vertex 132 65 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 143 55 3
vertex 143 65 3
vertex 153 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 143 55 3
vertex 153 65 3
vertex 153 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 143 55 48
vertex 153 55 48
vertex 153 65 48
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 143 55 48
vertex 153 65 48
vertex 143 65 48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 143 55 3
vertex 153 55 3
vertex 153 55 48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 143 55 3
vertex 153 55 48
vertex 143 55 48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 153 55 3
vertex 153 65 3
vertex 153 65 48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 153 55 3
vertex 153 65 48
vertex 153 55 48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 153 65 3
vertex 143 65 3
vertex 143 65 48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 153 65 3
vertex 143 65 48
vertex 153 65 48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 143 65 3
vertex 143 55 3
vertex 143 55 48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 143 65 3
vertex 143 55 48
vertex 143 65 48
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 165 55 3
vertex 165 65 3
vertex 175 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 165 55 3
vertex 175 65 3
vertex 175 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 165 55 33
vertex 175 55 33
vertex 175 65 33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 165 55 33
vertex 175 65 33
vertex 165 65 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 165 55 3
vertex 175 55 3
vertex 175 55 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 165 55 3
vertex 175 55 33
vertex 165 55 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 175 55 3
vertex 175 65 3
vertex 175 65 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 175 55 3
vertex 175 65 33
vertex 175 55 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 175 65 3
vertex 165 65 3
vertex 165 65 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 175 65 3
vertex 165 65 33
vertex 175 65 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 165 65 3
vertex 165 55 3
vertex 165 55 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 165 65 3
vertex 165 55 33
vertex 165 65 33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 176 55 3
vertex 176 65 3
vertex 186 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 176 55 3
vertex 186 65 3
vertex 186 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 176 55 18
vertex 186 55 18
vertex 186 65 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 176 55 18
vertex 186 65 18
vertex 176 65 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 176 55 3
vertex 186 55 3
vertex 186 55 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 176 55 3
vertex 186 55 18
vertex 176 55 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 186 55 3
vertex 186 65 3
vertex 186 65 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 186 55 3
vertex 186 65 18
vertex 186 55 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 186 65 3
vertex 176 65 3
vertex 176 65 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 186 65 3
vertex 176 65 18
vertex 186 65 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 176 65 3
vertex 176 55 3
vertex 176 55 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 176 65 3
vertex 176 55 18
vertex 176 65 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 55 3
vertex 198 65 3
vertex 208 65 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 55 3
vertex 208 65 3
vertex 208 55 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 55 27
vertex 208 55 27
vertex 208 65 27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 55 27
vertex 208 65 27
vertex 198 65 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 198 55 3
vertex 208 55 3
vertex 208 55 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 198 55 3
vertex 208 55 27
vertex 198 55 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 208 55 3
vertex 208 65 3
vertex 208 65 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 208 55 3
vertex 208 65 27
vertex 208 55 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 208 65 3
vertex 198 65 3
vertex 198 65 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 208 65 3
vertex 198 65 27
vertex 208 65 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 198 65 3
vertex 198 55 3
vertex 198 55 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 198 65 3
vertex 198 55 27
vertex 198 65 27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 44 3
vertex 0 54 3
vertex 10 54 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 44 3
vertex 10 54 3
vertex 10 44 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 44 18
vertex 10 44 18
vertex 10 54 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 44 18
vertex 10 54 18
vertex 0 54 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 44 3
vertex 10 44 3
vertex 10 44 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 44 3
vertex 10 44 18
vertex 0 44 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 44 3
vertex 10 54 3
vertex 10 54 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 44 3
vertex 10 54 18
vertex 10 44 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 54 3
vertex 0 54 3
vertex 0 54 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 54 3
vertex 0 54 18
vertex 10 54 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 54 3
vertex 0 44 3
vertex 0 44 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 54 3
vertex 0 44 18
vertex 0 54 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 44 3
vertex 22 54 3
vertex 32 54 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 44 3
vertex 32 54 3
vertex 32 44 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 44 18
vertex 32 44 18
vertex 32 54 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 44 18
vertex 32 54 18
vertex 22 54 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 22 44 3
vertex 32 44 3
vertex 32 44 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 22 44 3
vertex 32 44 18
vertex 22 44 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 32 44 3
vertex 32 54 3
vertex 32 54 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 32 44 3
vertex 32 54 18
vertex 32 44 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 32 54 3
vertex 22 54 3
vertex 22 54 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 32 54 3
vertex 22 54 18
vertex 32 54 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 22 54 3
vertex 22 44 3
vertex 22 44 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 22 54 3
vertex 22 44 18
vertex 22 54 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 44 3
vertex 44 54 3
vertex 54 54 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 44 3
vertex 54 54 3
vertex 54 44 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 44 27
vertex 54 44 27
vertex 54 54 27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 44 27
vertex 54 54 27
vertex 44 54 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 44 3
vertex 54 44 3
vertex 54 44 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 44 3
vertex 54 44 27
vertex 44 44 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 44 3
vertex 54 54 3
vertex 54 54 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 44 3
vertex 54 54 27
vertex 54 44 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 54 3
vertex 44 54 3
vertex 44 54 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 54 3
vertex 44 54 27
vertex 54 54 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 54 3
vertex 44 44 3
vertex 44 44 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 54 3
vertex 44 44 27
vertex 44 54 27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 44 3
vertex 55 54 3
vertex 65 54 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 44 3
vertex 65 54 3
vertex 65 44 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 44 45
vertex 65 44 45
vertex 65 54 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 44 45
vertex 65 54 45
vertex 55 54 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 44 3
vertex 65 44 3
vertex 65 44 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 44 3
vertex 65 44 45
vertex 55 44 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 65 44 3
vertex 65 54 3
vertex 65 54 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 65 44 3
vertex 65 54 45
vertex 65 44 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 65 54 3
vertex 55 54 3
vertex 55 54 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 65 54 3
vertex 55 54 45
vertex 65 54 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 54 3
vertex 55 44 3
vertex 55 44 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 54 3
vertex 55 44 45
vertex 55 54 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 66 44 3
vertex 66 54 3
vertex 76 54 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 66 44 3
vertex 76 54 3
vertex 76 44 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 66 44 18
vertex 76 44 18
vertex 76 54 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 66 44 18
vertex 76 54 18
vertex 66 54 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 66 44 3
vertex 76 44 3
vertex 76 44 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 66 44 3
vertex 76 44 18
vertex 66 44 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 76 44 3
vertex 76 54 3
vertex 76 54 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 76 44 3
vertex 76 54 18
vertex 76 44 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 76 54 3
vertex 66 54 3
vertex 66 54 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 76 54 3
vertex 66 54 18
vertex 76 54 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 66 54 3
vertex 66 44 3
vertex 66 44 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 66 54 3
vertex 66 44 18
vertex 66 54 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 77 44 3
vertex 77 54 3
vertex 87 54 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 77 44 3
vertex 87 54 3
vertex 87 44 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 77 44 27
vertex 87 44 27
vertex 87 54 27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 77 44 27
vertex 87 54 27
vertex 77 54 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 77 44 3
vertex 87 44 3
vertex 87 44 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 77 44 3
vertex 87 44 27
vertex 77 44 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 87 44 3
vertex 87 54 3
vertex 87 54 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 87 44 3
vertex 87 54 27
vertex 87 44 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 87 54 3
vertex 77 54 3
vertex 77 54 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 87 54 3
vertex 77 54 27
vertex 87 54 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 77 54 3
vertex 77 44 3
vertex 77 44 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 77 54 3
vertex 77 44 27
vertex 77 54 27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 99 44 3
vertex 99 54 3
vertex 109 54 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 99 44 3
vertex 109 54 3
vertex 109 44 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 99 44 18
vertex 109 44 18
vertex 109 54 18
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 99 44 18
vertex 109 54 18
vertex 99 54 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 99 44 3
vertex 109 44 3
vertex 109 44 18
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 99 44 3
vertex 109 44 18
vertex 99 44 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 109 44 3
vertex 109 54 3
vertex 109 54 18
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 109 44 3
vertex 109 54 18
vertex 109 44 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 109 54 3
vertex 99 54 3
vertex 99 54 18
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 109 54 3
vertex 99 54 18
vertex 109 54 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 99 54 3
vertex 99 44 3
vertex 99 44 18
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 99 54 3
vertex 99 44 18
vertex 99 54 18
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 187 44 3
vertex 187 54 3
vertex 197 54 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 187 44 3
vertex 197 54 3
vertex 197 44 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 187 44 45
vertex 197 44 45
vertex 197 54 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 187 44 45
vertex 197 54 45
vertex 187 54 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 187 44 3
vertex 197 44 3
vertex 197 44 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 187 44 3
vertex 197 44 45
vertex 187 44 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 197 44 3
vertex 197 54 3
vertex 197 54 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 197 44 3
vertex 197 54 45
vertex 197 44 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 197 54 3
vertex 187 54 3
vertex 187 54 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 197 54 3
vertex 187 54 45
vertex 197 54 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 187 54 3
vertex 187 44 3
vertex 187 44 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 187 54 3
vertex 187 44 45
vertex 187 54 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 44 3
vertex 198 54 3
vertex 208 54 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 44 3
vertex 208 54 3
vertex 208 44 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 44 55
vertex 208 44 55
vertex 208 54 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 44 55
vertex 208 54 55
vertex 198 54 55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 198 44 3
vertex 208 44 3
vertex 208 44 55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 198 44 3
vertex 208 44 55
vertex 198 44 55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 208 44 3
vertex 208 54 3
vertex 208 54 55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 208 44 3
vertex 208 54 55
vertex 208 44 55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 208 54 3
vertex 198 54 3
vertex 198 54 55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 208 54 3
vertex 198 54 55
vertex 208 54 55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 198 54 3
vertex 198 44 3
vertex 198 44 55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 198 54 3
vertex 198 44 55
vertex 198 54 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 33 33 3
vertex 33 43 3
vertex 43 43 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 33 33 3
vertex 43 43 3
vertex 43 33 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 33 33 33
vertex 43 33 33
vertex 43 43 33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 33 33 33
vertex 43 43 33
vertex 33 43 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 33 33 3
vertex 43 33 3
vertex 43 33 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 33 33 3
vertex 43 33 33
vertex 33 33 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 43 33 3
vertex 43 43 3
vertex 43 43 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 43 33 3
vertex 43 43 33
vertex 43 33 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 43 43 3
vertex 33 43 3
vertex 33 43 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 43 43 3
vertex 33 43 33
vertex 43 43 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 33 43 3
vertex 33 33 3
vertex 33 33 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 33 43 3
vertex 33 33 33
vertex 33 43 33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 33 3
vertex 44 43 3
vertex 54 43 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 33 3
vertex 54 43 3
vertex 54 33 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 33 33
vertex 54 33 33
vertex 54 43 33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 33 33
vertex 54 43 33
vertex 44 43 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 33 3
vertex 54 33 3
vertex 54 33 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 33 3
vertex 54 33 33
vertex 44 33 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 33 3
vertex 54 43 3
vertex 54 43 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 33 3
vertex 54 43 33
vertex 54 33 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 43 3
vertex 44 43 3
vertex 44 43 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 43 3
vertex 44 43 33
vertex 54 43 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 43 3
vertex 44 33 3
vertex 44 33 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 43 3
vertex 44 33 33
vertex 44 43 33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 110 33 3
vertex 110 43 3
vertex 120 43 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 110 33 3
vertex 120 43 3
vertex 120 33 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 110 33 45
vertex 120 33 45
vertex 120 43 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 110 33 45
vertex 120 43 45
vertex 110 43 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 110 33 3
vertex 120 33 3
vertex 120 33 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 110 33 3
vertex 120 33 45
vertex 110 33 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 120 33 3
vertex 120 43 3
vertex 120 43 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 120 33 3
vertex 120 43 45
vertex 120 33 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 120 43 3
vertex 110 43 3
vertex 110 43 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 120 43 3
vertex 110 43 45
vertex 120 43 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 110 43 3
vertex 110 33 3
vertex 110 33 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 110 43 3
vertex 110 33 45
vertex 110 43 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 121 33 3
vertex 121 43 3
vertex 131 43 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 121 33 3
vertex 131 43 3
vertex 131 33 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 121 33 42
vertex 131 33 42
vertex 131 43 42
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 121 33 42
vertex 131 43 42
vertex 121 43 42
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 121 33 3
vertex 131 33 3
vertex 131 33 42
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 121 33 3
vertex 131 33 42
vertex 121 33 42
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 131 33 3
vertex 131 43 3
vertex 131 43 42
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 131 33 3
vertex 131 43 42
vertex 131 33 42
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 131 43 3
vertex 121 43 3
vertex 121 43 42
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 131 43 3
vertex 121 43 42
vertex 131 43 42
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 121 43 3
vertex 121 33 3
vertex 121 33 42
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 121 43 3
vertex 121 33 42
vertex 121 43 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 187 33 3
vertex 187 43 3
vertex 197 43 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 187 33 3
vertex 197 43 3
vertex 197 33 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 187 33 62
vertex 197 33 62
vertex 197 43 62
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 187 33 62
vertex 197 43 62
vertex 187 43 62
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 187 33 3
vertex 197 33 3
vertex 197 33 62
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 187 33 3
vertex 197 33 62
vertex 187 33 62
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 197 33 3
vertex 197 43 3
vertex 197 43 62
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 197 33 3
vertex 197 43 62
vertex 197 33 62
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 197 43 3
vertex 187 43 3
vertex 187 43 62
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 197 43 3
vertex 187 43 62
vertex 197 43 62
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 187 43 3
vertex 187 33 3
vertex 187 33 62
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 187 43 3
vertex 187 33 62
vertex 187 43 62
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 33 3
vertex 198 43 3
vertex 208 43 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 33 3
vertex 208 43 3
vertex 208 33 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 33 42
vertex 208 33 42
vertex 208 43 42
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 33 42
vertex 208 43 42
vertex 198 43 42
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 198 33 3
vertex 208 33 3
vertex 208 33 42
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 198 33 3
vertex 208 33 42
vertex 198 33 42
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 208 33 3
vertex 208 43 3
vertex 208 43 42
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 208 33 3
vertex 208 43 42
vertex 208 33 42
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 208 43 3
vertex 198 43 3
vertex 198 43 42
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 208 43 3
vertex 198 43 42
vertex 208 43 42
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 198 43 3
vertex 198 33 3
vertex 198 33 42
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 198 43 3
vertex 198 33 42
vertex 198 43 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 209 33 3
vertex 209 43 3
vertex 219 43 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 209 33 3
vertex 219 43 3
vertex 219 33 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 209 33 60
vertex 219 33 60
vertex 219 43 60
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 209 33 60
vertex 219 43 60
vertex 209 43 60
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 209 33 3
vertex 219 33 3
vertex 219 33 60
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 209 33 3
vertex 219 33 60
vertex 209 33 60
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 219 33 3
vertex 219 43 3
vertex 219 43 60
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 219 33 3
vertex 219 43 60
vertex 219 33 60
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 219 43 3
vertex 209 43 3
vertex 209 43 60
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 219 43 3
vertex 209 43 60
vertex 219 43 60
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 209 43 3
vertex 209 33 3
vertex 209 33 60
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 209 43 3
vertex 209 33 60
vertex 209 43 60
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 22 3
vertex 0 32 3
vertex 10 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 22 3
vertex 10 32 3
vertex 10 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 22 51
vertex 10 22 51
vertex 10 32 51
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 22 51
vertex 10 32 51
vertex 0 32 51
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 22 3
vertex 10 22 3
vertex 10 22 51
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 22 3
vertex 10 22 51
vertex 0 22 51
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 22 3
vertex 10 32 3
vertex 10 32 51
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 22 3
vertex 10 32 51
vertex 10 22 51
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 32 3
vertex 0 32 3
vertex 0 32 51
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 32 3
vertex 0 32 51
vertex 10 32 51
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 32 3
vertex 0 22 3
vertex 0 22 51
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 32 3
vertex 0 22 51
vertex 0 32 51
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 22 3
vertex 11 32 3
vertex 21 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 22 3
vertex 21 32 3
vertex 21 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 22 33
vertex 21 22 33
vertex 21 32 33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 22 33
vertex 21 32 33
vertex 11 32 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 22 3
vertex 21 22 3
vertex 21 22 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 22 3
vertex 21 22 33
vertex 11 22 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 21 22 3
vertex 21 32 3
vertex 21 32 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 21 22 3
vertex 21 32 33
vertex 21 22 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 21 32 3
vertex 11 32 3
vertex 11 32 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 21 32 3
vertex 11 32 33
vertex 21 32 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 32 3
vertex 11 22 3
vertex 11 22 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 32 3
vertex 11 22 33
vertex 11 32 33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 22 3
vertex 22 32 3
vertex 32 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 22 3
vertex 32 32 3
vertex 32 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 22 42
vertex 32 22 42
vertex 32 32 42
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 22 42
vertex 32 32 42
vertex 22 32 42
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 22 22 3
vertex 32 22 3
vertex 32 22 42
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 22 22 3
vertex 32 22 42
vertex 22 22 42
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 32 22 3
vertex 32 32 3
vertex 32 32 42
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 32 22 3
vertex 32 32 42
vertex 32 22 42
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 32 32 3
vertex 22 32 3
vertex 22 32 42
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 32 32 3
vertex 22 32 42
vertex 32 32 42
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 22 32 3
vertex 22 22 3
vertex 22 22 42
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 22 32 3
vertex 22 22 42
vertex 22 32 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 33 22 3
vertex 33 32 3
vertex 43 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 33 22 3
vertex 43 32 3
vertex 43 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 33 22 51
vertex 43 22 51
vertex 43 32 51
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 33 22 51
vertex 43 32 51
vertex 33 32 51
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 33 22 3
vertex 43 22 3
vertex 43 22 51
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 33 22 3
vertex 43 22 51
vertex 33 22 51
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 43 22 3
vertex 43 32 3
vertex 43 32 51
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 43 22 3
vertex 43 32 51
vertex 43 22 51
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 43 32 3
vertex 33 32 3
vertex 33 32 51
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 43 32 3
vertex 33 32 51
vertex 43 32 51
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 33 32 3
vertex 33 22 3
vertex 33 22 51
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 33 32 3
vertex 33 22 51
vertex 33 32 51
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 22 3
vertex 44 32 3
vertex 54 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 22 3
vertex 54 32 3
vertex 54 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 22 63
vertex 54 22 63
vertex 54 32 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 22 63
vertex 54 32 63
vertex 44 32 63
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 22 3
vertex 54 22 3
vertex 54 22 63
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 22 3
vertex 54 22 63
vertex 44 22 63
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 22 3
vertex 54 32 3
vertex 54 32 63
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 22 3
vertex 54 32 63
vertex 54 22 63
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 32 3
vertex 44 32 3
vertex 44 32 63
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 32 3
vertex 44 32 63
vertex 54 32 63
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 32 3
vertex 44 22 3
vertex 44 22 63
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 32 3
vertex 44 22 63
vertex 44 32 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 22 3
vertex 55 32 3
vertex 65 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 22 3
vertex 65 32 3
vertex 65 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 22 55
vertex 65 22 55
vertex 65 32 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 22 55
vertex 65 32 55
vertex 55 32 55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 22 3
vertex 65 22 3
vertex 65 22 55
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 22 3
vertex 65 22 55
vertex 55 22 55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 65 22 3
vertex 65 32 3
vertex 65 32 55
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 65 22 3
vertex 65 32 55
vertex 65 22 55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 65 32 3
vertex 55 32 3
vertex 55 32 55
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 65 32 3
vertex 55 32 55
vertex 65 32 55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 32 3
vertex 55 22 3
vertex 55 22 55
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 32 3
vertex 55 22 55
vertex 55 32 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 66 22 3
vertex 66 32 3
vertex 76 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 66 22 3
vertex 76 32 3
vertex 76 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 66 22 66
vertex 76 22 66
vertex 76 32 66
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 66 22 66
vertex 76 32 66
vertex 66 32 66
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 66 22 3
vertex 76 22 3
vertex 76 22 66
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 66 22 3
vertex 76 22 66
vertex 66 22 66
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 76 22 3
vertex 76 32 3
vertex 76 32 66
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 76 22 3
vertex 76 32 66
vertex 76 22 66
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 76 32 3
vertex 66 32 3
vertex 66 32 66
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 76 32 3
vertex 66 32 66
vertex 76 32 66
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 66 32 3
vertex 66 22 3
vertex 66 22 66
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 66 32 3
vertex 66 22 66
vertex 66 32 66
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 77 22 3
vertex 77 32 3
vertex 87 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 77 22 3
vertex 87 32 3
vertex 87 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 77 22 38
vertex 87 22 38
vertex 87 32 38
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 77 22 38
vertex 87 32 38
vertex 77 32 38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 77 22 3
vertex 87 22 3
vertex 87 22 38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 77 22 3
vertex 87 22 38
vertex 77 22 38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 87 22 3
vertex 87 32 3
vertex 87 32 38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 87 22 3
vertex 87 32 38
vertex 87 22 38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 87 32 3
vertex 77 32 3
vertex 77 32 38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 87 32 3
vertex 77 32 38
vertex 87 32 38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 77 32 3
vertex 77 22 3
vertex 77 22 38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 77 32 3
vertex 77 22 38
vertex 77 32 38
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 88 22 3
vertex 88 32 3
vertex 98 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 88 22 3
vertex 98 32 3
vertex 98 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 88 22 59
vertex 98 22 59
vertex 98 32 59
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 88 22 59
vertex 98 32 59
vertex 88 32 59
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 88 22 3
vertex 98 22 3
vertex 98 22 59
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 88 22 3
vertex 98 22 59
vertex 88 22 59
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 98 22 3
vertex 98 32 3
vertex 98 32 59
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 98 22 3
vertex 98 32 59
vertex 98 22 59
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 98 32 3
vertex 88 32 3
vertex 88 32 59
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 98 32 3
vertex 88 32 59
vertex 98 32 59
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 88 32 3
vertex 88 22 3
vertex 88 22 59
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 88 32 3
vertex 88 22 59
vertex 88 32 59
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 99 22 3
vertex 99 32 3
vertex 109 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 99 22 3
vertex 109 32 3
vertex 109 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 99 22 59
vertex 109 22 59
vertex 109 32 59
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 99 22 59
vertex 109 32 59
vertex 99 32 59
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 99 22 3
vertex 109 22 3
vertex 109 22 59
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 99 22 3
vertex 109 22 59
vertex 99 22 59
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 109 22 3
vertex 109 32 3
vertex 109 32 59
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 109 22 3
vertex 109 32 59
vertex 109 22 59
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 109 32 3
vertex 99 32 3
vertex 99 32 59
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 109 32 3
vertex 99 32 59
vertex 109 32 59
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 99 32 3
vertex 99 22 3
vertex 99 22 59
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 99 32 3
vertex 99 22 59
vertex 99 32 59
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 110 22 3
vertex 110 32 3
vertex 120 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 110 22 3
vertex 120 32 3
vertex 120 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 110 22 53
vertex 120 22 53
vertex 120 32 53
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 110 22 53
vertex 120 32 53
vertex 110 32 53
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 110 22 3
vertex 120 22 3
vertex 120 22 53
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 110 22 3
vertex 120 22 53
vertex 110 22 53
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 120 22 3
vertex 120 32 3
vertex 120 32 53
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 120 22 3
vertex 120 32 53
vertex 120 22 53
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 120 32 3
vertex 110 32 3
vertex 110 32 53
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 120 32 3
vertex 110 32 53
vertex 120 32 53
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 110 32 3
vertex 110 22 3
vertex 110 22 53
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 110 32 3
vertex 110 22 53
vertex 110 32 53
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 121 22 3
vertex 121 32 3
vertex 131 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 121 22 3
vertex 131 32 3
vertex 131 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 121 22 45
vertex 131 22 45
vertex 131 32 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 121 22 45
vertex 131 32 45
vertex 121 32 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 121 22 3
vertex 131 22 3
vertex 131 22 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 121 22 3
vertex 131 22 45
vertex 121 22 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 131 22 3
vertex 131 32 3
vertex 131 32 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 131 22 3
vertex 131 32 45
vertex 131 22 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 131 32 3
vertex 121 32 3
vertex 121 32 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 131 32 3
vertex 121 32 45
vertex 131 32 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 121 32 3
vertex 121 22 3
vertex 121 22 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 121 32 3
vertex 121 22 45
vertex 121 32 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 132 22 3
vertex 132 32 3
vertex 142 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 132 22 3
vertex 142 32 3
vertex 142 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 132 22 42
vertex 142 22 42
vertex 142 32 42
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 132 22 42
vertex 142 32 42
vertex 132 32 42
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 132 22 3
vertex 142 22 3
vertex 142 22 42
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 132 22 3
vertex 142 22 42
vertex 132 22 42
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 142 22 3
vertex 142 32 3
vertex 142 32 42
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 142 22 3
vertex 142 32 42
vertex 142 22 42
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 142 32 3
vertex 132 32 3
vertex 132 32 42
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 142 32 3
vertex 132 32 42
vertex 142 32 42
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 132 32 3
vertex 132 22 3
vertex 132 22 42
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 132 32 3
vertex 132 22 42
vertex 132 32 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 143 22 3
vertex 143 32 3
vertex 153 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 143 22 3
vertex 153 32 3
vertex 153 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 143 22 51
vertex 153 22 51
vertex 153 32 51
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 143 22 51
vertex 153 32 51
vertex 143 32 51
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 143 22 3
vertex 153 22 3
vertex 153 22 51
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 143 22 3
vertex 153 22 51
vertex 143 22 51
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 153 22 3
vertex 153 32 3
vertex 153 32 51
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 153 22 3
vertex 153 32 51
vertex 153 22 51
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 153 32 3
vertex 143 32 3
vertex 143 32 51
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 153 32 3
vertex 143 32 51
vertex 153 32 51
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 143 32 3
vertex 143 22 3
vertex 143 22 51
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 143 32 3
vertex 143 22 51
vertex 143 32 51
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 22 3
vertex 154 32 3
vertex 164 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 22 3
vertex 164 32 3
vertex 164 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 22 33
vertex 164 22 33
vertex 164 32 33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 22 33
vertex 164 32 33
vertex 154 32 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 154 22 3
vertex 164 22 3
vertex 164 22 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 154 22 3
vertex 164 22 33
vertex 154 22 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 164 22 3
vertex 164 32 3
vertex 164 32 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 164 22 3
vertex 164 32 33
vertex 164 22 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 164 32 3
vertex 154 32 3
vertex 154 32 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 164 32 3
vertex 154 32 33
vertex 164 32 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 154 32 3
vertex 154 22 3
vertex 154 22 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 154 32 3
vertex 154 22 33
vertex 154 32 33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 165 22 3
vertex 165 32 3
vertex 175 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 165 22 3
vertex 175 32 3
vertex 175 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 165 22 45
vertex 175 22 45
vertex 175 32 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 165 22 45
vertex 175 32 45
vertex 165 32 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 165 22 3
vertex 175 22 3
vertex 175 22 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 165 22 3
vertex 175 22 45
vertex 165 22 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 175 22 3
vertex 175 32 3
vertex 175 32 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 175 22 3
vertex 175 32 45
vertex 175 22 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 175 32 3
vertex 165 32 3
vertex 165 32 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 175 32 3
vertex 165 32 45
vertex 175 32 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 165 32 3
vertex 165 22 3
vertex 165 22 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 165 32 3
vertex 165 22 45
vertex 165 32 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 187 22 3
vertex 187 32 3
vertex 197 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 187 22 3
vertex 197 32 3
vertex 197 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 187 22 48
vertex 197 22 48
vertex 197 32 48
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 187 22 48
vertex 197 32 48
vertex 187 32 48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 187 22 3
vertex 197 22 3
vertex 197 22 48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 187 22 3
vertex 197 22 48
vertex 187 22 48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 197 22 3
vertex 197 32 3
vertex 197 32 48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 197 22 3
vertex 197 32 48
vertex 197 22 48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 197 32 3
vertex 187 32 3
vertex 187 32 48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 197 32 3
vertex 187 32 48
vertex 197 32 48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 187 32 3
vertex 187 22 3
vertex 187 22 48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 187 32 3
vertex 187 22 48
vertex 187 32 48
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 22 3
vertex 198 32 3
vertex 208 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 22 3
vertex 208 32 3
vertex 208 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 22 78
vertex 208 22 78
vertex 208 32 78
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 22 78
vertex 208 32 78
vertex 198 32 78
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 198 22 3
vertex 208 22 3
vertex 208 22 78
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 198 22 3
vertex 208 22 78
vertex 198 22 78
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 208 22 3
vertex 208 32 3
vertex 208 32 78
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 208 22 3
vertex 208 32 78
vertex 208 22 78
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 208 32 3
vertex 198 32 3
vertex 198 32 78
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 208 32 3
vertex 198 32 78
vertex 208 32 78
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 198 32 3
vertex 198 22 3
vertex 198 22 78
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 198 32 3
vertex 198 22 78
vertex 198 32 78
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 209 22 3
vertex 209 32 3
vertex 219 32 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 209 22 3
vertex 219 32 3
vertex 219 22 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 209 22 75
vertex 219 22 75
vertex 219 32 75
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 209 22 75
vertex 219 32 75
vertex 209 32 75
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 209 22 3
vertex 219 22 3
vertex 219 22 75
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 209 22 3
vertex 219 22 75
vertex 209 22 75
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 219 22 3
vertex 219 32 3
vertex 219 32 75
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 219 22 3
vertex 219 32 75
vertex 219 22 75
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 219 32 3
vertex 209 32 3
vertex 209 32 75
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 219 32 3
vertex 209 32 75
vertex 219 32 75
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 209 32 3
vertex 209 22 3
vertex 209 22 75
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 209 32 3
vertex 209 22 75
vertex 209 32 75
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 11 3
vertex 0 21 3
vertex 10 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 11 3
vertex 10 21 3
vertex 10 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 11 53
vertex 10 11 53
vertex 10 21 53
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 11 53
vertex 10 21 53
vertex 0 21 53
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 11 3
vertex 10 11 3
vertex 10 11 53
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 11 3
vertex 10 11 53
vertex 0 11 53
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 11 3
vertex 10 21 3
vertex 10 21 53
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 11 3
vertex 10 21 53
vertex 10 11 53
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 21 3
vertex 0 21 3
vertex 0 21 53
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 21 3
vertex 0 21 53
vertex 10 21 53
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 21 3
vertex 0 11 3
vertex 0 11 53
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 21 3
vertex 0 11 53
vertex 0 21 53
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 11 3
vertex 11 21 3
vertex 21 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 11 3
vertex 21 21 3
vertex 21 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 11 45
vertex 21 11 45
vertex 21 21 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 11 45
vertex 21 21 45
vertex 11 21 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 11 3
vertex 21 11 3
vertex 21 11 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 11 3
vertex 21 11 45
vertex 11 11 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 21 11 3
vertex 21 21 3
vertex 21 21 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 21 11 3
vertex 21 21 45
vertex 21 11 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 21 21 3
vertex 11 21 3
vertex 11 21 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 21 21 3
vertex 11 21 45
vertex 21 21 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 21 3
vertex 11 11 3
vertex 11 11 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 21 3
vertex 11 11 45
vertex 11 21 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 11 3
vertex 22 21 3
vertex 32 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 11 3
vertex 32 21 3
vertex 32 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 11 59
vertex 32 11 59
vertex 32 21 59
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 11 59
vertex 32 21 59
vertex 22 21 59
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 22 11 3
vertex 32 11 3
vertex 32 11 59
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 22 11 3
vertex 32 11 59
vertex 22 11 59
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 32 11 3
vertex 32 21 3
vertex 32 21 59
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 32 11 3
vertex 32 21 59
vertex 32 11 59
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 32 21 3
vertex 22 21 3
vertex 22 21 59
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 32 21 3
vertex 22 21 59
vertex 32 21 59
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 22 21 3
vertex 22 11 3
vertex 22 11 59
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 22 21 3
vertex 22 11 59
vertex 22 21 59
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 11 3
vertex 44 21 3
vertex 54 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 11 3
vertex 54 21 3
vertex 54 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 11 27
vertex 54 11 27
vertex 54 21 27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 11 27
vertex 54 21 27
vertex 44 21 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 11 3
vertex 54 11 3
vertex 54 11 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 11 3
vertex 54 11 27
vertex 44 11 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 11 3
vertex 54 21 3
vertex 54 21 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 11 3
vertex 54 21 27
vertex 54 11 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 21 3
vertex 44 21 3
vertex 44 21 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 21 3
vertex 44 21 27
vertex 54 21 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 21 3
vertex 44 11 3
vertex 44 11 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 21 3
vertex 44 11 27
vertex 44 21 27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 11 3
vertex 55 21 3
vertex 65 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 55 11 3
vertex 65 21 3
vertex 65 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 11 48
vertex 65 11 48
vertex 65 21 48
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 55 11 48
vertex 65 21 48
vertex 55 21 48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 11 3
vertex 65 11 3
vertex 65 11 48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 55 11 3
vertex 65 11 48
vertex 55 11 48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 65 11 3
vertex 65 21 3
vertex 65 21 48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 65 11 3
vertex 65 21 48
vertex 65 11 48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 65 21 3
vertex 55 21 3
vertex 55 21 48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 65 21 3
vertex 55 21 48
vertex 65 21 48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 21 3
vertex 55 11 3
vertex 55 11 48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 55 21 3
vertex 55 11 48
vertex 55 21 48
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 77 11 3
vertex 77 21 3
vertex 87 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 77 11 3
vertex 87 21 3
vertex 87 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 77 11 48
vertex 87 11 48
vertex 87 21 48
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 77 11 48
vertex 87 21 48
vertex 77 21 48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 77 11 3
vertex 87 11 3
vertex 87 11 48
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 77 11 3
vertex 87 11 48
vertex 77 11 48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 87 11 3
vertex 87 21 3
vertex 87 21 48
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 87 11 3
vertex 87 21 48
vertex 87 11 48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 87 21 3
vertex 77 21 3
vertex 77 21 48
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 87 21 3
vertex 77 21 48
vertex 87 21 48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 77 21 3
vertex 77 11 3
vertex 77 11 48
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 77 21 3
vertex 77 11 48
vertex 77 21 48
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 88 11 3
vertex 88 21 3
vertex 98 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 88 11 3
vertex 98 21 3
vertex 98 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 88 11 45
vertex 98 11 45
vertex 98 21 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 88 11 45
vertex 98 21 45
vertex 88 21 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 88 11 3
vertex 98 11 3
vertex 98 11 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 88 11 3
vertex 98 11 45
vertex 88 11 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 98 11 3
vertex 98 21 3
vertex 98 21 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 98 11 3
vertex 98 21 45
vertex 98 11 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 98 21 3
vertex 88 21 3
vertex 88 21 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 98 21 3
vertex 88 21 45
vertex 98 21 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 88 21 3
vertex 88 11 3
vertex 88 11 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 88 21 3
vertex 88 11 45
vertex 88 21 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 99 11 3
vertex 99 21 3
vertex 109 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 99 11 3
vertex 109 21 3
vertex 109 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 99 11 38
vertex 109 11 38
vertex 109 21 38
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 99 11 38
vertex 109 21 38
vertex 99 21 38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 99 11 3
vertex 109 11 3
vertex 109 11 38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 99 11 3
vertex 109 11 38
vertex 99 11 38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 109 11 3
vertex 109 21 3
vertex 109 21 38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 109 11 3
vertex 109 21 38
vertex 109 11 38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 109 21 3
vertex 99 21 3
vertex 99 21 38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 109 21 3
vertex 99 21 38
vertex 109 21 38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 99 21 3
vertex 99 11 3
vertex 99 11 38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 99 21 3
vertex 99 11 38
vertex 99 21 38
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 110 11 3
vertex 110 21 3
vertex 120 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 110 11 3
vertex 120 21 3
vertex 120 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 110 11 38
vertex 120 11 38
vertex 120 21 38
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 110 11 38
vertex 120 21 38
vertex 110 21 38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 110 11 3
vertex 120 11 3
vertex 120 11 38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 110 11 3
vertex 120 11 38
vertex 110 11 38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 120 11 3
vertex 120 21 3
vertex 120 21 38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 120 11 3
vertex 120 21 38
vertex 120 11 38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 120 21 3
vertex 110 21 3
vertex 110 21 38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 120 21 3
vertex 110 21 38
vertex 120 21 38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 110 21 3
vertex 110 11 3
vertex 110 11 38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 110 21 3
vertex 110 11 38
vertex 110 21 38
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 143 11 3
vertex 143 21 3
vertex 153 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 143 11 3
vertex 153 21 3
vertex 153 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 143 11 27
vertex 153 11 27
vertex 153 21 27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 143 11 27
vertex 153 21 27
vertex 143 21 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 143 11 3
vertex 153 11 3
vertex 153 11 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 143 11 3
vertex 153 11 27
vertex 143 11 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 153 11 3
vertex 153 21 3
vertex 153 21 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 153 11 3
vertex 153 21 27
vertex 153 11 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 153 21 3
vertex 143 21 3
vertex 143 21 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 153 21 3
vertex 143 21 27
vertex 153 21 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 143 21 3
vertex 143 11 3
vertex 143 11 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 143 21 3
vertex 143 11 27
vertex 143 21 27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 11 3
vertex 154 21 3
vertex 164 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 11 3
vertex 164 21 3
vertex 164 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 11 33
vertex 164 11 33
vertex 164 21 33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 11 33
vertex 164 21 33
vertex 154 21 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 154 11 3
vertex 164 11 3
vertex 164 11 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 154 11 3
vertex 164 11 33
vertex 154 11 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 164 11 3
vertex 164 21 3
vertex 164 21 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 164 11 3
vertex 164 21 33
vertex 164 11 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 164 21 3
vertex 154 21 3
vertex 154 21 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 164 21 3
vertex 154 21 33
vertex 164 21 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 154 21 3
vertex 154 11 3
vertex 154 11 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 154 21 3
vertex 154 11 33
vertex 154 21 33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 176 11 3
vertex 176 21 3
vertex 186 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 176 11 3
vertex 186 21 3
vertex 186 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 176 11 42
vertex 186 11 42
vertex 186 21 42
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 176 11 42
vertex 186 21 42
vertex 176 21 42
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 176 11 3
vertex 186 11 3
vertex 186 11 42
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 176 11 3
vertex 186 11 42
vertex 176 11 42
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 186 11 3
vertex 186 21 3
vertex 186 21 42
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 186 11 3
vertex 186 21 42
vertex 186 11 42
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 186 21 3
vertex 176 21 3
vertex 176 21 42
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 186 21 3
vertex 176 21 42
vertex 186 21 42
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 176 21 3
vertex 176 11 3
vertex 176 11 42
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 176 21 3
vertex 176 11 42
vertex 176 21 42
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 187 11 3
vertex 187 21 3
vertex 197 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 187 11 3
vertex 197 21 3
vertex 197 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 187 11 27
vertex 197 11 27
vertex 197 21 27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 187 11 27
vertex 197 21 27
vertex 187 21 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 187 11 3
vertex 197 11 3
vertex 197 11 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 187 11 3
vertex 197 11 27
vertex 187 11 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 197 11 3
vertex 197 21 3
vertex 197 21 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 197 11 3
vertex 197 21 27
vertex 197 11 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 197 21 3
vertex 187 21 3
vertex 187 21 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 197 21 3
vertex 187 21 27
vertex 197 21 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 187 21 3
vertex 187 11 3
vertex 187 11 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 187 21 3
vertex 187 11 27
vertex 187 21 27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 11 3
vertex 198 21 3
vertex 208 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 11 3
vertex 208 21 3
vertex 208 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 11 27
vertex 208 11 27
vertex 208 21 27
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 11 27
vertex 208 21 27
vertex 198 21 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 198 11 3
vertex 208 11 3
vertex 208 11 27
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 198 11 3
vertex 208 11 27
vertex 198 11 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 208 11 3
vertex 208 21 3
vertex 208 21 27
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 208 11 3
vertex 208 21 27
vertex 208 11 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 208 21 3
vertex 198 21 3
vertex 198 21 27
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 208 21 3
vertex 198 21 27
vertex 208 21 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 198 21 3
vertex 198 11 3
vertex 198 11 27
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 198 21 3
vertex 198 11 27
vertex 198 21 27
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 209 11 3
vertex 209 21 3
vertex 219 21 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 209 11 3
vertex 219 21 3
vertex 219 11 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 209 11 45
vertex 219 11 45
vertex 219 21 45
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 209 11 45
vertex 219 21 45
vertex 209 21 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 209 11 3
vertex 219 11 3
vertex 219 11 45
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 209 11 3
vertex 219 11 45
vertex 209 11 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 219 11 3
vertex 219 21 3
vertex 219 21 45
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 219 11 3
vertex 219 21 45
vertex 219 11 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 219 21 3
vertex 209 21 3
vertex 209 21 45
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 219 21 3
vertex 209 21 45
vertex 219 21 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 209 21 3
vertex 209 11 3
vertex 209 11 45
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 209 21 3
vertex 209 11 45
vertex 209 21 45
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 3
vertex 0 10 3
vertex 10 10 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 0 0 3
vertex 10 10 3
vertex 10 0 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 38
vertex 10 0 38
vertex 10 10 38
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 0 0 38
vertex 10 10 38
vertex 0 10 38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 0 3
vertex 10 0 3
vertex 10 0 38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 0 0 3
vertex 10 0 38
vertex 0 0 38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 0 3
vertex 10 10 3
vertex 10 10 38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 10 0 3
vertex 10 10 38
vertex 10 0 38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 10 3
vertex 0 10 3
vertex 0 10 38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 10 10 3
vertex 0 10 38
vertex 10 10 38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 10 3
vertex 0 0 3
vertex 0 0 38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 0 10 3
vertex 0 0 38
vertex 0 10 38
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 0 3
vertex 11 10 3
vertex 21 10 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 11 0 3
vertex 21 10 3
vertex 21 0 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 0 33
vertex 21 0 33
vertex 21 10 33
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 11 0 33
vertex 21 10 33
vertex 11 10 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 0 3
vertex 21 0 3
vertex 21 0 33
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 11 0 3
vertex 21 0 33
vertex 11 0 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 21 0 3
vertex 21 10 3
vertex 21 10 33
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 21 0 3
vertex 21 10 33
vertex 21 0 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 21 10 3
vertex 11 10 3
vertex 11 10 33
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 21 10 3
vertex 11 10 33
vertex 21 10 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 10 3
vertex 11 0 3
vertex 11 0 33
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 11 10 3
vertex 11 0 33
vertex 11 10 33
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 0 3
vertex 44 10 3
vertex 54 10 3
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 44 0 3
vertex 54 10 3
vertex 54 0 3
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 0 38
vertex 54 0 38
vertex 54 10 38
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 44 0 38
vertex 54 10 38
vertex 44 10 38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 0 3
vertex 54 0 3
vertex 54 0 38
endloop
endfacet
facet normal 0 -1 0
outer loop
vertex 44 0 3
vertex 54 0 38
vertex 44 0 38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 0 3
vertex 54 10 3
vertex 54 10 38
endloop
endfacet
facet normal 1 0 0
outer loop
vertex 54 0 3
vertex 54 10 38
vertex 54 0 38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 10 3
vertex 44 10 3
vertex 44 10 38
endloop
endfacet
facet normal 0 1 0
outer loop
vertex 54 10 3
vertex 44 10 38
vertex 54 10 38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 10 3
vertex 44 0 3
vertex 44 0 38
endloop
endfacet
facet normal -1 0 0
outer loop
vertex 44 10 3
vertex 44 0 38
vertex 44 10 38
endloop
endfacet
endsolid CommitCity
```

</details>

<details>
<summary><strong>30 ngày qua</strong></summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/stats-vi-30-dark.svg">
  <img alt="Thành phố đóng góp, số ngày hoạt động và chuỗi dài nhất trong 30 ngày." width="100%" src="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/stats-vi-30-light.svg">
</picture>

</details>

<details>
<summary><strong>90 ngày qua</strong></summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/stats-vi-90-dark.svg">
  <img alt="Thành phố đóng góp, số ngày hoạt động và chuỗi dài nhất trong 90 ngày." width="100%" src="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/stats-vi-90-light.svg">
</picture>

</details>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/snake-vi-dark.svg">
  <img alt="Rắn tím chạy trên lịch đóng góp GitHub công khai của mình." width="100%" src="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/snake-vi-light.svg">
</picture>
