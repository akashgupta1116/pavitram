"use client";

import { Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import type { CartLine } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";

interface CartItemProps {
  line: CartLine;
  onNavigate: () => void;
}

export function CartItem({ line, onNavigate }: CartItemProps) {
  const { product, quantity, lineTotal } = line;
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/products/${product.slug}`}
        onClick={onNavigate}
        className="relative block aspect-[4/5] w-20 shrink-0 overflow-hidden rounded bg-ivory"
      >
        <Image
          src={product.images[0].src}
          alt={product.images[0].alt}
          fill
          sizes="80px"
          className="object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/products/${product.slug}`}
              onClick={onNavigate}
              className="block font-medium leading-snug text-charcoal hover:text-earth"
            >
              {product.name}
            </Link>
            <p className="mt-0.5 text-sm text-muted">{formatPrice(product.price)} each</p>
          </div>
          <p className="shrink-0 font-medium tabular-nums text-charcoal">
            {formatPrice(lineTotal)}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between pt-3">
          <QuantitySelector
            size="sm"
            label={product.name}
            value={quantity}
            onDecrement={() => decrement(product.id)}
            onIncrement={() => increment(product.id)}
          />
          <button
            type="button"
            onClick={() => removeItem(product.id)}
            className="inline-flex min-h-9 items-center gap-1.5 rounded px-2 text-sm text-muted transition-colors hover:text-earth"
          >
            <Trash2 aria-hidden="true" className="size-4" />
            <span>
              Remove<span className="sr-only"> {product.name} from cart</span>
            </span>
          </button>
        </div>
      </div>
    </li>
  );
}
