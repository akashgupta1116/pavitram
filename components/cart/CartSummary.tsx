"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getSubtotal, type CartLine } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import { buildCartOrderUrl } from "@/lib/whatsapp";
import { useCartStore } from "@/store/cart-store";

interface CartSummaryProps {
  lines: CartLine[];
}

export function CartSummary({ lines }: CartSummaryProps) {
  const clear = useCartStore((state) => state.clear);
  const subtotal = getSubtotal(lines);

  return (
    <div className="border-t border-sand/70 bg-ivory/60 px-5 py-5">
      <div className="flex items-baseline justify-between">
        <span className="text-base text-charcoal">Subtotal</span>
        <span className="font-serif text-3xl font-medium text-earth tabular-nums">
          {formatPrice(subtotal)}
        </span>
      </div>
      <p className="mt-1 text-sm leading-relaxed text-muted">
        Shipping and payment details are shared with you on WhatsApp after you send
        your order.
      </p>

      <Button
        href={buildCartOrderUrl(lines)}
        variant="sage"
        size="lg"
        fullWidth
        className="mt-4"
      >
        <MessageCircle aria-hidden="true" className="size-5" />
        Order via WhatsApp
      </Button>

      <button
        type="button"
        onClick={clear}
        className="mt-3 min-h-9 w-full text-center text-sm text-muted underline-offset-4 transition-colors hover:text-earth hover:underline"
      >
        Clear cart
      </button>
    </div>
  );
}
