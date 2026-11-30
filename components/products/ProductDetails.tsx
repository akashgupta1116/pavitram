import { Package, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import { getCategory } from "@/data/categories";
import { formatPrice, getDiscountPercent } from "@/lib/utils";
import type { Product } from "@/types/product";
import { ProductPurchase } from "./ProductPurchase";

export function ProductDetails({ product }: { product: Product }) {
  const category = getCategory(product.category);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <div>
      {category && (
        <Link
          href={`/shop?category=${category.slug}`}
          className="text-xs font-medium uppercase tracking-[0.2em] text-sage-deep hover:text-earth"
        >
          {category.name}
        </Link>
      )}
      <h1 className="mt-3 text-4xl leading-[1.08] sm:text-5xl">{product.name}</h1>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="font-serif text-3xl font-medium text-earth tabular-nums">
          {formatPrice(product.price)}
        </p>
        {product.originalPrice && product.originalPrice > product.price && (
          <>
            <p className="text-lg text-muted tabular-nums">
              <span className="sr-only">Original price </span>
              <s>{formatPrice(product.originalPrice)}</s>
            </p>
            <p className="rounded-sm bg-ivory px-2 py-0.5 text-xs font-medium uppercase tracking-wider text-earth">
              Save {discount}%
            </p>
          </>
        )}
      </div>
      <p className="mt-1 text-xs text-muted">Shipping, if any, is confirmed on WhatsApp.</p>

      <p className="mt-6 flex items-center gap-2 text-sm font-medium">
        <span
          aria-hidden="true"
          className={`size-2.5 rounded-full ${product.inStock ? "bg-sage" : "bg-kumkum"}`}
        />
        <span className={product.inStock ? "text-sage-deep" : "text-kumkum"}>
          {product.inStock ? "In stock" : "Currently out of stock"}
        </span>
      </p>

      <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
        {product.description}
      </p>

      <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-y border-sand/70 py-5 text-sm">
        <dt className="text-muted">Category</dt>
        <dd className="text-charcoal">{category?.name}</dd>
        <dt className="text-muted">Best for</dt>
        <dd className="text-charcoal">{product.occasion}</dd>
        <dt className="text-muted">Availability</dt>
        <dd className="text-charcoal">{product.inStock ? "In stock" : "Out of stock"}</dd>
      </dl>

      <div className="mt-7">
        <ProductPurchase product={product} />
      </div>

      <ul className="mt-8 grid gap-4 border-t border-sand/70 pt-6 text-sm sm:grid-cols-3">
        {[
          { icon: Package, text: "Sealed, individually packed items" },
          { icon: Truck, text: "Delivered across India" },
          { icon: ShieldCheck, text: "Order confirmed personally on WhatsApp" },
        ].map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-start gap-3 text-muted">
            <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage-deep" />
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
