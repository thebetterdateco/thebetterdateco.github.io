export const siteUrl = "https://thebetterdate.co";
export const siteName = "The Better Date Co";
export const contactEmail = "hello@thebetterdate.co";

/**
 * Registered company details, used by the footer disclosure and the Privacy
 * Policy. Update them here (e.g. when the registered office changes) and both
 * places stay consistent.
 */
export const company = {
  legalName: "Better Date Limited",
  registeredIn: "Scotland",
  companyNumber: "907982",
  registeredOffice: "76 Tweedsmuir Drive, Edinburgh, Scotland, EH16 4XT",
  privacyEmail: "privacy@thebetterdate.co",
};

// Search results (title tag + meta description).
export const seo = {
  title: "The Better Date Co | At-Home Date Experiences for Couples",
  description:
    "Thoughtfully designed date experiences for couples. Enjoy meaningful time together with guided activities, shared discoveries and less planning. Join early access.",
};

// Social sharing previews (Facebook, WhatsApp, LinkedIn, X, etc.).
export const social = {
  title: "The Better Date Co — Better dates, deeper connection.",
  description: "Thoughtfully designed date experiences that make meaningful time together easier.",
};

/**
 * Social sharing image. While null, no image is declared and link previews
 * show the title and description only.
 *
 * To add the final image: save a 1200×630 PNG or JPG (ideally under 1 MB) as
 * e.g. public/og-image.png, then set:
 *   { path: "/og-image.png", width: 1200, height: 630, alt: "Short description of the image" }
 * Use an accurate, current brand/product image — not the outdated product photos.
 */
// Temporary (29 Nov 2026): the illustrative hero image, extended to 1200×630.
export const shareImage: { path: string; width: number; height: number; alt: string } | null = {
  path: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Illustrative presentation of a The Better Date Co date experience: an open envelope with a guide, stage envelopes and talk cards, a 'Let's do something better tonight' card and three sealed envelopes",
};
