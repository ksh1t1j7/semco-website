# SEMCO

Use Node 24 and npm. Run `npm ci`, then `npm run check`. Open `dist/index.html` in a browser. For a local HTTP preview run `python3 -m http.server 8787 --bind 127.0.0.1 --directory dist`.

Edit the homepage in `src/home.html` and the Three.js viewer in `src/plant.html`. The build fills the equipment catalogue from `semco-data/catalog.json` and generates static content pages from `semco-data/pages`. Edit those Markdown files directly. Running the archive's Python extraction script overwrites those edits. Run `npm run build` after source changes. Only deploy the generated dist folder.

For GitHub Pages select GitHub Actions in Settings → Pages. Push to main or run SEMCO Pages manually. The workflow publishes only dist. Keep the source archive private if it should not be visible in the repository.

GitHub Pages is a noindex preview. Before any domain change, review the base URL and indexing settings in production.mjs, the original calculators, questionnaires, hosted quote links and gated downloads. Confirm privacy and terms wording with SEMCO. The three local forms only create drafts. Email delivery is up to the visitor. Local semco:event events include only a name and are neither stored nor transmitted.

The approved catalogue images are mapped by src/images.json. To refresh from the original site, build first and run node media.mjs against a build without the image map, then rebuild. The neutral Astryx theme is applied by React createElement during static rendering. The CLI may miss that syntax. The output tests check theme attributes on every shared header page.

To run browser tests, serve dist at 127.0.0.1 port 8794 and run npm run smoke with Chrome installed. GitHub runs browser checks separately from the Pages deployment.
