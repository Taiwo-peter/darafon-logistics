import { site } from '../site.config.mjs';
import { esc, btn, QUOTE, PARTNER, WA_QUOTE } from './components.mjs';
import { icon } from './icons.mjs';

const NAV = [
  ['/', 'Home'], ['/about/', 'About Us'], ['/services/', 'Services'], ['/fleet/', 'Fleet &amp; Capacity'],
  ['/industries/', 'Industries'], ['/corporate-clients/', 'Corporate Clients'], ['/contact/', 'Contact'],
];

const business = {
  '@type': 'LocalBusiness', '@id': `${site.url}/#business`,
  name: site.name, url: `${site.url}/`, logo: `${site.url}/img/logo.png`, image: `${site.url}/img/og.jpg`,
  description: 'Commercial haulage, contract transportation and business distribution using enclosed box trucks.',
  email: site.email, telephone: site.phone.tel,
  address: { '@type': 'PostalAddress', streetAddress: site.address[0], addressLocality: site.address[1], addressCountry: 'NG' },
  areaServed: [{ '@type': 'State', name: 'Lagos State' }, { '@type': 'State', name: 'Ogun State' }],
};

export function layout(page, ver) {
  const url = site.url + page.path;
  const graph = page.path === '/404.html' ? [] : [business, ...(page.schema || [])];
  if (page.crumb) graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], [page.crumb, page.path]].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + p })),
  });
  const endpoint = site.formEndpoint ? ` ${new URL(site.formEndpoint).origin}` : '';
  const cf = page.form && site.turnstileSiteKey ? ' https://challenges.cloudflare.com' : '';
  const csp = `default-src 'self'; img-src 'self' data:; script-src 'self'${cf}; connect-src 'self'${endpoint}; frame-src${cf || " 'none'"}; object-src 'none'; base-uri 'self'; form-action 'self'`;

  return `<!DOCTYPE html>
<html lang="en-NG">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:locale" content="en_NG">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Darafon Transport &amp; Logistics: commercial haulage in Lagos and Ogun">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#10243A">
<meta name="referrer" content="strict-origin-when-cross-origin">
<link rel="icon" href="/img/icon-48.png" sizes="48x48">
<link rel="apple-touch-icon" href="/img/icon-180.png">
<link rel="preload" href="/fonts/barlow-semi-condensed-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/barlow-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css?v=${ver}">
<script type="module" src="/js/site.js?v=${ver}"></script>
${page.form ? `<script type="module" src="/js/forms.js?v=${ver}"></script>` : ''}
${cf ? '<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>' : ''}
${graph.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<aside class="topbar" aria-label="Quick contact"><div class="wrap">
  <span>Commercial haulage across Lagos, Ogun and selected interstate routes</span>
  <span class="topbar-links"><a href="tel:${site.phone.tel}">${site.phone.display}</a><a href="mailto:${site.email}">${site.email}</a><a class="strong" href="${PARTNER}">Partner With Darafon</a></span>
</div></aside>
<header class="site-header"><div class="wrap">
  <a class="logo" href="/"><img src="/img/logo.webp" width="480" height="158" alt="Darafon Transport &amp; Logistics Limited, home"></a>
  <nav id="site-menu" aria-label="Main">
    <ul>${NAV.map(([href, label]) => `<li><a href="${href}"${href === page.path ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul>
    <a class="btn btn-outline menu-partner" href="${PARTNER}">Partner With Darafon</a>
  </nav>
  <a class="btn btn-gold header-quote" href="${QUOTE}"><span>Request a <span class="long">Haulage </span>Quote</span></a>
  <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-menu" aria-label="Menu">${icon('menu')}</button>
</div></header>
<main id="main">
${page.body}
</main>
<footer class="site-footer"><div class="wrap">
  <div class="foot-brand">
    <img src="/img/logo.webp" width="480" height="158" alt="" loading="lazy">
    <p>Commercial haulage, contract transportation and business distribution with enclosed box trucks.</p>
  </div>
  <nav aria-label="Company"><h2>Company</h2><ul>
    <li><a href="/about/">About Us</a></li><li><a href="/services/">Services</a></li><li><a href="/fleet/">Fleet &amp; Capacity</a></li><li><a href="/industries/">Industries</a></li><li><a href="/privacy/">Privacy Notice</a></li>
  </ul></nav>
  <nav aria-label="Work with us"><h2>Work with us</h2><ul>
    <li><a href="${QUOTE}">Request a Haulage Quote</a></li><li><a href="${PARTNER}">Partner With Darafon</a></li><li><a href="/corporate-clients/">Corporate Clients</a></li><li><a href="/contact/">Contact</a></li>
  </ul></nav>
  <div><h2>Contact</h2><ul>
    <li><a href="tel:${site.phone.tel}">${site.phone.display}</a></li>
    <li><a href="${esc(WA_QUOTE)}" target="_blank" rel="noopener">WhatsApp ${site.whatsapp.display}</a></li>
    <li><a href="mailto:${site.email}">${site.email}</a></li>
    <li>${site.address.join(', ')}</li>
  </ul></div>
</div>
<div class="wrap legal">© ${new Date().getFullYear()} ${esc(site.name)}</div></footer>
</body>
</html>
`;
}
