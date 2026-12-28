import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { validate, summarise, FORMS, lagosToday } from '../src/static/js/form-schema.js';
import worker from '../worker/src/index.js';

const quote = {
  company: 'Test Foods Ltd', contact: 'Ada Test', email: 'ada@test.example', phone: '0801 234 5678', location: 'Ikeja, Lagos',
  service: 'fmcg-distribution', pickup: '1 Depot Road, Ikeja', delivery: '2 Market Road, Abeokuta', pickupDate: '2099-01-15',
  schedule: 'recurring', frequency: 'weekly', cargo: 'Cartons of noodles', weight: '4.5', weightUnit: 'tonnes',
  truck: '5t', loading: 'yes', offloading: 'no', consent: true,
};
const partnership = {
  company: 'Test Haulers', contact: 'Bayo Test', email: 'bayo@test.example', phone: '+234 801 234 5678',
  partnership: 'overflow', truck: 'mixed', locations: 'Lagos', frequency: 'weekly', opportunity: 'Peak season loads', consent: true,
};
const errorsFor = (change, form = quote, id = 'quote') => validate(id, { ...form, ...change }).errors;

test('complete forms validate', () => {
  assert.deepEqual(errorsFor({}), {});
  assert.deepEqual(errorsFor({}, partnership, 'partnership'), {});
});
test('every required field is enforced', () => {
  for (const [id, data] of [['quote', quote], ['partnership', partnership]])
    for (const f of FORMS[id].groups.flatMap((g) => g.fields).filter((f) => f.required))
      assert.ok(errorsFor({ [f.name]: '  ' }, data, id)[f.name], `${id}.${f.name}`);
});
test('bad values are rejected', () => {
  for (const [k, v] of [['email', 'ada@'], ['email', 'a b@c.com'], ['phone', '12345'], ['phone', 'call me now'], ['weight', '-2'], ['weight', '0'], ['weight', 'abc'],
    ['pickupDate', '2020-01-01'], ['pickupDate', '2099-02-31'], ['service', 'teleport'], ['cargo', 'x'.repeat(801)], ['consent', false]])
    assert.ok(errorsFor({ [k]: v })[k], `${k}=${String(v).slice(0, 20)}`);
});
test('frequency is needed only for recurring movements', () => {
  assert.ok(errorsFor({ frequency: '' }).frequency);
  assert.deepEqual(errorsFor({ schedule: 'one-off', frequency: '' }), {});
  assert.equal(validate('quote', { ...quote, schedule: 'one-off' }).values.frequency, undefined);
});
test('the quote form asks about the job first and contact details last', () => {
  assert.deepEqual(FORMS.quote.groups.map((g) => g.legend), ['The job', 'Route', 'Load', 'Your company and contact']);
  assert.deepEqual(FORMS.quote.groups[0].fields.map((f) => f.name), ['service', 'schedule', 'frequency', 'pickupDate']);
});
test('unknown keys are dropped and the summary uses readable labels', () => {
  const { values } = validate('quote', { ...quote, evil: 'x' });
  assert.equal(values.evil, undefined);
  assert.match(summarise('quote', values), /Type of service: FMCG distribution/);
});
test('today is calculated in Lagos time', () => {
  assert.equal(lagosToday(new Date('2026-12-26T23:30:00Z')), '2026-12-27');
});

// --- Worker ---
const ORIGIN = 'https://darafonlogistics.com';
let mails, mailStatus, kv, env;
beforeEach(() => {
  mails = []; mailStatus = 200; kv = new Map();
  env = {
    ALLOWED_ORIGINS: ORIGIN, MAIL_TO: 'to@test.example', MAIL_FROM: 'from@test.example', RESEND_API_KEY: 'k',
    STORE: { get: async (k) => JSON.parse(kv.get(k) ?? 'null'), put: async (k, v) => void kv.set(k, v) },
  };
  globalThis.fetch = async (url, init) => {
    if (String(url).includes('turnstile')) return Response.json({ success: init.body.get('response') === 'good' });
    mails.push({ ...JSON.parse(init.body), key: init.headers['idempotency-key'] });
    return new Response('{}', { status: mailStatus });
  };
});
const send = async (change = {}, { path = 'quote', data = quote, origin = ORIGIN, method = 'POST', headers = {} } = {}) => {
  const body = { id: '3f2b8c1e-1111-4222-8333-444455556666', elapsed: 9000, trap: '', token: '', data, ...change };
  const r = await worker.fetch(new Request(`https://w.example/${path}`, {
    method, headers: { origin, 'content-type': 'application/json', ...headers }, body: method === 'POST' ? JSON.stringify(body) : undefined,
  }), env);
  return { status: r.status, headers: r.headers, body: r.status === 204 ? null : await r.json() };
};

test('a valid quote is stored, emailed and acknowledged', async () => {
  const r = await send();
  assert.equal(r.status, 200);
  assert.deepEqual(r.body, { ok: true, reference: 'DRF-3F2B8C1E' });
  assert.equal(r.headers.get('access-control-allow-origin'), ORIGIN);
  assert.equal(mails.length, 1);
  assert.equal(mails[0].reply_to, quote.email);
  assert.match(mails[0].text, /2 Market Road, Abeokuta/);
  assert.equal(JSON.parse([...kv.values()][0]).delivered, true);
});
test('a partnership enquiry is emailed', async () => {
  assert.equal((await send({}, { path: 'partnership', data: partnership })).status, 200);
  assert.match(mails[0].subject, /Partnership enquiry: Test Haulers/);
});
test('a mail failure is never reported as success, and a retry can succeed', async () => {
  mailStatus = 500;
  const r = await send();
  assert.equal(r.status, 502);
  assert.equal(r.body.ok, false);
  mailStatus = 200;
  assert.equal((await send()).status, 200);
});
test('a repeated submission does not send a second email', async () => {
  await send();
  assert.equal((await send()).status, 200);
  assert.equal(mails.length, 1);
});
test('missing mail settings fail closed', async () => {
  delete env.RESEND_API_KEY;
  assert.equal((await send()).status, 503);
});
test('storage faults do not block the email', async () => {
  env.STORE = { get: async () => { throw new Error('down'); }, put: async () => { throw new Error('down'); } };
  assert.equal((await send()).status, 200);
});
test('spam and abuse checks', async () => {
  assert.equal((await send({ trap: 'x' })).status, 400);
  assert.equal((await send({ elapsed: 500 })).status, 400);
  assert.equal((await send({ elapsed: undefined })).status, 400);
  assert.equal((await send({ id: 'nope' })).status, 400);
  assert.equal((await send({}, { origin: 'https://evil.example' })).status, 403);
  assert.equal((await send({}, { path: 'constructor' })).status, 404);
  assert.equal((await send({}, { headers: { 'content-type': 'text/plain' } })).status, 415);
  assert.equal((await send({ pad: 'x'.repeat(40000) })).status, 413);
  env.LIMITER = { limit: async () => ({ success: false }) };
  assert.equal((await send()).status, 429);
  assert.equal(mails.length, 0);
});
test('Turnstile is enforced when configured', async () => {
  env.TURNSTILE_SECRET = 's';
  assert.equal((await send()).status, 403);
  assert.equal((await send({ token: 'bad' })).status, 403);
  assert.equal((await send({ token: 'good' })).status, 200);
});
test('server-side validation returns field errors', async () => {
  const r = await send({ data: { ...quote, email: 'bad' } });
  assert.equal(r.status, 422);
  assert.ok(r.body.fields.email);
});
test('line breaks cannot be injected into the subject', async () => {
  await send({ data: { ...quote, company: 'A\r\nBcc: x@y.z' } });
  assert.doesNotMatch(mails[0].subject, /[\r\n]/);
});
test('preflight is answered', async () => {
  assert.equal((await send({}, { method: 'OPTIONS' })).status, 204);
});
