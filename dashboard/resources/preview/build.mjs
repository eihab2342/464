// Builds the real website for the editor's preview. Two files are swapped so the
// content comes from the editor instead of site.json; everything else is the site itself.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const web = path.resolve(here, '../../..');
const { build } = await import(pathToFileURL(path.join(web, 'node_modules/vite/dist/node/index.js')));
const swaps = { 'src/main.jsx': 'main.jsx', 'src/lib/site.jsx': 'site.jsx' };
const used = new Set();

await build({
  root: web,
  base: '/preview/',
  plugins: [{
    name: 'cms-preview',
    enforce: 'pre',
    load(id) {
      const file = swaps[path.relative(web, id.split('?')[0]).replaceAll('\\', '/')];
      if (!file) return null;
      used.add(file);
      return fs.readFileSync(path.join(here, file), 'utf8');
    },
  }],
  build: { outDir: path.resolve(here, '../../public/preview'), emptyOutDir: true },
});
if (used.size !== 2) throw new Error('The website files moved: update `swaps` in build.mjs');
