import { btn, img, fleetCards, coverageMap, ctaBand, QUOTE, PARTNER } from '../components.mjs';
import { icon, truckOutline } from '../icons.mjs';
import { SERVICES, INDUSTRIES } from '../data.mjs';

const heroImg = { img: 'truck-volvo-view', widths: [480, 760, 890], w: 890, h: 1450, alt: 'Volvo haulage truck with an enclosed metal box body, seen from the front corner' };
const WHY = [
  ['Company-owned trucks', 'You deal with the company that owns the vehicles. Our current fleet is four trucks.'],
  ['Enclosed box bodies', 'Every truck has a closed cargo body, so packaged goods travel covered.'],
  ['GPS tracking available', 'The fleet can be tracked by GPS. Agree with us how you want updates when you book.'],
  ['Focused on business cargo', 'Our work is planned around factories, warehouses, distributors and stores.'],
  ['Scheduled or one-off', 'Book a single trip, or agree regular days and routes under contract.'],
  ['Direct communication', 'Speak to our team by phone, email or WhatsApp from quote to delivery.'],
];

export default {
  path: '/',
  title: 'Haulage Company in Lagos & Ogun | Darafon Transport & Logistics',
  description: 'Commercial haulage and contract transportation for manufacturers, FMCG companies and distributors in Lagos, Ogun and selected interstate routes. 5 and 10-tonne box trucks.',
  body: `
<section class="hero"><div class="wrap">
  <div class="hero-text">
    <h1>Reliable Haulage. Dependable Business Logistics.</h1>
    <p class="lead">Darafon Transport &amp; Logistics Limited provides dependable commercial haulage and transportation solutions for manufacturers, distributors, wholesalers and businesses across Lagos, Ogun and selected interstate routes.</p>
    <div class="actions">${btn(QUOTE, 'Request a Haulage Quote')}${btn('/fleet/', 'Explore Our Fleet', 'light')}</div>
    <p class="trust"><span>Commercial transportation</span><span>Enclosed box trucks</span><span>GPS-enabled fleet</span></p>
  </div>
  <div class="hero-img">${img(heroImg, '(min-width: 1000px) 52vw, 100vw', true)}</div>
</div></section>

<section class="capability" aria-label="Current fleet"><div class="wrap">
  <ul>
    <li><strong>4</strong><span>company-owned trucks</span></li>
    <li><strong>3 × 5-tonne</strong><span>enclosed box trucks</span><div class="outlines">${truckOutline(5).repeat(3)}</div></li>
    <li><strong>1 × 10-tonne</strong><span>enclosed box truck</span><div class="outlines">${truckOutline(10)}</div></li>
    <li><strong>Lagos &amp; Ogun</strong><span>plus interstate routes by agreement</span></li>
  </ul>
  <p class="note">Figures describe our current fleet. Vehicle availability is subject to scheduling.</p>
</div></section>

<section class="section"><div class="wrap">
  <div class="section-head"><h2>Who we serve</h2><p>We carry goods for businesses that move stock regularly and need a truck they can plan around.</p></div>
  <ul class="serve">${INDUSTRIES.filter((i) => i.short).map((i) => `<li>${icon(i.icon)}<span>${i.short}</span></li>`).join('')}</ul>
  <p class="more"><a href="/industries/">How we support each industry</a></p>
</div></section>

<section class="section tint" id="services"><div class="wrap">
  <div class="section-head"><h2>Our services</h2><p>From a single truckload to a standing weekly contract.</p></div>
  <ul class="cards">${SERVICES.map((s) => `
    <li class="card">${icon(s.icon)}<h3><a href="/services/#${s.id}">${s.name}</a></h3><p>${s.card}</p></li>`).join('')}
  </ul>
</div></section>

<section class="section" id="fleet"><div class="wrap">
  <div class="section-head"><h2>Our fleet</h2><p>Four trucks, all with enclosed box bodies and GPS tracking available. Use a <span class="nb">5-tonne</span> for distributor and store drops, or the <span class="nb">10-tonne</span> when the load is bigger.</p></div>
  ${fleetCards()}
  <div class="actions">${btn('/fleet/', 'View Our Fleet Capabilities', 'navy')}</div>
</div></section>

<section class="section tint"><div class="wrap split-head">
  <h2>Why businesses should consider Darafon</h2>
  <dl class="reasons">${WHY.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
</div></section>

<section class="section"><div class="wrap">
  <div class="section-head"><h2>How our service works</h2></div>
  <ol class="steps">
    <li><h3>Share your transportation requirement</h3><p>Send the route, cargo, weight and dates through the quote form, or call us.</p></li>
    <li><h3>Receive a route and cost assessment</h3><p>We check the route, truck size and availability, then send you a price.</p></li>
    <li><h3>Confirm your booking or contract</h3><p>Agree the terms for one trip or a recurring schedule before any truck moves.</p></li>
    <li><h3>Goods are collected and delivered</h3><p>Ask for tracking updates or delivery confirmation when you book, and we will agree how you receive them.</p></li>
  </ol>
</div></section>

<section class="partner" id="clients"><div class="wrap">
  <div>
    <h2>Looking for a Dependable Transportation Partner?</h2>
    <p>Darafon works with businesses and logistics operators seeking reliable commercial vehicle capacity for scheduled deliveries, distribution movements and transportation contracts.</p>
    <div class="actions">${btn(QUOTE + '?service=contract-transportation', 'Request a Corporate Quote')}${btn(PARTNER, 'Partner With Darafon', 'light')}</div>
  </div>
  <ul class="ticks">
    <li>Recurring distribution runs</li><li>Dedicated 5 or 10-tonne truck capacity</li><li>Subcontracted and overflow haulage</li><li>Terms agreed in writing before work starts</li>
  </ul>
</div></section>

<section class="section" id="location"><div class="wrap coverage">
  <div>
    <h2>Where we operate</h2>
    <p>Our trucks work across <strong>Lagos State</strong> and <strong>Ogun State</strong>, linking factories, warehouses, markets and stores in both.</p>
    <p>Interstate transportation can be discussed case by case. We look at the route, the cargo, vehicle availability and commercial terms, then tell you plainly whether we can take it on.</p>
    <p class="more"><a href="${QUOTE}?service=interstate-transportation">Ask about an interstate route</a></p>
  </div>
  <figure>${coverageMap()}<figcaption>Highlighted: current operating area. State outlines are simplified.</figcaption></figure>
</div></section>

<div id="contact"></div>
${ctaBand('Let’s Move Your Business Forward.', 'Tell us about your transportation requirements and let our team assess how Darafon can support your operations.', btn(QUOTE, 'Request a Quote') + btn('/contact/', 'Contact Our Team', 'light'))}`,
};
