import { asset } from "@/lib/asset";

// Canonical brand assets (public/brand/*.svg), provided as source-of-truth
// vector files (current version: "Logo Vertical_V1_28Nov26", tightly cropped).
// logo-icon.svg is the same artwork cropped to just the heart mark via its
// viewBox, for spots that need the icon on its own.
// 172px wide keeps the logo the same visible size as the previous artwork,
// which had a lot of built-in padding and was displayed at 240px.

export function Logo({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={asset("/brand/logo-full.svg")} alt="The Better Date Co" className={`h-auto w-[172px] ${className}`} />
  );
}

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset("/brand/logo-icon.svg")} alt="" aria-hidden="true" className={className} />;
}
