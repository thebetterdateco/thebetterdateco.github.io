import Link from "next/link";
import { headerCta, headerNavLinks } from "@/lib/content";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { MobileNav } from "@/components/MobileNav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-divider bg-paper/90 backdrop-blur relative">
      <div className="mx-auto flex h-[76px] max-w-content items-center justify-between gap-4 px-5 sm:px-8 dt:px-12">
        <Link href="/" aria-label="The Better Date Co home" className="shrink-0">
          <Logo />
        </Link>

        {/* Full nav needs ~840px on one line, so it switches to the mobile
            menu below 880px (wider than the site-wide 820px breakpoint). */}
        <nav aria-label="Primary" className="hidden items-center gap-8 min-[880px]:flex">
          <ul className="flex items-center gap-8">
            {headerNavLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="whitespace-nowrap text-nav text-ink-soft transition-colors hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            href={headerCta.href}
            variant="primary"
            size="compact"
            analyticsId="nav_join_early_access"
            className="whitespace-nowrap"
          >
            {headerCta.label}
          </Button>
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
