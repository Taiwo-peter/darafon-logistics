import { site } from '../../site.config.mjs';
import { pageHead, ctaBand, btn, QUOTE, PARTNER, esc } from '../components.mjs';
import { icon } from '../icons.mjs';
import { SERVICES } from '../data.mjs';
export default {
  path: '/services/', crumb: 'Services',
  title: 'Haulage, Truck Hire & FMCG Distribution in Lagos | Darafon',
  description: 'Commercial haulage, contract transportation, FMCG distribution, factory-to-warehouse transfers and dedicated 5 and 10-tonne truck hire in Lagos and Ogun State.',
  schema: [{
    '@type': 'ItemList', name: 'Transportation services',
    itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, item: {
      '@type': 'Service', name: s.name.replace('&', 'and'), description: s.card, url: `${site.url}/services/#${s.id}`, provider: { '@id': `${site.url}/#business` },
      areaServed: ['Lagos State', 'Ogun State'],
    } })),
  }],
  body: `
${pageHead('Haulage and transportation services for business', 'Truck capacity for companies in Lagos and Ogun, as single trips, scheduled runs or longer contracts.', btn(QUOTE, 'Request a Haulage Quote'))}
<nav class="jump" aria-label="Services on this page"><div class="wrap"><ul>${SERVICES.map((s) => `<li><a href="#${s.id}">${esc(s.name)}</a></li>`).join('')}</ul></div></nav>
${SERVICES.map((s) => `
<section class="service" id="${s.id}"><div class="wrap">
  <div class="service-main">${icon(s.icon)}<h2>${esc(s.name)}</h2><p>${s.intro}</p>
    <a class="btn btn-navy" href="${QUOTE}?service=${s.id}">Get a quote for this service</a></div>
  <div class="service-side">
    <h3>Suited to</h3><ul class="plain">${s.suits.map((x) => `<li>${x}</li>`).join('')}</ul>
    <h3>What we need from you</h3><p>${s.need}</p>
  </div>
</div></section>`).join('')}
<section class="section tint"><div class="wrap two">
  <div><h2>Interstate transportation</h2><p>Trips beyond Lagos and Ogun are assessed individually. Feasibility depends on the route, cargo, vehicle availability and agreed terms.</p><p class="more"><a href="${QUOTE}?service=interstate-transportation">Ask about an interstate route</a></p></div>
  <div><h2>What we do not carry</h2><p>We do not offer refrigerated transport, hazardous materials haulage, international freight forwarding, customs clearance or warehousing. If your cargo is unusual, ask first and we will give you a direct answer.</p></div>
</div></section>
${ctaBand('Not sure which service fits?', 'Describe the job in the quote form and choose “Help me choose” for the truck. We will recommend an arrangement.', btn(QUOTE, 'Request a Haulage Quote') + btn(PARTNER, 'Partner With Darafon', 'light'))}`,
};
