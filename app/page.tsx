import Image from "next/image";
import { asset } from "@/lib/asset";
import { Check } from "lucide-react";
import { Button } from "@/components/Button";
import { EarlyAccessForm } from "@/components/EarlyAccessForm";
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
  showContentsImage,
  showExperienceTeasers,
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
          <figure className="mx-auto w-full min-w-0 max-w-md dt:max-w-none">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] dt:min-h-[470px]">
              <Image
                src={asset("/images/hero-product.webp")}
                alt="Illustrative presentation of a The Better Date Co date experience: an open cream envelope with a coral lining reading 'Everything you need for an unforgettable date. Open when you're ready.', holding 'The Journey' guide, a 'Stage 01' envelope, navy and green envelopes and 'Talk Cards'. Beside it, a card reading 'Let's do something better tonight', three sealed envelopes in coral, kraft and navy, and a vase of eucalyptus."
                fill
                priority
                sizes="(min-width: 820px) 55vw, 90vw"
                className="object-cover"
              />
            </div>
            {/* Final packaging and presentation are still in development. */}
            <figcaption className="mt-2 text-right text-[11px] leading-snug text-ink-muted">
              Illustrative product imagery
            </figcaption>
          </figure>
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

      {/* 4. Featured experiences (temporarily hidden: see showExperienceTeasers in lib/content.ts) */}
      {showExperienceTeasers ? (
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
      ) : null}

      {/* 5. What arrives in the package */}
      <section aria-labelledby="whats-inside-heading" id="whats-inside">
        <div
          className={`mx-auto grid max-w-content gap-10 px-5 py-[72px] sm:px-8 dt:items-center dt:gap-16 dt:px-12 dt:py-[104px] ${
            showContentsImage ? "dt:grid-cols-[1.05fr_0.95fr]" : ""
          }`}
        >
          {/* Product contents photo (temporarily hidden: see showContentsImage in lib/content.ts) */}
          {showContentsImage ? (
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px]">
            <Image
              src={asset("/images/package-flat-lay.png")}
              alt="Overhead photo of the package contents: an instructions booklet, a 'how it works' card and three sealed date-stage envelopes on a tabletop, with a small plant nearby"
              fill
              sizes="(min-width: 820px) 50vw, 90vw"
              className="object-cover"
            />
          </div>
          ) : null}
          <div className={showContentsImage ? "" : "mx-auto max-w-[560px]"}>
            <h2
              id="whats-inside-heading"
              className={`font-display text-heading-mobile text-ink dt:text-heading ${showContentsImage ? "" : "text-center"}`}
            >
              Everything thoughtfully prepared.
            </h2>
            <ul className={`mt-6 space-y-[14px] ${showContentsImage ? "" : "mx-auto w-fit"}`}>
              {packageChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-body text-ink">
                  <Check aria-hidden="true" className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent" strokeWidth={2} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className={`mt-6 text-body text-ink-soft ${showContentsImage ? "" : "text-center"}`}>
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

          <EarlyAccessForm />
        </div>
      </section>
    </>
  );
}
