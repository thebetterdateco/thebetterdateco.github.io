# Publication checklist

Pre-launch website for thebetterdate.co. Published 29 Nov 2026. Last updated 29 Nov 2026.

## Before merging into `main` (blocking)

- [x] **GitHub Pages source.** Set to **GitHub Actions** by the repository owner (29 Nov 2026). Previously GitHub's built-in Jekyll "pages build and deployment" also ran on every push to `main`, alongside our `deploy.yml` workflow.

## Publication day (after merging)

- [x] **Deployment.** `pre-launch-website` merged into `main` (fast-forward to `ac3e7f0`) and deployed 29 Nov 2026 by `deploy.yml` (success; the Jekyll build no longer runs).
- [x] **Live verification (29 Nov 2026).** https://thebetterdate.co/ serves the new site with a valid HTTPS certificate; http, www and trybetterdate.com (incl. www) redirect with 301 to https://thebetterdate.co/. Checked on desktop and mobile: all sections, hero image and caption, navigation and anchors, mobile menu, Privacy Policy, company disclosure, 404 for old URLs, sitemap (home + privacy), robots.txt and sharing image; no broken images, console errors or horizontal overflow. The live form loads MailerLite on interaction, validates, and creates no `ml_guid`, cookies or browser storage.
- [x] **Live signup check (29 Nov 2026).** Genuine signup on thebetterdate.co by the owner: success message shown after MailerLite confirmed; no `ml_guid`, cookies, browser storage or tracking requests; MailerLite record Active, Early Access group, source "Website".
- [ ] **Test subscriber.** Decide whether to remove the test address from the Early Access group (or delete it) in MailerLite.

## Done for publication (29 Nov 2026)

- [x] Privacy Policy at `/privacy`; registered company details in the footer (`company` in `lib/site.ts`).
- [x] MailerLite early access signup (official embed script, single opt-in, Early Access group, reCAPTCHA off, `takel` excluded, no `ml_guid`/cookies). Development testing passed: new, duplicate, and re-signup after unsubscribe.
- [x] Consent evidence recorded and assessed (`records/consent-evidence/2026-11-29-early-access-consent-record.md`).
- [x] Privacy Policy reviewed against the tested integration: accurate, no changes needed.
- [x] Hero image: illustrative product image (WebP, ~200 KB) with the caption "Illustrative product imagery".
- [x] Social sharing image: temporary `public/og-image.jpg` (1200 × 630, the hero image with the background extended), set in `lib/site.ts`.
- [x] Temporarily hidden: experience teasers section and "Our experiences" links (`showExperienceTeasers` in `lib/content.ts`), the outdated contents photo (`showContentsImage`; photo moved to `archive/`), and the placeholder Instagram icon (`hidden` in `socialLinks`).
- [x] Contrast: primary buttons and the small "404" label use a deeper coral (`accent-strong`, 4.8:1 with white) to meet WCAG AA; other coral uses are large text or decorative.

## Post-launch

Content and imagery:

- [ ] **Hero image cropping at small laptop widths (next, 30 Nov 2026).** Between about 820px and 1100px wide the hero image is cropped by its 470px minimum height (21% of the width at 1024px, 36% at 860px), cutting the coral envelope and vase edges. Refine the layout for this range without changing desktop (≥1280px), tablet or mobile.
- [ ] Accurate product contents imagery.
- [ ] Restore the product contents image layout (`showContentsImage` in `lib/content.ts`; add the image at `public/images/package-flat-lay.png` or update the path in `app/page.tsx`).
- [ ] Finalise experience teaser titles, descriptions and durations (`experienceTeasers` in `lib/content.ts`; "~2 hours" is a placeholder).
- [ ] Generate experience teaser images (currently gradient placeholders).
- [ ] Restore the experience teasers section and navigation links (`showExperienceTeasers` in `lib/content.ts`).
- [ ] Dedicated social sharing image (1200 × 630) to replace the temporary one (`shareImage` in `lib/site.ts`).
- [ ] Branded favicon (from `public/brand/logo-icon.svg`).
- [ ] Instagram profile, then add its URL and unhide the icon (`socialLinks` in `lib/content.ts`), and link the website from the profile.
- [ ] Final CTA headline wrapping ("occasion." wraps onto its own line on desktop).
- [ ] Further image optimisation (e.g. responsive sizes for the hero image).

Email and subscribers:

- [ ] Automated welcome email.
- [ ] Review MailerLite email tracking settings (open/click tracking) against the Privacy Policy and consent.
- [ ] Verify unsubscribe works through an actual marketing email before wider campaigns.
- [ ] Monitor subscriber quality (reCAPTCHA is off; watch for spam or fake signups).

Data protection and company:

- [ ] Review ongoing data protection and retention arrangements (see the data protection notes below).
- [ ] Update the registered office address once changed with Companies House (`company.registeredOffice` in `lib/site.ts` updates the footer and Privacy Policy; record a new dated Privacy Policy version and consent evidence record).

Search and analytics:

- [ ] Google Search Console: verify thebetterdate.co and submit `https://thebetterdate.co/sitemap.xml` (now includes `/privacy/`).
- [ ] Future GA4 implementation, with a consent mechanism where required (UK GDPR/PECR) and a Privacy Policy update before it goes live.

## Data protection notes (open, not assumed resolved)

The Privacy Policy was re-checked against the tested integration on 29 Nov 2026 and is accurate as written. These points remain open for review; none blocks publication:

- [ ] **Indirect consent evidence.** MailerLite doesn't store the consent tick or wording per subscriber; evidence relies on the dated record plus the form's mandatory checkbox (conditions in the consent record, section 6). Revisit with MailerLite marketing permissions fields if the list grows, more forms are added, or a stronger per-subscriber record is wanted.
- [ ] **Email address in the submission URL.** MailerLite's official script sends the email as a URL parameter (JSONP request over HTTPS), so it may appear in MailerLite/Cloudflare request logs. Inherent to the official embed.
- [ ] **Third-party scripts when the form is used.** Using the form loads scripts from MailerLite's domains, which receive the visitor's IP address and browser details. Covered in general terms by Privacy Policy sections 3 and 5; consider naming it explicitly at the next policy update.
- [ ] **Processor terms and transfers.** Confirm the MailerLite data processing agreement applies to the account and how international transfers are safeguarded (Privacy Policy section 3 relies on this).

## Maintenance

- **MailerLite script dependency.** The signup form relies on the current behaviour of MailerLite's official `webforms.min.js`: its class names and success callback (`ml_webform_success_<id>`), and that it doesn't create the `ml_guid` browser identifier when jQuery is provided. Whenever the embed is regenerated, the script URL/version in `lib/mailerlite.ts` changes, or the form behaves unexpectedly: open the site in a private window, use the form, confirm no `ml_guid` appears in localStorage and no cookies are set, and make one test signup. Details in `lib/mailerlite.ts` and `components/EarlyAccessForm.tsx`.
- **Consent records.** Make a new dated record in `records/consent-evidence/` whenever the consent wording, form settings or Privacy Policy change. Keep real subscriber data outside this public repository.
