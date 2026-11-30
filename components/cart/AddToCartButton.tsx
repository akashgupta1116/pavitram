"use client";

import { Check, Plus, ShoppingBag } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cart-store";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
  inStock: boolean;
  quantity?: number;
  /** Open the cart drawer after adding (used on product pages). */
  openCartOnAdd?: boolean;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

export function AddToCartButton({
  productId,
  productName,
  inStock,
  quantity = 1,
  openCartOnAdd = false,
  variant = "secondary",
  size = "md",
  fullWidth = true,
  className,
}: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = () => {
    addItem(productId, quantity);
    if (openCartOnAdd) openCart();
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1800);
  };

  if (!inStock) {
    return (
      <Button
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        className={className}
        disabled
      >
        Currently unavailable
      </Button>
    );
  }

  return (
    <>
      <Button
        variant={variant}
        size={size}
        fullWidth={fullWidth}
        className={className}
        onClick={handleClick}
      >
        {added ? (
          <>
            <Check aria-hidden="true" className="size-4" />
            Added
            <span className="sr-only"> {productName} to cart</span>
          </>
        ) : size === "lg" ? (
          <>
            <ShoppingBag aria-hidden="true" className="size-4" />
            Add to Cart
            <span className="sr-only"> {productName}</span>
          </>
        ) : (
          <>
            <Plus aria-hidden="true" className="size-4" />
            Add to Cart
            <span className="sr-only"> {productName}</span>
          </>
        )}
      </Button>
      <span role="status" className="sr-only">
        {added ? `${productName} added to cart` : ""}
      </span>
    </>
  );
}
