"use client";

import { ShoppingBag } from "lucide-react";
import { useMemo } from "react";
import { Button } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { getTotalItems, resolveCartLines } from "@/lib/cart";
import { useCartStore } from "@/store/cart-store";
import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";

export function CartDrawer() {
  const items = useCartStore((state) => state.items);
  const isOpen = useCartStore((state) => state.isOpen);
  const closeCart = useCartStore((state) => state.closeCart);

  const lines = useMemo(() => resolveCartLines(items), [items]);
  const totalItems = getTotalItems(items);

  return (
    <Drawer
      open={isOpen}
      onClose={closeCart}
      title={totalItems > 0 ? `Your bag (${totalItems})` : "Your bag"}
      side="right"
    >
      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <span className="inline-flex size-16 items-center justify-center rounded-full bg-ivory text-sage-deep">
            <ShoppingBag aria-hidden="true" className="size-7" />
          </span>
          <p className="mt-6 font-serif text-3xl text-earth">Your bag is empty</p>
          <p className="mt-2 max-w-xs text-muted">
            Browse our pooja kits and essentials, and add what you need.
          </p>
          <Button href="/shop" onClick={closeCart} className="mt-8">
            Explore the collection
          </Button>
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-sand/60 overflow-y-auto px-5">
            {lines.map((line) => (
              <CartItem key={line.product.id} line={line} onNavigate={closeCart} />
            ))}
          </ul>
          <CartSummary lines={lines} />
        </>
      )}
    </Drawer>
  );
}
