import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { generalEnquiryUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with PAVITRAM on WhatsApp, phone, email or Instagram for help choosing a pooja kit or placing an order.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact PAVITRAM", url: "/contact" },
};

function ContactRow({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon | typeof InstagramIcon;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex items-start gap-4 border-b border-sand/70 py-5 last:border-b-0">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-ivory text-sage-deep">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="text-sm text-muted">{label}</p>
        <div className="mt-0.5 text-lg text-charcoal">{children}</div>
      </div>
    </li>
  );
}

export default function ContactPage() {
  const { contact, instagram, whatsapp } = siteConfig;
  const linkClass = "break-words underline-offset-4 hover:text-earth hover:underline";

  return (
    <>
      <section aria-labelledby="contact-heading" className="bg-ivory">
        <Container className="py-14 text-center md:py-20">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-sage-deep">
            Contact us
          </p>
          <h1 id="contact-heading" className="text-5xl leading-[1.05] sm:text-6xl">
            We’d love to hear from you
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
            Questions about a kit, help choosing for an occasion, or an order in
            progress. The quickest way to reach us is on WhatsApp.
          </p>
        </Container>
      </section>

      <Container className="grid gap-12 py-16 md:py-24 lg:grid-cols-5 lg:gap-16">
        <div className="lg:col-span-2">
          <div className="rounded-md bg-sage-deep p-8 text-cream shadow-soft sm:p-10">
            <MessageCircle aria-hidden="true" className="size-9 text-sand" strokeWidth={1.4} />
            <h2 className="mt-5 text-3xl text-cream">Message us on WhatsApp</h2>
            <p className="mt-3 leading-relaxed text-ivory/95">
              Ask a question, share the date of your pooja, or place an order. We reply
              during our working hours.
            </p>
            <Button href={generalEnquiryUrl} variant="light" size="lg" fullWidth className="mt-7">
              <MessageCircle aria-hidden="true" className="size-5" />
              Chat on WhatsApp
            </Button>
            <p className="mt-4 text-sm text-ivory/90">{whatsapp.displayNumber}</p>
          </div>
        </div>

        <div className="lg:col-span-3">
          <h2 className="text-3xl">Contact details</h2>
          <ul className="mt-4">
            <ContactRow icon={Phone} label="Phone">
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className={linkClass}>
                {contact.phone}
              </a>
            </ContactRow>
            <ContactRow icon={Mail} label="Email">
              <a href={`mailto:${contact.email}`} className={linkClass}>
                {contact.email}
              </a>
            </ContactRow>
            <ContactRow icon={InstagramIcon} label="Instagram">
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {instagram.handle}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </ContactRow>
            <ContactRow icon={MapPin} label="Address">
              {contact.address}
            </ContactRow>
            <ContactRow icon={Clock} label="Working hours">
              {contact.hours}
            </ContactRow>
          </ul>
        </div>
      </Container>
    </>
  );
}
