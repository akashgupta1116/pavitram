import { Gem, MessageCircle, PackageCheck, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChoose } from "@/data/content";

const icons = {
  sparkles: Sparkles,
  gem: Gem,
  package: PackageCheck,
  message: MessageCircle,
} as const;

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          id="why-heading"
          eyebrow="Why Pavitram"
          title="Why choose Pavitram?"
          description="Small details, handled with care, so your ritual feels effortless."
        />
        <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.id} className="text-center sm:text-left">
                <span className="inline-flex size-14 items-center justify-center rounded-full border border-sand bg-cream text-sage-deep">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-2xl">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
