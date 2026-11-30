"use client";

import { MessageCircle } from "lucide-react";
import { useState } from "react";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { MAX_QUANTITY } from "@/lib/cart";
import { buildProductEnquiryUrl, buildProductOrderUrl } from "@/lib/whatsapp";
import type { Product } from "@/types/product";

export function ProductPurchase({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);

  if (!product.inStock) {
    return (
      <div className="space-y-3">
        <AddToCartButton
          productId={product.id}
          productName={product.name}
          inStock={false}
          size="lg"
        />
        <Button
          href={buildProductEnquiryUrl(product)}
          variant="sage"
          size="lg"
          fullWidth
        >
          <MessageCircle aria-hidden="true" className="size-5" />
          Ask about availability
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <span id="quantity-label" className="text-sm font-medium text-charcoal">
          Quantity
        </span>
        <QuantitySelector
          label={product.name}
          value={quantity}
          max={MAX_QUANTITY}
          onDecrement={() => setQuantity((value) => Math.max(1, value - 1))}
          onIncrement={() => setQuantity((value) => Math.min(MAX_QUANTITY, value + 1))}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <AddToCartButton
          productId={product.id}
          productName={product.name}
          inStock
          quantity={quantity}
          openCartOnAdd
          variant="primary"
          size="lg"
        />
        <Button
          href={buildProductOrderUrl(product, quantity)}
          variant="sage"
          size="lg"
          fullWidth
        >
          <MessageCircle aria-hidden="true" className="size-5" />
          Buy via WhatsApp
        </Button>
      </div>
      <p className="text-sm text-muted">
        “Buy via WhatsApp” sends this item and quantity straight to us. To order several
        products together, add them to your bag instead.
      </p>
    </div>
  );
}
