import { pageHead, ctaBand, btn, QUOTE, PARTNER, esc } from '../components.mjs';
import { icon } from '../icons.mjs';
import { INDUSTRIES, SERVICES } from '../data.mjs';
const nameOf = (id) => esc(SERVICES.find((s) => s.id === id).name);
export default {
  path: '/industries/', crumb: 'Industries',
  title: 'Industries: FMCG, Manufacturing & Retail Haulage | Darafon',
  description: 'How Darafon’s box trucks can support FMCG, manufacturing, wholesale, retail, packaging and warehousing businesses moving goods in Lagos and Ogun State.',
  body: `
${pageHead('Transportation support by industry', 'Each trade has its own reasons a delivery goes wrong. These are the sectors our trucks suit, and where we can help.')}
<section class="section"><div class="wrap"><div class="industries">${INDUSTRIES.map((i) => `
  <article>${icon(i.icon)}<h2>${esc(i.name)}</h2>
    <div><h3>The problem</h3><p>${i.problem}</p></div>
    <div><h3>Where we can help</h3><p>${i.help}</p><p class="more"><a href="/services/#${i.service}">${nameOf(i.service)}</a></p></div>
  </article>`).join('')}</div>
  <p class="note">This page describes the sectors we aim to serve. It is not a list of current clients.</p>
</div></section>
${ctaBand('Moving something else?', 'If it is packaged, commercial and fits an enclosed truck, ask us.', btn(QUOTE, 'Request a Haulage Quote') + btn(PARTNER, 'Partner With Darafon', 'light'))}`,
};
