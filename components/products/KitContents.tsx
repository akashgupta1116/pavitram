import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Product } from "@/types/product";

export function KitContents({ product }: { product: Product }) {
  return (
    <section aria-labelledby="kit-contents-heading" className="bg-ivory py-16 md:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          id="kit-contents-heading"
          eyebrow={`${product.contents.length} items inside`}
          title="What’s Inside This Kit?"
          description="Every item is listed so you know exactly what to expect when your kit arrives."
        />
        <ol className="mx-auto mt-12 grid max-w-4xl gap-x-10 sm:grid-cols-2">
          {product.contents.map((item, index) => (
            <li
              key={item.name}
              className="flex items-start gap-4 border-b border-sand/80 py-4"
            >
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-cream text-sage-deep"
              >
                <Check className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-medium leading-snug text-charcoal">
                  <span className="sr-only">Item {index + 1}: </span>
                  {item.name}
                </p>
                <p className="mt-0.5 text-sm text-muted">{item.quantity}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
