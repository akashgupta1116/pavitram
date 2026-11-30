import Image from "next/image";
import Link from "next/link";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { getCategory } from "@/data/categories";
import { formatPrice, getDiscountPercent } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  /** Set on above-the-fold cards so the image loads eagerly. */
  priority?: boolean;
  sizes?: string;
}

export function ProductCard({
  product,
  priority = false,
  sizes = "(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 33vw, 50vw",
}: ProductCardProps) {
  const [primary] = product.images;
  const discount = getDiscountPercent(product.price, product.originalPrice);
  const category = getCategory(product.category);
  const href = `/products/${product.slug}`;

  return (
    <article className="group flex h-full flex-col">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[4/5] overflow-hidden rounded-md bg-ivory shadow-soft"
      >
        <Image
          src={primary.src}
          alt=""
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {!product.inStock && (
            <span className="rounded-sm bg-charcoal px-2 py-1 text-[0.6875rem] font-medium uppercase tracking-wider text-cream">
              Sold out
            </span>
          )}
          {product.inStock && discount > 0 && (
            <span className="rounded-sm bg-cream px-2 py-1 text-[0.6875rem] font-medium uppercase tracking-wider text-earth">
              Save {discount}%
            </span>
          )}
        </div>
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        {category && (
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-sage-deep">
            {category.name}
          </p>
        )}
        <h3 className="mt-1.5 text-xl leading-snug sm:text-[1.375rem]">
          <Link href={href} className="transition-colors hover:text-charcoal">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex items-baseline gap-2">
          <span className="font-medium tabular-nums text-charcoal">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <>
              <span className="sr-only">Original price</span>
              <s className="text-sm tabular-nums text-muted">
                {formatPrice(product.originalPrice)}
              </s>
            </>
          )}
        </p>
        <div className="mt-auto pt-4">
          <AddToCartButton
            productId={product.id}
            productName={product.name}
            inStock={product.inStock}
            size="sm"
          />
        </div>
      </div>
    </article>
  );
}
