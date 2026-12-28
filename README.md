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
vertex -47 -279 32
vertex 277 -36 32
vertex 46 272 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -47 -279 32
vertex 46 272 32
vertex -278 29 32
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -47 -279 0
vertex 277 -36 0
vertex 277 -36 32
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -47 -279 0
vertex 277 -36 32
vertex -47 -279 32
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 277 -36 0
vertex 46 272 0
vertex 46 272 32
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 277 -36 0
vertex 46 272 32
vertex 277 -36 32
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 46 272 0
vertex -278 29 0
vertex -278 29 32
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 46 272 0
vertex -278 29 32
vertex 46 272 32
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -278 29 0
vertex -47 -279 0
vertex -47 -279 32
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -278 29 0
vertex -47 -279 32
vertex -278 29 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34 88 32
vertex 25 100 32
vertex 37 109 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 34 88 32
vertex 37 109 32
vertex 46 97 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34 88 63
vertex 46 97 63
vertex 37 109 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 34 88 63
vertex 37 109 63
vertex 25 100 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 34 88 32
vertex 46 97 32
vertex 46 97 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 34 88 32
vertex 46 97 63
vertex 34 88 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 46 97 32
vertex 37 109 32
vertex 37 109 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 46 97 32
vertex 37 109 63
vertex 46 97 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 37 109 32
vertex 25 100 32
vertex 25 100 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 37 109 32
vertex 25 100 63
vertex 37 109 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 25 100 32
vertex 34 88 32
vertex 34 88 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 25 100 32
vertex 34 88 63
vertex 25 100 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 -24 32
vertex -91 -12 32
vertex -79 -3 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -82 -24 32
vertex -79 -3 32
vertex -70 -15 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -82 -24 63
vertex -70 -15 63
vertex -79 -3 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -82 -24 63
vertex -79 -3 63
vertex -91 -12 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -82 -24 32
vertex -70 -15 32
vertex -70 -15 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -82 -24 32
vertex -70 -15 63
vertex -82 -24 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -70 -15 32
vertex -79 -3 32
vertex -79 -3 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -70 -15 32
vertex -79 -3 63
vertex -70 -15 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -79 -3 32
vertex -91 -12 32
vertex -91 -12 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -79 -3 32
vertex -91 -12 63
vertex -79 -3 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -91 -12 32
vertex -82 -24 32
vertex -82 -24 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -91 -12 32
vertex -82 -24 63
vertex -91 -12 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -66 -12 32
vertex -75 0 32
vertex -63 9 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -66 -12 32
vertex -63 9 32
vertex -54 -3 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -66 -12 81
vertex -54 -3 81
vertex -63 9 81
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -66 -12 81
vertex -63 9 81
vertex -75 0 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -66 -12 32
vertex -54 -3 32
vertex -54 -3 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -66 -12 32
vertex -54 -3 81
vertex -66 -12 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -54 -3 32
vertex -63 9 32
vertex -63 9 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -54 -3 32
vertex -63 9 81
vertex -54 -3 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -63 9 32
vertex -75 0 32
vertex -75 0 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -63 9 32
vertex -75 0 81
vertex -63 9 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -75 0 32
vertex -66 -12 32
vertex -66 -12 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -75 0 32
vertex -66 -12 81
vertex -75 0 81
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 38 16 32
vertex 29 28 32
vertex 41 37 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 38 16 32
vertex 41 37 32
vertex 50 25 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 38 16 63
vertex 50 25 63
vertex 41 37 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 38 16 63
vertex 41 37 63
vertex 29 28 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 38 16 32
vertex 50 25 32
vertex 50 25 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 38 16 32
vertex 50 25 63
vertex 38 16 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 50 25 32
vertex 41 37 32
vertex 41 37 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 50 25 32
vertex 41 37 63
vertex 50 25 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 41 37 32
vertex 29 28 32
vertex 29 28 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 41 37 32
vertex 29 28 63
vertex 41 37 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 29 28 32
vertex 38 16 32
vertex 38 16 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 29 28 32
vertex 38 16 63
vertex 29 28 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 24 32
vertex 73 36 32
vertex 85 45 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 82 24 32
vertex 85 45 32
vertex 94 33 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 82 24 94
vertex 94 33 94
vertex 85 45 94
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 82 24 94
vertex 85 45 94
vertex 73 36 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 82 24 32
vertex 94 33 32
vertex 94 33 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 82 24 32
vertex 94 33 94
vertex 82 24 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 94 33 32
vertex 85 45 32
vertex 85 45 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 94 33 32
vertex 85 45 94
vertex 94 33 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 85 45 32
vertex 73 36 32
vertex 73 36 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 85 45 32
vertex 73 36 94
vertex 85 45 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 73 36 32
vertex 82 24 32
vertex 82 24 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 73 36 32
vertex 82 24 94
vertex 73 36 94
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -54 -128 32
vertex -63 -116 32
vertex -51 -107 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -54 -128 32
vertex -51 -107 32
vertex -42 -119 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -54 -128 94
vertex -42 -119 94
vertex -51 -107 94
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -54 -128 94
vertex -51 -107 94
vertex -63 -116 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -54 -128 32
vertex -42 -119 32
vertex -42 -119 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -54 -128 32
vertex -42 -119 94
vertex -54 -128 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -42 -119 32
vertex -51 -107 32
vertex -51 -107 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -42 -119 32
vertex -51 -107 94
vertex -42 -119 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -51 -107 32
vertex -63 -116 32
vertex -63 -116 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -51 -107 32
vertex -63 -116 94
vertex -51 -107 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -63 -116 32
vertex -54 -128 32
vertex -54 -128 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -63 -116 32
vertex -54 -128 94
vertex -63 -116 94
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 26 -68 32
vertex 17 -56 32
vertex 29 -47 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 26 -68 32
vertex 29 -47 32
vertex 38 -59 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 26 -68 104
vertex 38 -59 104
vertex 29 -47 104
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 26 -68 104
vertex 29 -47 104
vertex 17 -56 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 26 -68 32
vertex 38 -59 32
vertex 38 -59 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 26 -68 32
vertex 38 -59 104
vertex 26 -68 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 38 -59 32
vertex 29 -47 32
vertex 29 -47 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 38 -59 32
vertex 29 -47 104
vertex 38 -59 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 29 -47 32
vertex 17 -56 32
vertex 17 -56 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 29 -47 32
vertex 17 -56 104
vertex 29 -47 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 17 -56 32
vertex 26 -68 32
vertex 26 -68 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 17 -56 32
vertex 26 -68 104
vertex 17 -56 104
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 106 -8 32
vertex 97 4 32
vertex 109 13 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 106 -8 32
vertex 109 13 32
vertex 118 1 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 106 -8 81
vertex 118 1 81
vertex 109 13 81
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 106 -8 81
vertex 109 13 81
vertex 97 4 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 106 -8 32
vertex 118 1 32
vertex 118 1 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 106 -8 32
vertex 118 1 81
vertex 106 -8 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 118 1 32
vertex 109 13 32
vertex 109 13 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 118 1 32
vertex 109 13 81
vertex 118 1 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 109 13 32
vertex 97 4 32
vertex 97 4 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 109 13 32
vertex 97 4 81
vertex 109 13 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 97 4 32
vertex 106 -8 32
vertex 106 -8 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 97 4 32
vertex 106 -8 81
vertex 97 4 81
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 122 4 32
vertex 113 16 32
vertex 125 25 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 122 4 32
vertex 125 25 32
vertex 134 13 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 122 4 63
vertex 134 13 63
vertex 125 25 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 122 4 63
vertex 125 25 63
vertex 113 16 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 122 4 32
vertex 134 13 32
vertex 134 13 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 122 4 32
vertex 134 13 63
vertex 122 4 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 134 13 32
vertex 125 25 32
vertex 125 25 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 134 13 32
vertex 125 25 63
vertex 134 13 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 125 25 32
vertex 113 16 32
vertex 113 16 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 125 25 32
vertex 113 16 63
vertex 125 25 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 113 16 32
vertex 122 4 32
vertex 122 4 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 113 16 32
vertex 122 4 63
vertex 113 16 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 138 16 32
vertex 129 28 32
vertex 141 37 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 138 16 32
vertex 141 37 32
vertex 150 25 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 138 16 63
vertex 150 25 63
vertex 141 37 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 138 16 63
vertex 141 37 63
vertex 129 28 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 138 16 32
vertex 150 25 32
vertex 150 25 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 138 16 32
vertex 150 25 63
vertex 138 16 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 150 25 32
vertex 141 37 32
vertex 141 37 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 150 25 32
vertex 141 37 63
vertex 150 25 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 141 37 32
vertex 129 28 32
vertex 129 28 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 141 37 32
vertex 129 28 63
vertex 141 37 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 129 28 32
vertex 138 16 32
vertex 138 16 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 129 28 32
vertex 138 16 63
vertex 129 28 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 28 32
vertex 145 40 32
vertex 157 49 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 28 32
vertex 157 49 32
vertex 166 37 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 28 63
vertex 166 37 63
vertex 157 49 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 28 63
vertex 157 49 63
vertex 145 40 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 154 28 32
vertex 166 37 32
vertex 166 37 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 154 28 32
vertex 166 37 63
vertex 154 28 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 166 37 32
vertex 157 49 32
vertex 157 49 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 166 37 32
vertex 157 49 63
vertex 166 37 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 157 49 32
vertex 145 40 32
vertex 145 40 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 157 49 32
vertex 145 40 63
vertex 157 49 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 145 40 32
vertex 154 28 32
vertex 154 28 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 145 40 32
vertex 154 28 63
vertex 145 40 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -90 -180 32
vertex -99 -168 32
vertex -87 -159 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -90 -180 32
vertex -87 -159 32
vertex -78 -171 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -90 -180 63
vertex -78 -171 63
vertex -87 -159 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -90 -180 63
vertex -87 -159 63
vertex -99 -168 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -90 -180 32
vertex -78 -171 32
vertex -78 -171 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -90 -180 32
vertex -78 -171 63
vertex -90 -180 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -78 -171 32
vertex -87 -159 32
vertex -87 -159 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -78 -171 32
vertex -87 -159 63
vertex -78 -171 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -87 -159 32
vertex -99 -168 32
vertex -99 -168 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -87 -159 32
vertex -99 -168 63
vertex -87 -159 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -99 -168 32
vertex -90 -180 32
vertex -90 -180 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -99 -168 32
vertex -90 -180 63
vertex -99 -168 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -74 -168 32
vertex -83 -156 32
vertex -71 -147 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -74 -168 32
vertex -71 -147 32
vertex -62 -159 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -74 -168 63
vertex -62 -159 63
vertex -71 -147 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -74 -168 63
vertex -71 -147 63
vertex -83 -156 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -74 -168 32
vertex -62 -159 32
vertex -62 -159 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -74 -168 32
vertex -62 -159 63
vertex -74 -168 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -62 -159 32
vertex -71 -147 32
vertex -71 -147 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -62 -159 32
vertex -71 -147 63
vertex -62 -159 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -71 -147 32
vertex -83 -156 32
vertex -83 -156 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -71 -147 32
vertex -83 -156 63
vertex -71 -147 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -83 -156 32
vertex -74 -168 32
vertex -74 -168 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -83 -156 32
vertex -74 -168 63
vertex -83 -156 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -58 -156 32
vertex -67 -144 32
vertex -55 -135 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -58 -156 32
vertex -55 -135 32
vertex -46 -147 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -58 -156 81
vertex -46 -147 81
vertex -55 -135 81
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -58 -156 81
vertex -55 -135 81
vertex -67 -144 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -58 -156 32
vertex -46 -147 32
vertex -46 -147 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -58 -156 32
vertex -46 -147 81
vertex -58 -156 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -46 -147 32
vertex -55 -135 32
vertex -55 -135 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -46 -147 32
vertex -55 -135 81
vertex -46 -147 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -55 -135 32
vertex -67 -144 32
vertex -67 -144 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -55 -135 32
vertex -67 -144 81
vertex -55 -135 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -67 -144 32
vertex -58 -156 32
vertex -58 -156 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -67 -144 32
vertex -58 -156 81
vertex -67 -144 81
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -42 -144 32
vertex -51 -132 32
vertex -39 -123 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -42 -144 32
vertex -39 -123 32
vertex -30 -135 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -42 -144 125
vertex -30 -135 125
vertex -39 -123 125
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -42 -144 125
vertex -39 -123 125
vertex -51 -132 125
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -42 -144 32
vertex -30 -135 32
vertex -30 -135 125
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -42 -144 32
vertex -30 -135 125
vertex -42 -144 125
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -30 -135 32
vertex -39 -123 32
vertex -39 -123 125
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -30 -135 32
vertex -39 -123 125
vertex -30 -135 125
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -39 -123 32
vertex -51 -132 32
vertex -51 -132 125
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -39 -123 32
vertex -51 -132 125
vertex -39 -123 125
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -51 -132 32
vertex -42 -144 32
vertex -42 -144 125
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -51 -132 32
vertex -42 -144 125
vertex -51 -132 125
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -26 -132 32
vertex -35 -120 32
vertex -23 -111 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -26 -132 32
vertex -23 -111 32
vertex -14 -123 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -26 -132 63
vertex -14 -123 63
vertex -23 -111 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -26 -132 63
vertex -23 -111 63
vertex -35 -120 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -26 -132 32
vertex -14 -123 32
vertex -14 -123 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -26 -132 32
vertex -14 -123 63
vertex -26 -132 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -14 -123 32
vertex -23 -111 32
vertex -23 -111 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -14 -123 32
vertex -23 -111 63
vertex -14 -123 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -23 -111 32
vertex -35 -120 32
vertex -35 -120 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -23 -111 32
vertex -35 -120 63
vertex -23 -111 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -35 -120 32
vertex -26 -132 32
vertex -26 -132 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -35 -120 32
vertex -26 -132 63
vertex -35 -120 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 -96 32
vertex 13 -84 32
vertex 25 -75 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 -96 32
vertex 25 -75 32
vertex 34 -87 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 -96 81
vertex 34 -87 81
vertex 25 -75 81
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 -96 81
vertex 25 -75 81
vertex 13 -84 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 22 -96 32
vertex 34 -87 32
vertex 34 -87 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 22 -96 32
vertex 34 -87 81
vertex 22 -96 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 34 -87 32
vertex 25 -75 32
vertex 25 -75 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 34 -87 32
vertex 25 -75 81
vertex 34 -87 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 25 -75 32
vertex 13 -84 32
vertex 13 -84 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 25 -75 32
vertex 13 -84 81
vertex 25 -75 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 13 -84 32
vertex 22 -96 32
vertex 22 -96 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 13 -84 32
vertex 22 -96 81
vertex 13 -84 81
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 38 -84 32
vertex 29 -72 32
vertex 41 -63 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 38 -84 32
vertex 41 -63 32
vertex 50 -75 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 38 -84 63
vertex 50 -75 63
vertex 41 -63 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 38 -84 63
vertex 41 -63 63
vertex 29 -72 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 38 -84 32
vertex 50 -75 32
vertex 50 -75 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 38 -84 32
vertex 50 -75 63
vertex 38 -84 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 50 -75 32
vertex 41 -63 32
vertex 41 -63 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 50 -75 32
vertex 41 -63 63
vertex 50 -75 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 41 -63 32
vertex 29 -72 32
vertex 29 -72 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 41 -63 32
vertex 29 -72 63
vertex 41 -63 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 29 -72 32
vertex 38 -84 32
vertex 38 -84 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 29 -72 32
vertex 38 -84 63
vertex 29 -72 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 54 -72 32
vertex 45 -60 32
vertex 57 -51 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 54 -72 32
vertex 57 -51 32
vertex 66 -63 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 54 -72 125
vertex 66 -63 125
vertex 57 -51 125
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 54 -72 125
vertex 57 -51 125
vertex 45 -60 125
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 54 -72 32
vertex 66 -63 32
vertex 66 -63 125
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 54 -72 32
vertex 66 -63 125
vertex 54 -72 125
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 66 -63 32
vertex 57 -51 32
vertex 57 -51 125
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 66 -63 32
vertex 57 -51 125
vertex 66 -63 125
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 57 -51 32
vertex 45 -60 32
vertex 45 -60 125
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 57 -51 32
vertex 45 -60 125
vertex 57 -51 125
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 45 -60 32
vertex 54 -72 32
vertex 54 -72 125
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 45 -60 32
vertex 54 -72 125
vertex 45 -60 125
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 86 -48 32
vertex 77 -36 32
vertex 89 -27 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 86 -48 32
vertex 89 -27 32
vertex 98 -39 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -48 63
vertex 98 -39 63
vertex 89 -27 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -48 63
vertex 89 -27 63
vertex 77 -36 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 86 -48 32
vertex 98 -39 32
vertex 98 -39 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 86 -48 32
vertex 98 -39 63
vertex 86 -48 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 98 -39 32
vertex 89 -27 32
vertex 89 -27 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 98 -39 32
vertex 89 -27 63
vertex 98 -39 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 89 -27 32
vertex 77 -36 32
vertex 77 -36 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 89 -27 32
vertex 77 -36 63
vertex 89 -27 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 77 -36 32
vertex 86 -48 32
vertex 86 -48 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 77 -36 32
vertex 86 -48 63
vertex 77 -36 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 102 -36 32
vertex 93 -24 32
vertex 105 -15 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 102 -36 32
vertex 105 -15 32
vertex 114 -27 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 102 -36 125
vertex 114 -27 125
vertex 105 -15 125
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 102 -36 125
vertex 105 -15 125
vertex 93 -24 125
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 102 -36 32
vertex 114 -27 32
vertex 114 -27 125
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 102 -36 32
vertex 114 -27 125
vertex 102 -36 125
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 114 -27 32
vertex 105 -15 32
vertex 105 -15 125
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 114 -27 32
vertex 105 -15 125
vertex 114 -27 125
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 105 -15 32
vertex 93 -24 32
vertex 93 -24 125
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 105 -15 32
vertex 93 -24 125
vertex 105 -15 125
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 93 -24 32
vertex 102 -36 32
vertex 102 -36 125
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 93 -24 32
vertex 102 -36 125
vertex 93 -24 125
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 134 -12 32
vertex 125 0 32
vertex 137 9 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 134 -12 32
vertex 137 9 32
vertex 146 -3 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 134 -12 94
vertex 146 -3 94
vertex 137 9 94
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 134 -12 94
vertex 137 9 94
vertex 125 0 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 134 -12 32
vertex 146 -3 32
vertex 146 -3 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 134 -12 32
vertex 146 -3 94
vertex 134 -12 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 146 -3 32
vertex 137 9 32
vertex 137 9 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 146 -3 32
vertex 137 9 94
vertex 146 -3 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 137 9 32
vertex 125 0 32
vertex 125 0 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 137 9 32
vertex 125 0 94
vertex 137 9 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 125 0 32
vertex 134 -12 32
vertex 134 -12 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 125 0 32
vertex 134 -12 94
vertex 125 0 94
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 150 0 32
vertex 141 12 32
vertex 153 21 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 150 0 32
vertex 153 21 32
vertex 162 9 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 0 63
vertex 162 9 63
vertex 153 21 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 0 63
vertex 153 21 63
vertex 141 12 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 150 0 32
vertex 162 9 32
vertex 162 9 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 150 0 32
vertex 162 9 63
vertex 150 0 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 162 9 32
vertex 153 21 32
vertex 153 21 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 162 9 32
vertex 153 21 63
vertex 162 9 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 153 21 32
vertex 141 12 32
vertex 141 12 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 153 21 32
vertex 141 12 63
vertex 153 21 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 141 12 32
vertex 150 0 32
vertex 150 0 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 141 12 32
vertex 150 0 63
vertex 141 12 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 182 24 32
vertex 173 36 32
vertex 185 45 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 182 24 32
vertex 185 45 32
vertex 194 33 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 182 24 81
vertex 194 33 81
vertex 185 45 81
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 182 24 81
vertex 185 45 81
vertex 173 36 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 182 24 32
vertex 194 33 32
vertex 194 33 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 182 24 32
vertex 194 33 81
vertex 182 24 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 194 33 32
vertex 185 45 32
vertex 185 45 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 194 33 32
vertex 185 45 81
vertex 194 33 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 185 45 32
vertex 173 36 32
vertex 173 36 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 185 45 32
vertex 173 36 81
vertex 185 45 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 173 36 32
vertex 182 24 32
vertex 182 24 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 173 36 32
vertex 182 24 81
vertex 173 36 81
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -94 -208 32
vertex -103 -196 32
vertex -91 -187 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -94 -208 32
vertex -91 -187 32
vertex -82 -199 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -94 -208 63
vertex -82 -199 63
vertex -91 -187 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -94 -208 63
vertex -91 -187 63
vertex -103 -196 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -94 -208 32
vertex -82 -199 32
vertex -82 -199 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -94 -208 32
vertex -82 -199 63
vertex -94 -208 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -82 -199 32
vertex -91 -187 32
vertex -91 -187 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -82 -199 32
vertex -91 -187 63
vertex -82 -199 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -91 -187 32
vertex -103 -196 32
vertex -103 -196 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -91 -187 32
vertex -103 -196 63
vertex -91 -187 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -103 -196 32
vertex -94 -208 32
vertex -94 -208 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -103 -196 32
vertex -94 -208 63
vertex -103 -196 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -62 -184 32
vertex -71 -172 32
vertex -59 -163 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -62 -184 32
vertex -59 -163 32
vertex -50 -175 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -62 -184 63
vertex -50 -175 63
vertex -59 -163 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -62 -184 63
vertex -59 -163 63
vertex -71 -172 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -62 -184 32
vertex -50 -175 32
vertex -50 -175 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -62 -184 32
vertex -50 -175 63
vertex -62 -184 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -50 -175 32
vertex -59 -163 32
vertex -59 -163 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -50 -175 32
vertex -59 -163 63
vertex -50 -175 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -59 -163 32
vertex -71 -172 32
vertex -71 -172 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -59 -163 32
vertex -71 -172 63
vertex -59 -163 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -71 -172 32
vertex -62 -184 32
vertex -62 -184 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -71 -172 32
vertex -62 -184 63
vertex -71 -172 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -30 -160 32
vertex -39 -148 32
vertex -27 -139 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -30 -160 32
vertex -27 -139 32
vertex -18 -151 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -30 -160 81
vertex -18 -151 81
vertex -27 -139 81
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -30 -160 81
vertex -27 -139 81
vertex -39 -148 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -30 -160 32
vertex -18 -151 32
vertex -18 -151 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -30 -160 32
vertex -18 -151 81
vertex -30 -160 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -18 -151 32
vertex -27 -139 32
vertex -27 -139 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -18 -151 32
vertex -27 -139 81
vertex -18 -151 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -27 -139 32
vertex -39 -148 32
vertex -39 -148 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -27 -139 32
vertex -39 -148 81
vertex -27 -139 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -39 -148 32
vertex -30 -160 32
vertex -30 -160 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -39 -148 32
vertex -30 -160 81
vertex -39 -148 81
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -14 -148 32
vertex -23 -136 32
vertex -11 -127 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -14 -148 32
vertex -11 -127 32
vertex -2 -139 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 -148 119
vertex -2 -139 119
vertex -11 -127 119
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -14 -148 119
vertex -11 -127 119
vertex -23 -136 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -14 -148 32
vertex -2 -139 32
vertex -2 -139 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -14 -148 32
vertex -2 -139 119
vertex -14 -148 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -2 -139 32
vertex -11 -127 32
vertex -11 -127 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -2 -139 32
vertex -11 -127 119
vertex -2 -139 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -11 -127 32
vertex -23 -136 32
vertex -23 -136 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -11 -127 32
vertex -23 -136 119
vertex -11 -127 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -23 -136 32
vertex -14 -148 32
vertex -14 -148 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -23 -136 32
vertex -14 -148 119
vertex -23 -136 119
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 -136 32
vertex -7 -124 32
vertex 5 -115 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 2 -136 32
vertex 5 -115 32
vertex 14 -127 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -136 63
vertex 14 -127 63
vertex 5 -115 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 2 -136 63
vertex 5 -115 63
vertex -7 -124 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 2 -136 32
vertex 14 -127 32
vertex 14 -127 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 2 -136 32
vertex 14 -127 63
vertex 2 -136 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 14 -127 32
vertex 5 -115 32
vertex 5 -115 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 14 -127 32
vertex 5 -115 63
vertex 14 -127 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 5 -115 32
vertex -7 -124 32
vertex -7 -124 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 5 -115 32
vertex -7 -124 63
vertex 5 -115 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -7 -124 32
vertex 2 -136 32
vertex 2 -136 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -7 -124 32
vertex 2 -136 63
vertex -7 -124 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18 -124 32
vertex 9 -112 32
vertex 21 -103 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18 -124 32
vertex 21 -103 32
vertex 30 -115 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18 -124 81
vertex 30 -115 81
vertex 21 -103 81
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18 -124 81
vertex 21 -103 81
vertex 9 -112 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 18 -124 32
vertex 30 -115 32
vertex 30 -115 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 18 -124 32
vertex 30 -115 81
vertex 18 -124 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 30 -115 32
vertex 21 -103 32
vertex 21 -103 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 30 -115 32
vertex 21 -103 81
vertex 30 -115 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 21 -103 32
vertex 9 -112 32
vertex 9 -112 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 21 -103 32
vertex 9 -112 81
vertex 21 -103 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 9 -112 32
vertex 18 -124 32
vertex 18 -124 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 9 -112 32
vertex 18 -124 81
vertex 9 -112 81
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 50 -100 32
vertex 41 -88 32
vertex 53 -79 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 50 -100 32
vertex 53 -79 32
vertex 62 -91 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -100 63
vertex 62 -91 63
vertex 53 -79 63
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 50 -100 63
vertex 53 -79 63
vertex 41 -88 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 50 -100 32
vertex 62 -91 32
vertex 62 -91 63
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 50 -100 32
vertex 62 -91 63
vertex 50 -100 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 62 -91 32
vertex 53 -79 32
vertex 53 -79 63
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 62 -91 32
vertex 53 -79 63
vertex 62 -91 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 53 -79 32
vertex 41 -88 32
vertex 41 -88 63
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 53 -79 32
vertex 41 -88 63
vertex 53 -79 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 41 -88 32
vertex 50 -100 32
vertex 50 -100 63
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 41 -88 32
vertex 50 -100 63
vertex 41 -88 63
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 178 -4 32
vertex 169 8 32
vertex 181 17 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 178 -4 32
vertex 181 17 32
vertex 190 5 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 178 -4 119
vertex 190 5 119
vertex 181 17 119
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 178 -4 119
vertex 181 17 119
vertex 169 8 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 178 -4 32
vertex 190 5 32
vertex 190 5 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 178 -4 32
vertex 190 5 119
vertex 178 -4 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 190 5 32
vertex 181 17 32
vertex 181 17 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 190 5 32
vertex 181 17 119
vertex 190 5 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 181 17 32
vertex 169 8 32
vertex 169 8 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 181 17 32
vertex 169 8 119
vertex 181 17 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 169 8 32
vertex 178 -4 32
vertex 178 -4 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 169 8 32
vertex 178 -4 119
vertex 169 8 119
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 194 8 32
vertex 185 20 32
vertex 197 29 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 194 8 32
vertex 197 29 32
vertex 206 17 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 194 8 139
vertex 206 17 139
vertex 197 29 139
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 194 8 139
vertex 197 29 139
vertex 185 20 139
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 194 8 32
vertex 206 17 32
vertex 206 17 139
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 194 8 32
vertex 206 17 139
vertex 194 8 139
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 206 17 32
vertex 197 29 32
vertex 197 29 139
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 206 17 32
vertex 197 29 139
vertex 206 17 139
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 197 29 32
vertex 185 20 32
vertex 185 20 139
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 197 29 32
vertex 185 20 139
vertex 197 29 139
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 185 20 32
vertex 194 8 32
vertex 194 8 139
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 185 20 32
vertex 194 8 139
vertex 185 20 139
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -34 -188 32
vertex -43 -176 32
vertex -31 -167 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -34 -188 32
vertex -31 -167 32
vertex -22 -179 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -34 -188 94
vertex -22 -179 94
vertex -31 -167 94
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -34 -188 94
vertex -31 -167 94
vertex -43 -176 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -34 -188 32
vertex -22 -179 32
vertex -22 -179 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -34 -188 32
vertex -22 -179 94
vertex -34 -188 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -22 -179 32
vertex -31 -167 32
vertex -31 -167 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -22 -179 32
vertex -31 -167 94
vertex -22 -179 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -31 -167 32
vertex -43 -176 32
vertex -43 -176 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -31 -167 32
vertex -43 -176 94
vertex -31 -167 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -43 -176 32
vertex -34 -188 32
vertex -34 -188 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -43 -176 32
vertex -34 -188 94
vertex -43 -176 94
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -18 -176 32
vertex -27 -164 32
vertex -15 -155 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -18 -176 32
vertex -15 -155 32
vertex -6 -167 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -18 -176 94
vertex -6 -167 94
vertex -15 -155 94
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -18 -176 94
vertex -15 -155 94
vertex -27 -164 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -18 -176 32
vertex -6 -167 32
vertex -6 -167 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -18 -176 32
vertex -6 -167 94
vertex -18 -176 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -6 -167 32
vertex -15 -155 32
vertex -15 -155 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -6 -167 32
vertex -15 -155 94
vertex -6 -167 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -15 -155 32
vertex -27 -164 32
vertex -27 -164 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -15 -155 32
vertex -27 -164 94
vertex -15 -155 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -27 -164 32
vertex -18 -176 32
vertex -18 -176 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -27 -164 32
vertex -18 -176 94
vertex -27 -164 94
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 78 -104 32
vertex 69 -92 32
vertex 81 -83 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 78 -104 32
vertex 81 -83 32
vertex 90 -95 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 78 -104 119
vertex 90 -95 119
vertex 81 -83 119
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 78 -104 119
vertex 81 -83 119
vertex 69 -92 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 78 -104 32
vertex 90 -95 32
vertex 90 -95 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 78 -104 32
vertex 90 -95 119
vertex 78 -104 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 90 -95 32
vertex 81 -83 32
vertex 81 -83 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 90 -95 32
vertex 81 -83 119
vertex 90 -95 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 81 -83 32
vertex 69 -92 32
vertex 69 -92 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 81 -83 32
vertex 69 -92 119
vertex 81 -83 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 69 -92 32
vertex 78 -104 32
vertex 78 -104 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 69 -92 32
vertex 78 -104 119
vertex 69 -92 119
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 94 -92 32
vertex 85 -80 32
vertex 97 -71 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 94 -92 32
vertex 97 -71 32
vertex 106 -83 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -92 112
vertex 106 -83 112
vertex 97 -71 112
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 94 -92 112
vertex 97 -71 112
vertex 85 -80 112
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 94 -92 32
vertex 106 -83 32
vertex 106 -83 112
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 94 -92 32
vertex 106 -83 112
vertex 94 -92 112
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 106 -83 32
vertex 97 -71 32
vertex 97 -71 112
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 106 -83 32
vertex 97 -71 112
vertex 106 -83 112
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 97 -71 32
vertex 85 -80 32
vertex 85 -80 112
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 97 -71 32
vertex 85 -80 112
vertex 97 -71 112
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 85 -80 32
vertex 94 -92 32
vertex 94 -92 112
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 85 -80 32
vertex 94 -92 112
vertex 85 -80 112
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 190 -20 32
vertex 181 -8 32
vertex 193 1 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 190 -20 32
vertex 193 1 32
vertex 202 -11 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 190 -20 153
vertex 202 -11 153
vertex 193 1 153
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 190 -20 153
vertex 193 1 153
vertex 181 -8 153
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 190 -20 32
vertex 202 -11 32
vertex 202 -11 153
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 190 -20 32
vertex 202 -11 153
vertex 190 -20 153
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 202 -11 32
vertex 193 1 32
vertex 193 1 153
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 202 -11 32
vertex 193 1 153
vertex 202 -11 153
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 193 1 32
vertex 181 -8 32
vertex 181 -8 153
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 193 1 32
vertex 181 -8 153
vertex 193 1 153
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 181 -8 32
vertex 190 -20 32
vertex 190 -20 153
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 181 -8 32
vertex 190 -20 153
vertex 181 -8 153
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 206 -8 32
vertex 197 4 32
vertex 209 13 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 206 -8 32
vertex 209 13 32
vertex 218 1 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 206 -8 112
vertex 218 1 112
vertex 209 13 112
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 206 -8 112
vertex 209 13 112
vertex 197 4 112
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 206 -8 32
vertex 218 1 32
vertex 218 1 112
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 206 -8 32
vertex 218 1 112
vertex 206 -8 112
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 218 1 32
vertex 209 13 32
vertex 209 13 112
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 218 1 32
vertex 209 13 112
vertex 218 1 112
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 209 13 32
vertex 197 4 32
vertex 197 4 112
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 209 13 32
vertex 197 4 112
vertex 209 13 112
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 197 4 32
vertex 206 -8 32
vertex 206 -8 112
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 197 4 32
vertex 206 -8 112
vertex 197 4 112
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 222 4 32
vertex 213 16 32
vertex 225 25 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 222 4 32
vertex 225 25 32
vertex 234 13 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 222 4 150
vertex 234 13 150
vertex 225 25 150
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 222 4 150
vertex 225 25 150
vertex 213 16 150
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 222 4 32
vertex 234 13 32
vertex 234 13 150
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 222 4 32
vertex 234 13 150
vertex 222 4 150
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 234 13 32
vertex 225 25 32
vertex 225 25 150
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 234 13 32
vertex 225 25 150
vertex 234 13 150
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 225 25 32
vertex 213 16 32
vertex 213 16 150
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 225 25 32
vertex 213 16 150
vertex 225 25 150
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 213 16 32
vertex 222 4 32
vertex 222 4 150
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 213 16 32
vertex 222 4 150
vertex 213 16 150
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -70 -240 32
vertex -79 -228 32
vertex -67 -219 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -70 -240 32
vertex -67 -219 32
vertex -58 -231 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -70 -240 130
vertex -58 -231 130
vertex -67 -219 130
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -70 -240 130
vertex -67 -219 130
vertex -79 -228 130
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -70 -240 32
vertex -58 -231 32
vertex -58 -231 130
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -70 -240 32
vertex -58 -231 130
vertex -70 -240 130
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -58 -231 32
vertex -67 -219 32
vertex -67 -219 130
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -58 -231 32
vertex -67 -219 130
vertex -58 -231 130
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -67 -219 32
vertex -79 -228 32
vertex -79 -228 130
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -67 -219 32
vertex -79 -228 130
vertex -67 -219 130
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -79 -228 32
vertex -70 -240 32
vertex -70 -240 130
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -79 -228 32
vertex -70 -240 130
vertex -79 -228 130
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -54 -228 32
vertex -63 -216 32
vertex -51 -207 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -54 -228 32
vertex -51 -207 32
vertex -42 -219 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -54 -228 94
vertex -42 -219 94
vertex -51 -207 94
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -54 -228 94
vertex -51 -207 94
vertex -63 -216 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -54 -228 32
vertex -42 -219 32
vertex -42 -219 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -54 -228 32
vertex -42 -219 94
vertex -54 -228 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -42 -219 32
vertex -51 -207 32
vertex -51 -207 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -42 -219 32
vertex -51 -207 94
vertex -42 -219 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -51 -207 32
vertex -63 -216 32
vertex -63 -216 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -51 -207 32
vertex -63 -216 94
vertex -51 -207 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -63 -216 32
vertex -54 -228 32
vertex -54 -228 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -63 -216 32
vertex -54 -228 94
vertex -63 -216 94
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -38 -216 32
vertex -47 -204 32
vertex -35 -195 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -38 -216 32
vertex -35 -195 32
vertex -26 -207 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -38 -216 112
vertex -26 -207 112
vertex -35 -195 112
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -38 -216 112
vertex -35 -195 112
vertex -47 -204 112
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -38 -216 32
vertex -26 -207 32
vertex -26 -207 112
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -38 -216 32
vertex -26 -207 112
vertex -38 -216 112
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -26 -207 32
vertex -35 -195 32
vertex -35 -195 112
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -26 -207 32
vertex -35 -195 112
vertex -26 -207 112
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -35 -195 32
vertex -47 -204 32
vertex -47 -204 112
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -35 -195 32
vertex -47 -204 112
vertex -35 -195 112
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -47 -204 32
vertex -38 -216 32
vertex -38 -216 112
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -47 -204 32
vertex -38 -216 112
vertex -47 -204 112
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -22 -204 32
vertex -31 -192 32
vertex -19 -183 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -22 -204 32
vertex -19 -183 32
vertex -10 -195 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -22 -204 130
vertex -10 -195 130
vertex -19 -183 130
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -22 -204 130
vertex -19 -183 130
vertex -31 -192 130
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -22 -204 32
vertex -10 -195 32
vertex -10 -195 130
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -22 -204 32
vertex -10 -195 130
vertex -22 -204 130
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -10 -195 32
vertex -19 -183 32
vertex -19 -183 130
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -10 -195 32
vertex -19 -183 130
vertex -10 -195 130
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -19 -183 32
vertex -31 -192 32
vertex -31 -192 130
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -19 -183 32
vertex -31 -192 130
vertex -19 -183 130
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -31 -192 32
vertex -22 -204 32
vertex -22 -204 130
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -31 -192 32
vertex -22 -204 130
vertex -31 -192 130
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6 -192 32
vertex -15 -180 32
vertex -3 -171 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -6 -192 32
vertex -3 -171 32
vertex 6 -183 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -6 -192 156
vertex 6 -183 156
vertex -3 -171 156
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -6 -192 156
vertex -3 -171 156
vertex -15 -180 156
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -6 -192 32
vertex 6 -183 32
vertex 6 -183 156
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -6 -192 32
vertex 6 -183 156
vertex -6 -192 156
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 6 -183 32
vertex -3 -171 32
vertex -3 -171 156
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 6 -183 32
vertex -3 -171 156
vertex 6 -183 156
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -3 -171 32
vertex -15 -180 32
vertex -15 -180 156
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -3 -171 32
vertex -15 -180 156
vertex -3 -171 156
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -15 -180 32
vertex -6 -192 32
vertex -6 -192 156
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -15 -180 32
vertex -6 -192 156
vertex -15 -180 156
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 -180 32
vertex 1 -168 32
vertex 13 -159 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 10 -180 32
vertex 13 -159 32
vertex 22 -171 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 -180 139
vertex 22 -171 139
vertex 13 -159 139
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 10 -180 139
vertex 13 -159 139
vertex 1 -168 139
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 10 -180 32
vertex 22 -171 32
vertex 22 -171 139
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 10 -180 32
vertex 22 -171 139
vertex 10 -180 139
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 22 -171 32
vertex 13 -159 32
vertex 13 -159 139
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 22 -171 32
vertex 13 -159 139
vertex 22 -171 139
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 13 -159 32
vertex 1 -168 32
vertex 1 -168 139
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 13 -159 32
vertex 1 -168 139
vertex 13 -159 139
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 1 -168 32
vertex 10 -180 32
vertex 10 -180 139
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 1 -168 32
vertex 10 -180 139
vertex 1 -168 139
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 26 -168 32
vertex 17 -156 32
vertex 29 -147 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 26 -168 32
vertex 29 -147 32
vertex 38 -159 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 26 -168 161
vertex 38 -159 161
vertex 29 -147 161
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 26 -168 161
vertex 29 -147 161
vertex 17 -156 161
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 26 -168 32
vertex 38 -159 32
vertex 38 -159 161
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 26 -168 32
vertex 38 -159 161
vertex 26 -168 161
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 38 -159 32
vertex 29 -147 32
vertex 29 -147 161
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 38 -159 32
vertex 29 -147 161
vertex 38 -159 161
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 29 -147 32
vertex 17 -156 32
vertex 17 -156 161
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 29 -147 32
vertex 17 -156 161
vertex 29 -147 161
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 17 -156 32
vertex 26 -168 32
vertex 26 -168 161
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 17 -156 32
vertex 26 -168 161
vertex 17 -156 161
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 42 -156 32
vertex 33 -144 32
vertex 45 -135 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 42 -156 32
vertex 45 -135 32
vertex 54 -147 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 42 -156 104
vertex 54 -147 104
vertex 45 -135 104
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 42 -156 104
vertex 45 -135 104
vertex 33 -144 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 42 -156 32
vertex 54 -147 32
vertex 54 -147 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 42 -156 32
vertex 54 -147 104
vertex 42 -156 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 54 -147 32
vertex 45 -135 32
vertex 45 -135 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 54 -147 32
vertex 45 -135 104
vertex 54 -147 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 45 -135 32
vertex 33 -144 32
vertex 33 -144 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 45 -135 32
vertex 33 -144 104
vertex 45 -135 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 33 -144 32
vertex 42 -156 32
vertex 42 -156 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 33 -144 32
vertex 42 -156 104
vertex 33 -144 104
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 58 -144 32
vertex 49 -132 32
vertex 61 -123 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 58 -144 32
vertex 61 -123 32
vertex 70 -135 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 58 -144 147
vertex 70 -135 147
vertex 61 -123 147
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 58 -144 147
vertex 61 -123 147
vertex 49 -132 147
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 58 -144 32
vertex 70 -135 32
vertex 70 -135 147
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 58 -144 32
vertex 70 -135 147
vertex 58 -144 147
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 70 -135 32
vertex 61 -123 32
vertex 61 -123 147
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 70 -135 32
vertex 61 -123 147
vertex 70 -135 147
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 61 -123 32
vertex 49 -132 32
vertex 49 -132 147
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 61 -123 32
vertex 49 -132 147
vertex 61 -123 147
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 49 -132 32
vertex 58 -144 32
vertex 58 -144 147
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 49 -132 32
vertex 58 -144 147
vertex 49 -132 147
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 74 -132 32
vertex 65 -120 32
vertex 77 -111 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 74 -132 32
vertex 77 -111 32
vertex 86 -123 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 74 -132 147
vertex 86 -123 147
vertex 77 -111 147
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 74 -132 147
vertex 77 -111 147
vertex 65 -120 147
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 74 -132 32
vertex 86 -123 32
vertex 86 -123 147
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 74 -132 32
vertex 86 -123 147
vertex 74 -132 147
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 86 -123 32
vertex 77 -111 32
vertex 77 -111 147
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 86 -123 32
vertex 77 -111 147
vertex 86 -123 147
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 77 -111 32
vertex 65 -120 32
vertex 65 -120 147
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 77 -111 32
vertex 65 -120 147
vertex 77 -111 147
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 65 -120 32
vertex 74 -132 32
vertex 74 -132 147
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 65 -120 32
vertex 74 -132 147
vertex 65 -120 147
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 90 -120 32
vertex 81 -108 32
vertex 93 -99 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 90 -120 32
vertex 93 -99 32
vertex 102 -111 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 90 -120 135
vertex 102 -111 135
vertex 93 -99 135
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 90 -120 135
vertex 93 -99 135
vertex 81 -108 135
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 90 -120 32
vertex 102 -111 32
vertex 102 -111 135
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 90 -120 32
vertex 102 -111 135
vertex 90 -120 135
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 102 -111 32
vertex 93 -99 32
vertex 93 -99 135
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 102 -111 32
vertex 93 -99 135
vertex 102 -111 135
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 93 -99 32
vertex 81 -108 32
vertex 81 -108 135
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 93 -99 32
vertex 81 -108 135
vertex 93 -99 135
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 81 -108 32
vertex 90 -120 32
vertex 90 -120 135
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 81 -108 32
vertex 90 -120 135
vertex 81 -108 135
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 106 -108 32
vertex 97 -96 32
vertex 109 -87 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 106 -108 32
vertex 109 -87 32
vertex 118 -99 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 106 -108 119
vertex 118 -99 119
vertex 109 -87 119
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 106 -108 119
vertex 109 -87 119
vertex 97 -96 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 106 -108 32
vertex 118 -99 32
vertex 118 -99 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 106 -108 32
vertex 118 -99 119
vertex 106 -108 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 118 -99 32
vertex 109 -87 32
vertex 109 -87 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 118 -99 32
vertex 109 -87 119
vertex 118 -99 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 109 -87 32
vertex 97 -96 32
vertex 97 -96 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 109 -87 32
vertex 97 -96 119
vertex 109 -87 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 97 -96 32
vertex 106 -108 32
vertex 106 -108 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 97 -96 32
vertex 106 -108 119
vertex 97 -96 119
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 122 -96 32
vertex 113 -84 32
vertex 125 -75 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 122 -96 32
vertex 125 -75 32
vertex 134 -87 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 122 -96 112
vertex 134 -87 112
vertex 125 -75 112
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 122 -96 112
vertex 125 -75 112
vertex 113 -84 112
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 122 -96 32
vertex 134 -87 32
vertex 134 -87 112
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 122 -96 32
vertex 134 -87 112
vertex 122 -96 112
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 134 -87 32
vertex 125 -75 32
vertex 125 -75 112
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 134 -87 32
vertex 125 -75 112
vertex 134 -87 112
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 125 -75 32
vertex 113 -84 32
vertex 113 -84 112
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 125 -75 32
vertex 113 -84 112
vertex 125 -75 112
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 113 -84 32
vertex 122 -96 32
vertex 122 -96 112
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 113 -84 32
vertex 122 -96 112
vertex 113 -84 112
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 138 -84 32
vertex 129 -72 32
vertex 141 -63 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 138 -84 32
vertex 141 -63 32
vertex 150 -75 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 138 -84 130
vertex 150 -75 130
vertex 141 -63 130
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 138 -84 130
vertex 141 -63 130
vertex 129 -72 130
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 138 -84 32
vertex 150 -75 32
vertex 150 -75 130
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 138 -84 32
vertex 150 -75 130
vertex 138 -84 130
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 150 -75 32
vertex 141 -63 32
vertex 141 -63 130
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 150 -75 32
vertex 141 -63 130
vertex 150 -75 130
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 141 -63 32
vertex 129 -72 32
vertex 129 -72 130
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 141 -63 32
vertex 129 -72 130
vertex 141 -63 130
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 129 -72 32
vertex 138 -84 32
vertex 138 -84 130
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 129 -72 32
vertex 138 -84 130
vertex 129 -72 130
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 -72 32
vertex 145 -60 32
vertex 157 -51 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 154 -72 32
vertex 157 -51 32
vertex 166 -63 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 -72 94
vertex 166 -63 94
vertex 157 -51 94
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 154 -72 94
vertex 157 -51 94
vertex 145 -60 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 154 -72 32
vertex 166 -63 32
vertex 166 -63 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 154 -72 32
vertex 166 -63 94
vertex 154 -72 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 166 -63 32
vertex 157 -51 32
vertex 157 -51 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 166 -63 32
vertex 157 -51 94
vertex 166 -63 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 157 -51 32
vertex 145 -60 32
vertex 145 -60 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 157 -51 32
vertex 145 -60 94
vertex 157 -51 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 145 -60 32
vertex 154 -72 32
vertex 154 -72 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 145 -60 32
vertex 154 -72 94
vertex 145 -60 94
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 170 -60 32
vertex 161 -48 32
vertex 173 -39 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 170 -60 32
vertex 173 -39 32
vertex 182 -51 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 170 -60 119
vertex 182 -51 119
vertex 173 -39 119
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 170 -60 119
vertex 173 -39 119
vertex 161 -48 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 170 -60 32
vertex 182 -51 32
vertex 182 -51 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 170 -60 32
vertex 182 -51 119
vertex 170 -60 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 182 -51 32
vertex 173 -39 32
vertex 173 -39 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 182 -51 32
vertex 173 -39 119
vertex 182 -51 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 173 -39 32
vertex 161 -48 32
vertex 161 -48 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 173 -39 32
vertex 161 -48 119
vertex 173 -39 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 161 -48 32
vertex 170 -60 32
vertex 170 -60 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 161 -48 32
vertex 170 -60 119
vertex 161 -48 119
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 202 -36 32
vertex 193 -24 32
vertex 205 -15 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 202 -36 32
vertex 205 -15 32
vertex 214 -27 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 202 -36 125
vertex 214 -27 125
vertex 205 -15 125
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 202 -36 125
vertex 205 -15 125
vertex 193 -24 125
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 202 -36 32
vertex 214 -27 32
vertex 214 -27 125
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 202 -36 32
vertex 214 -27 125
vertex 202 -36 125
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 214 -27 32
vertex 205 -15 32
vertex 205 -15 125
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 214 -27 32
vertex 205 -15 125
vertex 214 -27 125
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 205 -15 32
vertex 193 -24 32
vertex 193 -24 125
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 205 -15 32
vertex 193 -24 125
vertex 205 -15 125
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 193 -24 32
vertex 202 -36 32
vertex 202 -36 125
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 193 -24 32
vertex 202 -36 125
vertex 193 -24 125
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 218 -24 32
vertex 209 -12 32
vertex 221 -3 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 218 -24 32
vertex 221 -3 32
vertex 230 -15 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 218 -24 187
vertex 230 -15 187
vertex 221 -3 187
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 218 -24 187
vertex 221 -3 187
vertex 209 -12 187
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 218 -24 32
vertex 230 -15 32
vertex 230 -15 187
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 218 -24 32
vertex 230 -15 187
vertex 218 -24 187
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 230 -15 32
vertex 221 -3 32
vertex 221 -3 187
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 230 -15 32
vertex 221 -3 187
vertex 230 -15 187
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 221 -3 32
vertex 209 -12 32
vertex 209 -12 187
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 221 -3 32
vertex 209 -12 187
vertex 221 -3 187
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 209 -12 32
vertex 218 -24 32
vertex 218 -24 187
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 209 -12 32
vertex 218 -24 187
vertex 209 -12 187
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 234 -12 32
vertex 225 0 32
vertex 237 9 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 234 -12 32
vertex 237 9 32
vertex 246 -3 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 234 -12 181
vertex 246 -3 181
vertex 237 9 181
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 234 -12 181
vertex 237 9 181
vertex 225 0 181
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 234 -12 32
vertex 246 -3 32
vertex 246 -3 181
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 234 -12 32
vertex 246 -3 181
vertex 234 -12 181
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 246 -3 32
vertex 237 9 32
vertex 237 9 181
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 246 -3 32
vertex 237 9 181
vertex 246 -3 181
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 237 9 32
vertex 225 0 32
vertex 225 0 181
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 237 9 32
vertex 225 0 181
vertex 237 9 181
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 225 0 32
vertex 234 -12 32
vertex 234 -12 181
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 225 0 32
vertex 234 -12 181
vertex 225 0 181
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -58 -256 32
vertex -67 -244 32
vertex -55 -235 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -58 -256 32
vertex -55 -235 32
vertex -46 -247 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -58 -256 135
vertex -46 -247 135
vertex -55 -235 135
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -58 -256 135
vertex -55 -235 135
vertex -67 -244 135
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -58 -256 32
vertex -46 -247 32
vertex -46 -247 135
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -58 -256 32
vertex -46 -247 135
vertex -58 -256 135
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -46 -247 32
vertex -55 -235 32
vertex -55 -235 135
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -46 -247 32
vertex -55 -235 135
vertex -46 -247 135
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -55 -235 32
vertex -67 -244 32
vertex -67 -244 135
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -55 -235 32
vertex -67 -244 135
vertex -55 -235 135
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -67 -244 32
vertex -58 -256 32
vertex -58 -256 135
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -67 -244 32
vertex -58 -256 135
vertex -67 -244 135
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -42 -244 32
vertex -51 -232 32
vertex -39 -223 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -42 -244 32
vertex -39 -223 32
vertex -30 -235 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -42 -244 119
vertex -30 -235 119
vertex -39 -223 119
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -42 -244 119
vertex -39 -223 119
vertex -51 -232 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -42 -244 32
vertex -30 -235 32
vertex -30 -235 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -42 -244 32
vertex -30 -235 119
vertex -42 -244 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -30 -235 32
vertex -39 -223 32
vertex -39 -223 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -30 -235 32
vertex -39 -223 119
vertex -30 -235 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -39 -223 32
vertex -51 -232 32
vertex -51 -232 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -39 -223 32
vertex -51 -232 119
vertex -39 -223 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -51 -232 32
vertex -42 -244 32
vertex -42 -244 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -51 -232 32
vertex -42 -244 119
vertex -51 -232 119
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -26 -232 32
vertex -35 -220 32
vertex -23 -211 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -26 -232 32
vertex -23 -211 32
vertex -14 -223 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -26 -232 147
vertex -14 -223 147
vertex -23 -211 147
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -26 -232 147
vertex -23 -211 147
vertex -35 -220 147
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -26 -232 32
vertex -14 -223 32
vertex -14 -223 147
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -26 -232 32
vertex -14 -223 147
vertex -26 -232 147
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -14 -223 32
vertex -23 -211 32
vertex -23 -211 147
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -14 -223 32
vertex -23 -211 147
vertex -14 -223 147
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -23 -211 32
vertex -35 -220 32
vertex -35 -220 147
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -23 -211 32
vertex -35 -220 147
vertex -23 -211 147
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -35 -220 32
vertex -26 -232 32
vertex -26 -232 147
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -35 -220 32
vertex -26 -232 147
vertex -35 -220 147
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 -208 32
vertex -3 -196 32
vertex 9 -187 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 6 -208 32
vertex 9 -187 32
vertex 18 -199 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6 -208 81
vertex 18 -199 81
vertex 9 -187 81
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 6 -208 81
vertex 9 -187 81
vertex -3 -196 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 6 -208 32
vertex 18 -199 32
vertex 18 -199 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 6 -208 32
vertex 18 -199 81
vertex 6 -208 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 18 -199 32
vertex 9 -187 32
vertex 9 -187 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 18 -199 32
vertex 9 -187 81
vertex 18 -199 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 9 -187 32
vertex -3 -196 32
vertex -3 -196 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 9 -187 32
vertex -3 -196 81
vertex 9 -187 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -3 -196 32
vertex 6 -208 32
vertex 6 -208 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -3 -196 32
vertex 6 -208 81
vertex -3 -196 81
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 -196 32
vertex 13 -184 32
vertex 25 -175 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 22 -196 32
vertex 25 -175 32
vertex 34 -187 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 -196 125
vertex 34 -187 125
vertex 25 -175 125
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 22 -196 125
vertex 25 -175 125
vertex 13 -184 125
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 22 -196 32
vertex 34 -187 32
vertex 34 -187 125
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 22 -196 32
vertex 34 -187 125
vertex 22 -196 125
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 34 -187 32
vertex 25 -175 32
vertex 25 -175 125
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 34 -187 32
vertex 25 -175 125
vertex 34 -187 125
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 25 -175 32
vertex 13 -184 32
vertex 13 -184 125
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 25 -175 32
vertex 13 -184 125
vertex 25 -175 125
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 13 -184 32
vertex 22 -196 32
vertex 22 -196 125
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 13 -184 32
vertex 22 -196 125
vertex 13 -184 125
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 54 -172 32
vertex 45 -160 32
vertex 57 -151 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 54 -172 32
vertex 57 -151 32
vertex 66 -163 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 54 -172 125
vertex 66 -163 125
vertex 57 -151 125
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 54 -172 125
vertex 57 -151 125
vertex 45 -160 125
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 54 -172 32
vertex 66 -163 32
vertex 66 -163 125
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 54 -172 32
vertex 66 -163 125
vertex 54 -172 125
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 66 -163 32
vertex 57 -151 32
vertex 57 -151 125
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 66 -163 32
vertex 57 -151 125
vertex 66 -163 125
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 57 -151 32
vertex 45 -160 32
vertex 45 -160 125
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 57 -151 32
vertex 45 -160 125
vertex 57 -151 125
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 45 -160 32
vertex 54 -172 32
vertex 54 -172 125
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 45 -160 32
vertex 54 -172 125
vertex 45 -160 125
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 70 -160 32
vertex 61 -148 32
vertex 73 -139 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 70 -160 32
vertex 73 -139 32
vertex 82 -151 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 70 -160 119
vertex 82 -151 119
vertex 73 -139 119
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 70 -160 119
vertex 73 -139 119
vertex 61 -148 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 70 -160 32
vertex 82 -151 32
vertex 82 -151 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 70 -160 32
vertex 82 -151 119
vertex 70 -160 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 82 -151 32
vertex 73 -139 32
vertex 73 -139 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 82 -151 32
vertex 73 -139 119
vertex 82 -151 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 73 -139 32
vertex 61 -148 32
vertex 61 -148 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 73 -139 32
vertex 61 -148 119
vertex 73 -139 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 61 -148 32
vertex 70 -160 32
vertex 70 -160 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 61 -148 32
vertex 70 -160 119
vertex 61 -148 119
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 86 -148 32
vertex 77 -136 32
vertex 89 -127 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 86 -148 32
vertex 89 -127 32
vertex 98 -139 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -148 104
vertex 98 -139 104
vertex 89 -127 104
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 86 -148 104
vertex 89 -127 104
vertex 77 -136 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 86 -148 32
vertex 98 -139 32
vertex 98 -139 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 86 -148 32
vertex 98 -139 104
vertex 86 -148 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 98 -139 32
vertex 89 -127 32
vertex 89 -127 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 98 -139 32
vertex 89 -127 104
vertex 98 -139 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 89 -127 32
vertex 77 -136 32
vertex 77 -136 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 89 -127 32
vertex 77 -136 104
vertex 89 -127 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 77 -136 32
vertex 86 -148 32
vertex 86 -148 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 77 -136 32
vertex 86 -148 104
vertex 77 -136 104
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 102 -136 32
vertex 93 -124 32
vertex 105 -115 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 102 -136 32
vertex 105 -115 32
vertex 114 -127 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 102 -136 104
vertex 114 -127 104
vertex 105 -115 104
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 102 -136 104
vertex 105 -115 104
vertex 93 -124 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 102 -136 32
vertex 114 -127 32
vertex 114 -127 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 102 -136 32
vertex 114 -127 104
vertex 102 -136 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 114 -127 32
vertex 105 -115 32
vertex 105 -115 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 114 -127 32
vertex 105 -115 104
vertex 114 -127 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 105 -115 32
vertex 93 -124 32
vertex 93 -124 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 105 -115 32
vertex 93 -124 104
vertex 105 -115 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 93 -124 32
vertex 102 -136 32
vertex 102 -136 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 93 -124 32
vertex 102 -136 104
vertex 93 -124 104
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 150 -100 32
vertex 141 -88 32
vertex 153 -79 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 150 -100 32
vertex 153 -79 32
vertex 162 -91 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 -100 81
vertex 162 -91 81
vertex 153 -79 81
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 150 -100 81
vertex 153 -79 81
vertex 141 -88 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 150 -100 32
vertex 162 -91 32
vertex 162 -91 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 150 -100 32
vertex 162 -91 81
vertex 150 -100 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 162 -91 32
vertex 153 -79 32
vertex 153 -79 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 162 -91 32
vertex 153 -79 81
vertex 162 -91 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 153 -79 32
vertex 141 -88 32
vertex 141 -88 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 153 -79 32
vertex 141 -88 81
vertex 153 -79 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 141 -88 32
vertex 150 -100 32
vertex 150 -100 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 141 -88 32
vertex 150 -100 81
vertex 141 -88 81
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 166 -88 32
vertex 157 -76 32
vertex 169 -67 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 166 -88 32
vertex 169 -67 32
vertex 178 -79 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 166 -88 94
vertex 178 -79 94
vertex 169 -67 94
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 166 -88 94
vertex 169 -67 94
vertex 157 -76 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 166 -88 32
vertex 178 -79 32
vertex 178 -79 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 166 -88 32
vertex 178 -79 94
vertex 166 -88 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 178 -79 32
vertex 169 -67 32
vertex 169 -67 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 178 -79 32
vertex 169 -67 94
vertex 178 -79 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 169 -67 32
vertex 157 -76 32
vertex 157 -76 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 169 -67 32
vertex 157 -76 94
vertex 169 -67 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 157 -76 32
vertex 166 -88 32
vertex 166 -88 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 157 -76 32
vertex 166 -88 94
vertex 157 -76 94
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 -64 32
vertex 189 -52 32
vertex 201 -43 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 198 -64 32
vertex 201 -43 32
vertex 210 -55 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 -64 112
vertex 210 -55 112
vertex 201 -43 112
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 198 -64 112
vertex 201 -43 112
vertex 189 -52 112
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 198 -64 32
vertex 210 -55 32
vertex 210 -55 112
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 198 -64 32
vertex 210 -55 112
vertex 198 -64 112
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 210 -55 32
vertex 201 -43 32
vertex 201 -43 112
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 210 -55 32
vertex 201 -43 112
vertex 210 -55 112
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 201 -43 32
vertex 189 -52 32
vertex 189 -52 112
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 201 -43 32
vertex 189 -52 112
vertex 201 -43 112
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 189 -52 32
vertex 198 -64 32
vertex 198 -64 112
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 189 -52 32
vertex 198 -64 112
vertex 189 -52 112
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 214 -52 32
vertex 205 -40 32
vertex 217 -31 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 214 -52 32
vertex 217 -31 32
vertex 226 -43 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 214 -52 81
vertex 226 -43 81
vertex 217 -31 81
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 214 -52 81
vertex 217 -31 81
vertex 205 -40 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 214 -52 32
vertex 226 -43 32
vertex 226 -43 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 214 -52 32
vertex 226 -43 81
vertex 214 -52 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 226 -43 32
vertex 217 -31 32
vertex 217 -31 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 226 -43 32
vertex 217 -31 81
vertex 226 -43 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 217 -31 32
vertex 205 -40 32
vertex 205 -40 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 217 -31 32
vertex 205 -40 81
vertex 217 -31 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 205 -40 32
vertex 214 -52 32
vertex 214 -52 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 205 -40 32
vertex 214 -52 81
vertex 205 -40 81
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 230 -40 32
vertex 221 -28 32
vertex 233 -19 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 230 -40 32
vertex 233 -19 32
vertex 242 -31 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 230 -40 81
vertex 242 -31 81
vertex 233 -19 81
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 230 -40 81
vertex 233 -19 81
vertex 221 -28 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 230 -40 32
vertex 242 -31 32
vertex 242 -31 81
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 230 -40 32
vertex 242 -31 81
vertex 230 -40 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 242 -31 32
vertex 233 -19 32
vertex 233 -19 81
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 242 -31 32
vertex 233 -19 81
vertex 242 -31 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 233 -19 32
vertex 221 -28 32
vertex 221 -28 81
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 233 -19 32
vertex 221 -28 81
vertex 233 -19 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 221 -28 32
vertex 230 -40 32
vertex 230 -40 81
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 221 -28 32
vertex 230 -40 81
vertex 221 -28 81
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 246 -28 32
vertex 237 -16 32
vertex 249 -7 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 246 -28 32
vertex 249 -7 32
vertex 258 -19 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 246 -28 119
vertex 258 -19 119
vertex 249 -7 119
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 246 -28 119
vertex 249 -7 119
vertex 237 -16 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 246 -28 32
vertex 258 -19 32
vertex 258 -19 119
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 246 -28 32
vertex 258 -19 119
vertex 246 -28 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 258 -19 32
vertex 249 -7 32
vertex 249 -7 119
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 258 -19 32
vertex 249 -7 119
vertex 258 -19 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 249 -7 32
vertex 237 -16 32
vertex 237 -16 119
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 249 -7 32
vertex 237 -16 119
vertex 249 -7 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 237 -16 32
vertex 246 -28 32
vertex 246 -28 119
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 237 -16 32
vertex 246 -28 119
vertex 237 -16 119
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -46 -272 32
vertex -55 -260 32
vertex -43 -251 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -46 -272 32
vertex -43 -251 32
vertex -34 -263 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -46 -272 104
vertex -34 -263 104
vertex -43 -251 104
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -46 -272 104
vertex -43 -251 104
vertex -55 -260 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -46 -272 32
vertex -34 -263 32
vertex -34 -263 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -46 -272 32
vertex -34 -263 104
vertex -46 -272 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -34 -263 32
vertex -43 -251 32
vertex -43 -251 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -34 -263 32
vertex -43 -251 104
vertex -34 -263 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -43 -251 32
vertex -55 -260 32
vertex -55 -260 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -43 -251 32
vertex -55 -260 104
vertex -43 -251 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -55 -260 32
vertex -46 -272 32
vertex -46 -272 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -55 -260 32
vertex -46 -272 104
vertex -55 -260 104
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -30 -260 32
vertex -39 -248 32
vertex -27 -239 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex -30 -260 32
vertex -27 -239 32
vertex -18 -251 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -30 -260 94
vertex -18 -251 94
vertex -27 -239 94
endloop
endfacet
facet normal 0 0 1
outer loop
vertex -30 -260 94
vertex -27 -239 94
vertex -39 -248 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -30 -260 32
vertex -18 -251 32
vertex -18 -251 94
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex -30 -260 32
vertex -18 -251 94
vertex -30 -260 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -18 -251 32
vertex -27 -239 32
vertex -27 -239 94
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex -18 -251 32
vertex -27 -239 94
vertex -18 -251 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -27 -239 32
vertex -39 -248 32
vertex -39 -248 94
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex -27 -239 32
vertex -39 -248 94
vertex -27 -239 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -39 -248 32
vertex -30 -260 32
vertex -30 -260 94
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex -39 -248 32
vertex -30 -260 94
vertex -39 -248 94
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18 -224 32
vertex 9 -212 32
vertex 21 -203 32
endloop
endfacet
facet normal 0 0 -1
outer loop
vertex 18 -224 32
vertex 21 -203 32
vertex 30 -215 32
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18 -224 104
vertex 30 -215 104
vertex 21 -203 104
endloop
endfacet
facet normal 0 0 1
outer loop
vertex 18 -224 104
vertex 21 -203 104
vertex 9 -212 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 18 -224 32
vertex 30 -215 32
vertex 30 -215 104
endloop
endfacet
facet normal 0.6 -0.8 0
outer loop
vertex 18 -224 32
vertex 30 -215 104
vertex 18 -224 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 30 -215 32
vertex 21 -203 32
vertex 21 -203 104
endloop
endfacet
facet normal 0.8 0.6 0
outer loop
vertex 30 -215 32
vertex 21 -203 104
vertex 30 -215 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 21 -203 32
vertex 9 -212 32
vertex 9 -212 104
endloop
endfacet
facet normal -0.6 0.8 0
outer loop
vertex 21 -203 32
vertex 9 -212 104
vertex 21 -203 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 9 -212 32
vertex 18 -224 32
vertex 18 -224 104
endloop
endfacet
facet normal -0.8 -0.6 0
outer loop
vertex 9 -212 32
vertex 18 -224 104
vertex 9 -212 104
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
