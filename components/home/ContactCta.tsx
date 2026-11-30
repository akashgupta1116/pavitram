import { Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { generalEnquiryUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { InstagramIcon } from "@/components/ui/InstagramIcon";

export function ContactCta() {
  return (
    <section aria-labelledby="cta-heading" className="bg-cream pb-20 md:pb-28">
      <Container>
        <div className="rounded-md bg-sage-deep px-6 py-14 text-center sm:px-12 md:py-20">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-ivory">
            Stay connected
          </p>
          <h2
            id="cta-heading"
            className="mx-auto max-w-2xl text-4xl leading-[1.1] text-cream sm:text-5xl"
          >
            Not sure what your pooja needs? Just ask.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ivory/95">
            Message us on WhatsApp for help choosing a kit, to ask about delivery for an
            upcoming festival, or simply to say hello. You can also follow our journey on
            Instagram.
          </p>
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button href={generalEnquiryUrl} variant="light" size="lg">
              <MessageCircle aria-hidden="true" className="size-5" />
              Chat on WhatsApp
            </Button>
            <Button
              href={siteConfig.instagram.url}
              size="lg"
              className="border border-cream/50 bg-transparent text-cream hover:border-cream hover:bg-cream/10"
            >
              <InstagramIcon className="size-5" />
              Follow on Instagram
            </Button>
            <Button
              href={`mailto:${siteConfig.contact.email}`}
              size="lg"
              className="bg-transparent text-cream hover:bg-cream/10"
            >
              <Mail aria-hidden="true" className="size-5" />
              Email us
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
