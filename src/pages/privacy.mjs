import { site } from '../../site.config.mjs';
import { pageHead } from '../components.mjs';
export default {
  path: '/privacy/', crumb: 'Privacy Notice',
  title: 'Privacy Notice | Darafon Transport & Logistics Limited',
  description: 'How Darafon Transport & Logistics Limited uses the details you send through the quote and partnership forms on this website.',
  body: `
${pageHead('Privacy notice', 'What happens to the details you send us through this website.')}
<section class="section"><div class="wrap prose">
  <h2>What we collect</h2>
  <p>When you send a quote request or partnership enquiry, we receive the details you type into the form: your company, contact details and transportation requirement. Our form provider also processes your IP address to limit spam.</p>
  <h2>How we use it</h2>
  <p>We use the details to assess your requirement, prepare a quote and reply to you. We do not sell them or use them for unrelated marketing.</p>
  <h2>Where it goes</h2>
  <p>The form is processed by Cloudflare and delivered to our mailbox through the email service Resend. These companies handle the data on our behalf and may process it outside Nigeria. If you choose WhatsApp or email instead, those services’ own terms apply.</p>
  <h2>How long we keep it</h2>
  <p>The form system deletes its copy after 90 days. Emails about your enquiry stay in our mailbox for as long as we need them for the enquiry, any resulting work, and our legal records.</p>
  <h2>Your choices</h2>
  <p>You can ask to see, correct or delete your details, or withdraw your consent, by writing to <a href="mailto:${site.email}">${site.email}</a>. You may also complain to the Nigeria Data Protection Commission.</p>
  <h2>Cookies</h2>
  <p>This website does not use advertising or analytics cookies.</p>
</div></section>`,
};
