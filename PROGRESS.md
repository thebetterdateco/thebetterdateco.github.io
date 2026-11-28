# Progress notes: pre-launch website

## Where things stand (28 Nov 2026)

- **Branch:** `pre-launch-website` (backed up on GitHub). `main` is untouched.
- **Live site:** unchanged. thebetterdate.co still shows the previous commercial homepage until this branch is merged into `main`, because a push to `main` deploys automatically.
- **Approach:** changes are made one section at a time, preserving the existing design, with each step approved before moving on.

## Completed today

- **Hero:** new headline "Better dates, deeper connection.", new supporting copy and a "Join early access" CTA.
- **How it works:** rewritten as the experience journey (A date arrives → Make time for each other → Unfold the experience), with icons reordered.
- **"More than just a date night.":** the mood selector became three static cards (Play, Discover, Connect).
- **Experience teasers ("Good things are in the making."):**
  - Three provisional "In the making" previews.
  - Prices, Edinburgh and buy buttons removed.
  - One shared "Join early access" CTA.
- **"Everything thoughtfully prepared.":** new checklist and closing copy.
- **FAQ:** new homepage section (`#faq`) with six questions in an accessible one-at-a-time accordion.
- **Final CTA ("Because one good date shouldn't be a rare occasion."):** signup form layout only, which doesn't submit yet. Section anchor `#early-access`.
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
- **Final technical review:** build, lint and types pass; no overflow from 320 to 1440px; no console errors; all anchors verified.
- **Kept for reuse:**
  - Unused commercial components and data (experiences, moods, pricing, old FAQs).
  - `archive/og-placeholder.svg`.
  - A local `git stash` with an earlier rejected rewrite. It contains a draft Privacy Policy and MailerLite form for reference, and exists on this computer only.

## Outstanding

See [PUBLICATION-CHECKLIST.md](PUBLICATION-CHECKLIST.md) for the full list. The main blockers are:

- MailerLite signup (integration and testing)
- Privacy Policy
- new hero and contents product photos
- final teaser content and imagery
- social sharing image
- the real Instagram link

Before the production deployment, also confirm in GitHub → Settings → Pages that **Source = GitHub Actions**. Both our deploy workflow and GitHub's built-in "pages build and deployment" currently run on each push to `main`.

## Resume tomorrow here

1. Check out `pre-launch-website`.
2. Set up MailerLite: subscriber group, embedded form, double opt-in and the confirmation redirect.
3. Connect the existing early access form in the final CTA section to MailerLite, keeping its approved design. Then test signup, confirmation, duplicate and unsubscribe flows.
4. Write the Privacy Policy at `/privacy` based on the actual data processing (MailerLite, hosting, email).
