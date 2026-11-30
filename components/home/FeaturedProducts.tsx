import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getFeaturedProducts } from "@/lib/catalog";

export function FeaturedProducts() {
  const products = getFeaturedProducts(8);

  return (
    <section aria-labelledby="featured-heading" className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          id="featured-heading"
          eyebrow="Featured"
          title="Our most-loved kits"
          description="Complete, ready-to-use kits and everyday essentials, each with its contents clearly listed."
        />
        <ProductGrid products={products} className="mt-14" />
        <div className="mt-14 text-center">
          <Button href="/shop" variant="secondary" size="lg">
            View all products
          </Button>
        </div>
      </Container>
    </section>
  );
}
