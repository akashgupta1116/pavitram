import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function BrandStory() {
  return (
    <section aria-labelledby="story-heading" className="bg-cream py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-ivory shadow-soft">
            <Image
              src="/images/brand/story.jpg"
              alt="A single lit brass diya flanked by marigolds, a bowl of haldi and incense"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 -z-10 hidden size-2/3 rounded-md bg-sand/50 sm:block"
          />
        </div>

        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-sage-deep">
            Our story
          </p>
          <h2 id="story-heading" className="text-4xl leading-[1.1] sm:text-5xl">
            A little more meaning in every ritual.
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              Pooja is meant to be a pause in the day, a few quiet minutes of
              gratitude. Too often it begins with a scramble: a missing packet of roli,
              no wicks left, a half-remembered list of what the occasion needs.
            </p>
            <p>
              Pavitram exists to take that scramble away. We bring together carefully
              chosen essentials into kits built around real rituals, so preparing for
              pooja feels simple, accessible and calm, and your attention can stay on
              the ritual itself.
            </p>
          </div>
          <Button href="/about" variant="secondary" size="lg" className="mt-9">
            Read our story
          </Button>
        </div>
      </Container>
    </section>
  );
}
