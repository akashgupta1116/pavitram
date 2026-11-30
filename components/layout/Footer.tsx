import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { footerLinks, siteConfig } from "@/config/site";
import { categories } from "@/data/categories";
import { generalEnquiryUrl } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { Logo } from "@/components/ui/Logo";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const linkClass = "text-sm text-ivory/75 transition-colors hover:text-cream";

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="mt-auto bg-charcoal text-ivory">
      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Logo inverse />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/75">
            {siteConfig.tagline} Thoughtfully curated pooja kits and essentials for a
            modern Indian home.
          </p>
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm text-ivory/85 transition-colors hover:text-cream"
          >
            <InstagramIcon className="size-5" />
            <span>
              Follow {siteConfig.instagram.handle}
              <span className="sr-only"> on Instagram (opens in a new tab)</span>
            </span>
          </a>
        </div>

        <nav aria-label="Quick links" className="lg:col-span-2">
          <h2 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-sand">
            Quick links
          </h2>
          <ul className="mt-5 space-y-3">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Shop categories" className="lg:col-span-3">
          <h2 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-sand">
            Shop
          </h2>
          <ul className="mt-5 space-y-3">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/shop?category=${category.slug}`} className={linkClass}>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-sand">
            Contact
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-ivory/75">
            <li className="flex gap-3">
              <MessageCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sand" />
              <a href={generalEnquiryUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cream">
                WhatsApp {siteConfig.whatsapp.displayNumber}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sand" />
              <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`} className="hover:text-cream">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sand" />
              <a href={`mailto:${siteConfig.contact.email}`} className="break-all hover:text-cream">
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sand" />
              <span>{siteConfig.contact.address}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-ivory/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Orders are placed and confirmed over WhatsApp.</p>
        </Container>
      </div>
    </footer>
  );
}
