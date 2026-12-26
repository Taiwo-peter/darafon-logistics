import { pageHead, btn, enquiryForm, QUOTE } from '../components.mjs';
export default {
  path: '/corporate-clients/', crumb: 'Corporate Clients', form: true,
  title: 'Contract Haulage & Transport Partnerships Nigeria | Darafon',
  description: 'Engage Darafon as a transport vendor or haulage subcontractor. Contract transportation, dedicated trucks and overflow capacity in Lagos, Ogun and selected routes.',
  body: `
${pageHead('Transport capacity for corporate clients and logistics operators', 'Engage Darafon as a transport vendor, or bring us in as a subcontractor when your own fleet is stretched.')}
<section class="section"><div class="wrap paths">
  <article>
    <h2>Companies that need transportation</h2>
    <p>For procurement, supply chain and logistics managers with goods to move. You can request:</p>
    <ul class="plain">
      <li><strong>Recurring distribution</strong> on fixed days and routes</li>
      <li><strong>Dedicated vehicle capacity</strong> for an agreed period</li>
      <li><strong>Factory-to-warehouse movements</strong>, single or regular</li>
      <li><strong>Wholesale and retail distribution</strong> with several drops</li>
      <li><strong>Scheduled transportation</strong> booked in advance</li>
    </ul>
    <p>Send one representative route and your typical monthly volume. That is enough for a first assessment.</p>
    ${btn(QUOTE + '?service=contract-transportation', 'Request a Corporate Quote')}
  </article>
  <article>
    <h2>Logistics companies seeking transport partners</h2>
    <p>For operators who have more loads than trucks. We are open to discussing:</p>
    <ul class="plain">
      <li><strong>Subcontracted haulage</strong> under your terms with the client</li>
      <li><strong>Overflow transportation</strong> in busy periods</li>
      <li><strong>Route-based assignments</strong> in Lagos and Ogun</li>
      <li><strong>Dedicated vehicle arrangements</strong> for one of your accounts</li>
      <li><strong>Long-term capacity partnerships</strong></li>
    </ul>
    <p>Our current capacity is three 5-tonne trucks and one 10-tonne truck, subject to scheduling.</p>
    ${btn('#partnership-enquiry', 'Go to the Partnership Form', 'navy')}
  </article>
</div></section>
<section class="section tint" id="partnership-enquiry"><div class="wrap form-wrap">
  <div class="section-head"><h2>Partnership enquiry</h2><p>Tell us about the opportunity. For a price on a specific load, use the <a href="${QUOTE}">quote form</a> instead.</p></div>
  ${enquiryForm('partnership', 'Submit Partnership Enquiry')}
</div></section>`,
};
