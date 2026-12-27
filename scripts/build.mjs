// Builds the static site into dist/.  --production refuses to build without a form endpoint.
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { site } from '../site.config.mjs';
import { layout } from '../src/layout.mjs';

if (process.argv.includes('--production') && !/^https:\/\//.test(site.formEndpoint)) {
  console.error('Production build stopped: FORM_ENDPOINT must be the https address of the enquiry Worker.');
  process.exit(1);
}
const names = ['home', 'about', 'services', 'fleet', 'industries', 'corporate', 'quote', 'contact', 'privacy', 'notfound'];
const pages = await Promise.all(names.map(async (n) => (await import(`../src/pages/${n}.mjs`)).default));

rmSync('dist', { recursive: true, force: true });
cpSync('src/static', 'dist', { recursive: true });

const hash = createHash('sha256');
for (const f of ['css/site.css', ...readdirSync('src/static/js').map((f) => `js/${f}`)]) hash.update(readFileSync(`src/static/${f}`));
const ver = hash.digest('hex').slice(0, 8);
// The schema module is imported by forms.js, so its URL needs the same version stamp.
writeFileSync('dist/js/forms.js', readFileSync('dist/js/forms.js', 'utf8').replace("'./form-schema.js'", `'./form-schema.js?v=${ver}'`));

for (const p of pages) {
  const file = p.path.endsWith('.html') ? `dist${p.path}` : `dist${p.path}index.html`;
  mkdirSync(file.slice(0, file.lastIndexOf('/')), { recursive: true });
  writeFileSync(file, layout(p, ver));
}
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.noindex).map((p) => `  <url><loc>${site.url}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
cpSync('CNAME', 'dist/CNAME');
console.log(`Built ${pages.length} pages into dist/${site.formEndpoint ? '' : ' (no form endpoint: forms will offer email and WhatsApp only)'}`);
