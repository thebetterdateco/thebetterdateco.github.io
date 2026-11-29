import type { Metadata } from "next";
import type { ReactNode } from "react";
import { company, siteName, siteUrl } from "@/lib/site";

const pageTitle = "Privacy Policy | The Better Date Co";
const pageDescription =
  "How The Better Date Co (Better Date Limited) collects, uses, shares and protects your personal information, and how to exercise your privacy rights.";
const pageUrl = `${siteUrl}/privacy/`;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: pageUrl },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: pageUrl,
    siteName,
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
  },
};

// Same link style as the "Privacy Policy" link in the early access section.
const linkClassName = "underline underline-offset-2 transition-colors hover:text-ink";

function PrivacyEmail() {
  return (
    <a href={`mailto:${company.privacyEmail}`} className={linkClassName}>
      {company.privacyEmail}
    </a>
  );
}

function PolicySection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-divider pt-8">
      <h2 id={id} className="font-display text-card text-ink">
        {title}
      </h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

function PolicyList({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5 marker:text-accent">{children}</ul>;
}

function Term({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-ink">{children}</strong>;
}

export default function PrivacyPolicyPage() {
  return (
    <section aria-labelledby="privacy-heading">
      <div className="mx-auto max-w-content px-5 py-[72px] sm:px-8 dt:px-12 dt:py-[104px]">
        <article className="mx-auto max-w-3xl text-body text-ink-soft">
          <header>
            <h1 id="privacy-heading" className="font-display text-heading-mobile text-ink dt:text-heading">
              Privacy Policy
            </h1>
            <p className="mt-3 text-small text-ink-muted">
              Last updated: <time dateTime="2026-11-29">29 November 2026</time>
            </p>
          </header>

          <div className="mt-10 space-y-10">
            <PolicySection id="who-we-are" title="1. Who we are">
              <p>
                The Better Date Co is operated by {company.legalName}, registered in {company.registeredIn} under
                company number {company.companyNumber}. Registered office: {company.registeredOffice}.
              </p>
              <p>
                We are responsible for how your personal information is processed. For privacy enquiries, contact{" "}
                <PrivacyEmail />.
              </p>
            </PolicySection>

            <PolicySection id="what-we-collect" title="2. What we collect and why">
              <PolicyList>
                <li>
                  <Term>Early access:</Term> We collect your email address, consent records and associated signup
                  information, including timestamps and IP addresses where recorded, to send launch news and early
                  access opportunities. We rely on your consent.
                </li>
                <li>
                  <Term>Product research:</Term> We collect contact details, questionnaire responses, feedback,
                  interview notes and delivery addresses where necessary to organise voluntary product testing,
                  deliver experiences and improve our products. We rely on your consent.
                </li>
                <li>
                  <Term>Enquiries:</Term> We use your contact details and correspondence to respond to you, based on
                  our legitimate interest in managing business communications.
                </li>
                <li>
                  <Term>Website operation:</Term> Our service providers may process technical information, including
                  IP addresses, to operate and protect our website, based on our legitimate interest in maintaining a
                  secure and functional website.
                </li>
              </PolicyList>
              <p>
                We also process information where necessary to meet our legal obligations and maintain records of
                marketing permissions.
              </p>
              <p>
                Providing personal information is voluntary, but without relevant details we may be unable to fulfil
                your request or provide the opportunity you are interested in.
              </p>
              <p>Research participants are not added to our marketing list without separate consent.</p>
            </PolicySection>

            <PolicySection id="who-we-share-with" title="3. Who we share information with">
              <p>
                We use trusted service providers, including MailerLite (email marketing), Google Forms and Sheets
                (research), Microsoft 365 (email), GitHub Pages (website hosting), GoDaddy (domain management) and
                postal providers such as Royal Mail (deliveries).
              </p>
              <p>
                Some providers may process information outside the UK. Where required, we use appropriate legal
                safeguards, including adequacy regulations or applicable contractual protections. Contact us for
                details or copies of relevant safeguards.
              </p>
              <p>We may also share information where required by law. We do not sell your personal information.</p>
            </PolicySection>

            <PolicySection id="how-long-we-keep-information" title="4. How long we keep information">
              <PolicyList>
                <li>
                  <Term>Mailing list information:</Term> while subscribed, subject to periodic review.
                </li>
                <li>
                  <Term>Marketing consent and unsubscribe records:</Term> as necessary to demonstrate compliance and
                  respect your preferences.
                </li>
                <li>
                  <Term>Unsuccessful research applications:</Term> up to three months after recruitment ends.
                </li>
                <li>
                  <Term>Research participant information and identifiable feedback:</Term> up to 12 months after
                  participation ends.
                </li>
                <li>
                  <Term>Delivery addresses:</Term> up to three months after delivery.
                </li>
                <li>
                  <Term>General enquiries:</Term> up to 12 months after resolution.
                </li>
                <li>
                  <Term>Technical information:</Term> for as long as necessary to operate and secure our website.
                </li>
              </PolicyList>
              <p>
                Information may be retained longer where necessary for legal obligations or disputes. Genuinely
                anonymised research findings may be retained indefinitely.
              </p>
            </PolicySection>

            <PolicySection id="cookies" title="5. Cookies and website technologies">
              <p>
                Our website uses hosting and signup technologies to provide its functionality and maintain security.
                We do not currently use Google Analytics or advertising trackers.
              </p>
              <p>Where consent is legally required for website technologies, we will obtain it before using them.</p>
            </PolicySection>

            <PolicySection id="your-rights" title="6. Your rights">
              <p>
                You may have the right to access, correct, delete, restrict or transfer your personal information,
                object to its processing and withdraw consent.
              </p>
              <p>
                You can unsubscribe from marketing emails at any time using the unsubscribe link or by contacting us.
                Withdrawing consent does not affect processing carried out before withdrawal.
              </p>
              <p>
                To exercise your rights, contact <PrivacyEmail />.
              </p>
              <p>
                You also have the right to complain to the Information Commissioner&apos;s Office (ICO) at{" "}
                <a href="https://ico.org.uk/" className={linkClassName} target="_blank" rel="noopener noreferrer">
                  https://ico.org.uk/
                </a>{" "}
                or by calling{" "}
                <a href="tel:+443031231113" className={`${linkClassName} whitespace-nowrap`}>
                  0303 123 1113
                </a>
                .
              </p>
            </PolicySection>

            <PolicySection id="changes" title="7. Changes to this policy">
              <p>
                We may update this policy as our business develops. The latest version will always be available on our
                website.
              </p>
            </PolicySection>
          </div>
        </article>
      </div>
    </section>
  );
}
