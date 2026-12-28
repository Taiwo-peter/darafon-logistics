// Single source of truth for both enquiry forms. Used by the page build (to render
// fields), the browser (to validate) and the Worker (to validate again and format email).

const SERVICES = [
  ['commercial-haulage', 'Commercial haulage'],
  ['contract-transportation', 'Contract transportation'],
  ['fmcg-distribution', 'FMCG distribution'],
  ['factory-warehouse-transfers', 'Factory and warehouse transfers'],
  ['dedicated-truck-hire', 'Dedicated truck hire'],
  ['logistics-fleet-support', 'Logistics and fleet support'],
  ['interstate-transportation', 'Interstate transportation'],
  ['not-sure', 'Not sure yet'],
];
const FREQUENCIES = [
  ['daily', 'Daily'],
  ['several-weekly', 'Several times a week'],
  ['weekly', 'Weekly'],
  ['fortnightly', 'Every two weeks'],
  ['monthly', 'Monthly'],
  ['varies', 'Varies'],
];
const YES_NO = [['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']];

export const FORMS = {
  quote: {
    subject: 'Haulage quote request',
    groups: [
      {
        legend: 'The job',
        fields: [
          { name: 'service', label: 'Type of service', type: 'select', required: true, options: SERVICES },
          { name: 'schedule', label: 'Is this a one-off or recurring movement?', type: 'radio', required: true, options: [['one-off', 'One-off'], ['recurring', 'Recurring']] },
          { name: 'pickupDate', label: 'Preferred pickup date', type: 'date', required: true },
          { name: 'frequency', label: 'How often?', type: 'select', options: FREQUENCIES, requiredIf: ['schedule', 'recurring'] },
        ],
      },
      {
        legend: 'Route',
        fields: [
          { name: 'pickup', label: 'Pickup address', type: 'textarea', rows: 2, required: true, max: 300 },
          { name: 'delivery', label: 'Delivery address', type: 'textarea', rows: 2, required: true, max: 300, hint: 'List each drop if there is more than one' },
        ],
      },
      {
        legend: 'Load',
        fields: [
          { name: 'cargo', label: 'Cargo description', type: 'textarea', rows: 3, required: true, max: 800, hint: 'What the goods are and how they are packed', wide: true },
          { name: 'weight', label: 'Estimated cargo weight', type: 'number', required: true, min: 0, maxValue: 1000000 },
          { name: 'weightUnit', label: 'Weight unit', type: 'select', required: true, options: [['tonnes', 'Tonnes'], ['kg', 'Kilograms']], initial: 'tonnes' },
          { name: 'packages', label: 'Number of pallets, cartons or packages', type: 'text', max: 120, hint: 'For example 400 cartons' },
          { name: 'truck', label: 'Preferred truck capacity', type: 'select', required: true, options: [['5t', '5 tonnes'], ['10t', '10 tonnes'], ['advise', 'Help me choose']] },
          { name: 'loading', label: 'Loading assistance needed?', type: 'radio', required: true, options: YES_NO },
          { name: 'offloading', label: 'Offloading assistance needed?', type: 'radio', required: true, options: YES_NO },
          { name: 'handling', label: 'Special handling instructions', type: 'textarea', rows: 3, max: 800 },
          { name: 'comments', label: 'Additional comments', type: 'textarea', rows: 3, max: 1500 },
        ],
      },
      {
        legend: 'Your company and contact',
        fields: [
          { name: 'company', label: 'Company name', type: 'text', required: true, max: 120, autocomplete: 'organization' },
          { name: 'contact', label: 'Contact person', type: 'text', required: true, max: 100, autocomplete: 'name' },
          { name: 'email', label: 'Business email', type: 'email', required: true, max: 160, autocomplete: 'email' },
          { name: 'phone', label: 'Phone number', type: 'tel', required: true, max: 30, autocomplete: 'tel', hint: 'For example 0801 234 5678' },
          { name: 'location', label: 'Company location', type: 'text', required: true, max: 160, hint: 'Area and state', wide: true },
        ],
      },
    ],
  },
  partnership: {
    subject: 'Partnership enquiry',
    groups: [
      {
        legend: 'Your company',
        fields: [
          { name: 'company', label: 'Company name', type: 'text', required: true, max: 120, autocomplete: 'organization' },
          { name: 'contact', label: 'Contact person', type: 'text', required: true, max: 100, autocomplete: 'name' },
          { name: 'email', label: 'Business email', type: 'email', required: true, max: 160, autocomplete: 'email' },
          { name: 'phone', label: 'Telephone', type: 'tel', required: true, max: 30, autocomplete: 'tel' },
          { name: 'website', label: 'Company website', type: 'text', max: 200, autocomplete: 'url', wide: true },
        ],
      },
      {
        legend: 'The opportunity',
        fields: [
          { name: 'partnership', label: 'Type of partnership', type: 'select', required: true, options: [
            ['vendor', 'Transport vendor for our company'],
            ['subcontract', 'Subcontracted haulage'],
            ['overflow', 'Overflow transportation'],
            ['route', 'Route-based assignments'],
            ['dedicated', 'Dedicated vehicle arrangement'],
            ['long-term', 'Long-term capacity partnership'],
            ['other', 'Something else'],
          ] },
          { name: 'truck', label: 'Required truck capacity', type: 'select', required: true, options: [['5t', '5 tonnes'], ['10t', '10 tonnes'], ['mixed', 'Both sizes'], ['discuss', 'To be discussed']] },
          { name: 'locations', label: 'Operating locations', type: 'text', required: true, max: 300, hint: 'Where the trucks would load and deliver' },
          { name: 'frequency', label: 'Expected frequency', type: 'select', required: true, options: FREQUENCIES },
          { name: 'opportunity', label: 'Description of the opportunity', type: 'textarea', rows: 5, required: true, max: 2000, wide: true },
        ],
      },
    ],
  },
};

export const CONSENT = {
  name: 'consent',
  label: 'I agree that Darafon Transport & Logistics Limited may use these details to assess and respond to this enquiry.',
};

const EMAIL = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:.]{2,}$/;
const PHONE = /^\+?[\d\s().-]+$/;

export const fieldsOf = (formId) => FORMS[formId].groups.flatMap((g) => g.fields);

/** Today's date in Lagos as YYYY-MM-DD. */
export const lagosToday = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);

const isRealDate = (v) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(v);
};

/** Returns { values, errors }. Unknown keys are dropped; errors is keyed by field name. */
export function validate(formId, input, today = lagosToday()) {
  const values = {};
  const errors = {};
  for (const f of fieldsOf(formId)) {
    const raw = input[f.name];
    const v = typeof raw === 'string' || typeof raw === 'number' ? String(raw).trim() : '';
    const conditional = f.requiredIf && values[f.requiredIf[0]] === f.requiredIf[1];
    if (f.requiredIf && !conditional) continue;
    const thing = f.label.replace(/\?$/, '').toLowerCase();

    if (!v) {
      if (f.required || conditional) {
        errors[f.name] = f.options ? 'Choose an option.' : f.type === 'date' ? 'Choose a date.' : `Enter the ${thing}.`;
      }
      continue;
    }
    values[f.name] = v;
    if (f.max && v.length > f.max) errors[f.name] = `Keep this under ${f.max} characters.`;
    else if (f.options && !f.options.some(([k]) => k === v)) errors[f.name] = 'Choose one of the listed options.';
    else if (f.type === 'email' && !EMAIL.test(v)) errors[f.name] = 'Enter a full email address, such as name@company.com.';
    else if (f.type === 'tel') {
      const digits = v.replace(/\D/g, '').length;
      if (!PHONE.test(v) || digits < 10 || digits > 15) errors[f.name] = 'Enter a full phone number, such as 0801 234 5678.';
    } else if (f.type === 'number') {
      const n = Number(v);
      if (!Number.isFinite(n) || n <= f.min || n > f.maxValue) errors[f.name] = 'Enter a number greater than zero.';
    } else if (f.type === 'date') {
      if (!isRealDate(v)) errors[f.name] = 'Choose a valid date.';
      else if (v < today) errors[f.name] = 'Choose today or a later date.';
    }
  }
  if (input[CONSENT.name] !== true && input[CONSENT.name] !== 'yes') {
    errors[CONSENT.name] = 'Tick the box so we can use these details to reply.';
  }
  return { values, errors };
}

/** Plain-text version of an enquiry, for the email and the email/WhatsApp fallback. */
export function summarise(formId, values) {
  return FORMS[formId].groups
    .map((g) => {
      const lines = g.fields
        .filter((f) => values[f.name])
        .map((f) => {
          const shown = f.options ? (f.options.find(([k]) => k === values[f.name]) || [, values[f.name]])[1] : values[f.name];
          return `${f.label.replace(/\?$/, "")}: ${shown}`;
        });
      return lines.length ? `${g.legend.toUpperCase()}\n${lines.join('\n')}` : '';
    })
    .filter(Boolean)
    .join('\n\n');
}
