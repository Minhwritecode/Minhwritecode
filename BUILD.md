# How this profile works

[English profile](README.md) · [Hồ sơ tiếng Việt](README.vi.md)

The introduction, social links and technology selection started with [GPRM](https://gprm.itsvg.in/). The artwork, project stories and models are custom. Both versions are designed to be read and explored on GitHub.

## Edit the profile

- Edit [profile.mjs](tools/profile.mjs) for both languages, including project descriptions. Run `npm run profile` to regenerate both README files. This also embeds two ASCII STL models from [models.mjs](tools/models.mjs) for [GitHub's Markdown viewer](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams#creating-stl-3d-models).
- Change the technology list in [badges.mjs](tools/badges.mjs) and the matching alternative text in the profile generator. Run `npm run badges` to rebuild the animated platforms in light and dark colors at both widths.
- The [portrait renderer](tools/portrait.mjs) samples brightness into a grid of characters. It draws the Dragon Bridge and river behind a separate portrait for each language, theme and screen size. Keep the source photo **outside the repository**. The character art is recognizable.
- [Cube Lab](threejs/src/scene.mjs) uses Three.js vectors and quaternions to track 26 pieces. The README shows two animated WebPs with a still image option for reduced motion. Each frame retains unchanged pixels from the last frame. The top layer of the separate STL model is turned about 37 degrees.
- [Commit City](tools/city.mjs) maps one day to one tile. Tower height is logarithmic so small values remain readable. Expand a time period to compare the last 30 or 90 days with the full year.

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

GitHub GraphQL supplies public contribution dates and counts. [Platane/snk v3.5.0](https://github.com/Platane/snk/tree/v3.5.0) supplies the snake path. The workflow uses the repository token to commit only generated SVGs and calendar data to [activity](https://github.com/Minhwritecode/Minhwritecode/tree/activity). The last successful files remain available if a refresh fails. Both READMEs leave the calendar to GitHub. The snake SVGs remain available separately on the activity branch for anyone who wants to reuse them.

The dated STL skyline and offline view use a snapshot. Refresh them with the following commands before committing the updated README files, snapshot and lab bundle.

```sh
git fetch origin activity
git show origin/activity:calendar.json > threejs/snapshot.json
npm run profile
npm run build
```

## Credits

The character portrait takes inspiration from [GitHub Profile Console](https://github.com/wildanniam/GitHub-Profile-Console). [Animated GitHub Profile Studio](https://github.com/TFQ0/animated-github-profile) informed the motion and display variants. Icons come from [Simple Icons](https://simpleicons.org/). The typefaces are [Be Vietnam Pro](threejs/fonts/OFL.txt) and [IBM Plex Mono](https://github.com/IBM/plex). The lab bundles selected [Three.js](threejs/THREE-LICENSE.txt) math modules.
