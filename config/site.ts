/**
 * Central site configuration.
 *
 * Everything marked PLACEHOLDER must be replaced with real business details
 * before launch. Values can be overridden with environment variables
 * (see `.env.example`) so nothing needs to be edited in code for deployment.
 */

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteConfig = {
  name: "PAVITRAM",
  tagline: "Rituals, made simpler.",
  description:
    "Thoughtfully curated pooja kits, daily pooja essentials, festive collections and spiritual gifts. Order conveniently via WhatsApp.",
  url: siteUrl.replace(/\/$/, ""),
  announcement: "Thoughtfully curated pooja essentials, delivered with care.",
  locale: "en_IN",
  currency: "INR",

  /** WhatsApp ordering. Number format: country code + number, digits only. PLACEHOLDER. */
  whatsapp: {
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919999999999",
    displayNumber:
      process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY ?? "+91 99999 99999",
  },

  /** Contact details. PLACEHOLDER. */
  contact: {
    email: "hello@pavitram.example",
    phone: "+91 99999 99999",
    address: "Your business address, City, State – 000000",
    hours: "Mon – Sat, 10:00 AM – 7:00 PM IST",
  },

  /** PLACEHOLDER: replace with the real Instagram profile. */
  instagram: {
    handle: "@pavitram",
    url: "https://www.instagram.com/",
  },

  /** Shipping and policy copy used on product pages and the FAQ. PLACEHOLDER: confirm with the business. */
  delivery: {
    dispatch: "Orders are usually dispatched within 2–3 business days.",
    transit:
      "Delivery typically takes 4–7 business days across India, depending on your location.",
    charges:
      "Shipping charges, if any, are shared on WhatsApp before you confirm your order.",
    packaging:
      "Every kit is packed carefully so powders, wicks and brassware arrive in good condition.",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
] as const;
