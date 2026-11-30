import { Leaf } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import type { Product } from "@/types/product";

/** "Product details" and "Delivery information" panels shown below the kit contents. */
export function ProductInfo({ product }: { product: Product }) {
  const { delivery } = siteConfig;
  return (
    <Container as="section" className="grid gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-20">
      <div>
        <h2 className="text-3xl sm:text-4xl">Product details</h2>
        <ul className="mt-6 space-y-3">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-muted">
              <Leaf aria-hidden="true" className="mt-1 size-4 shrink-0 text-sage" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        {product.tags.length > 0 && (
          <ul aria-label="Tags" className="mt-6 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-sand bg-ivory px-3 py-1 text-xs capitalize text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <h2 className="text-3xl sm:text-4xl">Delivery information</h2>
        <dl className="mt-6 space-y-5">
          <div>
            <dt className="text-sm font-medium text-charcoal">Dispatch</dt>
            <dd className="mt-1 text-muted">{delivery.dispatch}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-charcoal">Delivery time</dt>
            <dd className="mt-1 text-muted">{delivery.transit}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-charcoal">Shipping charges</dt>
            <dd className="mt-1 text-muted">{delivery.charges}</dd>
          </div>
          <div>
            <dt className="text-sm font-medium text-charcoal">Packaging</dt>
            <dd className="mt-1 text-muted">{delivery.packaging}</dd>
          </div>
        </dl>
      </div>
    </Container>
  );
}
