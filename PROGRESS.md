# Progress notes: pre-launch website

## Where things stand (29 Nov 2026)

- **Branch:** `pre-launch-website` (backed up on GitHub). `main` is untouched.
- **Live site:** unchanged. thebetterdate.co still shows the previous commercial homepage until this branch is merged into `main`, because a push to `main` deploys automatically.
- **Approach:** changes are made one section at a time, preserving the existing design, with each step approved before moving on.
- **Next:** publication. Set GitHub Pages Source = GitHub Actions, merge `pre-launch-website` into `main`, then run the publication-day checks in `PUBLICATION-CHECKLIST.md`.

## Completed 29 Nov 2026 (publication preparation)

- **Hero image:** the illustrative product image (WebP, ~200 KB) with a small "Illustrative product imagery" caption; old photo archived.
- **Temporarily hidden** (code kept, flags in `lib/content.ts`): the experience teasers section and its "Our experiences" links; the outdated contents photo (the "Everything thoughtfully prepared." copy is now centred); the placeholder Instagram icon.
- **Social sharing image:** temporary `public/og-image.jpg` from the hero image.
- **Contrast:** primary buttons and the "404" label use a deeper coral (`accent-strong`) to meet WCAG AA.
- **Checks:** build, lint and types pass; no broken links or images, console errors or horizontal overflow; navigation, Privacy Policy links and the signup form verified on desktop and mobile.

## Completed 29 Nov 2026

- **Privacy Policy** at `/privacy` with the approved content (last updated 29 November 2026). Linked from the footer and the signup form, and included in the sitemap with its own title, description and canonical URL.
- **Company disclosure** in the footer: Better Date Limited, registered in Scotland, company number and registered office. Stored once in `company` in `lib/site.ts`, which the Privacy Policy also reads.
- **MailerLite early access signup** (`components/EarlyAccessForm.tsx`, `lib/mailerlite.ts`):
  - Uses MailerLite's official embed script with our existing approved design.
  - Single opt-in, Early Access group, reCAPTCHA off. The embed's `takel` view-counting request is excluded.
  - MailerLite scripts load only when a visitor interacts with the form.
  - The form loads MailerLite's own jQuery copy first, so the script doesn't create its `ml_guid` browser identifier (Option B). This depends on the current behaviour of MailerLite's script; see the maintenance notes in `PUBLICATION-CHECKLIST.md`.
  - Accessible validation messages, a sending state and the success message "You're on the list!", shown only after MailerLite confirms success.
- **Development testing passed:**
  - A new signup: Active, Early Access group, no confirmation email.
  - A duplicate signup shows the success message.
  - A signup after unsubscribing reactivates the subscriber.
  - No cookies or browser storage; no tracking requests.
- **Consent evidence** in `records/consent-evidence/` (dated wording, form configuration, Privacy Policy version, form screenshots, what MailerLite records, and an assessment). No personal subscriber data is stored in this public repository.

## Completed 28 Nov 2026

- **Hero:** new headline "Better dates, deeper connection.", new supporting copy and a "Join early access" CTA.
- **How it works:** rewritten as the experience journey (A date arrives → Make time for each other → Unfold the experience), with icons reordered.
- **"More than just a date night.":** the mood selector became three static cards (Play, Discover, Connect).
- **Experience teasers ("Good things are in the making."):**
  - Three provisional "In the making" previews.
  - Prices, Edinburgh and buy buttons removed.
  - One shared "Join early access" CTA.
- **"Everything thoughtfully prepared.":** new checklist and closing copy.
- **FAQ:** new homepage section (`#faq`) with six questions in an accessible one-at-a-time accordion.
- **Final CTA ("Because one good date shouldn't be a rare occasion."):** signup form layout, section anchor `#early-access`.
- **Header, mobile menu and footer:**
  - New links: How it works, Our experiences, FAQ, Join early access. The mobile menu closes on tap.
  - The desktop nav stays on one line, switching to the menu below 880px.
  - The footer's Terms and Delivery links are hidden.
- **All "Join early access" buttons** go to `#early-access`.
- **SEO and sharing:**
  - New title, description and canonical.
  - Open Graph and X tags.
  - Organization and WebSite structured data.
  - Social image slot ready in `lib/site.ts`.
- **New logo** ("Logo Vertical_V1_28Nov26") in the header, footer and heart icon.
- **Branded 404 page** ("Looks like we've missed each other."). Old commercial URLs stay 404.
- **Kept for reuse:**
  - Unused commercial components and data (experiences, moods, pricing, old FAQs).
  - `archive/og-placeholder.svg`.
  - A local `git stash` with an earlier rejected rewrite, on this computer only.

## Outstanding

See [PUBLICATION-CHECKLIST.md](PUBLICATION-CHECKLIST.md):

- **Blocking:** set GitHub Pages Source = GitHub Actions before merging.
- **Publication day:** live verification, a live signup check, and the test subscriber decision.
- **Post-launch:** contents imagery and layout, experience teasers (content, images, restore), dedicated sharing image, favicon, Instagram, CTA headline wrapping, image optimisation, welcome email, email tracking review, unsubscribe verification, subscriber quality, data protection and retention review, registered office update, Search Console, and future GA4 with consent.

## Resume here

1. Check out `pre-launch-website` (or `main` once merged).
2. Work through the post-launch list in `PUBLICATION-CHECKLIST.md`, one change at a time.
