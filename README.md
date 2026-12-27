# darafonlogistics.com

Static website built with plain Node (no runtime dependencies), plus a small Cloudflare Worker that receives the two enquiry forms.

```
npm run preview   # build and open http://localhost:4173 (form emails are saved to .preview-outbox/, not sent)
npm test          # build and run all automated tests
npm run build     # write the site to dist/
```

| Path | What it is |
| --- | --- |
| `site.config.mjs` | Phone, email, WhatsApp, address, form endpoint |
| `src/data.mjs` | Services, industries and trucks |
| `src/pages/` | One file per page |
| `src/components.mjs`, `src/layout.mjs`, `src/icons.mjs` | Shared components, header, footer, metadata |
| `src/static/` | CSS, browser scripts, fonts, optimised images |
| `src/static/js/form-schema.js` | Form fields and validation, shared by page, browser and Worker |
| `worker/` | Enquiry endpoint. Setup: `worker/README.md` |
| `photos/` | Original photos. After changing one: `npm i --no-save sharp && npm run images` |

## Going live

Do these in order. The current site stays up until the last step.

1. Clear the blocking items in `docs/OWNER-CHECKLIST.md`.
2. Set up the Worker (`worker/README.md`).
3. In GitHub, Settings > Secrets and variables > Actions > Variables: add `FORM_ENDPOINT` (the Worker address) and, if used, `TURNSTILE_SITE_KEY`.
4. In GitHub, Settings > Pages: change Source to **GitHub Actions**. Do this *before* merging; the repository root no longer holds an `index.html`.
5. Merge `redesign/b2b-haulage` into `main`. The workflow tests, builds and publishes.
6. Check the live site and send one real enquiry through each form.

## Rolling back

The previous site is the tag `pre-redesign` (commit `1536523`). To restore it:

```
git checkout -b rollback pre-redesign && git push origin rollback
```

then in Settings > Pages set Source to "Deploy from a branch", branch `rollback`, folder `/ (root)`.
