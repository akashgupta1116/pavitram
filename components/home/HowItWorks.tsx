import { Compass, MessageCircle, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { howItWorks } from "@/data/content";

const icons = {
  compass: Compass,
  bag: ShoppingBag,
  message: MessageCircle,
} as const;

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="bg-earth py-20 md:py-28">
      <Container>
        <SectionHeading
          id="how-heading"
          tone="inverse"
          eyebrow="How it works"
          title="Three simple steps"
          description="No accounts, no checkout forms. Just a conversation with us on WhatsApp."
        />
        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          {howItWorks.map((step, index) => {
            const Icon = icons[step.icon];
            return (
              <li key={step.id} className="relative text-center">
                <span
                  aria-hidden="true"
                  className="font-serif text-7xl leading-none text-sand/70"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mx-auto -mt-4 flex size-14 items-center justify-center rounded-full border border-sand/50 bg-earth text-sand">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-2xl text-cream">{step.title}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-relaxed text-ivory/75">
                  {step.text}
                </p>
              </li>
            );
          })}
        </ol>
        <div className="mt-14 text-center">
          <Button href="/shop" variant="light" size="lg">
            Start exploring
          </Button>
        </div>
      </Container>
    </section>
  );
}
