export const siteUrl = "https://thebetterdate.co";
export const siteName = "The Better Date Co";
export const contactEmail = "hello@thebetterdate.co";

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
export const shareImage: { path: string; width: number; height: number; alt: string } | null = null;
