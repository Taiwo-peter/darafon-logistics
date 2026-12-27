# Enquiry endpoint

GitHub Pages cannot run server code, so the forms post to this Cloudflare Worker. It validates the enquiry, keeps a copy for 90 days, emails it to `MAIL_TO`, and reports success only once the email provider accepts it.

Needs a Cloudflare account and a Resend account. Check each provider's current plan limits before relying on a free tier.

1. **Resend:** add the domain `darafonlogistics.com` and create the DNS records it lists at your DNS host (Namecheap). Done 27 December 2026 with two CNAME records, `send` and `rsend`. Keep them alongside the existing Zoho records. Do not replace the existing MX or root SPF records, or company email will stop. Then create an API key limited to sending.
2. **Worker** (Node 22 or newer), from this folder:
   ```
   npx wrangler login
   npx wrangler kv namespace create STORE     # done; the id is in wrangler.toml
   npx wrangler secret put RESEND_API_KEY
   npx wrangler deploy                        # prints the Worker address
   ```
3. **Turnstile** (recommended spam check): create a widget for `darafonlogistics.com`, then `npx wrangler secret put TURNSTILE_SECRET`, and set the site key as the GitHub variable `TURNSTILE_SITE_KEY`. Set both or neither.
4. Set the Worker address as the GitHub variable `FORM_ENDPOINT` and redeploy the site.

If email fails, the visitor is told it was not sent and offered email or WhatsApp. Errors appear in `npx wrangler tail`.
