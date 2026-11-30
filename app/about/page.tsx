import type { Metadata } from "next";
import Image from "next/image";
import { Eye, Flower2, HandHeart, Sprout, Target } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "PAVITRAM makes pooja preparation simpler with thoughtfully curated kits and essentials. Learn about our story, mission, vision and philosophy.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About PAVITRAM", url: "/about" },
};

const principles = [
  {
    icon: Flower2,
    title: "Simple, not stripped back",
    text: "We remove the scramble, not the meaning. Every item in a kit has a place in the ritual.",
  },
  {
    icon: HandHeart,
    title: "Respect for tradition",
    text: "Families follow different customs. We list every item clearly and are happy to adjust a kit to yours.",
  },
  {
    icon: Sprout,
    title: "Care in the details",
    text: "From the order of items in a box to how powders are sealed, small details make a ritual feel calm.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-heading" className="bg-ivory">
        <Container className="grid items-center gap-10 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-sage-deep">
              About Pavitram
            </p>
            <h1 id="about-heading" className="text-5xl leading-[1.05] sm:text-6xl">
              A little more meaning in every ritual.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
              Pavitram is a modern Indian spiritual lifestyle brand. We offer
              thoughtfully curated pooja kits, daily pooja essentials, festive
              collections and spiritual gifts, so preparing for pooja feels simple and
              calm.
            </p>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-md bg-sand/40 shadow-lift">
            <Image
              src="/images/brand/about-wide.jpg"
              alt="A brass thali with a lit diya, a kalash and a pooja bell arranged in front of an arched wall"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section aria-labelledby="story-heading" className="bg-cream py-20 md:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-md bg-ivory shadow-soft">
              <Image
                src="/images/brand/about-portrait.jpg"
                alt="A gift box tied with a ribbon between two diyas and a marigold"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <SectionHeading
              as="h2"
              id="story-heading"
              align="left"
              eyebrow="Our story"
              title="Preparing for pooja should feel like part of the ritual"
            />
            <div className="mt-6 max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
              <p>
                For many households, preparing for pooja means a list in someone’s
                head, a trip to more than one shop, and a worry that something has been
                forgotten. The ritual itself is calm. The preparation rarely is.
              </p>
              <p>
                Pavitram brings the essentials together in one place. Our kits are
                organised around the occasions families actually celebrate, such as a
                new home, a festival or a daily practice, and every item inside is listed
                openly so you know what to expect.
              </p>
              <p>
                We want ordering to feel as personal as the pooja. That is why you place
                your order in a simple WhatsApp conversation with us, not through a
                maze of forms.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="mission-heading" className="bg-ivory py-20 md:py-28">
        <Container>
          <h2 id="mission-heading" className="sr-only">
            Our mission and vision
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Target,
                label: "Our mission",
                title: "Make pooja preparation simple and accessible",
                text: "To put everything a household needs for its rituals in one thoughtfully curated place, with clear contents, careful packing and honest, personal service.",
              },
              {
                icon: Eye,
                label: "Our vision",
                title: "A home where every ritual feels effortless",
                text: "To become the most trusted name for modern, meaningful pooja essentials, helping families keep their traditions alive without the stress of preparing for them.",
              },
            ].map(({ icon: Icon, label, title, text }) => (
              <div
                key={label}
                className="rounded-md border border-sand/70 bg-cream p-8 shadow-soft sm:p-10"
              >
                <Icon aria-hidden="true" className="size-8 text-sage-deep" strokeWidth={1.4} />
                <p className="mt-6 text-xs font-medium uppercase tracking-[0.22em] text-sage-deep">
                  {label}
                </p>
                <h3 className="mt-2 text-3xl leading-tight">{title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="philosophy-heading" className="bg-cream py-20 md:py-28">
        <Container>
          <SectionHeading
            id="philosophy-heading"
            eyebrow="Brand philosophy"
            title="What we believe"
            description="Three ideas guide how we choose, pack and present everything we offer."
          />
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, text }) => (
              <li key={title} className="text-center">
                <span className="inline-flex size-14 items-center justify-center rounded-full border border-sand bg-ivory text-sage-deep">
                  <Icon aria-hidden="true" className="size-6" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 text-2xl">{title}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/shop" size="lg">
              Explore the collection
            </Button>
            <Button href="/contact" variant="secondary" size="lg">
              Get in touch
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
