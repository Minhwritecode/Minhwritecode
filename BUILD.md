# How this profile works

[English profile](README.md) · [Hồ sơ tiếng Việt](README.vi.md) · [Cube Lab](https://minhwritecode.github.io/Minhwritecode/threejs/) · [Commit City](https://minhwritecode.github.io/Minhwritecode/threejs/#city)

The profile starts with a [GPRM](https://gprm.itsvg.in/) introduction, social links and technology selection. Its portrait, project stories, badges and 3D scenes are custom. Each README uses regular links and images. The interactive scenes live on GitHub Pages.

## Edit the profile

- Edit the introduction and projects in both README files. To change the technology badges, edit the list in [badges.mjs](tools/badges.mjs) and run `npm run badges`.
- The [portrait renderer](tools/portrait.mjs) samples brightness into a grid of characters. It builds separate desktop and mobile SVGs. Keep the source PNG **outside the repository**. The resulting art still shows a recognizable face.
- The [cube](threejs/src/scene.mjs) uses Three.js vectors and quaternions for 26 pieces and their orientations. An orthographic projection draws the visible faces onto Canvas. The same model renders the README animation and interactive lab.
- [Commit City](threejs/src/city.mjs) maps one day to one tile. Height is logarithmic so a busy day does not hide the small ones. The calendar runs from the back row to the front. Select a day with a tap or the date slider. The bundled snapshot works offline.

## Rebuild

Use Node.js 22 and npm. Rendering the animated WebP also requires the [WebP utilities](https://developers.google.com/speed/webp/docs/img2webp).

```sh
npm ci
npm test
npm run build
npm run badges
npm run portrait -- /path/outside/repo/portrait.png
npm run loop
```

The portrait and loop commands are optional. Already rendered assets are checked in. After editing the lab, commit the rebuilt `threejs/lab.js` with its sources. The app runs from `threejs/index.html` without a build server.

## Daily activity

[Profile activity](https://github.com/Minhwritecode/Minhwritecode/actions/workflows/activity.yml) runs daily at 20:17 UTC (03:17 in Đà Nẵng the following day). It also runs when its generator or workflow changes and supports manual runs.

GitHub GraphQL supplies public contribution dates and counts. [Platane/snk v3.5.0](https://github.com/Platane/snk/tree/v3.5.0) draws the two snake variants. The workflow uses the repository's built-in token and commits only generated SVGs and calendar data to [activity](https://github.com/Minhwritecode/Minhwritecode/tree/activity). The last successful files remain available if a refresh fails. To refresh the offline copy, replace `threejs/snapshot.json` with that branch's `calendar.json` and rebuild.

## Credits

The ASCII header takes inspiration from [GitHub Profile Console](https://github.com/wildanniam/GitHub-Profile-Console). [Animated GitHub Profile Studio](https://github.com/TFQ0/animated-github-profile) informed the motion and display variants. Icons come from [Simple Icons](https://simpleicons.org/). The typefaces are [Be Vietnam Pro](threejs/fonts/OFL.txt) and [IBM Plex Mono](https://github.com/IBM/plex). The lab bundles selected [Three.js](threejs/THREE-LICENSE.txt) math modules.
