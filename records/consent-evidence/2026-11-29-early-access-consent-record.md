# Consent evidence: early access signup form

**Record date:** 29 November 2026
**Purpose:** dated copy of the consent wording, form configuration and Privacy Policy version in use when the MailerLite early access signup was connected, kept as supporting evidence for marketing consent.
**Website version:** branch `pre-launch-website`, built on commit `7911cee` plus the MailerLite integration and Privacy Policy changes of 29 Nov 2026 (to be committed). Replace this line with the final commit hash once committed.
**Status:** development preview. Not yet published on thebetterdate.co.

Screenshots of the form as shown to visitors (29 Nov 2026):

- Desktop: [2026-11-29-early-access-form-desktop.jpg](2026-11-29-early-access-form-desktop.jpg)
- Mobile: [2026-11-29-early-access-form-mobile.jpg](2026-11-29-early-access-form-mobile.jpg)

---

## 1. What visitors see

Location: homepage, final section (`/#early-access`).

**Section heading:** Because one good date shouldn't be a rare occasion.

**Supporting copy:**

> We're creating new experiences to help you keep discovering, laughing and connecting together.
>
> Join our early access list and be among the first to experience what's coming.

**Form:**

- Email field, placeholder "Your email address" (accessible label "Email address").
- Button: **Join early access**
- Consent checkbox, **unticked by default**, with the label:

> I'd like to receive launch news and early access opportunities by email from The Better Date Co.

- Below the form: "Unsubscribe anytime." followed by a link "Privacy Policy" to `/privacy`.

**Success message** (shown only after MailerLite confirms the submission):

> **You're on the list!**
>
> We're looking forward to sharing what's coming next at The Better Date Co.
>
> Here's to better dates and deeper connection.

## 2. How consent is collected

- The form can't be submitted unless the consent checkbox is ticked. MailerLite's own validation (`ml-validate-required`) enforces this. Without JavaScript, the browser's `required` validation enforces it.
- As in MailerLite's official embed code, the checkbox has no field name. Its ticked state and wording are **not** sent to MailerLite. What MailerLite stores about each signup is to be confirmed from the first genuine test signup (see section 5).
- The email address is required and must be a valid format.

## 3. MailerLite form configuration

As configured in MailerLite (per the account owner, 29 Nov 2026):

| Setting | Value |
| --- | --- |
| Form name | Website — Early Access |
| Form type | Embedded form (official HTML embed, restyled with the site's design) |
| Subscriber group | Early Access |
| Opt-in | Single opt-in enabled; double opt-in disabled |
| reCAPTCHA | Disabled |
| Marketing consent checkbox | Enabled (required) |
| Success message | Custom (text as in section 1) |
| Sending domain | thebetterdate.co (authenticated) |
| Marketing permissions (GDPR) fields | Not used |

Embed identifiers in use (public, from the embed code; also in `lib/mailerlite.ts`):

- Webform ID: `49209915` (container `mlb2-49209915`)
- Submit endpoint: `https://assets.mailerlite.com/jsonp/2831616/forms/205463058101831261/subscribe`
- Script: `https://groot.mailerlite.com/js/w/webforms.min.js?v83147fa8ce2d95cb73ece7f28b469519`
- Data submitted: `fields[email]`, `ml-submit=1`, `anticsrf=true`, plus `ajax=1` and an empty `guid` added by MailerLite's script. (The script's `ml_guid` browser identifier is not created, because the site provides jQuery to the script; see `lib/mailerlite.ts`.)

## 4. Privacy Policy version in force

Published at `/privacy`, "Last updated: 29 November 2026". Full text at the time of this record:

> **Privacy Policy**
> Last updated: 29 November 2026
>
> **1. Who we are**
> The Better Date Co is operated by Better Date Limited, registered in Scotland under company number 907982. Registered office: 76 Tweedsmuir Drive, Edinburgh, Scotland, EH16 4XT.
> We are responsible for how your personal information is processed. For privacy enquiries, contact privacy@thebetterdate.co.
>
> **2. What we collect and why**
> - Early access: We collect your email address, consent records and associated signup information, including timestamps and IP addresses where recorded, to send launch news and early access opportunities. We rely on your consent.
> - Product research: We collect contact details, questionnaire responses, feedback, interview notes and delivery addresses where necessary to organise voluntary product testing, deliver experiences and improve our products. We rely on your consent.
> - Enquiries: We use your contact details and correspondence to respond to you, based on our legitimate interest in managing business communications.
> - Website operation: Our service providers may process technical information, including IP addresses, to operate and protect our website, based on our legitimate interest in maintaining a secure and functional website.
>
> We also process information where necessary to meet our legal obligations and maintain records of marketing permissions.
> Providing personal information is voluntary, but without relevant details we may be unable to fulfil your request or provide the opportunity you are interested in.
> Research participants are not added to our marketing list without separate consent.
>
> **3. Who we share information with**
> We use trusted service providers, including MailerLite (email marketing), Google Forms and Sheets (research), Microsoft 365 (email), GitHub Pages (website hosting), GoDaddy (domain management) and postal providers such as Royal Mail (deliveries).
> Some providers may process information outside the UK. Where required, we use appropriate legal safeguards, including adequacy regulations or applicable contractual protections. Contact us for details or copies of relevant safeguards.
> We may also share information where required by law. We do not sell your personal information.
>
> **4. How long we keep information**
> - Mailing list information: while subscribed, subject to periodic review.
> - Marketing consent and unsubscribe records: as necessary to demonstrate compliance and respect your preferences.
> - Unsuccessful research applications: up to three months after recruitment ends.
> - Research participant information and identifiable feedback: up to 12 months after participation ends.
> - Delivery addresses: up to three months after delivery.
> - General enquiries: up to 12 months after resolution.
> - Technical information: for as long as necessary to operate and secure our website.
>
> Information may be retained longer where necessary for legal obligations or disputes. Genuinely anonymised research findings may be retained indefinitely.
>
> **5. Cookies and website technologies**
> Our website uses hosting and signup technologies to provide its functionality and maintain security. We do not currently use Google Analytics or advertising trackers.
> Where consent is legally required for website technologies, we will obtain it before using them.
>
> **6. Your rights**
> You may have the right to access, correct, delete, restrict or transfer your personal information, object to its processing and withdraw consent.
> You can unsubscribe from marketing emails at any time using the unsubscribe link or by contacting us. Withdrawing consent does not affect processing carried out before withdrawal.
> To exercise your rights, contact privacy@thebetterdate.co.
> You also have the right to complain to the Information Commissioner's Office (ICO) at https://ico.org.uk/ or by calling 0303 123 1113.
>
> **7. Changes to this policy**
> We may update this policy as our business develops. The latest version will always be available on our website.

## 5. What MailerLite actually retains

First genuine signup test: 29 Nov 2026, development preview, using an email address controlled by the account owner.

**On the website:** MailerLite's script sent one submission to `assets.mailerlite.com` (`fields[email]`, `ml-submit`, `anticsrf`, `ajax`, empty `guid`). The success message appeared, which happens only after MailerLite confirms success. No cookies, localStorage, sessionStorage or IndexedDB entries were created, and no `takel` or tracking request was made. No confirmation email was received (single opt-in, as intended).

**In the MailerLite subscriber profile:**

| Item | Recorded in MailerLite? | Notes |
| --- | --- | --- |
| Status | Yes | Active immediately (single opt-in) |
| Group | Yes | Early Access |
| Signup source | Yes | Shown as "Website" (the form name was not shown in this field) |
| Signup date and time | Yes | Correct date and time of the test |
| Signup IP address | Yes | Value deliberately not copied here |
| Location | Not checked | |
| Opt-in/confirmation fields | Not checked | No confirmation step with single opt-in |
| Activity history | Yes | Shows the signup |
| Consent or marketing permission field | Not found | Expected: MailerLite's marketing permissions fields are not used |

**Further tests (29 Nov 2026, same test address):**

- **Duplicate signup** (address already active): MailerLite confirmed success and the site showed "You're on the list!", which is accurate because the person is on the list.
- **Signup after unsubscribing** (subscriber unsubscribed in MailerLite, then signed up again through the form): MailerLite reactivated the subscriber and the site showed the success message. Reactivation happens only through a new form submission, which requires ticking the consent box again, so it reflects fresh consent; the new signup appears in MailerLite.
- After both tests: no cookies or browser storage, no `takel` or tracking request, no console errors.

This repository is public. Actual subscriber records, email addresses, IP addresses, CSV exports and unredacted screenshots are held privately by the account owner, outside this repository.

## 6. Assessment of the consent evidence

This is a practical assessment against the UK GDPR requirement to be able to demonstrate consent (Article 7(1)) and the ICO's guidance on consent records (who, when, how, what they were told, and whether consent was withdrawn). It is not legal advice.

| What must be shown | Evidence |
| --- | --- |
| Who consented | The subscriber record (email address) in MailerLite |
| When | Signup date and time in the subscriber record |
| How | Source "Website", signup IP address and activity entry; group Early Access, which only this form adds people to |
| What they were told | This dated record: exact consent wording, form configuration, screenshots and the Privacy Policy version in force |
| That consent was a clear, affirmative act | The form cannot be submitted unless the unticked-by-default checkbox is ticked (MailerLite's validation; browser `required` without JavaScript), as documented in section 2 and in the site's version history |
| Withdrawal | MailerLite records unsubscribes; every marketing email includes an unsubscribe link |

**Conclusion:** taken together, these records provide a reasonable and proportionate way to demonstrate consent for the pre-launch early access list, provided that:

1. this embedded form remains the only website source that adds subscribers to the Early Access group (so source "Website" + group + timestamp identify this form);
2. a new dated record is made whenever the consent wording, form settings or Privacy Policy change, and the site's version history is kept;
3. nobody is added to the Early Access group by other means (e.g. manual imports) without their own consent evidence.

**Limitation:** MailerLite does not store the checkbox state or the wording per subscriber, so the evidence that a specific person ticked the box is indirect (the form could not be submitted otherwise). If the list grows, more signup forms are added, or a stronger per-subscriber record is wanted, enable MailerLite's marketing permissions fields (requires regenerating the embed).

## 7. Updating this record

If the consent wording, form settings or Privacy Policy change, add a new dated record rather than editing this one.
