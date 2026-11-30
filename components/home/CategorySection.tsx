import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";

export function CategorySection() {
  return (
    <section aria-labelledby="categories-heading" className="bg-cream py-20 md:py-28">
      <Container>
        <SectionHeading
          id="categories-heading"
          eyebrow="Shop by category"
          title="Find what your ritual needs"
          description="From a single daily refill to a complete kit for a special occasion."
        />
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/shop?category=${category.slug}`}
                className="group block"
              >
                <span className="relative block aspect-[4/5] overflow-hidden rounded-md bg-ivory shadow-soft">
                  <Image
                    src={category.image.src}
                    alt={category.image.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </span>
                <span className="mt-5 block">
                  <span className="block font-serif text-2xl leading-tight text-earth sm:text-[1.75rem]">
                    {category.name}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {category.tagline}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-earth">
                    <span className="border-b border-earth/30 pb-0.5 transition-colors group-hover:border-earth">
                      Shop {category.name}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
