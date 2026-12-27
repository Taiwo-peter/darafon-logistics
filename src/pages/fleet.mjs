import { pageHead, ctaBand, btn, fleetCards, QUOTE, PARTNER } from '../components.mjs';
import { truckOutline } from '../icons.mjs';
export default {
  path: '/fleet/', crumb: 'Fleet & Capacity',
  title: '5-Tonne & 10-Tonne Truck Hire in Lagos | Darafon Fleet',
  description: 'Three 5-tonne and one 10-tonne enclosed box trucks, company-owned, with GPS tracking available. Check whether our fleet fits your haulage requirement in Lagos or Ogun.',
  body: `
${pageHead('Fleet and capacity', 'Four company-owned trucks, all with enclosed box bodies. Use this page to check whether we can carry your load.', btn(QUOTE, 'Request a Haulage Quote'))}
<section class="section"><div class="wrap">
  <h2>Fleet overview</h2>
  <div class="table-wrap" tabindex="0" role="region" aria-label="Fleet overview table"><table>
    <thead><tr><th scope="col">Vehicle category</th><th scope="col">Quantity</th><th scope="col">Rated capacity</th><th scope="col" class="draw"><span class="sr">Outline</span></th></tr></thead>
    <tbody>
      <tr><th scope="row">5-tonne enclosed box truck</th><td>3</td><td>5 tonnes each</td><td class="draw">${truckOutline(5).repeat(3)}</td></tr>
      <tr><th scope="row">10-tonne enclosed box truck</th><td>1</td><td>10 tonnes</td><td class="draw">${truckOutline(10)}</td></tr>
    </tbody>
    <tfoot><tr><th scope="row">Combined</th><td>4</td><td colspan="2">25 tonnes across four separate trucks</td></tr></tfoot>
  </table></div>
  <p class="note">The largest single load we can carry on one truck is 10 tonnes rated. Actual loads depend on vehicle documentation, cargo dimensions and safe loading limits. Outlines are not to scale.</p>
</div></section>
<section class="section tint"><div class="wrap">
  <div class="section-head"><h2>The trucks</h2><p>These are photographs of our vehicles as they are.</p></div>
  ${fleetCards()}
</div></section>
<section class="section"><div class="wrap split-head">
  <h2>What this means for your operation</h2>
  <dl class="reasons">
    <div><dt>Covered cargo</dt><dd>The enclosed body shields packaged goods from rain, dust and view while on the road.</dd></div>
    <div><dt>Packaged goods</dt><dd>Suited to cartons, bags, packs and pallets that fit through the body doors. Send us the dimensions of anything large.</dd></div>
    <div><dt>GPS tracking available</dt><dd>Ask about tracking when you book, and we will agree how location updates are shared.</dd></div>
    <div><dt>Two truck sizes</dt><dd>Pay for a 5-tonne when that is enough. Move to the 10-tonne, or several trucks, when it is not.</dd></div>
    <div><dt>Scheduled work</dt><dd>Regular routes can be planned ahead so a truck is assigned before the day arrives.</dd></div>
    <div><dt>Recurring requirements</dt><dd>If you need capacity every week or month, we can discuss a contract covering routes, rates and vehicles.</dd></div>
  </dl>
</div></section>
<section class="section tint"><div class="wrap two">
  <div><h2>Checking us as a vendor?</h2><p>Procurement teams usually need more than a web page. Write to us for vehicle particulars and company documents, and tell us what your vendor process requires.</p><p class="more"><a href="/contact/">Contact our team</a></p></div>
  <div><h2>Load heavier than 10 tonnes?</h2><p>We can look at splitting it across several trucks or trips. We do not operate articulated trucks, so indivisible loads above 10 tonnes are outside our fleet.</p></div>
</div></section>
${ctaBand('Check a truck for your date', 'Send the route, weight and pickup date. We will confirm the right truck and its availability.', btn(QUOTE, 'Request a Haulage Quote') + btn(PARTNER, 'Partner With Darafon', 'light'))}`,
};
