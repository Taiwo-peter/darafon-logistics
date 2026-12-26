import { site } from '../../site.config.mjs';
import { pageHead, btn, waLink, QUOTE, PARTNER, esc } from '../components.mjs';
const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('14A Walter Andem Street U-turn Abule Egba')}`;
export default {
  path: '/contact/', crumb: 'Contact',
  title: 'Contact Darafon Transport & Logistics | Haulage, Lagos & Ogun',
  description: 'Call, email or WhatsApp Darafon Transport & Logistics Limited about haulage, truck hire and transport contracts in Lagos and Ogun State, or send a quote request.',
  body: `
${pageHead('Contact our team', 'For a price, the quote form is quickest because it asks for everything we need. For anything else, call or write.', btn(QUOTE, 'Request a Haulage Quote') + btn(PARTNER, 'Partner With Darafon', 'light'))}
<section class="section"><div class="wrap contact-grid">
  <dl class="contact-list">
    <div><dt>Telephone</dt><dd><a href="tel:${site.phone.tel}">${site.phone.display}</a></dd></div>
    <div><dt>WhatsApp</dt><dd><a href="${esc(waLink('Hello Darafon, I would like to speak to someone about transportation for my business.'))}" target="_blank" rel="noopener">${site.whatsapp.display}</a></dd></div>
    <div><dt>Email</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd></div>
    <div><dt>Office</dt><dd><address>${site.address.join(',<br>')}</address><a class="small" href="${esc(map)}" target="_blank" rel="noopener">Find the address on Google Maps</a></dd></div>
  </dl>
  <div class="contact-help">
    <h2>What to have ready</h2>
    <ul class="plain"><li>Pickup and delivery locations</li><li>What the goods are and how they are packed</li><li>Approximate weight in tonnes or kilograms</li><li>Pickup date, or how often you need a truck</li></ul>
    <h2>Areas we cover</h2>
    <p>Lagos State and Ogun State, with interstate routes considered on request.</p>
  </div>
</div></section>`,
};
