// Darafon enquiry endpoint (Cloudflare Worker).
// Validates a submission, stores a copy, emails it, and reports success only once
// the email provider has accepted the message. Settings: see worker/README.md.
import { FORMS, validate, summarise } from '../../src/static/js/form-schema.js';

const MAX_BODY = 32 * 1024;
const MIN_FILL_MS = 3000;
const KEEP_SECONDS = 90 * 24 * 60 * 60; // also stated in the privacy notice
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export default {
  async fetch(request, env) {
    const origin = request.headers.get('origin') || '';
    const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
    const headers = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', vary: 'Origin' };
    const reply = (status, body) => new Response(body ? JSON.stringify(body) : null, { status, headers });
    const fail = (status, error, extra) => reply(status, { ok: false, error, ...extra });

    if (!allowed.includes(origin)) return fail(403, 'This form can only be used from the Darafon website.');
    headers['access-control-allow-origin'] = origin;
    if (request.method === 'OPTIONS') {
      headers['access-control-allow-methods'] = 'POST';
      headers['access-control-allow-headers'] = 'content-type';
      headers['access-control-max-age'] = '86400';
      return reply(204);
    }

    const formId = new URL(request.url).pathname.split('/').filter(Boolean).pop();
    if (!Object.hasOwn(FORMS, formId || '')) return fail(404, 'Unknown form.');
    if (request.method !== 'POST') return fail(405, 'Method not allowed.');
    if (!(request.headers.get('content-type') || '').startsWith('application/json')) return fail(415, 'Unsupported content type.');

    const ip = request.headers.get('cf-connecting-ip') || 'unknown';
    if (env.LIMITER && !(await env.LIMITER.limit({ key: ip })).success) {
      return fail(429, 'Too many attempts. Please wait a minute.');
    }

    if (Number(request.headers.get('content-length')) > MAX_BODY) return fail(413, 'The enquiry is too long.');
    const raw = await request.text();
    if (raw.length > MAX_BODY) return fail(413, 'The enquiry is too long.');
    let body;
    try { body = JSON.parse(raw); } catch { return fail(400, 'The enquiry could not be read.'); }
    if (!body || typeof body !== 'object' || !body.data || typeof body.data !== 'object' || !UUID.test(body.id)) {
      return fail(400, 'The enquiry could not be read.');
    }
    if (body.trap || !(Number(body.elapsed) >= MIN_FILL_MS)) {
      return fail(400, 'The enquiry was flagged by our spam filter.');
    }

    const { values, errors } = validate(formId, body.data);
    if (Object.keys(errors).length) return fail(422, 'Please correct the highlighted fields.', { fields: errors });

    if (!env.RESEND_API_KEY || !env.MAIL_TO || !env.MAIL_FROM) {
      console.error('Mail settings are missing');
      return fail(503, 'Online submission is not available at the moment.');
    }

    const reference = `DRF-${body.id.slice(0, 8).toUpperCase()}`;
    const key = `${formId}:${body.id}`;
    const previous = await store(() => env.STORE?.get(key, 'json'));
    if (previous?.delivered) return reply(200, { ok: true, reference });

    if (env.TURNSTILE_SECRET && !(await passesTurnstile(env, body.token, ip))) {
      return fail(403, 'The security check did not complete.');
    }

    const record = { reference, formId, received: new Date().toISOString(), values, delivered: false };
    const save = () => store(() => env.STORE?.put(key, JSON.stringify(record), { expirationTtl: KEEP_SECONDS }));
    await save();

    if (!(await sendMail(env, body.id, reference, formId, values))) {
      return fail(502, 'Our mail service did not accept it.');
    }
    record.delivered = true;
    await save();
    return reply(200, { ok: true, reference });
  },
};

/** Storage is the backup copy: a fault there is logged and does not block the email. */
async function store(run) {
  try { return await run(); } catch (e) { console.error('Storage error', e?.message); return null; }
}

async function passesTurnstile(env, token, ip) {
  if (!token) return false;
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: String(token), remoteip: ip }),
      signal: AbortSignal.timeout(8000),
    });
    return (await r.json()).success === true;
  } catch (e) {
    console.error('Turnstile error', e?.message);
    return false;
  }
}

async function sendMail(env, id, reference, formId, values) {
  const company = values.company.replace(/[\r\n\t]+/g, ' ');
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.RESEND_API_KEY}`,
        'content-type': 'application/json',
        'idempotency-key': `${formId}-${id}`, // a retry cannot produce a second email
      },
      body: JSON.stringify({
        from: env.MAIL_FROM,
        to: env.MAIL_TO.split(',').map((s) => s.trim()),
        reply_to: values.email,
        subject: `${FORMS[formId].subject}: ${company} [${reference}]`,
        text: `${FORMS[formId].subject} from the website\nReference: ${reference}\n\n${summarise(formId, values)}\n\nReply to this email to answer ${values.contact.replace(/[\r\n]+/g, ' ')} directly.\n`,
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (!r.ok) console.error('Mail rejected', r.status, (await r.text()).slice(0, 300));
    return r.ok;
  } catch (e) {
    console.error('Mail error', e?.message);
    return false;
  }
}
