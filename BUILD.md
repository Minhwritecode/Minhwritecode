# How this profile works

[English profile](README.md) · [Hồ sơ tiếng Việt](README.vi.md)

The introduction, social links and technology selection started with [GPRM](https://gprm.itsvg.in/). The artwork and models are custom. Both versions are designed to be read and explored on GitHub.

## Edit the profile

- Edit [profile.mjs](tools/profile.mjs) for both languages. Manage featured repositories in the Pinned section of the GitHub profile. Run `npm run profile` to regenerate both README files. The full Cube Lab and Commit City previews link to the matching interactive scenes on GitHub Pages.
- Change the technology list in [badges.mjs](tools/badges.mjs) and the matching alternative text in the profile generator. Run `npm run badges` to rebuild the animated platforms in light and dark colors at both widths.
- The [portrait renderer](tools/portrait.mjs) samples brightness into a grid of characters. It draws the Dragon Bridge and river behind a separate portrait for each language, theme and screen size. Keep the source photo **outside the repository**. The character art is recognizable.
- [Cube Lab](threejs/src/scene.mjs) uses Three.js vectors and quaternions to track 26 pieces. The README uses an animated WebP generated from the same model and a still for reduced motion.
- [Commit City](tools/city.mjs) projects the buildings and streets from six angles and highlights the busiest day. The SVG shares the orthographic view and logarithmic tower heights of the interactive scene. The calendar is updated daily.

## Update personal details

Edit [personal.json](tools/personal.json) and run `npm run profile` to regenerate both languages and their light, dark and mobile artwork.

- Set `speedcubing.single`, `ao5` and `ao12` to personal bests in seconds. Use a JSON number for a recorded time and `null` for a time you have not published. The clock leaves unpublished values blank.
- The `building` object selects one project. Set the name, repository, demo URL and two short lines for each language. Update the introduction in [profile.mjs](tools/profile.mjs) when you change projects.
- The milestones in [personal.mjs](tools/personal.mjs) follow [my portfolio](https://minhwritecode.github.io/MichaelDev_Portfolio/#education). The [NexMile repository](https://github.com/Minhwritecode/nexmile-vku) documents the VKU hackathon.
- Replace [the public CV](assets/Dinh-Tran-Tien-Minh-CV.pdf) in place to keep the download button working. Only include information intended for a public audience.

## Rebuild

Use Node.js 22 and npm. Rendering the animated WebPs also requires the [WebP utilities](https://developers.google.com/speed/webp/docs/img2webp).

```sh
npm ci
npm test
npm run profile
npm run build
npm run badges
npm run portrait -- /path/outside/repo/portrait.png
npm run loop
```

The artwork is checked in. Only rerun its generators when the design changes. The standalone Three.js source under `threejs/` remains available for local use. After changing this source or its snapshot, rebuild `threejs/lab.js` with `npm run build`.

## Daily activity

[Profile activity](https://github.com/Minhwritecode/Minhwritecode/actions/workflows/activity.yml) runs daily at 20:17 UTC (03:17 in Da Nang the following day). It also runs when its generators or workflow change and supports manual runs.

GitHub GraphQL supplies public contribution dates and counts. The workflow uses the repository token to commit only generated SVGs and calendar data to [activity](https://github.com/Minhwritecode/Minhwritecode/tree/activity). The last successful files remain available if a refresh fails. The standalone [Platane/snk](https://github.com/Platane/snk/tree/v3.5.0) animations stay on that branch. Both READMEs omit the extra grid to keep GitHub’s own contribution calendar below the pinned projects as the only calendar on the page.

The offline view uses a snapshot. Refresh it before committing the snapshot and lab bundle.

```sh
git fetch origin activity
git show origin/activity:calendar.json > threejs/snapshot.json
npm run profile
npm run build
```

## Credits

The character portrait takes inspiration from [GitHub Profile Console](https://github.com/wildanniam/GitHub-Profile-Console). [Animated GitHub Profile Studio](https://github.com/TFQ0/animated-github-profile) informed the motion and display variants. Icons come from [Simple Icons](https://simpleicons.org/). The typefaces are [Be Vietnam Pro](threejs/fonts/OFL.txt) and [IBM Plex Mono](https://github.com/IBM/plex). The lab bundles selected [Three.js](threejs/THREE-LICENSE.txt) math modules.
