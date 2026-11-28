import Image from "next/image";
import { asset } from "@/lib/asset";
import { Check } from "lucide-react";
import Link from "next/link";
import { Button, primaryButtonClassName } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { HowItWorksStep } from "@/components/HowItWorksStep";
import { MoodCard } from "@/components/MoodCard";
import { ExperienceTeaserCard } from "@/components/ExperienceTeaserCard";
import { LogoMark } from "@/components/Logo";
import { FaqAccordion } from "@/components/FaqAccordion";
import { contactEmail, siteName, siteUrl } from "@/lib/site";
import {
  experienceQualities,
  experienceTeasers,
  headerCta,
  homepageFaqs,
  howItWorksSteps,
  packageChecklist,
} from "@/lib/content";

// Minimal, factual structured data (no products, prices or locations).
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      url: `${siteUrl}/`,
      logo: `${siteUrl}/brand/logo-full.svg`,
      email: contactEmail,
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: siteName,
      url: `${siteUrl}/`,
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      {/* 1. Hero */}
      <section id="hero">
        <div className="mx-auto grid max-w-content gap-12 px-5 pb-[72px] pt-[72px] sm:px-8 dt:grid-cols-[0.82fr_1.18fr] dt:items-center dt:gap-[72px] dt:px-12 dt:pb-[104px] dt:pt-24">
          <div className="dt:max-w-[470px]">
            <h1 className="font-display text-hero-mobile text-ink dt:text-hero">
              Better dates,
              <br />
              <span className="text-accent">deeper</span>
              <br />
              connection.
            </h1>
            <p className="mb-8 mt-6 max-w-[420px] text-body text-ink-soft">
              Thoughtfully designed date experiences that help you make the most of your time together, without
              the planning.
            </p>
            <Button href={headerCta.href} variant="primary" analyticsId="hero_join_early_access">
              Join early access
            </Button>
          </div>
          <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-[8px] dt:max-w-none dt:min-h-[470px]">
            <Image
              src={asset("/images/hero-package.png")}
              alt="The Better Date Co package: a kraft envelope printed with the logo, a note card reading 'Let's do something better tonight', and three sealed date-stage envelopes, styled next to a eucalyptus plant"
              fill
              priority
              sizes="(min-width: 820px) 55vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. How it works */}
      <section aria-labelledby="how-it-works-heading" id="how-it-works" className="bg-paper-dim">
        <div className="mx-auto max-w-content px-5 py-14 sm:px-8 dt:px-12">
          <h2 id="how-it-works-heading" className="sr-only">
            A date that unfolds together.
          </h2>
          <div className="grid gap-12 dt:grid-cols-3 dt:divide-x dt:divide-line">
            {howItWorksSteps.map((step) => (
              <HowItWorksStep key={step.number} {...step} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Mood selection */}
      <section aria-labelledby="mood-selection-heading" id="mood-selection">
        <div className="mx-auto max-w-content px-5 py-[72px] sm:px-8 dt:px-12 dt:py-[104px]">
          <SectionHeading id="mood-selection-heading" heading="More than just a date night." />
          <div className="mt-12 grid gap-6 dt:grid-cols-3">
            {experienceQualities.map((quality) => (
              <MoodCard key={quality.title} quality={quality} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured experiences */}
      <section aria-labelledby="featured-experiences-heading" id="featured-experiences" className="bg-paper-dim">
        <div className="mx-auto max-w-content px-5 py-[72px] sm:px-8 dt:px-12 dt:py-[104px]">
          <SectionHeading
            id="featured-experiences-heading"
            heading="Good things are in the making."
            supporting="A little glimpse into the experiences we're creating for you."
          />
          <div className="mt-12 grid gap-6 dt:grid-cols-3">
            {experienceTeasers.map((teaser) => (
              <ExperienceTeaserCard key={teaser.title} teaser={teaser} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="text-body text-ink-soft">Be among the first to discover what&apos;s inside.</p>
            <div className="mt-6 flex justify-center">
              <Button href={headerCta.href} variant="primary" analyticsId="featured_join_early_access">
                Join early access
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. What arrives in the package */}
      <section aria-labelledby="whats-inside-heading" id="whats-inside">
        <div className="mx-auto grid max-w-content gap-10 px-5 py-[72px] sm:px-8 dt:grid-cols-[1.05fr_0.95fr] dt:items-center dt:gap-16 dt:px-12 dt:py-[104px]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px]">
            <Image
              src={asset("/images/package-flat-lay.png")}
              alt="Overhead photo of the package contents: an instructions booklet, a 'how it works' card and three sealed date-stage envelopes on a tabletop, with a small plant nearby"
              fill
              sizes="(min-width: 820px) 50vw, 90vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 id="whats-inside-heading" className="font-display text-heading-mobile text-ink dt:text-heading">
              Everything thoughtfully prepared.
            </h2>
            <ul className="mt-6 space-y-[14px]">
              {packageChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-body text-ink">
                  <Check aria-hidden="true" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent" strokeWidth={2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-body text-ink-soft">
              You&apos;ll know what to expect before your date, without spoiling the surprises.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" id="faq">
        <div className="mx-auto max-w-content px-5 py-[72px] sm:px-8 dt:px-12 dt:py-[104px]">
          <SectionHeading id="faq-heading" heading="Frequently asked questions." />
          <div className="mx-auto mt-12 max-w-3xl">
            <FaqAccordion items={homepageFaqs} />
          </div>
        </div>
      </section>

      {/* 6. Final call to action */}
      <section aria-labelledby="final-cta-heading" id="early-access" className="bg-paper-dim">
        <div className="mx-auto max-w-content px-5 py-[72px] text-center sm:px-8 dt:px-12 dt:py-[104px]">
          <LogoMark className="mx-auto h-9 w-9" />
          <SectionHeading id="final-cta-heading" heading="Because one good date shouldn't be a rare occasion." />
          <div className="mx-auto mt-4 max-w-[560px] space-y-3 text-body text-ink-soft">
            <p>We&apos;re creating new experiences to help you keep discovering, laughing and connecting together.</p>
            <p>Join our early access list and be among the first to experience what&apos;s coming.</p>
          </div>

          {/* Layout preview only: deliberately not a <form>, and the button does
              nothing, so no data is submitted or collected. The working
              MailerLite signup replaces this in a later iteration. */}
          <div className="mx-auto mt-8 max-w-[520px]">
            <div className="flex flex-col gap-3 dt:flex-row">
              <label htmlFor="early-access-email" className="sr-only">
                Email address
              </label>
              <input
                id="early-access-email"
                type="email"
                autoComplete="email"
                placeholder="Your email address"
                className="min-h-[48px] w-full rounded-[5px] border border-line bg-surface px-4 text-body text-ink placeholder:text-ink-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dt:flex-1"
              />
              <button type="button" className={`${primaryButtonClassName} shrink-0`} data-analytics-id="early_access_join">
                Join early access
              </button>
            </div>
            <div className="mt-4 flex items-start justify-center gap-2.5 text-left">
              <input
                id="early-access-consent"
                type="checkbox"
                className="mt-[3px] h-4 w-4 shrink-0 accent-accent"
              />
              <label htmlFor="early-access-consent" className="text-small text-ink-soft">
                I&apos;d like to receive launch news and early access opportunities by email from The Better Date Co.
              </label>
            </div>
            <p className="mt-3 text-small text-ink-muted">
              Unsubscribe anytime.{" "}
              <Link href="/privacy" className="underline underline-offset-2 transition-colors hover:text-ink">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
