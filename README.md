<!-- Built with GPRM. Edit tools/profile.mjs and run npm run profile to regenerate the embedded STL models. -->

<picture>
  <source media="(max-width: 700px) and (prefers-color-scheme: dark)" srcset="./assets/hero-en-mobile-dark.svg">
  <source media="(max-width: 700px)" srcset="./assets/hero-en-mobile-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-en-desktop-dark.svg">
  <img alt="Michael · Fullstack Developer · Da Nang, Vietnam · VKU. Character portrait above the Dragon Bridge." width="100%" src="./assets/hero-en-desktop-light.svg">
</picture>

<p align="center">
  <a href="https://minhwritecode.github.io/MichaelDev_Portfolio/"><strong>Portfolio</strong></a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/michael0308/"><strong>LinkedIn</strong></a> &nbsp; · &nbsp;
  <a href="https://github.com/Minhwritecode/Minhwritecode/blob/main/README.vi.md"><strong>Tiếng Việt</strong></a>
</p>

**Hi, I’m Minh.** I study at VKU in Da Nang. Two of my projects started with questions I had on campus. How can I turn a page of notes into a quiz? Which bus will get me to class sooner, the 06 or the 13?

I also speedcube. That’s how I ended up building a [camera-based cube solver](https://github.com/Minhwritecode/Rubik-s-cube-Solver). Try spotting when the cube below returns to its starting position.

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./assets/cube-dark-still.webp">
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/cube-light-still.webp">
  <source media="(prefers-color-scheme: dark)" srcset="./assets/cube-dark.webp">
  <img alt="Cube Lab. A 3×3 cube performing the four moves R U R′ U′ six times." width="100%" src="./assets/cube-light.webp">
</picture>

<details>
<summary><strong>Rotate the cube in 3D</strong></summary>

Drag to rotate the cube. Scroll to zoom. The top layer is partway through a turn.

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
<summary><strong>Look inside the cube</strong></summary>

Eight corners, twelve edges and six centers. The four moves `R U R′ U′` repeated six times bring all 26 pieces back to the start.

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./assets/cube-exploded-dark-still.webp">
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/cube-exploded-light-still.webp">
  <source media="(prefers-color-scheme: dark)" srcset="./assets/cube-exploded-dark.webp">
  <img alt="The 26 moving pieces spread apart and come back together." width="100%" src="./assets/cube-exploded-light.webp">
</picture>

</details>

## Selected projects

| Project | What you can do |
| :--- | :--- |
| **[Papyrus](https://github.com/Minhwritecode/Quiz-Game-MultyPlatform)** | Turn a page of class notes into a quiz and play against friends in a 3D arena. [Try it ↗](https://papyrus-lyart-five.vercel.app/) |
| **[NexMile](https://github.com/Minhwritecode/nexmile-vku)** | Compare buses 06 and 13 to VKU using arrival estimates and local weather. [Try it ↗](https://nexmile-vku.vercel.app/) |
| **[Luminex](https://github.com/Minhwritecode/AI-Product-Development)** | Manage a restaurant’s QR waitlist, send orders to the kitchen and track bills and stock. |
| **[Ledgerly](https://github.com/Minhwritecode/VKU-Expense-OCR)** | Scan receipts on a phone and search past expenses, even offline. |
| **[StrataCloud](https://github.com/Minhwritecode/cloud-portal-billing)** | Provision an OpenStack server and track hourly costs by project. |

## Tools I use

<picture>
  <source media="(max-width: 700px) and (prefers-color-scheme: dark)" srcset="./assets/stack-mobile-dark.svg">
  <source media="(max-width: 700px)" srcset="./assets/stack-mobile-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="./assets/stack-desktop-dark.svg">
  <img alt="TypeScript, Next.js, Node.js, PostgreSQL, Supabase, React Native, Expo, Dart, Flutter, Kotlin, Three.js, Python, OpenCV, Arduino, OpenStack" width="100%" src="./assets/stack-desktop-light.svg">
</picture>

<details>
<summary><strong>Beyond the stack</strong></summary>

I work with Java, JavaScript, Swift and C++ too. For computer vision and AI experiments I use TensorFlow, PyTorch, LangChain and Dify. I also build small robots with ESP32 boards, sensors and servos.

My earlier projects include a line-following Arduino car, video analysis and a health screening prototype. Away from my MacBook, I like dogs and books on psychology.

</details>

## GitHub activity

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/stats-dark.svg">
  <img alt="Commit City. Contributions, active days and longest streak for the last year." width="100%" src="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/stats-light.svg">
</picture>

<details>
<summary><strong>Rotate the city in 3D</strong></summary>

Drag to orbit the skyline. Each tower represents one active day. This model uses the public calendar through 2026-12-27.

```stl
solid CommitCity
facet normal 0 0 -1
outer loop
vertex -47 -279 0
vertex -278 29 0
vertex 46 272 0
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -47 -279 0
vertex 46 272 0
vertex 277 -36 0
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -47 -279 6
vertex 277 -36 6
vertex 46 272 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -47 -279 6
vertex 46 272 6
vertex -278 29 6
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -47 -279 0
vertex 277 -36 0
vertex 277 -36 6
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -47 -279 0
vertex 277 -36 6
vertex -47 -279 6
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 277 -36 0
vertex 46 272 0
vertex 46 272 6
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 277 -36 0
vertex 46 272 6
vertex 277 -36 6
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 46 272 0
vertex -278 29 0
vertex -278 29 6
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 46 272 0
vertex -278 29 6
vertex 46 272 6
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -278 29 0
vertex -47 -279 0
vertex -47 -279 6
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -278 29 0
vertex -47 -279 6
vertex -278 29 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34 88 6
vertex 25 100 6
vertex 37 109 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34 88 6
vertex 37 109 6
vertex 46 97 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34 88 37
vertex 46 97 37
vertex 37 109 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34 88 37
vertex 37 109 37
vertex 25 100 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 34 88 6
vertex 46 97 6
vertex 46 97 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 34 88 6
vertex 46 97 37
vertex 34 88 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 46 97 6
vertex 37 109 6
vertex 37 109 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 46 97 6
vertex 37 109 37
vertex 46 97 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 37 109 6
vertex 25 100 6
vertex 25 100 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 37 109 6
vertex 25 100 37
vertex 37 109 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 25 100 6
vertex 34 88 6
vertex 34 88 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 25 100 6
vertex 34 88 37
vertex 25 100 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 -24 6
vertex -91 -12 6
vertex -79 -3 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 -24 6
vertex -79 -3 6
vertex -70 -15 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -82 -24 37
vertex -70 -15 37
vertex -79 -3 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -82 -24 37
vertex -79 -3 37
vertex -91 -12 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -82 -24 6
vertex -70 -15 6
vertex -70 -15 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -82 -24 6
vertex -70 -15 37
vertex -82 -24 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -70 -15 6
vertex -79 -3 6
vertex -79 -3 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -70 -15 6
vertex -79 -3 37
vertex -70 -15 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -79 -3 6
vertex -91 -12 6
vertex -91 -12 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -79 -3 6
vertex -91 -12 37
vertex -79 -3 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -91 -12 6
vertex -82 -24 6
vertex -82 -24 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -91 -12 6
vertex -82 -24 37
vertex -91 -12 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -66 -12 6
vertex -75 0 6
vertex -63 9 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -66 -12 6
vertex -63 9 6
vertex -54 -3 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -66 -12 55
vertex -54 -3 55
vertex -63 9 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -66 -12 55
vertex -63 9 55
vertex -75 0 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -66 -12 6
vertex -54 -3 6
vertex -54 -3 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -66 -12 6
vertex -54 -3 55
vertex -66 -12 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -54 -3 6
vertex -63 9 6
vertex -63 9 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -54 -3 6
vertex -63 9 55
vertex -54 -3 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -63 9 6
vertex -75 0 6
vertex -75 0 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -63 9 6
vertex -75 0 55
vertex -63 9 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -75 0 6
vertex -66 -12 6
vertex -66 -12 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -75 0 6
vertex -66 -12 55
vertex -75 0 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 38 16 6
vertex 29 28 6
vertex 41 37 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 38 16 6
vertex 41 37 6
vertex 50 25 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 38 16 37
vertex 50 25 37
vertex 41 37 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 38 16 37
vertex 41 37 37
vertex 29 28 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 38 16 6
vertex 50 25 6
vertex 50 25 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 38 16 6
vertex 50 25 37
vertex 38 16 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 50 25 6
vertex 41 37 6
vertex 41 37 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 50 25 6
vertex 41 37 37
vertex 50 25 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 41 37 6
vertex 29 28 6
vertex 29 28 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 41 37 6
vertex 29 28 37
vertex 41 37 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 29 28 6
vertex 38 16 6
vertex 38 16 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 29 28 6
vertex 38 16 37
vertex 29 28 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 24 6
vertex 73 36 6
vertex 85 45 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 24 6
vertex 85 45 6
vertex 94 33 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 82 24 68
vertex 94 33 68
vertex 85 45 68
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 82 24 68
vertex 85 45 68
vertex 73 36 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 82 24 6
vertex 94 33 6
vertex 94 33 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 82 24 6
vertex 94 33 68
vertex 82 24 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 94 33 6
vertex 85 45 6
vertex 85 45 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 94 33 6
vertex 85 45 68
vertex 94 33 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 85 45 6
vertex 73 36 6
vertex 73 36 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 85 45 6
vertex 73 36 68
vertex 85 45 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 73 36 6
vertex 82 24 6
vertex 82 24 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 73 36 6
vertex 82 24 68
vertex 73 36 68
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -54 -128 6
vertex -63 -116 6
vertex -51 -107 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -54 -128 6
vertex -51 -107 6
vertex -42 -119 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -54 -128 68
vertex -42 -119 68
vertex -51 -107 68
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -54 -128 68
vertex -51 -107 68
vertex -63 -116 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -54 -128 6
vertex -42 -119 6
vertex -42 -119 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -54 -128 6
vertex -42 -119 68
vertex -54 -128 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -42 -119 6
vertex -51 -107 6
vertex -51 -107 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -42 -119 6
vertex -51 -107 68
vertex -42 -119 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -51 -107 6
vertex -63 -116 6
vertex -63 -116 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -51 -107 6
vertex -63 -116 68
vertex -51 -107 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -63 -116 6
vertex -54 -128 6
vertex -54 -128 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -63 -116 6
vertex -54 -128 68
vertex -63 -116 68
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 26 -68 6
vertex 17 -56 6
vertex 29 -47 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 26 -68 6
vertex 29 -47 6
vertex 38 -59 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 26 -68 78
vertex 38 -59 78
vertex 29 -47 78
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 26 -68 78
vertex 29 -47 78
vertex 17 -56 78
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 26 -68 6
vertex 38 -59 6
vertex 38 -59 78
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 26 -68 6
vertex 38 -59 78
vertex 26 -68 78
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 38 -59 6
vertex 29 -47 6
vertex 29 -47 78
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 38 -59 6
vertex 29 -47 78
vertex 38 -59 78
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 29 -47 6
vertex 17 -56 6
vertex 17 -56 78
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 29 -47 6
vertex 17 -56 78
vertex 29 -47 78
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 17 -56 6
vertex 26 -68 6
vertex 26 -68 78
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 17 -56 6
vertex 26 -68 78
vertex 17 -56 78
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 106 -8 6
vertex 97 4 6
vertex 109 13 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 106 -8 6
vertex 109 13 6
vertex 118 1 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 106 -8 55
vertex 118 1 55
vertex 109 13 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 106 -8 55
vertex 109 13 55
vertex 97 4 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 106 -8 6
vertex 118 1 6
vertex 118 1 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 106 -8 6
vertex 118 1 55
vertex 106 -8 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 118 1 6
vertex 109 13 6
vertex 109 13 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 118 1 6
vertex 109 13 55
vertex 118 1 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 109 13 6
vertex 97 4 6
vertex 97 4 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 109 13 6
vertex 97 4 55
vertex 109 13 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 97 4 6
vertex 106 -8 6
vertex 106 -8 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 97 4 6
vertex 106 -8 55
vertex 97 4 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 122 4 6
vertex 113 16 6
vertex 125 25 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 122 4 6
vertex 125 25 6
vertex 134 13 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 122 4 37
vertex 134 13 37
vertex 125 25 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 122 4 37
vertex 125 25 37
vertex 113 16 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 122 4 6
vertex 134 13 6
vertex 134 13 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 122 4 6
vertex 134 13 37
vertex 122 4 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 134 13 6
vertex 125 25 6
vertex 125 25 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 134 13 6
vertex 125 25 37
vertex 134 13 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 125 25 6
vertex 113 16 6
vertex 113 16 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 125 25 6
vertex 113 16 37
vertex 125 25 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 113 16 6
vertex 122 4 6
vertex 122 4 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 113 16 6
vertex 122 4 37
vertex 113 16 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 138 16 6
vertex 129 28 6
vertex 141 37 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 138 16 6
vertex 141 37 6
vertex 150 25 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 138 16 37
vertex 150 25 37
vertex 141 37 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 138 16 37
vertex 141 37 37
vertex 129 28 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 138 16 6
vertex 150 25 6
vertex 150 25 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 138 16 6
vertex 150 25 37
vertex 138 16 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 150 25 6
vertex 141 37 6
vertex 141 37 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 150 25 6
vertex 141 37 37
vertex 150 25 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 141 37 6
vertex 129 28 6
vertex 129 28 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 141 37 6
vertex 129 28 37
vertex 141 37 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 129 28 6
vertex 138 16 6
vertex 138 16 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 129 28 6
vertex 138 16 37
vertex 129 28 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 28 6
vertex 145 40 6
vertex 157 49 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 28 6
vertex 157 49 6
vertex 166 37 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 28 37
vertex 166 37 37
vertex 157 49 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 28 37
vertex 157 49 37
vertex 145 40 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 154 28 6
vertex 166 37 6
vertex 166 37 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 154 28 6
vertex 166 37 37
vertex 154 28 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 166 37 6
vertex 157 49 6
vertex 157 49 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 166 37 6
vertex 157 49 37
vertex 166 37 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 157 49 6
vertex 145 40 6
vertex 145 40 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 157 49 6
vertex 145 40 37
vertex 157 49 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 145 40 6
vertex 154 28 6
vertex 154 28 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 145 40 6
vertex 154 28 37
vertex 145 40 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -90 -180 6
vertex -99 -168 6
vertex -87 -159 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -90 -180 6
vertex -87 -159 6
vertex -78 -171 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -90 -180 37
vertex -78 -171 37
vertex -87 -159 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -90 -180 37
vertex -87 -159 37
vertex -99 -168 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -90 -180 6
vertex -78 -171 6
vertex -78 -171 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -90 -180 6
vertex -78 -171 37
vertex -90 -180 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -78 -171 6
vertex -87 -159 6
vertex -87 -159 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -78 -171 6
vertex -87 -159 37
vertex -78 -171 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -87 -159 6
vertex -99 -168 6
vertex -99 -168 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -87 -159 6
vertex -99 -168 37
vertex -87 -159 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -99 -168 6
vertex -90 -180 6
vertex -90 -180 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -99 -168 6
vertex -90 -180 37
vertex -99 -168 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -74 -168 6
vertex -83 -156 6
vertex -71 -147 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -74 -168 6
vertex -71 -147 6
vertex -62 -159 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -74 -168 37
vertex -62 -159 37
vertex -71 -147 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -74 -168 37
vertex -71 -147 37
vertex -83 -156 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -74 -168 6
vertex -62 -159 6
vertex -62 -159 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -74 -168 6
vertex -62 -159 37
vertex -74 -168 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -62 -159 6
vertex -71 -147 6
vertex -71 -147 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -62 -159 6
vertex -71 -147 37
vertex -62 -159 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -71 -147 6
vertex -83 -156 6
vertex -83 -156 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -71 -147 6
vertex -83 -156 37
vertex -71 -147 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -83 -156 6
vertex -74 -168 6
vertex -74 -168 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -83 -156 6
vertex -74 -168 37
vertex -83 -156 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -58 -156 6
vertex -67 -144 6
vertex -55 -135 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -58 -156 6
vertex -55 -135 6
vertex -46 -147 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -58 -156 55
vertex -46 -147 55
vertex -55 -135 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -58 -156 55
vertex -55 -135 55
vertex -67 -144 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -58 -156 6
vertex -46 -147 6
vertex -46 -147 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -58 -156 6
vertex -46 -147 55
vertex -58 -156 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -46 -147 6
vertex -55 -135 6
vertex -55 -135 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -46 -147 6
vertex -55 -135 55
vertex -46 -147 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -55 -135 6
vertex -67 -144 6
vertex -67 -144 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -55 -135 6
vertex -67 -144 55
vertex -55 -135 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -67 -144 6
vertex -58 -156 6
vertex -58 -156 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -67 -144 6
vertex -58 -156 55
vertex -67 -144 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -42 -144 6
vertex -51 -132 6
vertex -39 -123 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -42 -144 6
vertex -39 -123 6
vertex -30 -135 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -42 -144 99
vertex -30 -135 99
vertex -39 -123 99
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -42 -144 99
vertex -39 -123 99
vertex -51 -132 99
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -42 -144 6
vertex -30 -135 6
vertex -30 -135 99
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -42 -144 6
vertex -30 -135 99
vertex -42 -144 99
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -30 -135 6
vertex -39 -123 6
vertex -39 -123 99
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -30 -135 6
vertex -39 -123 99
vertex -30 -135 99
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -39 -123 6
vertex -51 -132 6
vertex -51 -132 99
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -39 -123 6
vertex -51 -132 99
vertex -39 -123 99
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -51 -132 6
vertex -42 -144 6
vertex -42 -144 99
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -51 -132 6
vertex -42 -144 99
vertex -51 -132 99
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -26 -132 6
vertex -35 -120 6
vertex -23 -111 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -26 -132 6
vertex -23 -111 6
vertex -14 -123 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -26 -132 37
vertex -14 -123 37
vertex -23 -111 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -26 -132 37
vertex -23 -111 37
vertex -35 -120 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -26 -132 6
vertex -14 -123 6
vertex -14 -123 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -26 -132 6
vertex -14 -123 37
vertex -26 -132 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -14 -123 6
vertex -23 -111 6
vertex -23 -111 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -14 -123 6
vertex -23 -111 37
vertex -14 -123 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -23 -111 6
vertex -35 -120 6
vertex -35 -120 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -23 -111 6
vertex -35 -120 37
vertex -23 -111 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -35 -120 6
vertex -26 -132 6
vertex -26 -132 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -35 -120 6
vertex -26 -132 37
vertex -35 -120 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 -96 6
vertex 13 -84 6
vertex 25 -75 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 -96 6
vertex 25 -75 6
vertex 34 -87 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 -96 55
vertex 34 -87 55
vertex 25 -75 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 -96 55
vertex 25 -75 55
vertex 13 -84 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 22 -96 6
vertex 34 -87 6
vertex 34 -87 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 22 -96 6
vertex 34 -87 55
vertex 22 -96 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 34 -87 6
vertex 25 -75 6
vertex 25 -75 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 34 -87 6
vertex 25 -75 55
vertex 34 -87 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 25 -75 6
vertex 13 -84 6
vertex 13 -84 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 25 -75 6
vertex 13 -84 55
vertex 25 -75 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 13 -84 6
vertex 22 -96 6
vertex 22 -96 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 13 -84 6
vertex 22 -96 55
vertex 13 -84 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 38 -84 6
vertex 29 -72 6
vertex 41 -63 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 38 -84 6
vertex 41 -63 6
vertex 50 -75 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 38 -84 37
vertex 50 -75 37
vertex 41 -63 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 38 -84 37
vertex 41 -63 37
vertex 29 -72 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 38 -84 6
vertex 50 -75 6
vertex 50 -75 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 38 -84 6
vertex 50 -75 37
vertex 38 -84 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 50 -75 6
vertex 41 -63 6
vertex 41 -63 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 50 -75 6
vertex 41 -63 37
vertex 50 -75 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 41 -63 6
vertex 29 -72 6
vertex 29 -72 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 41 -63 6
vertex 29 -72 37
vertex 41 -63 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 29 -72 6
vertex 38 -84 6
vertex 38 -84 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 29 -72 6
vertex 38 -84 37
vertex 29 -72 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 54 -72 6
vertex 45 -60 6
vertex 57 -51 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 54 -72 6
vertex 57 -51 6
vertex 66 -63 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 54 -72 99
vertex 66 -63 99
vertex 57 -51 99
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 54 -72 99
vertex 57 -51 99
vertex 45 -60 99
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 54 -72 6
vertex 66 -63 6
vertex 66 -63 99
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 54 -72 6
vertex 66 -63 99
vertex 54 -72 99
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 66 -63 6
vertex 57 -51 6
vertex 57 -51 99
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 66 -63 6
vertex 57 -51 99
vertex 66 -63 99
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 57 -51 6
vertex 45 -60 6
vertex 45 -60 99
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 57 -51 6
vertex 45 -60 99
vertex 57 -51 99
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 45 -60 6
vertex 54 -72 6
vertex 54 -72 99
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 45 -60 6
vertex 54 -72 99
vertex 45 -60 99
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 86 -48 6
vertex 77 -36 6
vertex 89 -27 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 86 -48 6
vertex 89 -27 6
vertex 98 -39 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -48 37
vertex 98 -39 37
vertex 89 -27 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -48 37
vertex 89 -27 37
vertex 77 -36 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 86 -48 6
vertex 98 -39 6
vertex 98 -39 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 86 -48 6
vertex 98 -39 37
vertex 86 -48 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 98 -39 6
vertex 89 -27 6
vertex 89 -27 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 98 -39 6
vertex 89 -27 37
vertex 98 -39 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 89 -27 6
vertex 77 -36 6
vertex 77 -36 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 89 -27 6
vertex 77 -36 37
vertex 89 -27 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 77 -36 6
vertex 86 -48 6
vertex 86 -48 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 77 -36 6
vertex 86 -48 37
vertex 77 -36 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 102 -36 6
vertex 93 -24 6
vertex 105 -15 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 102 -36 6
vertex 105 -15 6
vertex 114 -27 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 102 -36 99
vertex 114 -27 99
vertex 105 -15 99
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 102 -36 99
vertex 105 -15 99
vertex 93 -24 99
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 102 -36 6
vertex 114 -27 6
vertex 114 -27 99
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 102 -36 6
vertex 114 -27 99
vertex 102 -36 99
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 114 -27 6
vertex 105 -15 6
vertex 105 -15 99
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 114 -27 6
vertex 105 -15 99
vertex 114 -27 99
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 105 -15 6
vertex 93 -24 6
vertex 93 -24 99
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 105 -15 6
vertex 93 -24 99
vertex 105 -15 99
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 93 -24 6
vertex 102 -36 6
vertex 102 -36 99
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 93 -24 6
vertex 102 -36 99
vertex 93 -24 99
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 134 -12 6
vertex 125 0 6
vertex 137 9 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 134 -12 6
vertex 137 9 6
vertex 146 -3 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 134 -12 68
vertex 146 -3 68
vertex 137 9 68
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 134 -12 68
vertex 137 9 68
vertex 125 0 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 134 -12 6
vertex 146 -3 6
vertex 146 -3 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 134 -12 6
vertex 146 -3 68
vertex 134 -12 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 146 -3 6
vertex 137 9 6
vertex 137 9 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 146 -3 6
vertex 137 9 68
vertex 146 -3 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 137 9 6
vertex 125 0 6
vertex 125 0 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 137 9 6
vertex 125 0 68
vertex 137 9 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 125 0 6
vertex 134 -12 6
vertex 134 -12 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 125 0 6
vertex 134 -12 68
vertex 125 0 68
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 150 0 6
vertex 141 12 6
vertex 153 21 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 150 0 6
vertex 153 21 6
vertex 162 9 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 0 37
vertex 162 9 37
vertex 153 21 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 0 37
vertex 153 21 37
vertex 141 12 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 150 0 6
vertex 162 9 6
vertex 162 9 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 150 0 6
vertex 162 9 37
vertex 150 0 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 162 9 6
vertex 153 21 6
vertex 153 21 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 162 9 6
vertex 153 21 37
vertex 162 9 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 153 21 6
vertex 141 12 6
vertex 141 12 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 153 21 6
vertex 141 12 37
vertex 153 21 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 141 12 6
vertex 150 0 6
vertex 150 0 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 141 12 6
vertex 150 0 37
vertex 141 12 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 182 24 6
vertex 173 36 6
vertex 185 45 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 182 24 6
vertex 185 45 6
vertex 194 33 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 182 24 55
vertex 194 33 55
vertex 185 45 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 182 24 55
vertex 185 45 55
vertex 173 36 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 182 24 6
vertex 194 33 6
vertex 194 33 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 182 24 6
vertex 194 33 55
vertex 182 24 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 194 33 6
vertex 185 45 6
vertex 185 45 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 194 33 6
vertex 185 45 55
vertex 194 33 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 185 45 6
vertex 173 36 6
vertex 173 36 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 185 45 6
vertex 173 36 55
vertex 185 45 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 173 36 6
vertex 182 24 6
vertex 182 24 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 173 36 6
vertex 182 24 55
vertex 173 36 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -94 -208 6
vertex -103 -196 6
vertex -91 -187 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -94 -208 6
vertex -91 -187 6
vertex -82 -199 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -94 -208 37
vertex -82 -199 37
vertex -91 -187 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -94 -208 37
vertex -91 -187 37
vertex -103 -196 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -94 -208 6
vertex -82 -199 6
vertex -82 -199 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -94 -208 6
vertex -82 -199 37
vertex -94 -208 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -82 -199 6
vertex -91 -187 6
vertex -91 -187 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -82 -199 6
vertex -91 -187 37
vertex -82 -199 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -91 -187 6
vertex -103 -196 6
vertex -103 -196 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -91 -187 6
vertex -103 -196 37
vertex -91 -187 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -103 -196 6
vertex -94 -208 6
vertex -94 -208 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -103 -196 6
vertex -94 -208 37
vertex -103 -196 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -62 -184 6
vertex -71 -172 6
vertex -59 -163 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -62 -184 6
vertex -59 -163 6
vertex -50 -175 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -62 -184 37
vertex -50 -175 37
vertex -59 -163 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -62 -184 37
vertex -59 -163 37
vertex -71 -172 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -62 -184 6
vertex -50 -175 6
vertex -50 -175 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -62 -184 6
vertex -50 -175 37
vertex -62 -184 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -50 -175 6
vertex -59 -163 6
vertex -59 -163 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -50 -175 6
vertex -59 -163 37
vertex -50 -175 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -59 -163 6
vertex -71 -172 6
vertex -71 -172 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -59 -163 6
vertex -71 -172 37
vertex -59 -163 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -71 -172 6
vertex -62 -184 6
vertex -62 -184 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -71 -172 6
vertex -62 -184 37
vertex -71 -172 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -30 -160 6
vertex -39 -148 6
vertex -27 -139 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -30 -160 6
vertex -27 -139 6
vertex -18 -151 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -30 -160 55
vertex -18 -151 55
vertex -27 -139 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -30 -160 55
vertex -27 -139 55
vertex -39 -148 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -30 -160 6
vertex -18 -151 6
vertex -18 -151 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -30 -160 6
vertex -18 -151 55
vertex -30 -160 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -18 -151 6
vertex -27 -139 6
vertex -27 -139 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -18 -151 6
vertex -27 -139 55
vertex -18 -151 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -27 -139 6
vertex -39 -148 6
vertex -39 -148 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -27 -139 6
vertex -39 -148 55
vertex -27 -139 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -39 -148 6
vertex -30 -160 6
vertex -30 -160 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -39 -148 6
vertex -30 -160 55
vertex -39 -148 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -14 -148 6
vertex -23 -136 6
vertex -11 -127 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -14 -148 6
vertex -11 -127 6
vertex -2 -139 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 -148 93
vertex -2 -139 93
vertex -11 -127 93
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 -148 93
vertex -11 -127 93
vertex -23 -136 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -14 -148 6
vertex -2 -139 6
vertex -2 -139 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -14 -148 6
vertex -2 -139 93
vertex -14 -148 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -2 -139 6
vertex -11 -127 6
vertex -11 -127 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -2 -139 6
vertex -11 -127 93
vertex -2 -139 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -11 -127 6
vertex -23 -136 6
vertex -23 -136 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -11 -127 6
vertex -23 -136 93
vertex -11 -127 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -23 -136 6
vertex -14 -148 6
vertex -14 -148 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -23 -136 6
vertex -14 -148 93
vertex -23 -136 93
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 -136 6
vertex -7 -124 6
vertex 5 -115 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 -136 6
vertex 5 -115 6
vertex 14 -127 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -136 37
vertex 14 -127 37
vertex 5 -115 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -136 37
vertex 5 -115 37
vertex -7 -124 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 2 -136 6
vertex 14 -127 6
vertex 14 -127 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 2 -136 6
vertex 14 -127 37
vertex 2 -136 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 14 -127 6
vertex 5 -115 6
vertex 5 -115 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 14 -127 6
vertex 5 -115 37
vertex 14 -127 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 5 -115 6
vertex -7 -124 6
vertex -7 -124 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 5 -115 6
vertex -7 -124 37
vertex 5 -115 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -7 -124 6
vertex 2 -136 6
vertex 2 -136 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -7 -124 6
vertex 2 -136 37
vertex -7 -124 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18 -124 6
vertex 9 -112 6
vertex 21 -103 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18 -124 6
vertex 21 -103 6
vertex 30 -115 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18 -124 55
vertex 30 -115 55
vertex 21 -103 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18 -124 55
vertex 21 -103 55
vertex 9 -112 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 18 -124 6
vertex 30 -115 6
vertex 30 -115 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 18 -124 6
vertex 30 -115 55
vertex 18 -124 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 30 -115 6
vertex 21 -103 6
vertex 21 -103 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 30 -115 6
vertex 21 -103 55
vertex 30 -115 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 21 -103 6
vertex 9 -112 6
vertex 9 -112 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 21 -103 6
vertex 9 -112 55
vertex 21 -103 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 9 -112 6
vertex 18 -124 6
vertex 18 -124 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 9 -112 6
vertex 18 -124 55
vertex 9 -112 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 50 -100 6
vertex 41 -88 6
vertex 53 -79 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 50 -100 6
vertex 53 -79 6
vertex 62 -91 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -100 37
vertex 62 -91 37
vertex 53 -79 37
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -100 37
vertex 53 -79 37
vertex 41 -88 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 50 -100 6
vertex 62 -91 6
vertex 62 -91 37
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 50 -100 6
vertex 62 -91 37
vertex 50 -100 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 62 -91 6
vertex 53 -79 6
vertex 53 -79 37
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 62 -91 6
vertex 53 -79 37
vertex 62 -91 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 53 -79 6
vertex 41 -88 6
vertex 41 -88 37
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 53 -79 6
vertex 41 -88 37
vertex 53 -79 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 41 -88 6
vertex 50 -100 6
vertex 50 -100 37
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 41 -88 6
vertex 50 -100 37
vertex 41 -88 37
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 178 -4 6
vertex 169 8 6
vertex 181 17 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 178 -4 6
vertex 181 17 6
vertex 190 5 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 178 -4 93
vertex 190 5 93
vertex 181 17 93
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 178 -4 93
vertex 181 17 93
vertex 169 8 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 178 -4 6
vertex 190 5 6
vertex 190 5 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 178 -4 6
vertex 190 5 93
vertex 178 -4 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 190 5 6
vertex 181 17 6
vertex 181 17 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 190 5 6
vertex 181 17 93
vertex 190 5 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 181 17 6
vertex 169 8 6
vertex 169 8 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 181 17 6
vertex 169 8 93
vertex 181 17 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 169 8 6
vertex 178 -4 6
vertex 178 -4 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 169 8 6
vertex 178 -4 93
vertex 169 8 93
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 194 8 6
vertex 185 20 6
vertex 197 29 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 194 8 6
vertex 197 29 6
vertex 206 17 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 194 8 113
vertex 206 17 113
vertex 197 29 113
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 194 8 113
vertex 197 29 113
vertex 185 20 113
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 194 8 6
vertex 206 17 6
vertex 206 17 113
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 194 8 6
vertex 206 17 113
vertex 194 8 113
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 206 17 6
vertex 197 29 6
vertex 197 29 113
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 206 17 6
vertex 197 29 113
vertex 206 17 113
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 197 29 6
vertex 185 20 6
vertex 185 20 113
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 197 29 6
vertex 185 20 113
vertex 197 29 113
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 185 20 6
vertex 194 8 6
vertex 194 8 113
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 185 20 6
vertex 194 8 113
vertex 185 20 113
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -34 -188 6
vertex -43 -176 6
vertex -31 -167 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -34 -188 6
vertex -31 -167 6
vertex -22 -179 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -34 -188 68
vertex -22 -179 68
vertex -31 -167 68
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -34 -188 68
vertex -31 -167 68
vertex -43 -176 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -34 -188 6
vertex -22 -179 6
vertex -22 -179 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -34 -188 6
vertex -22 -179 68
vertex -34 -188 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -22 -179 6
vertex -31 -167 6
vertex -31 -167 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -22 -179 6
vertex -31 -167 68
vertex -22 -179 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -31 -167 6
vertex -43 -176 6
vertex -43 -176 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -31 -167 6
vertex -43 -176 68
vertex -31 -167 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -43 -176 6
vertex -34 -188 6
vertex -34 -188 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -43 -176 6
vertex -34 -188 68
vertex -43 -176 68
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -18 -176 6
vertex -27 -164 6
vertex -15 -155 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -18 -176 6
vertex -15 -155 6
vertex -6 -167 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -18 -176 68
vertex -6 -167 68
vertex -15 -155 68
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -18 -176 68
vertex -15 -155 68
vertex -27 -164 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -18 -176 6
vertex -6 -167 6
vertex -6 -167 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -18 -176 6
vertex -6 -167 68
vertex -18 -176 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -6 -167 6
vertex -15 -155 6
vertex -15 -155 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -6 -167 6
vertex -15 -155 68
vertex -6 -167 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -15 -155 6
vertex -27 -164 6
vertex -27 -164 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -15 -155 6
vertex -27 -164 68
vertex -15 -155 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -27 -164 6
vertex -18 -176 6
vertex -18 -176 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -27 -164 6
vertex -18 -176 68
vertex -27 -164 68
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 78 -104 6
vertex 69 -92 6
vertex 81 -83 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 78 -104 6
vertex 81 -83 6
vertex 90 -95 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 78 -104 93
vertex 90 -95 93
vertex 81 -83 93
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 78 -104 93
vertex 81 -83 93
vertex 69 -92 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 78 -104 6
vertex 90 -95 6
vertex 90 -95 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 78 -104 6
vertex 90 -95 93
vertex 78 -104 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 90 -95 6
vertex 81 -83 6
vertex 81 -83 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 90 -95 6
vertex 81 -83 93
vertex 90 -95 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 81 -83 6
vertex 69 -92 6
vertex 69 -92 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 81 -83 6
vertex 69 -92 93
vertex 81 -83 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 69 -92 6
vertex 78 -104 6
vertex 78 -104 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 69 -92 6
vertex 78 -104 93
vertex 69 -92 93
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 94 -92 6
vertex 85 -80 6
vertex 97 -71 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 94 -92 6
vertex 97 -71 6
vertex 106 -83 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -92 86
vertex 106 -83 86
vertex 97 -71 86
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -92 86
vertex 97 -71 86
vertex 85 -80 86
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 94 -92 6
vertex 106 -83 6
vertex 106 -83 86
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 94 -92 6
vertex 106 -83 86
vertex 94 -92 86
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 106 -83 6
vertex 97 -71 6
vertex 97 -71 86
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 106 -83 6
vertex 97 -71 86
vertex 106 -83 86
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 97 -71 6
vertex 85 -80 6
vertex 85 -80 86
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 97 -71 6
vertex 85 -80 86
vertex 97 -71 86
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 85 -80 6
vertex 94 -92 6
vertex 94 -92 86
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 85 -80 6
vertex 94 -92 86
vertex 85 -80 86
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 190 -20 6
vertex 181 -8 6
vertex 193 1 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 190 -20 6
vertex 193 1 6
vertex 202 -11 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 190 -20 127
vertex 202 -11 127
vertex 193 1 127
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 190 -20 127
vertex 193 1 127
vertex 181 -8 127
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 190 -20 6
vertex 202 -11 6
vertex 202 -11 127
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 190 -20 6
vertex 202 -11 127
vertex 190 -20 127
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 202 -11 6
vertex 193 1 6
vertex 193 1 127
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 202 -11 6
vertex 193 1 127
vertex 202 -11 127
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 193 1 6
vertex 181 -8 6
vertex 181 -8 127
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 193 1 6
vertex 181 -8 127
vertex 193 1 127
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 181 -8 6
vertex 190 -20 6
vertex 190 -20 127
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 181 -8 6
vertex 190 -20 127
vertex 181 -8 127
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 206 -8 6
vertex 197 4 6
vertex 209 13 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 206 -8 6
vertex 209 13 6
vertex 218 1 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 206 -8 86
vertex 218 1 86
vertex 209 13 86
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 206 -8 86
vertex 209 13 86
vertex 197 4 86
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 206 -8 6
vertex 218 1 6
vertex 218 1 86
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 206 -8 6
vertex 218 1 86
vertex 206 -8 86
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 218 1 6
vertex 209 13 6
vertex 209 13 86
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 218 1 6
vertex 209 13 86
vertex 218 1 86
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 209 13 6
vertex 197 4 6
vertex 197 4 86
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 209 13 6
vertex 197 4 86
vertex 209 13 86
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 197 4 6
vertex 206 -8 6
vertex 206 -8 86
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 197 4 6
vertex 206 -8 86
vertex 197 4 86
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 222 4 6
vertex 213 16 6
vertex 225 25 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 222 4 6
vertex 225 25 6
vertex 234 13 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 222 4 124
vertex 234 13 124
vertex 225 25 124
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 222 4 124
vertex 225 25 124
vertex 213 16 124
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 222 4 6
vertex 234 13 6
vertex 234 13 124
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 222 4 6
vertex 234 13 124
vertex 222 4 124
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 234 13 6
vertex 225 25 6
vertex 225 25 124
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 234 13 6
vertex 225 25 124
vertex 234 13 124
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 225 25 6
vertex 213 16 6
vertex 213 16 124
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 225 25 6
vertex 213 16 124
vertex 225 25 124
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 213 16 6
vertex 222 4 6
vertex 222 4 124
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 213 16 6
vertex 222 4 124
vertex 213 16 124
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -70 -240 6
vertex -79 -228 6
vertex -67 -219 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -70 -240 6
vertex -67 -219 6
vertex -58 -231 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -70 -240 104
vertex -58 -231 104
vertex -67 -219 104
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -70 -240 104
vertex -67 -219 104
vertex -79 -228 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -70 -240 6
vertex -58 -231 6
vertex -58 -231 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -70 -240 6
vertex -58 -231 104
vertex -70 -240 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -58 -231 6
vertex -67 -219 6
vertex -67 -219 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -58 -231 6
vertex -67 -219 104
vertex -58 -231 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -67 -219 6
vertex -79 -228 6
vertex -79 -228 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -67 -219 6
vertex -79 -228 104
vertex -67 -219 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -79 -228 6
vertex -70 -240 6
vertex -70 -240 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -79 -228 6
vertex -70 -240 104
vertex -79 -228 104
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -54 -228 6
vertex -63 -216 6
vertex -51 -207 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -54 -228 6
vertex -51 -207 6
vertex -42 -219 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -54 -228 68
vertex -42 -219 68
vertex -51 -207 68
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -54 -228 68
vertex -51 -207 68
vertex -63 -216 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -54 -228 6
vertex -42 -219 6
vertex -42 -219 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -54 -228 6
vertex -42 -219 68
vertex -54 -228 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -42 -219 6
vertex -51 -207 6
vertex -51 -207 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -42 -219 6
vertex -51 -207 68
vertex -42 -219 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -51 -207 6
vertex -63 -216 6
vertex -63 -216 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -51 -207 6
vertex -63 -216 68
vertex -51 -207 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -63 -216 6
vertex -54 -228 6
vertex -54 -228 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -63 -216 6
vertex -54 -228 68
vertex -63 -216 68
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -38 -216 6
vertex -47 -204 6
vertex -35 -195 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -38 -216 6
vertex -35 -195 6
vertex -26 -207 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -38 -216 86
vertex -26 -207 86
vertex -35 -195 86
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -38 -216 86
vertex -35 -195 86
vertex -47 -204 86
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -38 -216 6
vertex -26 -207 6
vertex -26 -207 86
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -38 -216 6
vertex -26 -207 86
vertex -38 -216 86
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -26 -207 6
vertex -35 -195 6
vertex -35 -195 86
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -26 -207 6
vertex -35 -195 86
vertex -26 -207 86
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -35 -195 6
vertex -47 -204 6
vertex -47 -204 86
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -35 -195 6
vertex -47 -204 86
vertex -35 -195 86
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -47 -204 6
vertex -38 -216 6
vertex -38 -216 86
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -47 -204 6
vertex -38 -216 86
vertex -47 -204 86
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -22 -204 6
vertex -31 -192 6
vertex -19 -183 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -22 -204 6
vertex -19 -183 6
vertex -10 -195 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -22 -204 104
vertex -10 -195 104
vertex -19 -183 104
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -22 -204 104
vertex -19 -183 104
vertex -31 -192 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -22 -204 6
vertex -10 -195 6
vertex -10 -195 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -22 -204 6
vertex -10 -195 104
vertex -22 -204 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -10 -195 6
vertex -19 -183 6
vertex -19 -183 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -10 -195 6
vertex -19 -183 104
vertex -10 -195 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -19 -183 6
vertex -31 -192 6
vertex -31 -192 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -19 -183 6
vertex -31 -192 104
vertex -19 -183 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -31 -192 6
vertex -22 -204 6
vertex -22 -204 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -31 -192 6
vertex -22 -204 104
vertex -31 -192 104
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6 -192 6
vertex -15 -180 6
vertex -3 -171 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6 -192 6
vertex -3 -171 6
vertex 6 -183 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -6 -192 130
vertex 6 -183 130
vertex -3 -171 130
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -6 -192 130
vertex -3 -171 130
vertex -15 -180 130
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -6 -192 6
vertex 6 -183 6
vertex 6 -183 130
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -6 -192 6
vertex 6 -183 130
vertex -6 -192 130
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 6 -183 6
vertex -3 -171 6
vertex -3 -171 130
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 6 -183 6
vertex -3 -171 130
vertex 6 -183 130
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -3 -171 6
vertex -15 -180 6
vertex -15 -180 130
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -3 -171 6
vertex -15 -180 130
vertex -3 -171 130
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -15 -180 6
vertex -6 -192 6
vertex -6 -192 130
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -15 -180 6
vertex -6 -192 130
vertex -15 -180 130
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 -180 6
vertex 1 -168 6
vertex 13 -159 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 -180 6
vertex 13 -159 6
vertex 22 -171 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 -180 113
vertex 22 -171 113
vertex 13 -159 113
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 -180 113
vertex 13 -159 113
vertex 1 -168 113
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 10 -180 6
vertex 22 -171 6
vertex 22 -171 113
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 10 -180 6
vertex 22 -171 113
vertex 10 -180 113
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 22 -171 6
vertex 13 -159 6
vertex 13 -159 113
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 22 -171 6
vertex 13 -159 113
vertex 22 -171 113
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 13 -159 6
vertex 1 -168 6
vertex 1 -168 113
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 13 -159 6
vertex 1 -168 113
vertex 13 -159 113
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 1 -168 6
vertex 10 -180 6
vertex 10 -180 113
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 1 -168 6
vertex 10 -180 113
vertex 1 -168 113
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 26 -168 6
vertex 17 -156 6
vertex 29 -147 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 26 -168 6
vertex 29 -147 6
vertex 38 -159 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 26 -168 135
vertex 38 -159 135
vertex 29 -147 135
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 26 -168 135
vertex 29 -147 135
vertex 17 -156 135
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 26 -168 6
vertex 38 -159 6
vertex 38 -159 135
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 26 -168 6
vertex 38 -159 135
vertex 26 -168 135
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 38 -159 6
vertex 29 -147 6
vertex 29 -147 135
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 38 -159 6
vertex 29 -147 135
vertex 38 -159 135
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 29 -147 6
vertex 17 -156 6
vertex 17 -156 135
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 29 -147 6
vertex 17 -156 135
vertex 29 -147 135
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 17 -156 6
vertex 26 -168 6
vertex 26 -168 135
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 17 -156 6
vertex 26 -168 135
vertex 17 -156 135
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 42 -156 6
vertex 33 -144 6
vertex 45 -135 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 42 -156 6
vertex 45 -135 6
vertex 54 -147 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 42 -156 78
vertex 54 -147 78
vertex 45 -135 78
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 42 -156 78
vertex 45 -135 78
vertex 33 -144 78
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 42 -156 6
vertex 54 -147 6
vertex 54 -147 78
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 42 -156 6
vertex 54 -147 78
vertex 42 -156 78
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 54 -147 6
vertex 45 -135 6
vertex 45 -135 78
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 54 -147 6
vertex 45 -135 78
vertex 54 -147 78
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 45 -135 6
vertex 33 -144 6
vertex 33 -144 78
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 45 -135 6
vertex 33 -144 78
vertex 45 -135 78
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 33 -144 6
vertex 42 -156 6
vertex 42 -156 78
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 33 -144 6
vertex 42 -156 78
vertex 33 -144 78
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 58 -144 6
vertex 49 -132 6
vertex 61 -123 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 58 -144 6
vertex 61 -123 6
vertex 70 -135 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 58 -144 121
vertex 70 -135 121
vertex 61 -123 121
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 58 -144 121
vertex 61 -123 121
vertex 49 -132 121
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 58 -144 6
vertex 70 -135 6
vertex 70 -135 121
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 58 -144 6
vertex 70 -135 121
vertex 58 -144 121
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 70 -135 6
vertex 61 -123 6
vertex 61 -123 121
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 70 -135 6
vertex 61 -123 121
vertex 70 -135 121
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 61 -123 6
vertex 49 -132 6
vertex 49 -132 121
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 61 -123 6
vertex 49 -132 121
vertex 61 -123 121
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 49 -132 6
vertex 58 -144 6
vertex 58 -144 121
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 49 -132 6
vertex 58 -144 121
vertex 49 -132 121
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 74 -132 6
vertex 65 -120 6
vertex 77 -111 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 74 -132 6
vertex 77 -111 6
vertex 86 -123 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 74 -132 121
vertex 86 -123 121
vertex 77 -111 121
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 74 -132 121
vertex 77 -111 121
vertex 65 -120 121
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 74 -132 6
vertex 86 -123 6
vertex 86 -123 121
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 74 -132 6
vertex 86 -123 121
vertex 74 -132 121
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 86 -123 6
vertex 77 -111 6
vertex 77 -111 121
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 86 -123 6
vertex 77 -111 121
vertex 86 -123 121
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 77 -111 6
vertex 65 -120 6
vertex 65 -120 121
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 77 -111 6
vertex 65 -120 121
vertex 77 -111 121
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 65 -120 6
vertex 74 -132 6
vertex 74 -132 121
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 65 -120 6
vertex 74 -132 121
vertex 65 -120 121
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 90 -120 6
vertex 81 -108 6
vertex 93 -99 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 90 -120 6
vertex 93 -99 6
vertex 102 -111 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 90 -120 109
vertex 102 -111 109
vertex 93 -99 109
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 90 -120 109
vertex 93 -99 109
vertex 81 -108 109
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 90 -120 6
vertex 102 -111 6
vertex 102 -111 109
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 90 -120 6
vertex 102 -111 109
vertex 90 -120 109
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 102 -111 6
vertex 93 -99 6
vertex 93 -99 109
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 102 -111 6
vertex 93 -99 109
vertex 102 -111 109
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 93 -99 6
vertex 81 -108 6
vertex 81 -108 109
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 93 -99 6
vertex 81 -108 109
vertex 93 -99 109
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 81 -108 6
vertex 90 -120 6
vertex 90 -120 109
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 81 -108 6
vertex 90 -120 109
vertex 81 -108 109
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 106 -108 6
vertex 97 -96 6
vertex 109 -87 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 106 -108 6
vertex 109 -87 6
vertex 118 -99 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 106 -108 93
vertex 118 -99 93
vertex 109 -87 93
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 106 -108 93
vertex 109 -87 93
vertex 97 -96 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 106 -108 6
vertex 118 -99 6
vertex 118 -99 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 106 -108 6
vertex 118 -99 93
vertex 106 -108 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 118 -99 6
vertex 109 -87 6
vertex 109 -87 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 118 -99 6
vertex 109 -87 93
vertex 118 -99 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 109 -87 6
vertex 97 -96 6
vertex 97 -96 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 109 -87 6
vertex 97 -96 93
vertex 109 -87 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 97 -96 6
vertex 106 -108 6
vertex 106 -108 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 97 -96 6
vertex 106 -108 93
vertex 97 -96 93
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 122 -96 6
vertex 113 -84 6
vertex 125 -75 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 122 -96 6
vertex 125 -75 6
vertex 134 -87 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 122 -96 86
vertex 134 -87 86
vertex 125 -75 86
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 122 -96 86
vertex 125 -75 86
vertex 113 -84 86
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 122 -96 6
vertex 134 -87 6
vertex 134 -87 86
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 122 -96 6
vertex 134 -87 86
vertex 122 -96 86
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 134 -87 6
vertex 125 -75 6
vertex 125 -75 86
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 134 -87 6
vertex 125 -75 86
vertex 134 -87 86
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 125 -75 6
vertex 113 -84 6
vertex 113 -84 86
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 125 -75 6
vertex 113 -84 86
vertex 125 -75 86
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 113 -84 6
vertex 122 -96 6
vertex 122 -96 86
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 113 -84 6
vertex 122 -96 86
vertex 113 -84 86
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 138 -84 6
vertex 129 -72 6
vertex 141 -63 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 138 -84 6
vertex 141 -63 6
vertex 150 -75 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 138 -84 104
vertex 150 -75 104
vertex 141 -63 104
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 138 -84 104
vertex 141 -63 104
vertex 129 -72 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 138 -84 6
vertex 150 -75 6
vertex 150 -75 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 138 -84 6
vertex 150 -75 104
vertex 138 -84 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 150 -75 6
vertex 141 -63 6
vertex 141 -63 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 150 -75 6
vertex 141 -63 104
vertex 150 -75 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 141 -63 6
vertex 129 -72 6
vertex 129 -72 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 141 -63 6
vertex 129 -72 104
vertex 141 -63 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 129 -72 6
vertex 138 -84 6
vertex 138 -84 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 129 -72 6
vertex 138 -84 104
vertex 129 -72 104
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 -72 6
vertex 145 -60 6
vertex 157 -51 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 -72 6
vertex 157 -51 6
vertex 166 -63 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 -72 68
vertex 166 -63 68
vertex 157 -51 68
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 -72 68
vertex 157 -51 68
vertex 145 -60 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 154 -72 6
vertex 166 -63 6
vertex 166 -63 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 154 -72 6
vertex 166 -63 68
vertex 154 -72 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 166 -63 6
vertex 157 -51 6
vertex 157 -51 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 166 -63 6
vertex 157 -51 68
vertex 166 -63 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 157 -51 6
vertex 145 -60 6
vertex 145 -60 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 157 -51 6
vertex 145 -60 68
vertex 157 -51 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 145 -60 6
vertex 154 -72 6
vertex 154 -72 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 145 -60 6
vertex 154 -72 68
vertex 145 -60 68
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 170 -60 6
vertex 161 -48 6
vertex 173 -39 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 170 -60 6
vertex 173 -39 6
vertex 182 -51 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 170 -60 93
vertex 182 -51 93
vertex 173 -39 93
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 170 -60 93
vertex 173 -39 93
vertex 161 -48 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 170 -60 6
vertex 182 -51 6
vertex 182 -51 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 170 -60 6
vertex 182 -51 93
vertex 170 -60 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 182 -51 6
vertex 173 -39 6
vertex 173 -39 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 182 -51 6
vertex 173 -39 93
vertex 182 -51 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 173 -39 6
vertex 161 -48 6
vertex 161 -48 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 173 -39 6
vertex 161 -48 93
vertex 173 -39 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 161 -48 6
vertex 170 -60 6
vertex 170 -60 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 161 -48 6
vertex 170 -60 93
vertex 161 -48 93
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 202 -36 6
vertex 193 -24 6
vertex 205 -15 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 202 -36 6
vertex 205 -15 6
vertex 214 -27 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 202 -36 99
vertex 214 -27 99
vertex 205 -15 99
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 202 -36 99
vertex 205 -15 99
vertex 193 -24 99
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 202 -36 6
vertex 214 -27 6
vertex 214 -27 99
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 202 -36 6
vertex 214 -27 99
vertex 202 -36 99
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 214 -27 6
vertex 205 -15 6
vertex 205 -15 99
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 214 -27 6
vertex 205 -15 99
vertex 214 -27 99
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 205 -15 6
vertex 193 -24 6
vertex 193 -24 99
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 205 -15 6
vertex 193 -24 99
vertex 205 -15 99
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 193 -24 6
vertex 202 -36 6
vertex 202 -36 99
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 193 -24 6
vertex 202 -36 99
vertex 193 -24 99
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 218 -24 6
vertex 209 -12 6
vertex 221 -3 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 218 -24 6
vertex 221 -3 6
vertex 230 -15 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 218 -24 161
vertex 230 -15 161
vertex 221 -3 161
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 218 -24 161
vertex 221 -3 161
vertex 209 -12 161
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 218 -24 6
vertex 230 -15 6
vertex 230 -15 161
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 218 -24 6
vertex 230 -15 161
vertex 218 -24 161
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 230 -15 6
vertex 221 -3 6
vertex 221 -3 161
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 230 -15 6
vertex 221 -3 161
vertex 230 -15 161
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 221 -3 6
vertex 209 -12 6
vertex 209 -12 161
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 221 -3 6
vertex 209 -12 161
vertex 221 -3 161
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 209 -12 6
vertex 218 -24 6
vertex 218 -24 161
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 209 -12 6
vertex 218 -24 161
vertex 209 -12 161
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 234 -12 6
vertex 225 0 6
vertex 237 9 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 234 -12 6
vertex 237 9 6
vertex 246 -3 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 234 -12 155
vertex 246 -3 155
vertex 237 9 155
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 234 -12 155
vertex 237 9 155
vertex 225 0 155
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 234 -12 6
vertex 246 -3 6
vertex 246 -3 155
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 234 -12 6
vertex 246 -3 155
vertex 234 -12 155
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 246 -3 6
vertex 237 9 6
vertex 237 9 155
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 246 -3 6
vertex 237 9 155
vertex 246 -3 155
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 237 9 6
vertex 225 0 6
vertex 225 0 155
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 237 9 6
vertex 225 0 155
vertex 237 9 155
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 225 0 6
vertex 234 -12 6
vertex 234 -12 155
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 225 0 6
vertex 234 -12 155
vertex 225 0 155
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -58 -256 6
vertex -67 -244 6
vertex -55 -235 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -58 -256 6
vertex -55 -235 6
vertex -46 -247 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -58 -256 109
vertex -46 -247 109
vertex -55 -235 109
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -58 -256 109
vertex -55 -235 109
vertex -67 -244 109
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -58 -256 6
vertex -46 -247 6
vertex -46 -247 109
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -58 -256 6
vertex -46 -247 109
vertex -58 -256 109
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -46 -247 6
vertex -55 -235 6
vertex -55 -235 109
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -46 -247 6
vertex -55 -235 109
vertex -46 -247 109
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -55 -235 6
vertex -67 -244 6
vertex -67 -244 109
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -55 -235 6
vertex -67 -244 109
vertex -55 -235 109
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -67 -244 6
vertex -58 -256 6
vertex -58 -256 109
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -67 -244 6
vertex -58 -256 109
vertex -67 -244 109
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -42 -244 6
vertex -51 -232 6
vertex -39 -223 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -42 -244 6
vertex -39 -223 6
vertex -30 -235 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -42 -244 93
vertex -30 -235 93
vertex -39 -223 93
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -42 -244 93
vertex -39 -223 93
vertex -51 -232 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -42 -244 6
vertex -30 -235 6
vertex -30 -235 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -42 -244 6
vertex -30 -235 93
vertex -42 -244 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -30 -235 6
vertex -39 -223 6
vertex -39 -223 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -30 -235 6
vertex -39 -223 93
vertex -30 -235 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -39 -223 6
vertex -51 -232 6
vertex -51 -232 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -39 -223 6
vertex -51 -232 93
vertex -39 -223 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -51 -232 6
vertex -42 -244 6
vertex -42 -244 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -51 -232 6
vertex -42 -244 93
vertex -51 -232 93
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -26 -232 6
vertex -35 -220 6
vertex -23 -211 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -26 -232 6
vertex -23 -211 6
vertex -14 -223 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -26 -232 121
vertex -14 -223 121
vertex -23 -211 121
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -26 -232 121
vertex -23 -211 121
vertex -35 -220 121
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -26 -232 6
vertex -14 -223 6
vertex -14 -223 121
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -26 -232 6
vertex -14 -223 121
vertex -26 -232 121
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -14 -223 6
vertex -23 -211 6
vertex -23 -211 121
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -14 -223 6
vertex -23 -211 121
vertex -14 -223 121
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -23 -211 6
vertex -35 -220 6
vertex -35 -220 121
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -23 -211 6
vertex -35 -220 121
vertex -23 -211 121
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -35 -220 6
vertex -26 -232 6
vertex -26 -232 121
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -35 -220 6
vertex -26 -232 121
vertex -35 -220 121
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 -208 6
vertex -3 -196 6
vertex 9 -187 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 -208 6
vertex 9 -187 6
vertex 18 -199 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6 -208 55
vertex 18 -199 55
vertex 9 -187 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6 -208 55
vertex 9 -187 55
vertex -3 -196 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 6 -208 6
vertex 18 -199 6
vertex 18 -199 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 6 -208 6
vertex 18 -199 55
vertex 6 -208 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 18 -199 6
vertex 9 -187 6
vertex 9 -187 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 18 -199 6
vertex 9 -187 55
vertex 18 -199 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 9 -187 6
vertex -3 -196 6
vertex -3 -196 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 9 -187 6
vertex -3 -196 55
vertex 9 -187 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -3 -196 6
vertex 6 -208 6
vertex 6 -208 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -3 -196 6
vertex 6 -208 55
vertex -3 -196 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 -196 6
vertex 13 -184 6
vertex 25 -175 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 -196 6
vertex 25 -175 6
vertex 34 -187 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 -196 99
vertex 34 -187 99
vertex 25 -175 99
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 -196 99
vertex 25 -175 99
vertex 13 -184 99
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 22 -196 6
vertex 34 -187 6
vertex 34 -187 99
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 22 -196 6
vertex 34 -187 99
vertex 22 -196 99
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 34 -187 6
vertex 25 -175 6
vertex 25 -175 99
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 34 -187 6
vertex 25 -175 99
vertex 34 -187 99
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 25 -175 6
vertex 13 -184 6
vertex 13 -184 99
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 25 -175 6
vertex 13 -184 99
vertex 25 -175 99
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 13 -184 6
vertex 22 -196 6
vertex 22 -196 99
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 13 -184 6
vertex 22 -196 99
vertex 13 -184 99
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 54 -172 6
vertex 45 -160 6
vertex 57 -151 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 54 -172 6
vertex 57 -151 6
vertex 66 -163 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 54 -172 99
vertex 66 -163 99
vertex 57 -151 99
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 54 -172 99
vertex 57 -151 99
vertex 45 -160 99
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 54 -172 6
vertex 66 -163 6
vertex 66 -163 99
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 54 -172 6
vertex 66 -163 99
vertex 54 -172 99
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 66 -163 6
vertex 57 -151 6
vertex 57 -151 99
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 66 -163 6
vertex 57 -151 99
vertex 66 -163 99
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 57 -151 6
vertex 45 -160 6
vertex 45 -160 99
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 57 -151 6
vertex 45 -160 99
vertex 57 -151 99
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 45 -160 6
vertex 54 -172 6
vertex 54 -172 99
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 45 -160 6
vertex 54 -172 99
vertex 45 -160 99
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 70 -160 6
vertex 61 -148 6
vertex 73 -139 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 70 -160 6
vertex 73 -139 6
vertex 82 -151 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 70 -160 93
vertex 82 -151 93
vertex 73 -139 93
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 70 -160 93
vertex 73 -139 93
vertex 61 -148 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 70 -160 6
vertex 82 -151 6
vertex 82 -151 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 70 -160 6
vertex 82 -151 93
vertex 70 -160 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 82 -151 6
vertex 73 -139 6
vertex 73 -139 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 82 -151 6
vertex 73 -139 93
vertex 82 -151 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 73 -139 6
vertex 61 -148 6
vertex 61 -148 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 73 -139 6
vertex 61 -148 93
vertex 73 -139 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 61 -148 6
vertex 70 -160 6
vertex 70 -160 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 61 -148 6
vertex 70 -160 93
vertex 61 -148 93
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 86 -148 6
vertex 77 -136 6
vertex 89 -127 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 86 -148 6
vertex 89 -127 6
vertex 98 -139 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -148 78
vertex 98 -139 78
vertex 89 -127 78
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -148 78
vertex 89 -127 78
vertex 77 -136 78
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 86 -148 6
vertex 98 -139 6
vertex 98 -139 78
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 86 -148 6
vertex 98 -139 78
vertex 86 -148 78
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 98 -139 6
vertex 89 -127 6
vertex 89 -127 78
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 98 -139 6
vertex 89 -127 78
vertex 98 -139 78
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 89 -127 6
vertex 77 -136 6
vertex 77 -136 78
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 89 -127 6
vertex 77 -136 78
vertex 89 -127 78
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 77 -136 6
vertex 86 -148 6
vertex 86 -148 78
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 77 -136 6
vertex 86 -148 78
vertex 77 -136 78
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 102 -136 6
vertex 93 -124 6
vertex 105 -115 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 102 -136 6
vertex 105 -115 6
vertex 114 -127 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 102 -136 78
vertex 114 -127 78
vertex 105 -115 78
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 102 -136 78
vertex 105 -115 78
vertex 93 -124 78
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 102 -136 6
vertex 114 -127 6
vertex 114 -127 78
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 102 -136 6
vertex 114 -127 78
vertex 102 -136 78
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 114 -127 6
vertex 105 -115 6
vertex 105 -115 78
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 114 -127 6
vertex 105 -115 78
vertex 114 -127 78
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 105 -115 6
vertex 93 -124 6
vertex 93 -124 78
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 105 -115 6
vertex 93 -124 78
vertex 105 -115 78
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 93 -124 6
vertex 102 -136 6
vertex 102 -136 78
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 93 -124 6
vertex 102 -136 78
vertex 93 -124 78
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 150 -100 6
vertex 141 -88 6
vertex 153 -79 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 150 -100 6
vertex 153 -79 6
vertex 162 -91 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 -100 55
vertex 162 -91 55
vertex 153 -79 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 -100 55
vertex 153 -79 55
vertex 141 -88 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 150 -100 6
vertex 162 -91 6
vertex 162 -91 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 150 -100 6
vertex 162 -91 55
vertex 150 -100 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 162 -91 6
vertex 153 -79 6
vertex 153 -79 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 162 -91 6
vertex 153 -79 55
vertex 162 -91 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 153 -79 6
vertex 141 -88 6
vertex 141 -88 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 153 -79 6
vertex 141 -88 55
vertex 153 -79 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 141 -88 6
vertex 150 -100 6
vertex 150 -100 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 141 -88 6
vertex 150 -100 55
vertex 141 -88 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 166 -88 6
vertex 157 -76 6
vertex 169 -67 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 166 -88 6
vertex 169 -67 6
vertex 178 -79 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 166 -88 68
vertex 178 -79 68
vertex 169 -67 68
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 166 -88 68
vertex 169 -67 68
vertex 157 -76 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 166 -88 6
vertex 178 -79 6
vertex 178 -79 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 166 -88 6
vertex 178 -79 68
vertex 166 -88 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 178 -79 6
vertex 169 -67 6
vertex 169 -67 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 178 -79 6
vertex 169 -67 68
vertex 178 -79 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 169 -67 6
vertex 157 -76 6
vertex 157 -76 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 169 -67 6
vertex 157 -76 68
vertex 169 -67 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 157 -76 6
vertex 166 -88 6
vertex 166 -88 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 157 -76 6
vertex 166 -88 68
vertex 157 -76 68
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 -64 6
vertex 189 -52 6
vertex 201 -43 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 -64 6
vertex 201 -43 6
vertex 210 -55 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 -64 86
vertex 210 -55 86
vertex 201 -43 86
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 -64 86
vertex 201 -43 86
vertex 189 -52 86
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 198 -64 6
vertex 210 -55 6
vertex 210 -55 86
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 198 -64 6
vertex 210 -55 86
vertex 198 -64 86
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 210 -55 6
vertex 201 -43 6
vertex 201 -43 86
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 210 -55 6
vertex 201 -43 86
vertex 210 -55 86
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 201 -43 6
vertex 189 -52 6
vertex 189 -52 86
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 201 -43 6
vertex 189 -52 86
vertex 201 -43 86
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 189 -52 6
vertex 198 -64 6
vertex 198 -64 86
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 189 -52 6
vertex 198 -64 86
vertex 189 -52 86
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 214 -52 6
vertex 205 -40 6
vertex 217 -31 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 214 -52 6
vertex 217 -31 6
vertex 226 -43 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 214 -52 55
vertex 226 -43 55
vertex 217 -31 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 214 -52 55
vertex 217 -31 55
vertex 205 -40 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 214 -52 6
vertex 226 -43 6
vertex 226 -43 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 214 -52 6
vertex 226 -43 55
vertex 214 -52 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 226 -43 6
vertex 217 -31 6
vertex 217 -31 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 226 -43 6
vertex 217 -31 55
vertex 226 -43 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 217 -31 6
vertex 205 -40 6
vertex 205 -40 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 217 -31 6
vertex 205 -40 55
vertex 217 -31 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 205 -40 6
vertex 214 -52 6
vertex 214 -52 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 205 -40 6
vertex 214 -52 55
vertex 205 -40 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 230 -40 6
vertex 221 -28 6
vertex 233 -19 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 230 -40 6
vertex 233 -19 6
vertex 242 -31 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 230 -40 55
vertex 242 -31 55
vertex 233 -19 55
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 230 -40 55
vertex 233 -19 55
vertex 221 -28 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 230 -40 6
vertex 242 -31 6
vertex 242 -31 55
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 230 -40 6
vertex 242 -31 55
vertex 230 -40 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 242 -31 6
vertex 233 -19 6
vertex 233 -19 55
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 242 -31 6
vertex 233 -19 55
vertex 242 -31 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 233 -19 6
vertex 221 -28 6
vertex 221 -28 55
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 233 -19 6
vertex 221 -28 55
vertex 233 -19 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 221 -28 6
vertex 230 -40 6
vertex 230 -40 55
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 221 -28 6
vertex 230 -40 55
vertex 221 -28 55
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 246 -28 6
vertex 237 -16 6
vertex 249 -7 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 246 -28 6
vertex 249 -7 6
vertex 258 -19 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 246 -28 93
vertex 258 -19 93
vertex 249 -7 93
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 246 -28 93
vertex 249 -7 93
vertex 237 -16 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 246 -28 6
vertex 258 -19 6
vertex 258 -19 93
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 246 -28 6
vertex 258 -19 93
vertex 246 -28 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 258 -19 6
vertex 249 -7 6
vertex 249 -7 93
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 258 -19 6
vertex 249 -7 93
vertex 258 -19 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 249 -7 6
vertex 237 -16 6
vertex 237 -16 93
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 249 -7 6
vertex 237 -16 93
vertex 249 -7 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 237 -16 6
vertex 246 -28 6
vertex 246 -28 93
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 237 -16 6
vertex 246 -28 93
vertex 237 -16 93
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -46 -272 6
vertex -55 -260 6
vertex -43 -251 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -46 -272 6
vertex -43 -251 6
vertex -34 -263 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -46 -272 78
vertex -34 -263 78
vertex -43 -251 78
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -46 -272 78
vertex -43 -251 78
vertex -55 -260 78
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -46 -272 6
vertex -34 -263 6
vertex -34 -263 78
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -46 -272 6
vertex -34 -263 78
vertex -46 -272 78
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -34 -263 6
vertex -43 -251 6
vertex -43 -251 78
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -34 -263 6
vertex -43 -251 78
vertex -34 -263 78
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -43 -251 6
vertex -55 -260 6
vertex -55 -260 78
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -43 -251 6
vertex -55 -260 78
vertex -43 -251 78
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -55 -260 6
vertex -46 -272 6
vertex -46 -272 78
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -55 -260 6
vertex -46 -272 78
vertex -55 -260 78
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -30 -260 6
vertex -39 -248 6
vertex -27 -239 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -30 -260 6
vertex -27 -239 6
vertex -18 -251 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -30 -260 68
vertex -18 -251 68
vertex -27 -239 68
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -30 -260 68
vertex -27 -239 68
vertex -39 -248 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -30 -260 6
vertex -18 -251 6
vertex -18 -251 68
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -30 -260 6
vertex -18 -251 68
vertex -30 -260 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -18 -251 6
vertex -27 -239 6
vertex -27 -239 68
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -18 -251 6
vertex -27 -239 68
vertex -18 -251 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -27 -239 6
vertex -39 -248 6
vertex -39 -248 68
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -27 -239 6
vertex -39 -248 68
vertex -27 -239 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -39 -248 6
vertex -30 -260 6
vertex -30 -260 68
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -39 -248 6
vertex -30 -260 68
vertex -39 -248 68
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18 -224 6
vertex 9 -212 6
vertex 21 -203 6
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18 -224 6
vertex 21 -203 6
vertex 30 -215 6
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18 -224 78
vertex 30 -215 78
vertex 21 -203 78
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18 -224 78
vertex 21 -203 78
vertex 9 -212 78
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 18 -224 6
vertex 30 -215 6
vertex 30 -215 78
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 18 -224 6
vertex 30 -215 78
vertex 18 -224 78
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 30 -215 6
vertex 21 -203 6
vertex 21 -203 78
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 30 -215 6
vertex 21 -203 78
vertex 30 -215 78
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 21 -203 6
vertex 9 -212 6
vertex 9 -212 78
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 21 -203 6
vertex 9 -212 78
vertex 21 -203 78
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 9 -212 6
vertex 18 -224 6
vertex 18 -224 78
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 9 -212 6
vertex 18 -224 78
vertex 9 -212 78
endloop
endfacet
endsolid CommitCity
```

</details>

<details>
<summary><strong>Last 30 days</strong></summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/stats-30-dark.svg">
  <img alt="Commit City. Contributions, active days and longest streak for 30 days." width="100%" src="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/stats-30-light.svg">
</picture>

</details>

<details>
<summary><strong>Last 90 days</strong></summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/stats-90-dark.svg">
  <img alt="Commit City. Contributions, active days and longest streak for 90 days." width="100%" src="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/stats-90-light.svg">
</picture>

</details>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/snake-dark.svg">
  <img alt="Purple snake following my public GitHub contribution calendar." width="100%" src="https://raw.githubusercontent.com/Minhwritecode/Minhwritecode/activity/snake-light.svg">
</picture>
