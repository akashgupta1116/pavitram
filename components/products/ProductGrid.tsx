import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  /** Number of columns on large screens. */
  columns?: 3 | 4;
  /** How many of the first cards should load eagerly. */
  priorityCount?: number;
  className?: string;
}

export function ProductGrid({
  products,
  columns = 4,
  priorityCount = 0,
  className,
}: ProductGridProps) {
  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12",
        columns === 4 ? "lg:grid-cols-4" : "sm:grid-cols-3",
        className,
      )}
    >
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            priority={index < priorityCount}
            sizes={
              columns === 4
                ? "(min-width: 1024px) 25vw, 50vw"
                : "(min-width: 1280px) 25vw, (min-width: 640px) 33vw, 50vw"
            }
          />
        </li>
      ))}
    </ul>
  );
}
