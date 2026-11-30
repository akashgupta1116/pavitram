import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getRelatedProducts } from "@/lib/catalog";
import type { Product } from "@/types/product";
import { ProductGrid } from "./ProductGrid";

export function RelatedProducts({ product }: { product: Product }) {
  const related = getRelatedProducts(product, 4);
  if (related.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="border-t border-sand/70">
      <Container className="py-16 md:py-20">
        <SectionHeading
          eyebrow="You may also like"
          title="Related products"
          id="related-heading"
        />
        <ProductGrid products={related} className="mt-12" />
      </Container>
    </section>
  );
}
