# Publication checklist

Outstanding items before the pre-launch website goes live on thebetterdate.co.
Status as of the `pre-launch-website` development checkpoint (28 Nov 2026).

## Blocking publication

- [ ] **MailerLite integration and signup testing.** The early access form in the final CTA section is layout-only and does not submit. Connect it to MailerLite (double opt-in, Early Access group, consent recorded) and test signup, confirmation, duplicate and unsubscribe flows on the live site.
- [ ] **Privacy Policy.** Footer and signup form link to `/privacy`, which currently returns 404. Write it once the MailerLite data processing is confirmed (a reference draft is kept in `git stash`).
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

## Before going live

- [ ] **Final production verification.** Merge `pre-launch-website` into `main` (this triggers the GitHub Pages deployment), then verify the live site: all sections, navigation and CTA anchors, signup flow, Privacy Policy, 404 page, sitemap/robots, sharing previews, and that the old domain still redirects.
