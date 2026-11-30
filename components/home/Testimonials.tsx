import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sampleTestimonials } from "@/data/content";

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="bg-cream py-20 md:py-28">
      <Container>
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Sample testimonials"
          title="What a Pavitram experience should feel like"
          description="Illustrative sample content for design purposes. These are not verified customer reviews."
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {sampleTestimonials.map((testimonial) => (
            <li key={testimonial.id}>
              <figure className="flex h-full flex-col rounded-md border border-sand/70 bg-ivory/60 p-8 shadow-soft">
                <Quote aria-hidden="true" className="size-8 text-sage" strokeWidth={1.25} />
                <blockquote className="mt-4 flex-1 font-serif text-2xl leading-snug text-earth">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-sand/70 pt-4 text-sm text-muted">
                  <span className="font-medium text-charcoal">Sample</span> ·{" "}
                  {testimonial.persona}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
