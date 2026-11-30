import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getProductBySlug } from "@/lib/catalog";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const spotlight = getProductBySlug("griha-pravesh-pooja-kit");

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-ivory">
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
        <div className="animate-fade-up lg:col-span-5">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-sage-deep">
            Pooja kits &amp; essentials
          </p>
          <h1
            id="hero-heading"
            className="text-[3.25rem] leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.25rem]"
          >
            {siteConfig.tagline}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Everything you need for your sacred moments, thoughtfully curated in one
            place.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/shop" size="lg">
              Explore Collection
            </Button>
            <Button href="/about" variant="secondary" size="lg">
              Discover Pavitram
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <li>Curated kits</li>
            <li aria-hidden="true" className="text-sand">
              ·
            </li>
            <li>Packed with care</li>
            <li aria-hidden="true" className="text-sand">
              ·
            </li>
            <li>Order on WhatsApp</li>
          </ul>
        </div>

        <div className="relative lg:col-span-7">
          {/* Offset frame for an editorial, layered feel */}
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 hidden h-full w-[88%] rounded-md border border-sand sm:block lg:-right-5 lg:-top-5"
          />
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xl overflow-hidden rounded-md bg-sand/40 shadow-lift sm:aspect-[5/6] lg:ml-auto lg:max-w-none">
            <Image
              src="/images/hero/hero.jpg"
              alt="A brass thali with two lit diyas, a kalash, a pooja bell and a lotus beneath a marigold toran"
              fill
              priority
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
          {spotlight && (
            <Link
              href={`/products/${spotlight.slug}`}
              className="group absolute -bottom-5 left-4 flex items-center gap-4 rounded-md bg-cream p-4 pr-5 shadow-lift transition-transform duration-300 hover:-translate-y-0.5 sm:left-8 lg:-left-6"
            >
              <span>
                <span className="block text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-sage-deep">
                  Featured kit
                </span>
                <span className="mt-0.5 block font-serif text-xl leading-tight text-earth">
                  {spotlight.name}
                </span>
                <span className="mt-0.5 block text-sm text-muted">
                  {formatPrice(spotlight.price)}
                </span>
              </span>
              <ArrowRight
                aria-hidden="true"
                className="size-5 text-earth transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          )}
        </div>
      </Container>
    </section>
  );
}
