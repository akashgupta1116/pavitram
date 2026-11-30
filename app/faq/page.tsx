import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqGroups } from "@/data/content";
import { generalEnquiryUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about PAVITRAM pooja kit contents, ordering on WhatsApp, shipping, payment, returns and cancellations.",
  alternates: { canonical: "/faq" },
  openGraph: { title: "FAQ | PAVITRAM", url: "/faq" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((group) =>
    group.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  ),
};

export default function FaqPage() {
  return (
    <>
      <section aria-labelledby="faq-heading" className="bg-ivory">
        <Container className="py-14 text-center md:py-20">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.24em] text-sage-deep">
            Help
          </p>
          <h1 id="faq-heading" className="text-5xl leading-[1.05] sm:text-6xl">
            Frequently asked questions
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
            Everything you might want to know about our kits, ordering on WhatsApp and
            delivery.
          </p>
        </Container>
      </section>

      <Container className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-14">
          {faqGroups.map((group) => (
            <section key={group.id} aria-labelledby={`faq-${group.id}`}>
              <h2 id={`faq-${group.id}`} className="mb-4 text-3xl">
                {group.title}
              </h2>
              <Accordion
                items={group.items.map(({ id, question, answer }) => ({
                  id,
                  question,
                  answer,
                }))}
              />
            </section>
          ))}
        </div>

        <div className="mx-auto mt-20 max-w-3xl rounded-md bg-ivory p-8 text-center sm:p-12">
          <h2 className="text-3xl">Still have a question?</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            We’re happy to help. Send us a message and we’ll get back to you.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={generalEnquiryUrl} variant="sage" size="lg">
              Ask on WhatsApp
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Contact details
            </Button>
          </div>
        </div>
      </Container>

      <JsonLd data={faqJsonLd} />
    </>
  );
}
