"use client";

import { ShoppingBag } from "lucide-react";
import { getTotalItems } from "@/lib/cart";
import { useCartStore } from "@/store/cart-store";

export function CartButton() {
  const count = useCartStore((state) => getTotalItems(state.items));
  const openCart = useCartStore((state) => state.openCart);

  return (
    <button
      type="button"
      onClick={openCart}
      aria-haspopup="dialog"
      aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
      className="relative inline-flex size-11 items-center justify-center rounded-md text-earth transition-colors hover:bg-ivory"
    >
      <ShoppingBag aria-hidden="true" className="size-5" />
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute right-0.5 top-0.5 inline-flex min-w-[1.15rem] items-center justify-center rounded-full bg-earth px-1 text-[0.6875rem] font-medium leading-[1.15rem] text-cream"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
}
