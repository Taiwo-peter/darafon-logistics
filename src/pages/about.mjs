import { site } from '../../site.config.mjs';
import { pageHead, ctaBand, btn, img, QUOTE, PARTNER } from '../components.mjs';
export default {
  path: '/about/', crumb: 'About Us',
  title: 'About Darafon Transport & Logistics | Commercial Haulage, Nigeria',
  description: 'Darafon Transport & Logistics Limited is a Nigerian commercial haulage company running four enclosed box trucks for businesses in Lagos and Ogun States.',
  body: `
${pageHead('A haulage company built around business cargo', 'Darafon Transport &amp; Logistics Limited moves goods for companies: from factory to warehouse, warehouse to distributor, and distributor to store.')}
<section class="section"><div class="wrap prose-split">
  <div class="prose">
    <h2>Who we are</h2>
    <p>We are a Nigerian transport company with our office in Abule Egba. We own the trucks we run, so when you ask about capacity you are speaking to the people who control the vehicles.</p>
    <p>Commercial haulage is our main business. We carry packaged goods and general commercial cargo that suits an enclosed truck, for single trips and for recurring schedules.</p>
    <h2>Where we work</h2>
    <p>Our operations cover Lagos State and Ogun State. We also consider interstate trips where the route, cargo and timing make sense for both sides.</p>
    <h2>What we run</h2>
    <p>Our current fleet is three 5-tonne trucks and one 10-tonne truck. All four have enclosed box bodies, and GPS tracking is available. <a href="/fleet/">See the fleet and capacity details</a>.</p>
    <h2>Who we want to work with</h2>
    <p>Manufacturers, FMCG companies, wholesale distributors, retail chains, warehouse operators and commercial suppliers. We are also open to logistics companies that need a subcontractor for extra loads or set routes.</p>
  </div>
  <figure class="side-img">${img({ img: 'truck-white-green', widths: [360, 720], w: 720, h: 900, alt: 'White Mercedes box truck from the Darafon fleet' }, '(min-width: 900px) 420px, 100vw')}</figure>
</div></section>
<section class="section tint"><div class="wrap split-head">
  <h2>How we approach the work</h2>
  <dl class="reasons">
    <div><dt>Communication</dt><dd>We confirm the route, truck, date and price before the job. If something changes on the road, we call you.</dd></div>
    <div><dt>Scheduling</dt><dd>Trucks are assigned to bookings in advance. If we do not have the right vehicle for your date, we say so early.</dd></div>
    <div><dt>Cargo handling</dt><dd>Tell us how the goods are packed and what they need. We plan loading, stacking and offloading around that.</dd></div>
    <div><dt>Loading limits</dt><dd>We match the load to the truck’s rated capacity and split larger consignments across trucks or trips.</dd></div>
  </dl>
</div></section>
${ctaBand('Talk to us about your next load', `Send the details online or call ${site.phone.display}.`, btn(QUOTE, 'Request a Haulage Quote') + btn(PARTNER, 'Partner With Darafon', 'light'))}`,
};
