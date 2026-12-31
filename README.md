# SEMCO

Use Node 24 and npm. Run `npm ci`, then `npm run check`. Open `dist/index.html` in a browser. For a local HTTP preview run `python3 -m http.server 8787 --bind 127.0.0.1 --directory dist`.

Edit the homepage in `src/home.html` and the Three.js viewer in `src/plant.html`. The build fills the equipment catalogue from `semco-data/catalog.json` and generates static content pages from `semco-data/pages`. Edit those Markdown files directly. Running the archive's Python extraction script overwrites those edits. Run `npm run build` after source changes. Only deploy the generated dist folder.

For GitHub Pages select GitHub Actions in Settings → Pages. Push to main or run SEMCO Pages manually. The workflow publishes only dist. Keep the source archive private if it should not be visible in the repository.

The snapshot contains page text and external image references. The original site supplies interactive calculators, gated downloads, form processing and remote images. The prototype's enquiry forms remain demos. Before switching the original domain, migrate those services and media or replace their URLs with a separate working host. Three.js, Tailwind, Lucide and fonts currently use external CDNs.
