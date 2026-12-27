import { site } from '../site.config.mjs';
import { FORMS, CONSENT } from './static/js/form-schema.js';
import { MAP } from './map-data.mjs';
import { TRUCKS } from './data.mjs';

export const esc = (s) => String(s).replace(/&(?![a-z#0-9]+;)/gi, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const QUOTE = '/request-a-quote/';
export const PARTNER = '/corporate-clients/#partnership-enquiry';
export const waLink = (text) => `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
export const WA_QUOTE = waLink('Hello Darafon, I would like a haulage quote.\n\nCompany:\nPickup:\nDelivery:\nCargo and weight:\nDate:');

export const btn = (href, label, kind = 'gold') => `<a class="btn btn-${kind}" href="${esc(href)}">${label}</a>`;

export const img = ({ img: name, widths, w, h, alt }, sizes, eager = false) =>
  `<img src="/img/${name}-${widths.at(-1)}.webp" srcset="${widths.map((x) => `/img/${name}-${x}.webp ${x}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;

export const pageHead = (title, lead, actions = '') => `
<section class="page-head"><div class="wrap">
  <h1>${title}</h1>
  <p class="lead">${lead}</p>
  ${actions ? `<div class="actions">${actions}</div>` : ''}
</div></section>`;

export const ctaBand = (title, text, actions) => `
<section class="cta-band"><div class="wrap">
  <div><h2>${title}</h2><p>${text}</p></div>
  <div class="actions">${actions}</div>
</div></section>`;

export const fleetCards = () => `
<ul class="fleet-cards">${TRUCKS.map((t) => `
  <li class="fleet-card${t.tonnes === 10 ? ' is-large' : ''}">
    ${img(t, t.tonnes === 10 ? '(min-width: 1000px) 560px, 100vw' : '(min-width: 1000px) 280px, (min-width: 600px) 50vw, 100vw')}
    <div class="fleet-body">
      <h3>${t.tonnes}-tonne box truck</h3>
      <dl>
        <div><dt>Rated capacity</dt><dd>${t.tonnes} tonnes</dd></div>
        <div><dt>Body</dt><dd>Enclosed box</dd></div>
        <div><dt>Typical work</dt><dd>${t.tonnes === 10 ? 'Factory-to-warehouse transfers, bulk cartoned stock, interstate loads' : 'Distributor drops, store restocking, FMCG cartons'}</dd></div>
        <div><dt>Availability</dt><dd>Subject to booking</dd></div>
      </dl>
    </div>
  </li>`).join('')}
</ul>`;

export const coverageMap = () => `
<svg class="map" viewBox="0 0 ${MAP.w} ${MAP.h}" role="img" aria-label="Map of south-west Nigeria with Lagos and Ogun states highlighted">
  <g class="map-near"><path d="${MAP.oyo}"/><path d="${MAP.osun}"/><path d="${MAP.ondo}"/></g>
  <g class="map-core"><path d="${MAP.ogun}"/><path d="${MAP.lagos}"/></g>
  <g class="map-label near"><text x="330" y="120">Oyo</text><text x="522" y="190">Osun</text><text x="612" y="340">Ondo</text></g>
  <g class="map-label"><text x="246" y="330">Ogun</text></g>
  <g class="map-label out"><path d="M268 452V494"/><text x="268" y="520">Lagos</text></g>
</svg>`;

const renderField = (f, formId) => {
  const id = `${formId}-${f.name}`;
  const hint = f.hint ? `<span class="hint" id="${id}-hint">${f.hint}</span>` : '';
  const error = `<span class="field-error" id="${id}-error"></span>`;
  const optional = f.required || f.requiredIf ? '' : ' <span class="optional">(optional)</span>';
  const described = `aria-describedby="${f.hint ? `${id}-hint ` : ''}${id}-error"`;
  const cls = `field${f.wide ? ' wide' : ''}`;
  const attrs = `id="${id}" name="${f.name}" ${described}${f.required ? ' required' : ''}`;

  if (f.type === 'radio') {
    return `<fieldset class="${cls} radios" data-field="${f.name}" ${described}><legend>${f.label}${optional}</legend>
      <div class="radio-row">${f.options.map(([v, l]) => `<label><input type="radio" name="${f.name}" value="${v}"${f.required ? ' required' : ''}> ${l}</label>`).join('')}</div>${hint}${error}</fieldset>`;
  }
  let control;
  if (f.type === 'select') {
    control = `<select ${attrs}>${f.initial ? '' : '<option value="">Select</option>'}${f.options.map(([v, l]) => `<option value="${v}"${v === f.initial ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
  } else if (f.type === 'textarea') {
    control = `<textarea ${attrs} rows="${f.rows}" maxlength="${f.max}"></textarea>`;
  } else {
    control = `<input type="${f.type}" ${attrs}${f.max ? ` maxlength="${f.max}"` : ''}${f.autocomplete ? ` autocomplete="${f.autocomplete}"` : ''}${f.type === 'number' ? ' min="0" step="any" inputmode="decimal"' : ''}>`;
  }
  const note = f.name === 'weight' ? '<span class="weight-note" hidden>This is more than our largest truck carries in one load. We will look at splitting it across trucks or trips.</span>' : '';
  return `<div class="${cls}" data-field="${f.name}"><label for="${id}">${f.label}${optional}</label>${control}${hint}${note}${error}</div>`;
};

export const enquiryForm = (formId, submitLabel) => `
<form class="enquiry" data-form="${formId}" data-endpoint="${esc(site.formEndpoint)}" data-email="${site.email}" data-whatsapp="${site.whatsapp.number}" method="post">
  <noscript><p class="notice">This form needs JavaScript. Please email <a href="mailto:${site.email}">${site.email}</a> or call <a href="tel:${site.phone.tel}">${site.phone.display}</a> instead.</p></noscript>
  <fieldset class="controls" disabled>
    <div class="form-status" role="alert" tabindex="-1" hidden></div>
    ${FORMS[formId].groups.map((g) => `
    <fieldset class="group"><legend>${g.legend}</legend><div class="fields">
      ${g.fields.map((f) => renderField(f, formId)).join('\n      ')}
    </div></fieldset>`).join('')}
    <div class="trap" aria-hidden="true"><label for="${formId}-confirm">Leave this empty</label><input id="${formId}-confirm" name="confirm_ref" tabindex="-1" autocomplete="off"></div>
    <div class="field consent" data-field="${CONSENT.name}">
      <label><input type="checkbox" name="${CONSENT.name}" value="yes" required aria-describedby="${formId}-consent-error"><span>${CONSENT.label} See our <a href="/privacy/">privacy notice</a>.</span></label>
      <span class="field-error" id="${formId}-consent-error"></span>
    </div>
    ${site.turnstileSiteKey ? `<div class="cf-turnstile" data-sitekey="${esc(site.turnstileSiteKey)}"></div>` : ''}
    <button class="btn btn-gold btn-large" type="submit">${submitLabel}</button>
  </fieldset>
</form>
<div class="form-done" id="form-done" role="status" tabindex="-1" hidden>
  <h2>Enquiry received</h2>
  <p>Thank you. Our team will review your requirement and reply to <strong data-email></strong>.</p>
  <p>Your reference is <strong data-ref></strong>. Please quote it if you call or write to us about this enquiry.</p>
</div>`;
