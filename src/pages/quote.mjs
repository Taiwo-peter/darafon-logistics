import { site } from '../../site.config.mjs';
import { pageHead, enquiryForm, WA_QUOTE, PARTNER, esc } from '../components.mjs';
export default {
  path: '/request-a-quote/', crumb: 'Request a Quote', form: true,
  title: 'Request a Haulage Quote | Truck Hire Lagos & Ogun | Darafon',
  description: 'Send your route, cargo and dates to get a commercial haulage quote from Darafon. 5-tonne and 10-tonne enclosed box trucks for business loads in Lagos and Ogun.',
  body: `
${pageHead('Request a haulage quote', 'Give us the route, the load and the date. We use these details to choose the truck and work out the price.')}
<section class="section"><div class="wrap quote-layout">
  <div>${enquiryForm('quote', 'Request a Haulage Quote')}</div>
  <aside>
    <h2>Prefer to talk?</h2>
    <p>Call <a href="tel:${site.phone.tel}">${site.phone.display}</a></p>
    <p><a href="${esc(WA_QUOTE)}" target="_blank" rel="noopener">Send the details on WhatsApp</a></p>
    <p>Email <a href="mailto:${site.email}?subject=Haulage%20quote%20request">${site.email}</a></p>
    <h2>Our trucks</h2>
    <p>Three 5-tonne and one 10-tonne, all with enclosed box bodies. Availability depends on the schedule for your date.</p>
    <h2>Looking to partner?</h2>
    <p>For subcontracting or long-term capacity, use the shorter <a href="${PARTNER}">partnership form</a>.</p>
  </aside>
</div></section>`,
};
