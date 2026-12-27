// Business facts and settings used across the site. Change them here, then rebuild.
export const site = {
  url: 'https://darafonlogistics.com',
  name: 'Darafon Transport & Logistics Limited',
  email: 'info@darafonlogistics.com',
  phone: { display: '+234 704 230 7690', tel: '+2347042307690' },
  whatsapp: { display: '+234 704 230 7690', number: '2347042307690' },
  address: ['14A Walter Andem Street, U-turn', 'Abule Egba', 'Nigeria'],
  // Public address of the enquiry Worker (see worker/README.md), without a trailing slash.
  formEndpoint: (process.env.FORM_ENDPOINT || '').replace(/\/$/, ''),
  // Optional Cloudflare Turnstile site key. This is a public value.
  turnstileSiteKey: process.env.TURNSTILE_SITE_KEY || '',
};
