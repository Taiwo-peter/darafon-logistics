// Local preview: serves dist/ and runs the real enquiry Worker with email replaced by
// files in .preview-outbox/. Nothing is sent. Add ?simulate=fail to a form page to see a mail failure.
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import worker from '../worker/src/index.js';

const port = Number(process.env.PORT) || 4173;
const base = `http://localhost:${port}`;
execFileSync(process.execPath, ['scripts/build.mjs'], { stdio: 'inherit', env: { ...process.env, FORM_ENDPOINT: `${base}/api` } });

mkdirSync('.preview-outbox', { recursive: true });
let failMail = false;
globalThis.fetch = async (url, init) => {
  if (String(url) !== 'https://api.resend.com/emails') throw new Error(`Blocked in preview: ${url}`);
  if (failMail) return new Response('simulated failure', { status: 500 });
  const mail = JSON.parse(init.body);
  const file = `.preview-outbox/${init.headers['idempotency-key']}.txt`;
  writeFileSync(file, `To: ${mail.to}\nReply-To: ${mail.reply_to}\nSubject: ${mail.subject}\n\n${mail.text}`);
  console.log(`Email NOT sent, saved to ${file}`);
  return Response.json({ id: 'preview' });
};
const kv = new Map();
const env = {
  ALLOWED_ORIGINS: base, MAIL_TO: 'preview@example.com', MAIL_FROM: 'preview@example.com', RESEND_API_KEY: 'preview',
  STORE: { get: async (k) => JSON.parse(kv.get(k) ?? 'null'), put: async (k, v) => void kv.set(k, v) },
};
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };

createServer(async (req, res) => {
  const url = new URL(req.url, base);
  if (url.pathname.startsWith('/api/')) {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    failMail = (req.headers.referer || '').includes('simulate=fail');
    const r = await worker.fetch(new Request(url, { method: req.method, headers: req.headers, body: chunks.length ? Buffer.concat(chunks) : undefined }), env);
    res.writeHead(r.status, Object.fromEntries(r.headers));
    return res.end(await r.text());
  }
  let file = join('dist', normalize(decodeURIComponent(url.pathname)));
  if (url.pathname.endsWith('/')) file = join(file, 'index.html');
  const found = existsSync(file) && extname(file);
  res.writeHead(found ? 200 : 404, { 'content-type': types[found ? extname(file) : '.html'] || 'application/octet-stream' });
  res.end(readFileSync(found ? file : 'dist/404.html'));
}).listen(port, () => console.log(`Preview at ${base}  (form emails are saved locally, not sent)`));
