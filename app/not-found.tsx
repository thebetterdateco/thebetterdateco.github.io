import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { LogoMark } from "@/components/Logo";

// Branded not-found page. With the static export this becomes out/404.html,
// which GitHub Pages serves with a real 404 status for any unknown URL.
// Next.js also adds <meta name="robots" content="noindex"> automatically.
export const metadata: Metadata = {
  title: "Page not found | The Better Date Co",
  // Don't inherit the homepage canonical/sharing URL from the root layout.
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-heading">
      <div className="mx-auto max-w-content px-5 py-[96px] text-center sm:px-8 dt:px-12 dt:py-[140px]">
        <LogoMark className="mx-auto h-9 w-9" />
        <p className="mt-6 text-small font-semibold tracking-[0.12em] text-accent-strong">404</p>
        <h1 id="not-found-heading" className="mx-auto mt-3 max-w-2xl font-display text-heading-mobile text-ink dt:text-heading">
          Looks like we&apos;ve missed each other.
        </h1>
        <p className="mx-auto mt-4 max-w-[560px] text-body text-ink-soft">
          The page you&apos;re looking for doesn&apos;t seem to exist. Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/" variant="primary" analyticsId="not_found_back_home">
            Back to homepage
          </Button>
        </div>
      </div>
    </section>
  );
}
