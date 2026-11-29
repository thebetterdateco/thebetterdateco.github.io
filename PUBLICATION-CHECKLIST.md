# Publication checklist

Outstanding items before the pre-launch website goes live on thebetterdate.co.
Status as of the `pre-launch-website` development checkpoint (last updated 29 Nov 2026).

## Blocking publication

- [x] **MailerLite integration.** Connected 29 Nov 2026 with MailerLite's official embed script (`components/EarlyAccessForm.tsx`, `lib/mailerlite.ts`). Single opt-in, Early Access group, reCAPTCHA off; the embed's `takel` request is deliberately excluded.
- [x] **Signup testing (development preview).** Passed 29 Nov 2026: new signup (Active, Early Access group, no confirmation email, no cookies or browser storage), duplicate signup (success message, accurate), and signup after unsubscribing (reactivated through a fresh, consented form submission). Remaining checks are listed under "Before going live".
- [x] **Consent evidence.** Subscriber record reviewed and assessed 29 Nov 2026 (`records/consent-evidence/2026-11-29-early-access-consent-record.md`, sections 5–6): considered sufficient for the pre-launch list on condition that this form stays the only website source for the Early Access group and a new dated record is made whenever the wording, form settings or Privacy Policy change.
- [x] **`ml_guid` local storage avoided (Option B, 29 Nov 2026).** The form loads MailerLite's own jQuery copy before `webforms.min.js`, so the script doesn't create its `ml_guid` identifier; verified in a fresh session (no localStorage, sessionStorage, IndexedDB or cookies). **Depends on the current behaviour of MailerLite's official script** (documented in `lib/mailerlite.ts`): re-check localStorage after using the form whenever the embed or script version changes, and before going live.
- [x] **Privacy Policy page.** Implemented at `/privacy` (29 Nov 2026) with the approved content. Footer and signup form link to it, it is in the sitemap, and the registered company details are shown in the footer (central config: `company` in `lib/site.ts`).
- [x] **Privacy Policy accuracy review.** Reviewed 29 Nov 2026 against the final integration and the test signup: no changes needed. Section 2 matches what MailerLite records (email, consent records, timestamp, IP); section 3 names MailerLite; section 5's "signup technologies" covers MailerLite's scripts, and no cookies, browser storage, analytics or trackers are used. Re-review if the integration changes.
- [ ] **Updated hero product imagery.** `public/images/hero-package.png` shows the outdated package.
- [ ] **Updated product contents imagery.** `public/images/package-flat-lay.png` shows the outdated package.
- [ ] **Final experience teaser titles, descriptions, durations and imagery.** Current content is provisional; "~2 hours" is a placeholder; images are gradient placeholders (`lib/content.ts` → `experienceTeasers`).
- [ ] **Final social sharing image.** 1200 × 630 PNG/JPG; set `shareImage` in `lib/site.ts`.
- [ ] **Instagram link.** Replace the placeholder `https://instagram.com` destination with the actual brand profile, or hide the icon (`lib/content.ts` → `socialLinks`).

## Improvements

- [ ] **Accessible coral variants.** Coral text and white-on-coral buttons measure ~3.2:1 (WCAG AA asks 4.5:1 for small text). Review accessible variants without compromising the brand identity.
- [ ] **Optimise replacement images for web performance.** Aim for ~200–300 KB JPG/WebP per photo (current PNGs are 2–3 MB and served unoptimised by the static export).
- [ ] **Favicon.** Add one using the existing brand symbol (`public/brand/logo-icon.svg`).
- [ ] **Final CTA headline wrapping.** "occasion." wraps onto its own line on desktop.
- [ ] **MailerLite form view statistics (optional).** The embed's `takel` request (apparently counts form views) is excluded; add it back only if form conversion statistics are wanted.

## Data protection notes (open, not assumed resolved)

The Privacy Policy was re-checked against the tested integration on 29 Nov 2026 and is accurate as written (no changes made). These points remain open for review:

- [ ] **Indirect consent evidence.** MailerLite doesn't store the consent tick or wording per subscriber; evidence relies on the dated record plus the form's mandatory checkbox (assessment and conditions in `records/consent-evidence/2026-11-29-early-access-consent-record.md`, section 6). Revisit with MailerLite marketing permissions fields (requires regenerating the embed) if the list grows, more forms are added, or a stronger per-subscriber record is wanted.
- [ ] **Email address in the submission URL.** MailerLite's official script sends the email as a URL parameter (JSONP request over HTTPS), so it may appear in MailerLite/Cloudflare request logs. Inherent to the official embed.
- [ ] **Third-party scripts when the form is used.** Using the form loads scripts from MailerLite's domains, which receive the visitor's IP address and browser details. Covered in general terms by Privacy Policy sections 3 and 5 ("signup technologies"); consider naming this explicitly at the next policy update.
- [ ] **Processor terms and transfers.** Confirm the MailerLite data processing agreement applies to the account and how MailerLite's international transfers are safeguarded (Privacy Policy section 3 relies on this). Not verified here.
- [ ] **`ml_guid` depends on script behaviour.** Avoided today (no cookies or browser storage), but could reappear if MailerLite changes its script; see Maintenance.

## Before going live

- [ ] **Test subscriber clean-up.** Decide whether to remove the test address from the Early Access group (or delete it) in MailerLite before launch, so it isn't counted or emailed as a real subscriber.
- [ ] **Live signup check.** After deployment, make one signup on thebetterdate.co and confirm the success message, the MailerLite record and that no `ml_guid`/cookies are created.
- [ ] **Unsubscribe link.** Confirm the unsubscribe link works in the first real email sent to the list.

- [ ] **Final production verification.** Merge `pre-launch-website` into `main` (this triggers the GitHub Pages deployment), then verify the live site: all sections, navigation and CTA anchors, signup flow, Privacy Policy, 404 page, sitemap/robots, sharing previews, and that the old domain still redirects.

## Maintenance (after launch)

- **MailerLite script dependency.** The signup form relies on the current behaviour of MailerLite's official `webforms.min.js`: its class names and success callback (`ml_webform_success_<id>`), and that it doesn't create the `ml_guid` browser identifier when jQuery is provided (Option B). Whenever the embed is regenerated, the script URL/version in `lib/mailerlite.ts` changes, or the form behaves unexpectedly: open the site in a private window, use the form, confirm no `ml_guid` appears in localStorage and no cookies are set, and make one test signup. Details in `lib/mailerlite.ts` and `components/EarlyAccessForm.tsx`.
- **Consent records.** Make a new dated record in `records/consent-evidence/` whenever the consent wording, form settings or Privacy Policy change. Keep real subscriber data outside this public repository.
